// src/assets/context/PostContext.jsx
import React, { createContext, useState, useContext } from 'react';
import avatarKhalid from '../khalid.jpg';
import avatarHany from '../hany.jpg';
import avatarHazem from '../hazem.jpg';
import postKhalid from '../postKhalid.jpg';
import postJinzo from '../jinzo.jpg';

// Initial posts data
const initialPosts = [
  {
    id: '1',
    user: {
      name: 'Khalid Osama',
      avatar: avatarKhalid, 
    },
    time: new Date('2025-05-04T08:30:00Z'),
    contentType: 'image',
    contentSrc: postKhalid, 
    text: 'With my friend Ahmed Hany from Kafr el Sheikh',
    isFirstPost: true,
  },
  {
    id: '2',
    user: {
      name: 'Ahmed Hany',
      avatar: avatarHany,
    },
    time: new Date('2025-05-03T10:00:00'),
    contentType: 'text',
    contentSrc: '', 
    text: "During my trip to Egypt, I explored the iconic pyramids, stood in awe of the serene Nile River, and visited the Grand Egyptian Museum. The museum showcased incredible ancient artifacts, enriching my understanding of Egypt's rich history and culture. It was a truly unforgettable journey filled with wonder and discovery.",
  },
  {
    id: '3',
    user: {
      name: 'Omar Ahmed',
      avatar: avatarHazem,
    },
    time: new Date('2025-04-27T18:45:00'),
    contentType: 'image',
    contentSrc: postJinzo, 
    text: 'See my video from my trip to Rasheed wana ba5od jinzo 3la bta3y w howa 3mal y2oll kfaya 7raaaam msh 2adr bs howa k jinzo atbst 3yni w da ay habl 3shan atol al post w check 3la 7aga',
  },
  {
    id: '4',
    user: {
      name: 'Mostafa Islam',
      avatar: avatarHany,
    },
    time: new Date('2025-03-01T14:00:00'),
    contentType: 'text',
    contentSrc: '', 
    text: "I love this website",
  },
  {
    id: '5',
    user: {
      name: 'Mohamed Hazem',
      avatar: avatarHazem,
    },
    time: new Date('2025-05-05T14:30:00'),
    contentType: 'text',
    contentSrc: '', 
    text: "Just joined this amazing platform! Looking forward to sharing my travel experiences with everyone. Let's connect!",
    isFirstPost: false,
  }
];

// Create the context
const PostContext = createContext();

// Custom hook to use the context
export const usePostContext = () => {
  const context = useContext(PostContext);
  if (!context) {
    throw new Error('usePostContext must be used within a PostProvider');
  }
  return context;
};

// Provider component
export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState(initialPosts);

  // Add a new post to the beginning of the posts array
  const addPost = (newPost) => {
    console.log('Adding new post to context:', newPost);
    
    // Ensure the post has an ID
    if (!newPost.id) {
      newPost.id = `post-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    }
    
    // Mark the previous first post as not first anymore
    const updatedPosts = posts.map(post => ({
      ...post,
      isFirstPost: false
    }));
    
    // Add the new post at the beginning
    setPosts([newPost, ...updatedPosts]);
    
    console.log('Updated posts array:', [newPost, ...updatedPosts]);
  };

  // Function to like/unlike a post
  const toggleLikePost = (postIndex) => {
    setPosts(currentPosts => 
      currentPosts.map((post, index) => 
        index === postIndex 
          ? { ...post, liked: !post.liked, likeCount: post.liked ? (post.likeCount - 1) : (post.likeCount + 1 || 1) }
          : post
      )
    );
  };

  // Function to add a comment to a post
  const addComment = (postIndex, comment) => {
    setPosts(currentPosts => 
      currentPosts.map((post, index) => {
        if (index === postIndex) {
          const updatedComments = [...(post.comments || []), comment];
          return {
            ...post,
            comments: updatedComments
          };
        }
        return post;
      })
    );
  };

  const updatePost = (updatedPost) => {
    setPosts(prevPosts => 
      prevPosts.map(post => 
        post.id === updatedPost.id ? updatedPost : post
      )
    );
  };

  const deletePost = (postId) => {
    console.log('PostContext: deletePost called with postId:', postId);
    console.log('PostContext: Current posts before deletion:', posts);
    
    if (!postId) {
      console.error('PostContext: No postId provided for deletion');
      return;
    }
    
    // Use a direct state update to ensure immediate effect
    const updatedPosts = posts.filter(post => post.id !== postId);
    console.log('PostContext: Posts after deletion:', updatedPosts);
    setPosts(updatedPosts);
  };

  // Value to be provided to consumers
  const value = {
    posts,
    addPost,
    toggleLikePost,
    addComment,
    updatePost,
    deletePost
  };

  return (
    <PostContext.Provider value={value}>
      {children}
    </PostContext.Provider>
  );
};

export default PostProvider;
export {initialPosts};