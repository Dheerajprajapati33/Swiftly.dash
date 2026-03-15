"use client";

import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Edit,
  Save,
  X,
} from "lucide-react";
import Button from "../ui/Button";
import Card from "../ui/card";

const Profile = () => {
  const { user, updateProfile, loading } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(user || {});

  if (loading) return <p>Loading profile...</p>;
  if (!user) return <p>No user logged in. Please login or sign up.</p>;

  // Handle edit
  const handleSave = async () => {
    const result = await updateProfile(editData);
    if (result.success) setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(user);
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setEditData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Profile</h2>
        {!isEditing ? (
          <Button variant="primary" onClick={() => setIsEditing(true)}>
            <Edit className="w-4 h-4 mr-2" /> Edit Profile
          </Button>
        ) : (
          <div className="flex space-x-2">
            <Button variant="primary" onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" /> Save
            </Button>
            <Button variant="secondary" onClick={handleCancel}>
              <X className="w-4 h-4 mr-2" /> Cancel
            </Button>
          </div>
        )}
      </div>

      {/* Profile Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-gray-600" />
                </div>
                <div className="flex-1">
                  {isEditing ? (
                    <input
                      value={editData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      className="text-xl font-bold border-b border-gray-300 focus:border-blue-500 outline-none"
                    />
                  ) : (
                    <h4 className="text-xl font-bold">{user.name}</h4>
                  )}
                  <p className="text-gray-600">Premium Member</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  {isEditing ? (
                    <input
                      type="email"
                      value={editData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="border-b border-gray-300 flex-1 focus:border-blue-500 outline-none"
                    />
                  ) : (
                    <span>{user.email}</span>
                  )}
                </div>

                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  {isEditing ? (
                    <input
                      value={editData.mobile}
                      onChange={(e) => handleInputChange("mobile", e.target.value)}
                      className="border-b border-gray-300 flex-1 focus:border-blue-500 outline-none"
                    />
                  ) : (
                    <span>{user.mobile}</span>
                  )}
                </div>

                <div className="flex items-start space-x-3 md:col-span-2">
                  <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                  {isEditing ? (
                    <textarea
                      value={editData.address}
                      onChange={(e) =>
                        handleInputChange("address", e.target.value)
                      }
                      className="border-b border-gray-300 flex-1 focus:border-blue-500 outline-none resize-none"
                    />
                  ) : (
                    <span>{user.address || "No address added"}</span>
                  )}
                </div>

                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <span>Member since {new Date(user.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;
