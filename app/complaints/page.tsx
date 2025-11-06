"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { MessageSquare, Plus, CheckCircle, Clock } from "lucide-react";
import { format } from "date-fns";
import { complaintsApi } from "../lib/api";
import { Complaint } from "../types";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import ProtectedRoute from "../components/ProtectedRoute";
import { useAuthStore } from "../store/authStore";

export default function ComplaintsPage() {
  return (
    <ProtectedRoute>
      <ComplaintsContent />
    </ProtectedRoute>
  );
}

function ComplaintsContent() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(
    null
  );

  useEffect(() => {
    // Redirect admins to admin complaints page
    if (user?.role === "ADMIN") {
      router.push("/admin/complaints");
      return;
    }
    fetchComplaints();
  }, [user, router]);

  const fetchComplaints = async () => {
    setIsLoading(true);
    try {
      const response = await complaintsApi.getMyComplaints();
      setComplaints(response.data.data.complaints);
    } catch (error) {
      toast.error("Failed to fetch complaints");
    } finally {
      setIsLoading(false);
    }
  };

  // Don't render anything for admins as they'll be redirected
  if (user?.role === "ADMIN") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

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
              My Complaints
            </h1>
            <p className="text-gray-600">
              Track your submitted complaints and responses
            </p>
          </div>

          <Link href="/complaints/create">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>New Complaint</span>
            </motion.button>
          </Link>
        </motion.div>

        {/* Complaints List */}
        {isLoading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="h-24"></div>
              </div>
            ))}
          </div>
        ) : complaints.length === 0 ? (
          <div className="text-center py-12 card">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No complaints yet
            </h3>
            <p className="text-gray-600 mb-6">
              Submit your first complaint to get started
            </p>
            <Link href="/complaints/create">
              <button className="btn-primary">Submit Complaint</button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {complaints.map((complaint, index) => (
              <motion.div
                key={complaint.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card hover:shadow-lg transition-all cursor-pointer"
                onClick={() => setSelectedComplaint(complaint)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">
                        {complaint.subject}
                      </h3>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          complaint.status === "RESOLVED"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {complaint.status === "RESOLVED" ? (
                          <div className="flex items-center space-x-1">
                            <CheckCircle className="w-3 h-3" />
                            <span>Resolved</span>
                          </div>
                        ) : (
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>Pending</span>
                          </div>
                        )}
                      </span>
                    </div>

                    <p className="text-gray-700 mb-3 line-clamp-2">
                      {complaint.message}
                    </p>

                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>
                        {format(new Date(complaint.createdAt), "MMM dd, yyyy")}
                      </span>
                      <span>•</span>
                      <span>
                        {complaint.replies.length}{" "}
                        {complaint.replies.length === 1 ? "reply" : "replies"}
                      </span>
                    </div>
                  </div>

                  <MessageSquare className="w-6 h-6 text-gray-400" />
                </div>

                {/* Show latest reply if exists */}
                {complaint.replies.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="bg-blue-50 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-medium">
                            {
                              complaint.replies[complaint.replies.length - 1]
                                .repliedBy.firstName[0]
                            }
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {
                              complaint.replies[complaint.replies.length - 1]
                                .repliedBy.firstName
                            }{" "}
                            {
                              complaint.replies[complaint.replies.length - 1]
                                .repliedBy.lastName
                            }
                          </p>
                          <p className="text-xs text-gray-500">
                            {format(
                              new Date(
                                complaint.replies[
                                  complaint.replies.length - 1
                                ].createdAt
                              ),
                              "MMM dd, yyyy · hh:mm a"
                            )}
                          </p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700">
                        {
                          complaint.replies[complaint.replies.length - 1]
                            .message
                        }
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {/* Complaint Detail Modal */}
        {selectedComplaint && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedComplaint(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {selectedComplaint.subject}
                  </h2>
                  <button
                    onClick={() => setSelectedComplaint(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>

                <div className="mb-6">
                  <p className="text-gray-700">{selectedComplaint.message}</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Submitted on{" "}
                    {format(
                      new Date(selectedComplaint.createdAt),
                      "MMMM dd, yyyy"
                    )}
                  </p>
                </div>

                {/* Replies */}
                {selectedComplaint.replies.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-900">Responses</h3>
                    {selectedComplaint.replies.map((reply) => (
                      <div key={reply.id} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-medium">
                              {reply.repliedBy.firstName[0]}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {reply.repliedBy.firstName}{" "}
                              {reply.repliedBy.lastName}
                            </p>
                            <p className="text-xs text-gray-500">
                              {format(
                                new Date(reply.createdAt),
                                "MMM dd, yyyy · hh:mm a"
                              )}
                            </p>
                          </div>
                        </div>
                        <p className="text-gray-700">{reply.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
