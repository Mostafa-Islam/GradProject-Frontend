import React, { createContext, useContext, useState } from 'react';

// Create context for saved posts
const SavedPostContext = createContext();

// Custom hook to use the context
export const useSavedPostContext = () => useContext(SavedPostContext);

// Provider component
export const SavedPostProvider = ({ children }) => {
  const [savedPosts, setSavedPosts] = useState([]);

  // Function to add a post to saved posts
  const addSavedPost = (post) => {
    console.log("Adding post to saved:", post); // Debug logging
    setSavedPosts((prevSavedPosts) => {
      // Check if post already exists in saved posts to avoid duplicates
      const isDuplicate = prevSavedPosts.some(
        (savedPost) => savedPost.id === post.id
      );
      
      if (isDuplicate) {
        console.log("Post already saved");
        return prevSavedPosts;
      }
      
      // Add post with additional properties if needed
      const newPost = { 
        ...post, 
        savedAt: new Date() 
      };
      
      console.log("New saved posts:", [...prevSavedPosts, newPost]);
      return [...prevSavedPosts, newPost];
    });
  };

  // Function to remove a post from saved posts
  const removeSavedPost = (post) => {
    console.log("Removing post from saved:", post); // Debug logging
    setSavedPosts((prevSavedPosts) => {
      const updatedPosts = prevSavedPosts.filter((savedPost) => {
        // Check multiple ways to identify the same post
        const idsMatch = savedPost.id === post.id;
        const contentAndTimeMatch = savedPost.contentSrc === post.contentSrc && 
                                    savedPost.time === post.time;
        
        // Return false (to filter out) if any condition matches
        return !(idsMatch || contentAndTimeMatch);
      });
      console.log("Updated saved posts after removal:", updatedPosts);
      return updatedPosts;
    });
  };

  // Values to expose through context
  const contextValue = {
    savedPosts,
    addSavedPost,
    removeSavedPost,  // Added the removeSavedPost function
  };

  return (
    <SavedPostContext.Provider value={contextValue}>
      {children}
    </SavedPostContext.Provider>
  );
};