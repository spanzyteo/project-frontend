/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Users,
  GraduationCap,
  Calendar,
  Megaphone,
  TrendingUp,
} from "lucide-react";
import { usersApi, eventsApi, announcementsApi } from "../lib/api";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import ProtectedRoute from "../components/ProtectedRoute";

export default function AdminPage() {
  return (
    <ProtectedRoute requireAdmin>
      <AdminContent />
    </ProtectedRoute>
  );
}

function AdminContent() {
  const [stats, setStats] = useState<any>(null);
  const [eventCount, setEventCount] = useState(0);
  const [announcementCount, setAnnouncementCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    setIsLoading(true);
    try {
      const [userStats, eventsResponse, announcementsResponse] =
        await Promise.all([
          usersApi.getStatistics(),
          eventsApi.getAllEvents({ limit: 1 }),
          announcementsApi.getAllAnnouncements({ limit: 1 }),
        ]);

      setStats(userStats.data.data);
      setEventCount(eventsResponse.data.data.pagination.total);
      setAnnouncementCount(announcementsResponse.data.data.pagination.total);
    } catch (error) {
      toast.error("Failed to fetch statistics");
    } finally {
      setIsLoading(false);
    }
  };

  const statCards = [
    {
      title: "Total Alumni",
      value: stats?.totalAlumni || 0,
      icon: Users,
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Total Events",
      value: eventCount,
      icon: Calendar,
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Total Announcements",
      value: announcementCount,
      icon: Megaphone,
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Total Admins",
      value: stats?.totalAdmins || 0,
      icon: GraduationCap,
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600">
            Overview and management of the alumni system
          </p>
        </motion.div>

        {/* Stats Cards */}
        {isLoading ? (
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="h-24"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            {statCards.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="card hover:shadow-lg transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium mb-1">
                        {stat.title}
                      </p>
                      <p className="text-4xl font-bold text-gray-900">
                        {stat.value}
                      </p>
                    </div>
                    <div
                      className={`w-16 h-16 rounded-xl ${stat.bgColor} flex items-center justify-center`}
                    >
                      <Icon
                        className={`w-8 h-8 bg-gradient-to-br ${stat.color} text-transparent bg-clip-text`}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Charts Section */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Alumni by Department */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="card"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                Alumni by Department
              </h2>
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>

            {stats?.alumniByDepartment &&
            stats.alumniByDepartment.length > 0 ? (
              <div className="space-y-4">
                {stats.alumniByDepartment.map((dept: any, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-700 font-medium">
                        {dept.department}
                      </span>
                      <span className="text-gray-900 font-bold">
                        {dept._count}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{
                          width: `${(dept._count / stats.totalAlumni) * 100}%`,
                        }}
                        transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">
                No data available
              </p>
            )}
          </motion.div>

          {/* Alumni by Year */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="card"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                Alumni by Graduation Year
              </h2>
              <GraduationCap className="w-6 h-6 text-purple-600" />
            </div>

            {stats?.alumniByYear && stats.alumniByYear.length > 0 ? (
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {stats.alumniByYear
                  .slice(0, 10)
                  .map((year: any, index: number) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-700 font-medium">
                          Class of {year.graduationYear}
                        </span>
                        <span className="text-gray-900 font-bold">
                          {year._count}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{
                            width: `${
                              (year._count / stats.totalAlumni) * 100
                            }%`,
                          }}
                          transition={{
                            delay: 0.6 + index * 0.1,
                            duration: 0.5,
                          }}
                          className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full"
                        />
                      </div>
                    </motion.div>
                  ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">
                No data available
              </p>
            )}
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Quick Actions
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/alumni">
              <motion.button
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="card hover:shadow-lg transition-all text-left w-full"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Manage Alumni
                    </h3>
                    <p className="text-sm text-gray-600">
                      View and manage all alumni
                    </p>
                  </div>
                </div>
              </motion.button>
            </Link>

            <Link href="/events/create">
              <motion.button
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="card hover:shadow-lg transition-all text-left w-full"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Create Event
                    </h3>
                    <p className="text-sm text-gray-600">
                      Schedule a new event
                    </p>
                  </div>
                </div>
              </motion.button>
            </Link>

            <Link href="/announcements/create">
              <motion.button
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="card hover:shadow-lg transition-all text-left w-full"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Megaphone className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      New Announcement
                    </h3>
                    <p className="text-sm text-gray-600">
                      Post an announcement
                    </p>
                  </div>
                </div>
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
