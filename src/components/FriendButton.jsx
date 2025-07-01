import React, { useState, useEffect } from 'react';
import {
    Button,
    CircularProgress,
    useTheme,
    alpha
} from '@mui/material';
import {
    PersonAdd as AddIcon,
    PersonRemove as RemoveIcon,
    Schedule as PendingIcon,
    Check as FriendsIcon
} from '@mui/icons-material';
import { friendService } from '../services/networkService';

const FriendButton = ({ targetUserId, isOwnProfile, onStatusChange }) => {
    const theme = useTheme();
    const [friendshipData, setFriendshipData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [actionLoading, setActionLoading] = useState(false);

    useEffect(() => {
        if (!targetUserId || isOwnProfile) return;

        const checkFriendshipStatus = async () => {
            try {
                setLoading(true);
                const response = await friendService.checkFriendshipStatus(targetUserId);
                if (response.data?.success) {
                    setFriendshipData(response.data.data);
                }
            } catch (error) {
                console.error('Error checking friendship status:', error);
                setFriendshipData({
                    status: 'none',
                    canSendRequest: true,
                    canCancelRequest: false,
                    canAcceptRequest: false
                });
            } finally {
                setLoading(false);
            }
        };

        checkFriendshipStatus();
    }, [targetUserId, isOwnProfile]);

    const handleAddFriend = async () => {
        try {
            setActionLoading(true);
            await friendService.addFriend(targetUserId);
            // Refresh friendship status after adding friend
            const response = await friendService.checkFriendshipStatus(targetUserId);
            if (response.data?.success) {
                setFriendshipData(response.data.data);
                if (onStatusChange) {
                    onStatusChange(response.data.data);
                }
            }
        } catch (error) {
            console.error('Error adding friend:', error);
        } finally {
            setActionLoading(false);
        }
    };

    const handleCancelRequest = async () => {
        try {
            setActionLoading(true);
            await friendService.cancelFriendRequest(targetUserId);
            // Refresh friendship status after cancelling request
            const response = await friendService.checkFriendshipStatus(targetUserId);
            if (response.data?.success) {
                setFriendshipData(response.data.data);
                if (onStatusChange) {
                    onStatusChange(response.data.data);
                }
            }
        } catch (error) {
            console.error('Error cancelling friend request:', error);
        } finally {
            setActionLoading(false);
        }
    };

    const handleAcceptRequest = async () => {
        try {
            setActionLoading(true);
            await friendService.updateFriendRequest(targetUserId, 'accepted');
            // Refresh friendship status after accepting request
            const response = await friendService.checkFriendshipStatus(targetUserId);
            if (response.data?.success) {
                setFriendshipData(response.data.data);
                if (onStatusChange) {
                    onStatusChange(response.data.data);
                }
            }
        } catch (error) {
            console.error('Error accepting friend request:', error);
        } finally {
            setActionLoading(false);
        }
    };

    const handleRemoveFriend = async () => {
        try {
            setActionLoading(true);
            await friendService.removeFriend(targetUserId);
            // Refresh friendship status after removing friend
            const response = await friendService.checkFriendshipStatus(targetUserId);
            if (response.data?.success) {
                setFriendshipData(response.data.data);
                if (onStatusChange) {
                    onStatusChange(response.data.data);
                }
            }
        } catch (error) {
            console.error('Error removing friend:', error);
        } finally {
            setActionLoading(false);
        }
    };

    // Don't show button if it's own profile
    if (isOwnProfile) {
        return null;
    }

    // Compact button style
    const compactSx = {
        borderRadius: 1.5,
        px: 1.5,
        py: 0.5,
        minWidth: 80,
        fontSize: '0.85rem',
        fontWeight: 500
    };

    // Show loading state while checking friendship status
    if (loading) {
        return (
            <Button
                variant="outlined"
                disabled
                sx={{
                    ...compactSx,
                    borderColor: alpha(theme.palette.primary.main, 0.3),
                    color: theme.palette.text.secondary
                }}
            >
                <CircularProgress size={14} sx={{ mr: 1 }} />
                Loading...
            </Button>
        );
    }

    // If no friendship data yet, show loading
    if (!friendshipData) {
        return (
            <Button
                variant="outlined"
                disabled
                sx={{
                    ...compactSx,
                    borderColor: alpha(theme.palette.primary.main, 0.3),
                    color: theme.palette.text.secondary
                }}
            >
                <CircularProgress size={14} sx={{ mr: 1 }} />
                Loading...
            </Button>
        );
    }

    const { status, canSendRequest, canCancelRequest, canAcceptRequest } = friendshipData;

    // Render button based on status and permissions
    if (status === 'accepted') {
        return (
            <Button
                variant="outlined"
                startIcon={actionLoading ? <CircularProgress size={14} /> : <FriendsIcon fontSize="small" />}
                onClick={handleRemoveFriend}
                disabled={actionLoading}
                sx={{
                    ...compactSx,
                    borderColor: theme.palette.success.main,
                    color: theme.palette.success.main,
                    '&:hover': {
                        borderColor: theme.palette.error.main,
                        color: theme.palette.error.main,
                        backgroundColor: alpha(theme.palette.error.main, 0.1)
                    }
                }}
            >
                {actionLoading ? 'Removing...' : 'Friends'}
            </Button>
        );
    }

    if (canSendRequest) {
        return (
            <Button
                variant="contained"
                startIcon={actionLoading ? <CircularProgress size={14} /> : <AddIcon fontSize="small" />}
                onClick={handleAddFriend}
                disabled={actionLoading}
                sx={{
                    ...compactSx,
                    backgroundColor: theme.palette.primary.main,
                    '&:hover': {
                        backgroundColor: theme.palette.primary.dark
                    }
                }}
            >
                {actionLoading ? 'Adding...' : 'Add Friend'}
            </Button>
        );
    }

    if (canCancelRequest) {
        return (
            <Button
                variant="outlined"
                startIcon={actionLoading ? <CircularProgress size={14} /> : <PendingIcon fontSize="small" />}
                onClick={handleCancelRequest}
                disabled={actionLoading}
                sx={{
                    ...compactSx,
                    borderColor: theme.palette.warning.main,
                    color: theme.palette.warning.main,
                    '&:hover': {
                        borderColor: theme.palette.warning.dark,
                        backgroundColor: alpha(theme.palette.warning.main, 0.1)
                    }
                }}
            >
                {actionLoading ? 'Cancelling...' : 'Cancel Request'}
            </Button>
        );
    }

    if (canAcceptRequest) {
        return (
            <Button
                variant="outlined"
                startIcon={actionLoading ? <CircularProgress size={14} /> : <PendingIcon fontSize="small" />}
                onClick={handleAcceptRequest}
                disabled={actionLoading}
                sx={{
                    ...compactSx,
                    borderColor: theme.palette.info.main,
                    color: theme.palette.info.main,
                    '&:hover': {
                        borderColor: theme.palette.info.dark,
                        backgroundColor: alpha(theme.palette.info.main, 0.1)
                    }
                }}
            >
                {actionLoading ? 'Accepting...' : 'Accept Request'}
            </Button>
        );
    }

    // Default fallback
    return (
        <Button
            variant="contained"
            startIcon={actionLoading ? <CircularProgress size={14} /> : <AddIcon fontSize="small" />}
            onClick={handleAddFriend}
            disabled={actionLoading}
            sx={{
                ...compactSx,
                backgroundColor: theme.palette.primary.main,
                '&:hover': {
                    backgroundColor: theme.palette.primary.dark
                }
            }}
        >
            {actionLoading ? 'Adding...' : 'Add Friend'}
        </Button>
    );
};

export default FriendButton; 