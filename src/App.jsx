import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Feed from './pages/Feed/Feed';
import Profile from './pages/Profile/Profile';
import SavedPosts from './pages/SavedPosts/SavedPosts';
import SearchPage from './pages/Search/SearchPage';
import { PostProvider } from './context/PostContext';
import { SavedPostProvider } from './context/SavedPostContext';
import UserProvider from './context/UserContext';
import { NotificationProvider } from './context/NotificationContext';
import { ThemeProvider } from './context/ThemeContext';
import CustomizeTrip from './pages/TripPlanner/CustomizeTrip.jsx'
import TripPlanner from './pages/TripPlanner/response/trip-planner.tsx'
import ResponsiveAppBar from './components/ResponsiveAppBar';
import ResponsiveAppBarOut from './components/ResponsiveAppBarOut';
import Home from './pages/Home/Home.jsx';
import Discover from './components/Discover/Discover.jsx';
import CountryProfile from './components/Country/Country.jsx';

function App() {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <UserProvider>
          <PostProvider>
            <SavedPostProvider>
              <Router>
                <ResponsiveAppBar />
                {/* <ResponsiveAppBarOut /> */}
                <Routes>                  
                  <Route path="/" element={<Navigate to="/Home/Home" replace />} />
                  <Route path="/Home/Home" element={<Home />} />
                  <Route path="/Auth/" element={<Home />} />
                  <Route path="/trending-trips" element={<Home />} />
                  <Route path="/trip-planner" element={<CustomizeTrip />} />
                  <Route path="/trip-result" element={<TripPlanner />} />
                  <Route path="/feed" element={<Feed />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/saved-posts" element={<SavedPosts />} />
                  <Route path="/search" element={<SearchPage />} />
                  <Route path="/discover" element={<Discover />} />
                  <Route path="/country" element={<CountryProfile />} />

                  {/* Add more routes as needed */}
                  {/* <Route path="*" element={<Navigate to="/feed" replace />} /> */}
                </Routes>
              </Router>
            </SavedPostProvider>
          </PostProvider>
        </UserProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
}

export default App;