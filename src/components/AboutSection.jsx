import React, { useState } from 'react';
import { 
  User, 
  MapPin, 
  Calendar, 
  Heart, 
  Edit, 
  X, 
  Cake, 
  FileText, 
  Sparkles,
  Plus
} from 'lucide-react';

const AboutSection = ({ user, onUpdateUser }) => {
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [editedUser, setEditedUser] = useState({ ...user });
  const [newPreference, setNewPreference] = useState('');

  // Available preference options
  const preferenceOptions = [
    'Beaches', 'Hiking', 'Camping', 'Skiing', 'Shopping', 'Mountains', 
    'History', 'Art', 'Music', 'Sports', 'Cooking', 'Reading', 'Travel',
    'Photography', 'Gaming', 'Fitness', 'Culture', 'Adventure', 'Nightlife'
  ];

  const handleOpenEditDialog = () => {
    setEditedUser({ ...user });
    setNewPreference('');
    setOpenEditDialog(true);
  };

  const handleCloseEditDialog = () => {
    setOpenEditDialog(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedUser({
      ...editedUser,
      [name]: value
    });
  };

  const handleAddPreference = () => {
    if (newPreference && !editedUser.preferences.includes(newPreference)) {
      setEditedUser({
        ...editedUser,
        preferences: [...editedUser.preferences, newPreference]
      });
      setNewPreference('');
    }
  };

  const handleRemovePreference = (preferenceToRemove) => {
    setEditedUser({
      ...editedUser,
      preferences: editedUser.preferences.filter(pref => pref !== preferenceToRemove)
    });
  };

  const handleSaveChanges = () => {
    onUpdateUser(editedUser);
    handleCloseEditDialog();
  };

  return (
    <>
      {/* Main Profile Card - Responsive Design */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 w-full max-w-sm mx-auto overflow-hidden">
        {/* Profile Header */}
        <div className="p-4 sm:p-6 pb-4">
          {/* Header with Name and Edit Button */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1 min-w-0">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 truncate">{user.name}</h1>
              <p className="text-gray-500 text-sm truncate">@{user.username}</p>
            </div>
            {/* Desktop Edit Button */}
            <button
              onClick={handleOpenEditDialog}
              className="hidden sm:flex p-2 rounded-full hover:bg-gray-100 transition-colors flex-shrink-0"
              title="Edit Profile"
            >
              <Edit size={18} className="text-gray-600" />
            </button>
          </div>

          {/* Bio */}
          <p className="text-gray-700 text-sm leading-relaxed mb-6">{user.bio}</p>

          {/* Info Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-gray-500 flex-shrink-0" />
              <span className="text-gray-700 text-sm sm:text-base truncate">{user.location}</span>
            </div>
            <div className="flex items-center gap-3">
              <Calendar size={18} className="text-gray-500 flex-shrink-0" />
              <span className="text-gray-700 text-sm sm:text-base">Joined {user.joined}</span>
            </div>
            {user.dateOfBirth && (
              <div className="flex items-center gap-3">
                <Cake size={18} className="text-gray-500 flex-shrink-0" />
                <span className="text-gray-700 text-sm sm:text-base">Born {new Date(user.dateOfBirth).toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' })}</span>
              </div>
            )}
            <div className="flex items-center gap-3">
              <Heart size={18} className="text-gray-500 flex-shrink-0" />
              <span className="text-gray-700 text-sm sm:text-base">{user.relationship}</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-100 mx-4 sm:mx-6"></div>

        {/* Preferences Section */}
        <div className="p-4 sm:p-6 py-5">
          <h2 className="text-lg font-semibold text-gray-900 mb-3 text-center">Preferences</h2>
          <div className="flex flex-wrap gap-2">
            {user.preferences.map((pref, i) => (
              <span
                key={i}
                className="px-3 py-1.5 bg-white border border-gray-200 text-gray-700 text-sm rounded-full font-medium"
              >
                {pref}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Floating Edit Button */}
      <button
        onClick={handleOpenEditDialog}
        className="sm:hidden fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center z-40"
        title="Edit Profile"
      >
        <Edit size={22} />
      </button>

      {/* Enhanced Edit Profile Dialog */}
      {openEditDialog && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden relative border border-gray-200/50 backdrop-blur-lg mt-20">
            {/* Header with Gradient Background */}
            <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 p-6 text-white relative">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/30">
                    <Edit size={20} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold tracking-tight">Edit Profile</h2>
                    <p className="text-white/90 text-sm">Customize your personal information</p>
                  </div>
                </div>
                <button
                  onClick={handleCloseEditDialog}
                  className="p-2 rounded-xl bg-white/20 hover:bg-white/30 transition-all duration-300 backdrop-blur-sm border border-white/30 group"
                >
                  <X size={18} className="text-white group-hover:rotate-90 transition-transform duration-300" />
                </button>
              </div>
            </div>

            {/* Scrollable Form Content */}
            <div className="overflow-y-auto max-h-[calc(90vh-180px)] custom-scrollbar">
              <div className="p-6 space-y-6">
                {/* Full Name */}
                <div className="group">
                  <label className="flex items-center text-sm font-semibold text-gray-800 mb-3 group-focus-within:text-blue-600 transition-colors">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-3">
                      <User size={16} className="text-white" />
                    </div>
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={editedUser.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-gray-800 placeholder-gray-400 hover:border-gray-300"
                    placeholder="Enter your full name"
                  />
                </div>

                {/* Bio */}
                <div className="group">
                  <label className="flex items-center text-sm font-semibold text-gray-800 mb-3 group-focus-within:text-blue-600 transition-colors">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-3">
                      <FileText size={16} className="text-white" />
                    </div>
                    Bio
                  </label>
                  <textarea
                    name="bio"
                    value={editedUser.bio}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 resize-none text-gray-800 placeholder-gray-400 hover:border-gray-300"
                    placeholder="Tell us about yourself..."
                  />
                </div>

                {/* Location */}
                <div className="group">
                  <label className="flex items-center text-sm font-semibold text-gray-800 mb-3 group-focus-within:text-blue-600 transition-colors">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-3">
                      <MapPin size={16} className="text-white" />
                    </div>
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={editedUser.location}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-gray-800 placeholder-gray-400 hover:border-gray-300"
                    placeholder="City, Country"
                  />
                </div>

                {/* Date of Birth */}
                <div className="group">
                  <label className="flex items-center text-sm font-semibold text-gray-800 mb-3 group-focus-within:text-blue-600 transition-colors">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-3">
                      <Cake size={16} className="text-white" />
                    </div>
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={editedUser.dateOfBirth || ''}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-gray-800 hover:border-gray-300"
                  />
                </div>

                {/* Relationship Status */}
                <div className="group">
                  <label className="flex items-center text-sm font-semibold text-gray-800 mb-3 group-focus-within:text-blue-600 transition-colors">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-3">
                      <Heart size={16} className="text-white" />
                    </div>
                    Relationship Status
                  </label>
                  <select
                    name="relationship"
                    value={editedUser.relationship}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-gray-800 hover:border-gray-300 cursor-pointer"
                  >
                    <option value="Single">Single</option>
                    <option value="In a relationship">In a relationship</option>
                    <option value="Married">Married</option>
                    <option value="It's complicated">It's complicated</option>
                  </select>
                </div>

                {/* Enhanced Preferences Section */}
                <div className="group">
                  <label className="flex items-center text-sm font-semibold text-gray-800 mb-4 group-focus-within:text-blue-600 transition-colors">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-3">
                      <Sparkles size={16} className="text-white" />
                    </div>
                    Interests & Preferences
                  </label>
                  
                  {/* Current Preferences with Enhanced Design */}
                  <div className="flex flex-wrap gap-3 mb-5 p-4 bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-2xl border border-gray-100">
                    {editedUser.preferences.length > 0 ? (
                      editedUser.preferences.map((pref, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 text-white text-sm font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                        >
                          {pref}
                          <button
                            onClick={() => handleRemovePreference(pref)}
                            className="hover:bg-white/20 rounded-full p-1 transition-all duration-200 hover:rotate-90"
                          >
                            <X size={14} />
                          </button>
                        </span>
                      ))
                    ) : (
                      <p className="text-gray-500 text-sm italic">No preferences added yet</p>
                    )}
                  </div>

                  {/* Add New Preference with Enhanced Styling */}
                  <div className="flex gap-3">
                    <select
                      value={newPreference}
                      onChange={(e) => setNewPreference(e.target.value)}
                      className="flex-1 px-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-gray-800 hover:border-gray-300 cursor-pointer"
                    >
                      <option value="">Select an interest...</option>
                      {preferenceOptions
                        .filter(option => !editedUser.preferences.includes(option))
                        .map(option => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                    </select>
                    <button
                      onClick={handleAddPreference}
                      disabled={!newPreference}
                      className="px-6 py-4 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 text-white rounded-2xl hover:from-blue-600 hover:via-purple-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Fixed Bottom Action Buttons */}
            <div className="sticky bottom-0 p-4 bg-white border-t border-gray-100 flex gap-3 justify-end">
              <button
                onClick={handleCloseEditDialog}
                className="px-5 py-2.5 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-all duration-300 border border-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveChanges}
                className="px-6 py-2.5 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 text-white font-medium rounded-xl hover:from-blue-600 hover:via-purple-600 hover:to-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #8b5cf6);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #2563eb, #7c3aed);
        }
      `}</style>
    </>
  );
};

// Demo with sample data
export default function App() {
  const [user, setUser] = useState({
    name: "Mohamed Hazem",
    username: "mohamedhazem",
    bio: "A passionate traveler and adventure seeker 🌍 I've been to over 25 countries and counting, with a love for exploring hidden gems, meeting new people, and discovering unique cultures.",
    location: "Alexandria, Egypt",
    joined: "March 2020",
    dateOfBirth: "1995-06-15",
    relationship: "Single",
    preferences: ["Beaches", "Hiking", "Camping", "Skiing"]
  });

  const handleUpdateUser = (updatedUser) => {
    setUser(updatedUser);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="container mx-auto px-4">
        <AboutSection user={user} onUpdateUser={handleUpdateUser} />
      </div>
    </div>
  );
}