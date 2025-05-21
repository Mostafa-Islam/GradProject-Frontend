import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Feed from './Feed';
import Profile from './Profile';
import SavedPosts from './SavedPosts';
import Search from './Search';
import { PostProvider } from './assets/context/PostContext';
import { SavedPostProvider } from './assets/context/SavedPostContext';
import UserProvider from './assets/context/UserContext';
import { NotificationProvider } from './assets/context/NotificationContext';
import { ThemeProvider } from './assets/context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <UserProvider>
          <PostProvider>
            <SavedPostProvider>
              <Router>
                <Routes>
                  <Route path="/" element={<Navigate to="/feed" replace />} />
                  <Route path="/feed" element={<Feed />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/saved-posts" element={<SavedPosts />} />
                  <Route path="/search" element={<Search />} />
                  {/* Add more routes as needed */}
                  <Route path="*" element={<Navigate to="/feed" replace />} />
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