"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../../components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card"
import { Globe, MapPin, Landmark, Utensils, Info, Clock } from "lucide-react"

type CountryInfoModalProps = {
  isOpen: boolean
  onClose: () => void
  country: string
  city: string
}

// Sample country data - in a real app, you would fetch this from an API
const countryData = {
  Japan: {
    capital: "Tokyo",
    population: "125.8 million",
    language: "Japanese",
    currency: "Japanese Yen (¥)",
    timezone: "UTC+9",
    drivingSide: "Left",
    callingCode: "+81",
    facts: [
      "Japan consists of 6,852 islands.",
      "It has the world's oldest company, Kongō Gumi, founded in 578 AD.",
      "Japan has more than 5.5 million vending machines.",
      "There are more pets than children in Japan.",
    ],
    cuisine: [
      "Sushi - Vinegared rice topped with seafood, vegetables, or egg",
      "Ramen - Wheat noodles served in a meat or fish-based broth",
      "Tempura - Seafood or vegetables that have been battered and deep fried",
      "Yakitori - Grilled chicken skewers",
      "Okonomiyaki - Savory pancake containing a variety of ingredients",
    ],
    attractions: [
      {
        name: "Mount Fuji",
        description: "Japan's highest mountain and an active volcano, standing at 3,776 meters.",
      },
      {
        name: "Kyoto's Historic Temples",
        description: "Home to over 1,600 Buddhist temples and 400 Shinto shrines.",
      },
      {
        name: "Tokyo Skytree",
        description: "A broadcasting and observation tower, and the tallest structure in Japan.",
      },
      {
        name: "Hiroshima Peace Memorial",
        description:
          "A UNESCO World Heritage Site dedicated to the legacy of Hiroshima as the first city to suffer atomic bombing.",
      },
    ],
    events: [
      {
        name: "Cherry Blossom (Sakura) Season",
        time: "Late March to Early April",
        description:
          "The blooming of cherry blossoms throughout Japan, celebrated with hanami (flower viewing) parties.",
      },
      {
        name: "Gion Matsuri",
        time: "July",
        description: "One of Japan's most famous festivals, held in Kyoto featuring processions of enormous floats.",
      },
      {
        name: "Sapporo Snow Festival",
        time: "February",
        description: "Features spectacular snow and ice sculptures displayed throughout Sapporo.",
      },
    ],
  },
}

export default function CountryInfoModal({ isOpen, onClose, country, city }: CountryInfoModalProps) {
  const [countryInfo, setCountryInfo] = useState<any>(null)

  useEffect(() => {
    // In a real app, you would fetch this data from an API
    if (countryData[country as keyof typeof countryData]) {
      setCountryInfo(countryData[country as keyof typeof countryData])
    }
  }, [country])

  if (!countryInfo) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose} modal={true} >
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto z-50 bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <Globe className="h-5 w-5" />
            {country}
          </DialogTitle>
          <DialogDescription>
            Discover essential information about {country} to enhance your trip planning
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="overview" className="mt-4">
          <TabsList className="grid grid-cols-4 mb-4 bg-slate-100">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="attractions">Attractions</TabsTrigger>
            <TabsTrigger value="cuisine">Cuisine</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Country Facts</CardTitle>
                <CardDescription>Essential information about {country}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-slate-500" />
                      <span className="text-sm font-medium">Capital:</span>
                      <span className="text-sm">{countryInfo.capital}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Info className="h-4 w-4 text-slate-500" />
                      <span className="text-sm font-medium">Population:</span>
                      <span className="text-sm">{countryInfo.population}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-slate-500" />
                      <span className="text-sm font-medium">Language:</span>
                      <span className="text-sm">{countryInfo.language}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Landmark className="h-4 w-4 text-slate-500" />
                      <span className="text-sm font-medium">Currency:</span>
                      <span className="text-sm">{countryInfo.currency}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-slate-500" />
                      <span className="text-sm font-medium">Timezone:</span>
                      <span className="text-sm">{countryInfo.timezone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Info className="h-4 w-4 text-slate-500" />
                      <span className="text-sm font-medium">Driving Side:</span>
                      <span className="text-sm">{countryInfo.drivingSide}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Info className="h-4 w-4 text-slate-500" />
                      <span className="text-sm font-medium">Calling Code:</span>
                      <span className="text-sm">{countryInfo.callingCode}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Interesting Facts</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {countryInfo.facts.map((fact: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="bg-primary/10 text-primary rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="text-sm">{fact}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="attractions" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {countryInfo.attractions.map((attraction: any, index: number) => (
                <Card key={index}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">{attraction.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-slate-600">{attraction.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="cuisine">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Popular Dishes</CardTitle>
                <CardDescription>Traditional and popular food from {country}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {countryInfo.cuisine.map((dish: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <Utensils className="h-4 w-4 text-primary mt-0.5" />
                      <span className="text-sm">{dish}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="events" className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              {countryInfo.events.map((event: any, index: number) => (
                <Card key={index}>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{event.name}</CardTitle>
                      <span className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-600">{event.time}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-slate-600">{event.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
