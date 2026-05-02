import api from './axios';

// Create a new playlist
export const createPlaylist = async (playlistData) => {
    const response = await api.post('/playlists', playlistData);
    return response.data;
};

// Get user's playlists
export const getMyPlaylists = async (params = {}) => {
    const response = await api.get('/playlists/my', { params });
    return response.data;
};

// Get public playlists
export const getPublicPlaylists = async (params = {}) => {
    const response = await api.get('/playlists/public', { params });
    return response.data;
};

// Get playlist by ID
export const getPlaylistById = async (playlistId) => {
    const response = await api.get(`/playlists/${playlistId}`);
    return response.data;
};

// Update playlist
export const updatePlaylist = async (playlistId, updateData) => {
    const response = await api.put(`/playlists/${playlistId}`, updateData);
    return response.data;
};

// Delete playlist
export const deletePlaylist = async (playlistId) => {
    const response = await api.delete(`/playlists/${playlistId}`);
    return response.data;
};

// Add video to playlist
export const addVideoToPlaylist = async (playlistId, videoId, note = '') => {
    const response = await api.post(`/playlists/${playlistId}/videos`, {
        videoId,
        note
    });
    return response.data;
};

// Remove video from playlist
export const removeVideoFromPlaylist = async (playlistId, videoId) => {
    const response = await api.delete(`/playlists/${playlistId}/videos/${videoId}`);
    return response.data;
};

// Reorder videos in playlist
export const reorderPlaylistVideos = async (playlistId, videoIds) => {
    const response = await api.put(`/playlists/${playlistId}/reorder`, {
        videoIds
    });
    return response.data;
};

// Like/Unlike playlist
export const togglePlaylistLike = async (playlistId) => {
    const response = await api.post(`/playlists/${playlistId}/like`);
    return response.data;
};

// Get playlists by user
export const getPlaylistsByUser = async (userId, params = {}) => {
    const response = await api.get('/playlists/public', {
        params: { ...params, owner: userId }
    });
    return response.data;
};

// Search playlists
export const searchPlaylists = async (query, params = {}) => {
    const response = await api.get('/playlists/public', {
        params: { ...params, search: query }
    });
    return response.data;
};

export default {
    createPlaylist,
    getMyPlaylists,
    getPublicPlaylists,
    getPlaylistById,
    updatePlaylist,
    deletePlaylist,
    addVideoToPlaylist,
    removeVideoFromPlaylist,
    reorderPlaylistVideos,
    togglePlaylistLike,
    getPlaylistsByUser,
    searchPlaylists,
}; 