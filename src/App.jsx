import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Feed from './Feed';
import Profile from './Profile';
import SavedPosts from './SavedPosts';
import Search from './Search'; // Import the Search component
import { PostProvider } from './assets/context/PostContext';
import { SavedPostProvider } from './assets/context/SavedPostContext';
import UserProvider from './assets/context/UserContext';

function App() {
  return (
    <UserProvider>
      <PostProvider>
        <SavedPostProvider>
          <Router>
            <Routes>
              <Route path="/" element={<Navigate to="/feed" replace />} />
              <Route path="/feed" element={<Feed />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/saved-posts" element={<SavedPosts />} />
              <Route path="/search" element={<Search />} /> {/* Add Search route */}
              {/* Add more routes as needed */}
              <Route path="*" element={<Navigate to="/feed" replace />} />
            </Routes>
          </Router>
        </SavedPostProvider>
      </PostProvider>
    </UserProvider>
  );
}

export default App;