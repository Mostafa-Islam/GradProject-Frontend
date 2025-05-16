import React, { useState } from 'react';
import {
  Box, TextField, Typography, List, ListItem,
  ListItemAvatar, Avatar, ListItemText, IconButton
} from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import userAvatar from '../../assets/khalid.jpg'; // Import your profile picture

function timeAgo(date) {
  const now = new Date();
  const past = new Date(date);
  const seconds = Math.floor((now - past) / 1000);
  const intervals = [
    { label: 'year', seconds: 31536000 },
    { label: 'month', seconds: 2592000 },
    { label: 'week', seconds: 604800 },
    { label: 'day', seconds: 86400 },
    { label: 'hour', seconds: 3600 },
    { label: 'minute', seconds: 60 },
    { label: 'second', seconds: 1 },
  ];
  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count > 0) {
      return `${count} ${interval.label}${count !== 1 ? 's' : ''} ago`;
    }
  }
  return 'just now';
}

function ReplyItem({ reply, onLikeReply, likedReplies, onReplyToReply, replyToReplyId, onReplyTextChange, replyToReplyText, onSubmitReplyToReply, parentUsername }) {
  return (
    <Box sx={{ 
      borderLeft: '2px solid #e6f2ff', 
      pl: 2, 
      ml: 5, 
      my: 1, 
      position: 'relative'
    }}>
      <ListItem alignItems="flex-start" sx={{ p: 0, mb: 1 }}>
        <ListItemAvatar sx={{ minWidth: 36 }}>
          <Avatar alt={reply.user} src={reply.avatar} sx={{ width: 28, height: 28 }} />
        </ListItemAvatar>
        <ListItemText
          primary={
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Box display="flex" alignItems="center">
                <Typography variant="subtitle2" sx={{ fontSize: 13, fontWeight: 600 }}>
                  {reply.user}
                </Typography>
                {parentUsername && (
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      ml: 1, 
                      color: '#65676B', 
                      backgroundColor: '#F0F2F5', 
                      px: 0.7, 
                      py: 0.3, 
                      borderRadius: 1,
                      fontSize: 10
                    }}
                  >
                    Replying to {parentUsername}
                  </Typography>
                )}
              </Box>
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: 10 }}>
                {timeAgo(reply.time)}
              </Typography>
            </Box>
          }
          secondary={
            <Box>
              <Typography sx={{ whiteSpace: 'normal', fontSize: 13, mb: 0.5, mt: 0.5 }}>
                {reply.text}
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <IconButton
                  size="small"
                  onClick={() => onLikeReply(reply.id)}
                  sx={{
                    padding: "0px",
                    color: likedReplies[reply.id] ? '#d32f2f' : '#65676B',
                    '&:hover': { color: '#d32f2f', background: 'transparent' }
                  }}
                >
                  {likedReplies[reply.id] ? 
                    <FavoriteIcon sx={{ fontSize: 16 }} /> : 
                    <FavoriteBorderIcon sx={{ fontSize: 16 }} />
                  }
                </IconButton>
                <Typography
                  variant="body2"
                  sx={{
                    ml: 0.5,
                    color: '#65676B',
                    fontWeight: 500,
                    fontSize: 12,
                    cursor: 'pointer',
                    transition: 'color 0.2s',
                    '&:hover': { color: '#1976d2', textDecoration: 'underline' }
                  }}
                  onClick={() => onReplyToReply(reply.id, reply.user)}
                >
                  Reply
                </Typography>
              </Box>
            </Box>
          }
        />
      </ListItem>
      
      {replyToReplyId === reply.id && (
        <Box sx={{ pl: 3, pr: 1, mb: 1.5 }}>
          <TextField
            fullWidth
            size="small"
            autoFocus
            placeholder={`Reply to ${reply.user}...`}
            value={replyToReplyText}
            onChange={e => onReplyTextChange(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                onSubmitReplyToReply(reply.id, reply.user);
              }
            }}
            variant="outlined"
            sx={{ 
              backgroundColor: '#f0f2f5',
              '& .MuiOutlinedInput-root': {
                '& fieldset': {
                  borderColor: 'transparent',
                },
                '&:hover fieldset': {
                  borderColor: 'transparent',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#1976d2',
                  borderWidth: '1px',
                },
              }
            }}
            InputProps={{ 
              style: { color: '#000', fontSize: 13 },
              sx: { py: 0.5, px: 1 }
            }}
          />
        </Box>
      )}
    </Box>
  );
}

export default function CommentSection({ comments, setComments }) {
  const [comment, setComment] = useState('');
  const [likedComments, setLikedComments] = useState({});
  const [likedReplies, setLikedReplies] = useState({});
  const [replyAnchor, setReplyAnchor] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [replyToReplyId, setReplyToReplyId] = useState(null);
  const [replyToReplyText, setReplyToReplyText] = useState('');
  const [replyingTo, setReplyingTo] = useState('');
  const [expandedReplies, setExpandedReplies] = useState({});

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submitComment();
    }
  };

  const submitComment = () => {
    if (comment.trim() === '') return;
    const newComment = {
      id: Date.now(),
      user: 'You',
      avatar: userAvatar, // Use your profile picture here
      text: comment.trim(),
      time: new Date().toISOString(),
      replies: [],
    };
    setComments([newComment, ...comments]);
    setComment('');
  };

  const toggleLike = (id) => {
    setLikedComments((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleLikeReply = (id) => {
    setLikedReplies((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleReply = (id) => {
    setReplyAnchor(id === replyAnchor ? null : id);
    setReplyToReplyId(null);
  };

  const handleReplyToReply = (id, username) => {
    setReplyToReplyId(id === replyToReplyId ? null : id);
    setReplyingTo(username);
    setReplyAnchor(null);
  };

  const handleReplyKeyPress = (e, commentId) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submitReply(commentId);
    }
  };

  const toggleReplies = (commentId) => {
    // Simply toggle the expanded state
    setExpandedReplies(prev => ({
      ...prev,
      [commentId]: !prev[commentId]
    }));
  };

  // Flat structure for all replies
  const submitReply = (parentId) => {
    if (replyText.trim() === '') return;
    
    const newReply = {
      id: Date.now(),
      user: 'You',
      avatar: userAvatar, // Use your profile picture here
      text: replyText.trim(),
      time: new Date().toISOString(),
      parentId: parentId,
      parentType: 'comment',
    };
    
    setComments(comments =>
      comments.map(comment =>
        comment.id === parentId
          ? {
              ...comment,
              replies: [...(comment.replies || []), newReply]
            }
          : comment
      )
    );
    
    // When adding a reply, automatically show it
    setExpandedReplies(prev => ({ ...prev, [parentId]: true }));
    
    setReplyText('');
    setReplyAnchor(null);
  };

  const submitReplyToReply = (parentReplyId, replyingToUsername) => {
    if (replyToReplyText.trim() === '') return;
    
    // Find which comment this reply belongs to
    let parentCommentId = null;
    for (const comment of comments) {
      const foundReply = comment.replies.find(reply => reply.id === parentReplyId);
      if (foundReply) {
        parentCommentId = comment.id;
        break;
      }
    }
    
    if (!parentCommentId) return;
    
    const newReply = {
      id: Date.now(),
      user: 'You',
      avatar: userAvatar, // Use your profile picture here
      text: replyToReplyText.trim(),
      time: new Date().toISOString(),
      parentId: parentReplyId,
      parentType: 'reply',
      replyingTo: replyingToUsername
    };
    
    setComments(comments =>
      comments.map(comment =>
        comment.id === parentCommentId
          ? {
              ...comment,
              replies: [...comment.replies, newReply]
            }
          : comment
      )
    );
    
    // Show all replies when replying to a reply
    setExpandedReplies(prev => ({ ...prev, [parentCommentId]: true }));
    
    setReplyToReplyText('');
    setReplyToReplyId(null);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Box sx={{ flexGrow: 1, overflowY: 'auto', mb: 2 }}>
        {comments.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic', textAlign: 'center' }}>
            No comments yet. Be the first to comment!
          </Typography>
        ) : (
          <List dense>
            {comments.map(({ id, user, avatar, text, time, replies }) => {
              const shouldShowReplies = expandedReplies[id] || false;
              
              return (
                <Box
                  key={id}
                  component="div"
                  sx={{
                    borderBottom: '1px solid #eee',
                    pb: 2,
                    mb: 1,
                  }}
                >
                  <ListItem alignItems="flex-start" sx={{ alignItems: 'flex-start', p: '4px 0' }}>
                    <ListItemAvatar sx={{ minWidth: 40 }}>
                      <Avatar alt={user} src={avatar} sx={{ width: 32, height: 32 }} />
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box display="flex" alignItems="center">
                          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{user}</Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ fontSize: 13, ml: 2 }}>
                            {timeAgo(time)}
                          </Typography>
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Typography sx={{ whiteSpace: 'normal', mb: 0.5 }}>{text}</Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <IconButton
                              size="small"
                              onClick={() => toggleLike(id)}
                              sx={{
                                padding: "2px",
                                color: likedComments[id] ? '#d32f2f' : '#65676B',
                                '&:hover': { color: '#d32f2f', background: 'transparent' }
                              }}
                            >
                              {likedComments[id] ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
                            </IconButton>
                            <Typography
                              variant="body2"
                              sx={{
                                ml: 0.5,
                                color: '#65676B',
                                fontWeight: 500,
                                fontSize: 15,
                                cursor: 'pointer',
                                transition: 'color 0.2s',
                                '&:hover': { color: '#1976d2', textDecoration: 'underline' }
                              }}
                              onClick={() => handleReply(id)}
                            >
                              Reply
                            </Typography>
                          </Box>
                          
                          {replyAnchor === id && (
                            <Box sx={{ pl: 5, pr: 2, mt: 1 }}>
                              <TextField
                                fullWidth
                                size="small"
                                autoFocus
                                placeholder="Write a reply and press Enter to send..."
                                value={replyText}
                                onChange={e => setReplyText(e.target.value)}
                                onKeyDown={e => handleReplyKeyPress(e, id)}
                                variant="outlined"
                                sx={{ backgroundColor: '#f8f8fa' }}
                                InputProps={{ style: { color: '#000', fontSize: 14 } }}
                              />
                            </Box>
                          )}
                          
                          {/* Show replies or view replies button */}
                          {replies.length > 0 && (
                            <>
                              {/* Visible replies when expanded */}
                              {shouldShowReplies && (
                                <Box sx={{ mt: 1.5 }}>
                                  {replies.map(reply => (
                                    <ReplyItem
                                      key={reply.id}
                                      reply={reply}
                                      onLikeReply={toggleLikeReply}
                                      likedReplies={likedReplies}
                                      onReplyToReply={handleReplyToReply}
                                      replyToReplyId={replyToReplyId}
                                      onReplyTextChange={setReplyToReplyText}
                                      replyToReplyText={replyToReplyText}
                                      onSubmitReplyToReply={submitReplyToReply}
                                      parentUsername={reply.replyingTo}
                                    />
                                  ))}
                                </Box>
                              )}
                              
                              {/* Toggle button */}
                              <Typography
                                variant="body2"
                                onClick={() => toggleReplies(id)}
                                sx={{ 
                                  fontSize: 13,
                                  fontWeight: 500,
                                  color: '#65676B',
                                  ml: 5,
                                  mt: 1,
                                  cursor: 'pointer',
                                  '&:hover': { 
                                    textDecoration: 'underline',
                                    color: '#1976d2' 
                                  },
                                  display: 'inline-block'
                                }}
                              >
                                {!shouldShowReplies 
                                  ? `View ${replies.length === 1 ? '1 reply' : `all ${replies.length} replies`}` 
                                  : (replies.length === 1 ? 'Hide reply' : 'Hide replies')}
                              </Typography>
                            </>
                          )}
                        </Box>
                      }
                    />
                  </ListItem>
                </Box>
              );
            })}
          </List>
        )}
      </Box>
      
      <Box sx={{ display: 'flex', alignItems: 'flex-start', mt: 'auto' }}>
        <Avatar 
          src={userAvatar} 
          alt="Your Avatar" 
          sx={{ 
            width: 32, 
            height: 32, 
            mr: 1.5,
            mt: 0.5
          }} 
        />
        <TextField
          fullWidth
          multiline
          minRows={1}
          maxRows={3}
          placeholder="Write a comment and press Enter to send..."
          variant="outlined"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          onKeyDown={handleKeyPress}
          sx={{ 
            backgroundColor: '#f5f5f7',
            borderRadius: 1,
            '& .MuiOutlinedInput-root': {
              p: '8px 10px',
            }
          }}
          InputProps={{ style: { color: '#000' } }}
        />
      </Box>
    </Box>
  );
}gi