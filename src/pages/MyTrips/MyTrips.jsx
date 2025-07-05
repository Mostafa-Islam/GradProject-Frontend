import React, { useState, useEffect } from 'react';
import { Plane, MapPin, Calendar, Plus, Search, Trash2, Edit3, Heart, Share2 } from 'lucide-react';
import { tripService } from '../../services/networkService';
import authService from '../../services/authService';
import { useNavigate } from 'react-router-dom';

const MyTrips = () => {
    const navigate = useNavigate();
    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    // Fetch trips from backend
    useEffect(() => {
        const fetchTrips = async () => {
            try {
                setLoading(true);
                const userId = authService.getUserId();
                
                if (!userId) {
                    setError('User not authenticated');
                    setLoading(false);
                    return;
                }

                const response = await tripService.getUserTrips(userId);
                
                if (response.data.success) {
                    // Transform backend data to match frontend structure
                    const transformedTrips = response.data.userTrips.map(userTrip => ({
                        id: userTrip.id,
                        Trip: {
                            id: userTrip.Trip.id,
                            title: userTrip.Trip.trip_description || 'Untitled Trip',
                            destination: getDestinationFromTrip(userTrip.Trip),
                            startDate: userTrip.Trip.start_time,
                            endDate: userTrip.Trip.end_time,
                            status: userTrip.Trip.trip_status || 'planning',
                            image: getTripImage(userTrip.Trip)
                        }
                    }));
                    
                    setTrips(transformedTrips);
                } else {
                    setError(response.data.message || 'Failed to fetch trips');
                }
            } catch (error) {
                console.error('Error fetching trips:', error);
                setError('Failed to load trips. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchTrips();
    }, []);

    // Helper function to get destination from trip data
    const getDestinationFromTrip = (trip) => {
        // Extract destination from trip description or use a default
        if (trip.trip_description) {
            const words = trip.trip_description.split(' ');
            if (words.length >= 2) {
                return `${words[0]}, ${words[1]}`;
            } else if (words.length === 1) {
                return `${words[0]}, Unknown`;
            }
        }
        return 'Unknown Destination';
    };

    // Helper function to get trip image
    const getTripImage = (trip) => {
        // Default images based on trip style or random selection
        const defaultImages = [
            "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=400&h=250&fit=crop",
            "https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=400&h=250&fit=crop",
            "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=400&h=250&fit=crop",
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop"
        ];
        
        return defaultImages[Math.floor(Math.random() * defaultImages.length)];
    };

    const handleDeleteTrip = async (tripId) => {
        try {
            const response = await tripService.deleteTrip(tripId);
            
            if (response.data.success) {
                setTrips(prevTrips => prevTrips.filter(trip => trip.Trip.id !== tripId));
            } else {
                setError('Failed to delete trip');
            }
        } catch (error) {
            console.error('Error deleting trip:', error);
            setError('Failed to delete trip. Please try again.');
        }
    };



    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric',
            year: 'numeric'
        });
    };

    const filteredTrips = trips.filter(trip => {
        const matchesSearch = trip.Trip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            trip.Trip.destination.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesSearch;
    });

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600 text-lg">Loading your adventures...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center">
                <div className="text-center bg-white p-8 rounded-2xl shadow-lg">
                    <div className="text-red-500 text-6xl mb-4">⚠️</div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Something went wrong</h2>
                    <p className="text-gray-600">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
            {/* Header Section */}
            <div className="bg-white shadow-sm border-b border-gray-100 mt-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="flex items-center justify-between mb-8 mt-4">
                        <div className="flex items-center space-x-4">
                            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl">
                                <Plane className="h-8 w-8 text-white" />
                            </div>
                            <div>
                                <h1 className="text-4xl font-bold text-gray-900">My Trips</h1>
                                <p className="text-gray-600 mt-1">Manage and explore your travel adventures</p>
                            </div>
                        </div>
                        <button 
                            onClick={() => navigate('/trip-planner')}
                            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center space-x-2"
                        >
                            <Plus className="h-5 w-5" />
                            <span>New Trip</span>
                        </button>
                    </div>

                    {/* Search Bar */}
                    <div className="mb-6 mt-6">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search trips by destination or title..."
                                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Stats Card - Only Total Trips */}
                    <div className="mb-8 mt-8">
                        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl text-white max-w-sm">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-blue-100">Total Trips</p>
                                    <p className="text-3xl font-bold">{trips.length}</p>
                                </div>
                                <Plane className="h-8 w-8 text-blue-200" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Trips Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-8">
                {filteredTrips.length === 0 ? (
                    <div className="text-center py-16">
                        <div className="text-gray-400 text-6xl mb-4">✈️</div>
                        <h3 className="text-2xl font-semibold text-gray-700 mb-2">No trips found</h3>
                        <p className="text-gray-500 mb-8">Start planning your next adventure!</p>
                        <button 
                            onClick={() => navigate('/trip-planner')}
                            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                        >
                            Plan Your First Trip
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                        {filteredTrips.map((userTrip) => (
                            <div key={userTrip.Trip.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                                {/* Trip Image */}
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={userTrip.Trip.image}
                                        alt={userTrip.Trip.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />

                                    <div className="absolute top-4 left-4 flex space-x-2">
                                        <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors">
                                            <Heart className="h-4 w-4 text-white" />
                                        </button>
                                        <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors">
                                            <Share2 className="h-4 w-4 text-white" />
                                        </button>
                                    </div>
                                </div>

                                {/* Trip Details */}
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                                        {userTrip.Trip.title}
                                    </h3>
                                    
                                    <div className="flex items-center text-gray-600 mb-3">
                                        <MapPin className="h-4 w-4 mr-2" />
                                        <span className="text-sm">{userTrip.Trip.destination}</span>
                                    </div>

                                    <div className="flex items-center text-gray-600 mb-6">
                                        <Calendar className="h-4 w-4 mr-2" />
                                        <span className="text-sm">
                                            {formatDate(userTrip.Trip.startDate)} - {formatDate(userTrip.Trip.endDate)}
                                        </span>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex space-x-2">
                                        <button className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 px-4 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 flex items-center justify-center space-x-2">
                                            <Edit3 className="h-4 w-4" />
                                            <span>Edit</span>
                                        </button>
                                        <button
                                            onClick={() => handleDeleteTrip(userTrip.Trip.id)}
                                            className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyTrips;