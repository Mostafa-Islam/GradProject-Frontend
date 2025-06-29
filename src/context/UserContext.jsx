import React, { createContext, useState, useContext, useEffect, useMemo } from 'react';
import userAvatar from '../assets/images/hazem.jpg';
import postKhalid from '../assets/images/postKhalid.jpg';
import localStorageService from '../services/localStorageService';

const UserContext = createContext();

export const useUserContext = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUserContext must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [profilePhoto, setProfilePhoto] = useState(() => {
    const savedPhoto = localStorageService.getItem('profile_picture');
    return savedPhoto || userAvatar;
  });
  const [coverPhoto, setCoverPhoto] = useState(postKhalid);

  // Persist profile photo changes to localStorage
  useEffect(() => {
    if (profilePhoto && profilePhoto !== userAvatar) {
      localStorageService.setItem('profile_picture', profilePhoto);
    }
  }, [profilePhoto]);

  // Listen for storage changes (in case profile photo is updated from another tab/component)
  useEffect(() => {
    const handleStorageChange = () => {
      const savedPhoto = localStorageService.getItem('profile_picture');
      if (savedPhoto && savedPhoto !== profilePhoto) {
        setProfilePhoto(savedPhoto);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [profilePhoto]);

  const updateProfilePhoto = (newPhoto) => {
    setProfilePhoto(newPhoto);
  };

  const updateCoverPhoto = (newPhoto) => {
    setCoverPhoto(newPhoto);
  };

  const value = useMemo(() => ({
    profilePhoto,
    coverPhoto,
    updateProfilePhoto,
    updateCoverPhoto
  }), [profilePhoto, coverPhoto]);

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider; 