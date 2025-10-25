"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, Plus } from "lucide-react";
import { format } from "date-fns";
import { eventsApi } from "../lib/api";
import { Event } from "../types";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import ProtectedRoute from "../components/ProtectedRoute";
import { useAuthStore } from "../store/authStore";
import Link from "next/link";

export default function EventsPage() {
  return (
    <ProtectedRoute>
      <EventsContent />
    </ProtectedRoute>
  );
}

function EventsContent() {
  const { user } = useAuthStore();
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showUpcoming, setShowUpcoming] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, [showUpcoming]);

  const fetchEvents = async () => {
    setIsLoading(true);
    try {
      const params = showUpcoming ? { upcoming: "true" } : {};
      const response = await eventsApi.getAllEvents(params);
      setEvents(response.data.data.events);
    } catch (error) {
      toast.error("Failed to fetch events");
    } finally {
      setIsLoading(false);
    }
  };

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
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Events</h1>
            <p className="text-gray-600">
              Stay updated on upcoming reunions and gatherings
            </p>
          </div>

          {user?.role === "ADMIN" && (
            <Link href="/events/create">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Create Event</span>
              </motion.button>
            </Link>
          )}
        </motion.div>

        {/* Toggle Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="inline-flex rounded-lg bg-white border border-gray-200 p-1">
            <button
              onClick={() => setShowUpcoming(true)}
              className={`px-6 py-2 rounded-md transition-colors ${
                showUpcoming
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Upcoming Events
            </button>
            <button
              onClick={() => setShowUpcoming(false)}
              className={`px-6 py-2 rounded-md transition-colors ${
                !showUpcoming
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              All Events
            </button>
          </div>
        </motion.div>

        {/* Events List */}
        {isLoading ? (
          <div className="space-y-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-12 card">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No events found
            </h3>
            <p className="text-gray-600">
              {showUpcoming
                ? "No upcoming events at the moment"
                : "No events available"}
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Event Image */}
                  <div className="md:col-span-1">
                    {event.imageUrl ? (
                      <img
                        src={event.imageUrl}
                        alt={event.title}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    ) : (
                      <div className="w-full h-48 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                        <Calendar className="w-16 h-16 text-white" />
                      </div>
                    )}
                  </div>

                  {/* Event Details */}
                  <div className="md:col-span-2">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">
                          {event.title}
                        </h2>
                        <p className="text-gray-600 text-sm">
                          Organized by {event.createdBy.firstName}{" "}
                          {event.createdBy.lastName}
                        </p>
                      </div>

                      {new Date(event.eventDate) > new Date() && (
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                          Upcoming
                        </span>
                      )}
                    </div>

                    <p className="text-gray-700 mb-4 line-clamp-2">
                      {event.description}
                    </p>

                    <div className="space-y-2">
                      <div className="flex items-center space-x-3 text-gray-600">
                        <Clock className="w-5 h-5 text-blue-600" />
                        <span>
                          {format(
                            new Date(event.eventDate),
                            "MMMM dd, yyyy • hh:mm a"
                          )}
                        </span>
                      </div>

                      {event.location && (
                        <div className="flex items-center space-x-3 text-gray-600">
                          <MapPin className="w-5 h-5 text-blue-600" />
                          <span>{event.location}</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex space-x-3">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn-primary"
                      >
                        View Details
                      </motion.button>

                      {user?.role === "ADMIN" && (
                        <>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="btn-secondary"
                          >
                            Edit
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                          >
                            Delete
                          </motion.button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
