"use client"

import { useState, useEffect, useRef, lazy, Suspense } from "react"
import { ChevronLeft, ChevronRight, Calendar, Clock, Compass, Activity, Car, Luggage, Info, AlertTriangle, Save } from "lucide-react"
import { Badge } from "../../../components/ui/badge"
import { Card, CardContent, CardHeader } from "../../../components/ui/card"
import CountryInfoModal from "./country-info-modal"
import PackingListModal from "./packing-list-modal"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../components/ui/select"
import { Button } from "../../../components/ui/button"
import type { RouteInfo } from "./trip-map"
import { tripService } from "../../../services/networkService"
import "./globals.css";

// Add global type for Leaflet Routing Machine
declare global {
  interface Window {
    L: any
  }
}

// Types for trip data
interface Location {
  longitude: string;
  latitude: string;
  city: string;
  country: string;
  countryId: number;
}

interface TripActivity {
  id: number;
  time: string;
  time_window: string;
  place: string;
  description: string;
  duration: string;
  notes: string;
  location: Location;
}

interface TripDay {
  day: number;
  activities: TripActivity[];
}

interface TripDetails {
  id: number;
  trip_name: string;
  destination: string;
  duration_days: number;
  trip_style: string | null;
  pace: string | null;
  start_date: string;
  end_date: string;
  status: string;
}

interface TripData {
  tripDetails: TripDetails;
  itinerary: TripDay[];
}

// Lazy load the map component to avoid SSR issues with Leaflet
const TripMap = lazy(() => import("./trip-map"))

// Sample trip data
const tripData = {
  title: "Autumn in Tokyo",
  country: "Japan",
  city: "Tokyo",
  duration: "5 days",
  tripStyle: "Cultural Exploration",
  pace: "Moderate",
  preferences: ["Japanese Cuisine", "Historic Sites", "Shopping", "Photography", "Public Transit"],
  itinerary: [
    {
      day: 1,
      activities: [
        {
          id: 1,
          name: "Meiji Shrine",
          time: "09:00-11:00",
          description: "Visit Tokyo's most famous Shinto shrine set in a beautiful forest.",
          duration: "2 hours",
          transport: "Subway to Harajuku Station",
          tip: "Arrive early to avoid crowds.",
          timeOfDay: "morning",
          position: [35.6764, 139.6993],
          image: "/placeholder.svg?height=200&width=400&text=Meiji+Shrine",
          imageAlt: "Meiji Shrine surrounded by trees",
        },
        {
          id: 2,
          name: "Harajuku & Takeshita Street",
          time: "11:30-13:30",
          description: "Explore Japan's trendy fashion district and quirky shops.",
          duration: "2 hours",
          transport: "Walking",
          tip: "Try the famous crepes from street vendors.",
          timeOfDay: "afternoon",
          position: [35.6721, 139.7036],
          image: "/placeholder.svg?height=200&width=400&text=Harajuku",
          imageAlt: "Colorful Takeshita Street with shops and crowds",
        },
        {
          id: 3,
          name: "Shibuya Crossing",
          time: "14:00-16:00",
          description: "Experience the world's busiest pedestrian crossing.",
          duration: "2 hours",
          transport: "Subway to Shibuya Station",
          tip: "Visit the Starbucks for a great view of the crossing.",
          timeOfDay: "afternoon",
          position: [35.6591, 139.7005],
          image: "/placeholder.svg?height=200&width=400&text=Shibuya+Crossing",
          imageAlt: "Busy Shibuya Crossing with pedestrians",
        },
      ],
    },
    {
      day: 2,
      activities: [
        {
          id: 4,
          name: "Tokyo Skytree",
          time: "10:00-12:00",
          description: "Visit one of the world's tallest towers for panoramic views of Tokyo.",
          duration: "2 hours",
          transport: "Subway to Tokyo Skytree Station",
          tip: "Book tickets in advance to avoid long queues.",
          timeOfDay: "morning",
          position: [35.7101, 139.8107],
          image: "/placeholder.svg?height=200&width=400&text=Tokyo+Skytree",
          imageAlt: "Tokyo Skytree tower against city skyline",
        },
        {
          id: 5,
          name: "Asakusa & Senso-ji Temple",
          time: "13:00-15:00",
          description: "Explore Tokyo's oldest temple and traditional shopping street.",
          duration: "2 hours",
          transport: "Walking",
          tip: "Try traditional snacks from Nakamise Shopping Street.",
          timeOfDay: "afternoon",
          position: [35.7147, 139.7966],
          image: "/placeholder.svg?height=200&width=400&text=Senso-ji+Temple",
          imageAlt: "Senso-ji Temple with red lantern",
        },
      ],
    },
  ],
}

export default function TripPlanner() {
  const [selectedDay, setSelectedDay] = useState(1)
  const [selectedActivity, setSelectedActivity] = useState<number | null>(null)
  const [isCountryModalOpen, setIsCountryModalOpen] = useState(false)
  const [isPackingListModalOpen, setIsPackingListModalOpen] = useState(false)
  const [routeInfos, setRouteInfos] = useState<RouteInfo[]>([])
  const [tripData, setTripData] = useState<TripData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const scriptLoadAttemptedRef = useRef(false)

  useEffect(() => {
    const fetchTripData = async () => {
      try {
        const response = await tripService.getTrip(4)
        setTripData(response.data.data)
        setError(null)
      } catch (err) {
        setError('Failed to fetch trip data')
        console.error('Error fetching trip:', err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchTripData()
  }, [])

  // Load Leaflet Routing Machine script globally to ensure it's available for all components
  useEffect(() => {
    // Check if we're in a browser environment
    if (typeof window === "undefined" || !document) {
      return
    }

    // Prevent multiple load attempts
    if (scriptLoadAttemptedRef.current) {
      return
    }

    scriptLoadAttemptedRef.current = true

    // Check if the script is already loaded
    if (window.L && window.L.Routing) {
      return
    }

    try {
      // Add script to head
      const script = document.createElement("script")
      script.src = "https://unpkg.com/leaflet-routing-machine@3.2.12/dist/leaflet-routing-machine.js"
      script.async = true
      script.id = "leaflet-routing-machine"

      // Add CSS
      const link = document.createElement("link")
      link.rel = "stylesheet"
      link.href = "https://unpkg.com/leaflet-routing-machine@3.2.12/dist/leaflet-routing-machine.css"
      link.id = "leaflet-routing-machine-css"

      // Safely append elements to document
      if (document.head) {
        document.head.appendChild(link)
      }

      if (document.body) {
        document.body.appendChild(script)
      }

      // We don't need to clean up the script and styles on unmount
      // as they should persist for the entire session
    } catch (error) {
      console.error("Failed to load Leaflet Routing Machine:", error)
    }
  }, [])

  const handleDayChange = (day: number) => {
    setSelectedDay(day)
    setSelectedActivity(null)
    setRouteInfos([]) // Clear route infos when changing day
  }

  const handleActivityClick = (activityId: number) => {
    setSelectedActivity(activityId)
  }

  const handleRouteCalculated = (routes: RouteInfo[]) => {
    setRouteInfos(routes)
  }

  const handleSave = async () => {
    try {
      // TODO: Implement actual save logic
      console.log('Saving trip plan...');
    } catch (error) {
      console.error('Error saving trip:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-xl text-slate-600">Loading trip data...</div>
      </div>
    )
  }

  if (error || !tripData) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-xl text-red-600">{error || 'No trip data available'}</div>
      </div>
    )
  }

  const currentDayActivities = tripData.itinerary.find((day) => day.day === selectedDay)?.activities || []

  // Transform activities to include position data for markers
  const allMarkers = tripData.itinerary.flatMap((day) =>
    day.activities.map((activity) => ({
      id: activity.id,
      position: [
        parseFloat(activity.location.latitude),
        parseFloat(activity.location.longitude)
      ] as [number, number],
      name: activity.place,
      day: day.day,
    })),
  )

  // Find route info for a specific activity
  const getRouteInfoForActivity = (activityId: number) => {
    return routeInfos.find((route) => route.toId === activityId)
  }

  return (
    <div className="flex flex-col h-screen mt-16">
      {/* Header */}
      <header className="bg-white border-b shadow-sm p-4 z-10">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">{tripData.tripDetails.trip_name}</h1>
              <div className="flex items-center mt-1">
                <button
                  onClick={() => setIsCountryModalOpen(true)}
                  className="text-slate-600 hover:text-slate-900 hover:underline focus:outline-none"
                  type="button"
                >
                  {tripData.tripDetails.destination}
                </button>
              </div>
            </div>
            <Button
              onClick={handleSave}
              size="sm"
              className="bg-black hover:bg-black/90 text-white flex items-center gap-2"
            >
              <Save className="h-4 w-4" />
              Save Trip
            </Button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        {/* Left panel */}
        <div className="w-full md:w-2/5 lg:w-1/3 overflow-y-auto p-4 bg-slate-50">
          <div className="space-y-6">
            {/* Trip details */}
            <Card>
              <CardContent className="p-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="flex flex-col items-center justify-center p-3 bg-slate-100 rounded-lg text-center">
                    <Calendar className="h-5 w-5 text-slate-600 mb-1" />
                    <span className="text-xs text-slate-500">Duration</span>
                    <span className="font-medium text-sm">{tripData.tripDetails.duration_days} days</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-3 bg-slate-100 rounded-lg text-center">
                    <Compass className="h-5 w-5 text-slate-600 mb-1" />
                    <span className="text-xs text-slate-500">Style</span>
                    <span className="font-medium text-sm">{tripData.tripDetails.trip_style || 'Not specified'}</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-3 bg-slate-100 rounded-lg text-center">
                    <Activity className="h-5 w-5 text-slate-600 mb-1" />
                    <span className="text-xs text-slate-500">Pace</span>
                    <span className="font-medium text-sm">{tripData.tripDetails.pace || 'Not specified'}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Preferences */}
            {/* <div>
              <h3 className="text-sm font-medium text-slate-700 mb-2">Traveler Preferences</h3>
              <div className="flex flex-wrap gap-2">
                {tripData.preferences.map((preference) => (
                  <Badge
                    key={preference}
                    variant="secondary"
                    className="bg-slate-200 hover:bg-slate-300 text-slate-700"
                  >
                    {preference}
                  </Badge>
                ))}
              </div>
            </div> */}

            {/* Itinerary */}
            <div>
              {/* Action Buttons */}
              <div className="flex items-center justify-center gap-3 mb-8">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsPackingListModalOpen(true)}
                  className="flex items-center gap-2 px-4 py-2 min-w-[140px]"
                >
                  <Luggage className="h-4 w-4" />
                  Packing List
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsCountryModalOpen(true)}
                  className="flex items-center gap-2 px-4 py-2 min-w-[140px]"
                >
                  <Info className="h-4 w-4" />
                  Country Details
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => alert("Travel Cautions - Coming Soon!")}
                  className="flex items-center gap-2 px-4 py-2 min-w-[140px]"
                >
                  <AlertTriangle className="h-4 w-4" />
                  Cautions
                </Button>
              </div>

              <div className="mb-6">
                <h2 className="text-xl font-semibold text-slate-800">Itinerary</h2>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-slate-700">Select Day</h3>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDayChange(Math.max(1, selectedDay - 1))}
                      disabled={selectedDay === 1}
                      className="h-8 w-8 p-0"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span className="sr-only">Previous day</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDayChange(Math.min(tripData.itinerary.length, selectedDay + 1))}
                      disabled={selectedDay === tripData.itinerary.length}
                      className="h-8 w-8 p-0"
                    >
                      <ChevronRight className="h-4 w-4" />
                      <span className="sr-only">Next day</span>
                    </Button>
                  </div>
                </div>

                <div className="relative">
                  <Select
                    value={selectedDay.toString()}
                    onValueChange={(value) => handleDayChange(Number.parseInt(value))}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a day" />
                    </SelectTrigger>
                    <SelectContent>
                      {tripData.itinerary.map((day) => (
                        <SelectItem key={day.day} value={day.day.toString()}>
                          {/* Day {day.day} {day.title ? `- ${day.title}` : ""} */}
                          Day {day.day}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Current day activities */}
              <div className="space-y-4">
                {tripData.itinerary
                  .find((day) => day.day === selectedDay)
                  ?.activities.map((activity, index) => {
                    const routeInfo = getRouteInfoForActivity(activity.id)

                    return (
                      <Card
                        key={activity.id}
                        className={`overflow-hidden transition-all ${
                          selectedActivity === activity.id ? "ring-2 ring-primary" : ""
                        }`}
                        onClick={() => handleActivityClick(activity.id)}
                      >
                        <CardHeader className="p-0">
                          <div className="relative h-48 w-full">
                            <img
                              src={`/placeholder.svg?height=200&width=400&text=${encodeURIComponent(activity.place)}`}
                              alt={`View of ${activity.place}`}
                              className="absolute inset-0 w-full h-full object-cover"
                            />
                            <div className="absolute top-2 right-2 bg-slate-800/70 text-white text-xs px-2 py-1 rounded">
                              {activity.time_window}
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/80 to-transparent p-4">
                              <div className="flex items-center">
                                <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">
                                  {index + 1}
                                </div>
                                <div>
                                  <h3 className="font-medium text-white">{activity.place}</h3>
                                  <div className="flex items-center text-sm text-slate-200 mt-1">
                                    <Clock className="h-3 w-3 mr-1" />
                                    {activity.time}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardHeader>

                        <CardContent className="p-4">
                          <p className="text-sm text-slate-600 mb-3">{activity.description}</p>

                          <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                            <div className="bg-slate-50 p-2 rounded">
                              <span className="block text-slate-500">Duration</span>
                              <span className="font-medium">{activity.duration}</span>
                            </div>
                            <div className="bg-slate-50 p-2 rounded">
                              <span className="block text-slate-500">Location</span>
                              <span className="font-medium">{activity.location.city}</span>
                            </div>
                          </div>

                          {routeInfo && (
                            <div className="bg-slate-50 p-2 rounded text-xs mb-3 flex items-center">
                              <Car className="h-3 w-3 text-slate-500 mr-1.5" />
                              <span className="font-medium">
                                {routeInfo.time} min by car ({routeInfo.distance} km)
                              </span>
                            </div>
                          )}

                          {activity.notes && (
                            <div className="bg-amber-50 p-2 rounded text-xs text-amber-800 border border-amber-100">
                              <span className="font-medium">Note:</span> {activity.notes}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    )
                  })}
              </div>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="flex-1 relative">
          {allMarkers.length > 0 && (
            <Suspense fallback={
              <div className="h-full w-full flex items-center justify-center bg-muted">
                <div className="text-muted-foreground">Loading map...</div>
              </div>
            }>
              <TripMap
                markers={allMarkers}
                selectedDay={selectedDay}
                selectedActivity={selectedActivity}
                onMarkerClick={handleActivityClick}
                onRouteCalculated={handleRouteCalculated}
              />
            </Suspense>
          )}
        </div>
      </div>

      {/* Country Info Modal */}
      <CountryInfoModal
        isOpen={isCountryModalOpen}
        onClose={() => setIsCountryModalOpen(false)}
        country={tripData.tripDetails.destination.split(', ')[1]}
        city={tripData.tripDetails.destination.split(', ')[0]}
      />

      {/* Packing List Modal */}
      <PackingListModal
        isOpen={isPackingListModalOpen}
        onClose={() => setIsPackingListModalOpen(false)}
      />
    </div>
  )
}
