import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Feed from './Feed';
import Profile from './Profile';
import { PostProvider } from './assets/context/PostContext';

function App() {
  return (
    <PostProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/feed" replace />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/profile" element={<Profile />} />
          {/* Add more routes as needed */}
          <Route path="*" element={<Navigate to="/feed" replace />} />
        </Routes>
      </Router>
    </PostProvider>
  );
}

export default App;