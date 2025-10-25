"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Megaphone, Plus } from "lucide-react";
import { format } from "date-fns";
import { announcementsApi } from "../lib/api";
import { Announcement } from "../types";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import ProtectedRoute from "../components/ProtectedRoute";
import { useAuthStore } from "../store/authStore";
import Link from "next/link";

export default function AnnouncementsPage() {
  return (
    <ProtectedRoute>
      <AnnouncementsContent />
    </ProtectedRoute>
  );
}

function AnnouncementsContent() {
  const { user } = useAuthStore();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    setIsLoading(true);
    try {
      const response = await announcementsApi.getAllAnnouncements();
      setAnnouncements(response.data.data.announcements);
    } catch (error) {
      toast.error("Failed to fetch announcements");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex justify-between items-center"
        >
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Announcements
            </h1>
            <p className="text-gray-600">
              Stay informed with the latest updates
            </p>
          </div>

          {user?.role === "ADMIN" && (
            <Link href="/announcements/create">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>New Announcement</span>
              </motion.button>
            </Link>
          )}
        </motion.div>

        {/* Announcements List */}
        {isLoading ? (
          <div className="space-y-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : announcements.length === 0 ? (
          <div className="text-center py-12 card">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Megaphone className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No announcements yet
            </h3>
            <p className="text-gray-600">Check back later for updates</p>
          </div>
        ) : (
          <div className="space-y-6">
            {announcements.map((announcement, index) => (
              <motion.div
                key={announcement.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card hover:shadow-lg transition-all"
              >
                {/* Header with Author */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {announcement.createdBy.profileImage ? (
                      <img
                        src={announcement.createdBy.profileImage}
                        alt={announcement.createdBy.firstName}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-medium">
                          {announcement.createdBy.firstName[0]}
                          {announcement.createdBy.lastName[0]}
                        </span>
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-gray-900">
                        {announcement.createdBy.firstName}{" "}
                        {announcement.createdBy.lastName}
                      </p>
                      <p className="text-sm text-gray-500">
                        {format(
                          new Date(announcement.createdAt),
                          "MMMM dd, yyyy"
                        )}
                      </p>
                    </div>
                  </div>

                  {user?.role === "ADMIN" && (
                    <div className="flex space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                      >
                        Edit
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="text-red-600 hover:text-red-700 text-sm font-medium"
                      >
                        Delete
                      </motion.button>
                    </div>
                  )}
                </div>

                {/* Title */}
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  {announcement.title}
                </h2>

                {/* Message */}
                <p className="text-gray-700 leading-relaxed mb-4">
                  {announcement.message}
                </p>

                {/* Image */}
                {announcement.imageUrl && (
                  <img
                    src={announcement.imageUrl}
                    alt={announcement.title}
                    className="w-full rounded-lg object-cover max-h-96"
                  />
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
