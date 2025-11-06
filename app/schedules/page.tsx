"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, MapPin, Plus, Clock, CheckCircle2 } from "lucide-react";
import { format } from "date-fns";
import { schedulesApi } from "../lib/api";
import { ServiceSchedule } from "../types";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import ProtectedRoute from "../components/ProtectedRoute";
import { useAuthStore } from "../store/authStore";

export default function SchedulesPage() {
  return (
    <ProtectedRoute>
      <SchedulesContent />
    </ProtectedRoute>
  );
}

function SchedulesContent() {
  const { user } = useAuthStore();
  const [upcomingSchedules, setUpcomingSchedules] = useState<ServiceSchedule[]>(
    []
  );
  const [completedSchedules, setCompletedSchedules] = useState<
    ServiceSchedule[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"upcoming" | "completed">(
    "upcoming"
  );

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    setIsLoading(true);
    try {
      const [upcomingRes, completedRes] = await Promise.all([
        schedulesApi.getUpcomingSchedules(),
        schedulesApi.getCompletedSchedules({ limit: 20 }),
      ]);
      setUpcomingSchedules(upcomingRes.data.data.schedules);
      setCompletedSchedules(completedRes.data.data.schedules);
    } catch (error) {
      toast.error("Failed to fetch schedules");
    } finally {
      setIsLoading(false);
    }
  };

  const schedules =
    activeTab === "upcoming" ? upcomingSchedules : completedSchedules;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex justify-between items-center"
        >
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Service Schedule
            </h1>
            <p className="text-gray-600">
              View upcoming and past alumni activities
            </p>
          </div>

          {user?.role === "ADMIN" && (
            <Link href="/schedules/create">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Add Schedule</span>
              </motion.button>
            </Link>
          )}
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="inline-flex rounded-lg bg-white border border-gray-200 p-1">
            <button
              onClick={() => setActiveTab("upcoming")}
              className={`px-6 py-2 rounded-md transition-colors flex items-center space-x-2 ${
                activeTab === "upcoming"
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>Upcoming ({upcomingSchedules.length})</span>
            </button>
            <button
              onClick={() => setActiveTab("completed")}
              className={`px-6 py-2 rounded-md transition-colors flex items-center space-x-2 ${
                activeTab === "completed"
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Completed ({completedSchedules.length})</span>
            </button>
          </div>
        </motion.div>

        {/* Schedule Table */}
        {isLoading ? (
          <div className="card animate-pulse">
            <div className="h-64"></div>
          </div>
        ) : schedules.length === 0 ? (
          <div className="text-center py-12 card">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No {activeTab} activities
            </h3>
            <p className="text-gray-600">Check back later for updates</p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="card overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Activity
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Location
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {schedules.map((schedule, index) => (
                    <motion.tr
                      key={schedule.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {schedule.title}
                          </p>
                          <p className="text-sm text-gray-600 line-clamp-1">
                            {schedule.description}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2 text-sm text-gray-700">
                          <Calendar className="w-4 h-4 text-blue-600" />
                          <span>
                            {format(
                              new Date(schedule.activityDate),
                              "MMM dd, yyyy"
                            )}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {schedule.location ? (
                          <div className="flex items-center space-x-2 text-sm text-gray-700">
                            <MapPin className="w-4 h-4 text-blue-600" />
                            <span>{schedule.location}</span>
                          </div>
                        ) : (
                          <span className="text-sm text-gray-400">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            schedule.status === "COMPLETED"
                              ? "bg-green-100 text-green-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {schedule.status}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
