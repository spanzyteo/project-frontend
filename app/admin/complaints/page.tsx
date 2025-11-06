/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MessageSquare, CheckCircle, Clock, Send } from "lucide-react";
import { format } from "date-fns";
import { complaintsApi } from "../../lib/api";
import { Complaint } from "../../types";
import { toast } from "react-toastify";
import Navbar from "../../components/Navbar";
import ProtectedRoute from "../../components/ProtectedRoute";

export default function AdminComplaintsPage() {
  return (
    <ProtectedRoute requireAdmin>
      <AdminComplaintsContent />
    </ProtectedRoute>
  );
}

function AdminComplaintsContent() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(
    null
  );
  const [replyMessage, setReplyMessage] = useState("");
  const [isReplying, setIsReplying] = useState(false);
  const [filterStatus, setFilterStatus] = useState<
    "ALL" | "PENDING" | "RESOLVED"
  >("ALL");

  useEffect(() => {
    fetchComplaints();
  }, [filterStatus]);

  const fetchComplaints = async () => {
    setIsLoading(true);
    try {
      const params = filterStatus !== "ALL" ? { status: filterStatus } : {};
      const response = await complaintsApi.getAllComplaints(params);
      setComplaints(response.data.data.complaints);
    } catch (error) {
      toast.error("Failed to fetch complaints");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReply = async (complaintId: string) => {
    if (!replyMessage.trim()) {
      toast.error("Please enter a reply message");
      return;
    }

    setIsReplying(true);
    try {
      await complaintsApi.replyToComplaint(complaintId, replyMessage);
      toast.success("Reply sent successfully!");
      setReplyMessage("");
      fetchComplaints();

      // Refresh selected complaint
      if (selectedComplaint) {
        const response = await complaintsApi.getComplaintById(complaintId);
        setSelectedComplaint(response.data.data.complaint);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to send reply");
    } finally {
      setIsReplying(false);
    }
  };

  const handleStatusChange = async (complaintId: string, status: string) => {
    try {
      await complaintsApi.updateComplaintStatus(complaintId, status);
      toast.success("Status updated successfully!");
      fetchComplaints();

      if (selectedComplaint && selectedComplaint.id === complaintId) {
        setSelectedComplaint({ ...selectedComplaint, status: status as any });
      }
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const filteredComplaints = complaints;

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
            Manage Complaints
          </h1>
          <p className="text-gray-600">
            Review and respond to alumni complaints
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="inline-flex rounded-lg bg-white border border-gray-200 p-1">
            <button
              onClick={() => setFilterStatus("ALL")}
              className={`px-6 py-2 rounded-md transition-colors ${
                filterStatus === "ALL"
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              All Complaints
            </button>
            <button
              onClick={() => setFilterStatus("PENDING")}
              className={`px-6 py-2 rounded-md transition-colors ${
                filterStatus === "PENDING"
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setFilterStatus("RESOLVED")}
              className={`px-6 py-2 rounded-md transition-colors ${
                filterStatus === "RESOLVED"
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Resolved
            </button>
          </div>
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
        ) : filteredComplaints.length === 0 ? (
          <div className="text-center py-12 card">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No complaints found
            </h3>
            <p className="text-gray-600">
              There are no {filterStatus.toLowerCase()} complaints
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredComplaints.map((complaint, index) => (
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
                        From: {complaint.createdBy.firstName}{" "}
                        {complaint.createdBy.lastName}
                      </span>
                      <span>•</span>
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
              </motion.div>
            ))}
          </div>
        )}

        {/* Complaint Detail Modal */}
        {selectedComplaint && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            onClick={() => {
              setSelectedComplaint(null);
              setReplyMessage("");
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      {selectedComplaint.subject}
                    </h2>
                    <p className="text-sm text-gray-600">
                      From: {selectedComplaint.createdBy.firstName}{" "}
                      {selectedComplaint.createdBy.lastName} (
                      {selectedComplaint.createdBy.email})
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedComplaint(null);
                      setReplyMessage("");
                    }}
                    className="text-gray-400 hover:text-gray-600 text-2xl"
                  >
                    ✕
                  </button>
                </div>

                {/* Status Badge & Actions */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b">
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-medium ${
                      selectedComplaint.status === "RESOLVED"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {selectedComplaint.status}
                  </span>

                  <select
                    value={selectedComplaint.status}
                    onChange={(e) =>
                      handleStatusChange(selectedComplaint.id, e.target.value)
                    }
                    className="input-field w-auto"
                  >
                    <option value="PENDING">Mark as Pending</option>
                    <option value="RESOLVED">Mark as Resolved</option>
                  </select>
                </div>

                {/* Original Message */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Complaint Details
                  </h3>
                  <p className="text-gray-700 bg-gray-50 rounded-lg p-4">
                    {selectedComplaint.message}
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    Submitted on{" "}
                    {format(
                      new Date(selectedComplaint.createdAt),
                      "MMMM dd, yyyy · hh:mm a"
                    )}
                  </p>
                </div>

                {/* Replies */}
                {selectedComplaint.replies.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-900 mb-3">
                      Conversation
                    </h3>
                    <div className="space-y-3">
                      {selectedComplaint.replies.map((reply) => (
                        <div
                          key={reply.id}
                          className="bg-blue-50 rounded-lg p-4"
                        >
                          <div className="flex items-center space-x-2 mb-2">
                            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                              <span className="text-white text-xs font-medium">
                                {reply.repliedBy.firstName[0]}
                              </span>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900">
                                {reply.repliedBy.firstName}{" "}
                                {reply.repliedBy.lastName} (Admin)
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
                  </div>
                )}

                {/* Reply Form */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">
                    Send Reply
                  </h3>
                  <textarea
                    value={replyMessage}
                    onChange={(e) => setReplyMessage(e.target.value)}
                    rows={4}
                    className="input-field mb-3"
                    placeholder="Type your response here..."
                  />
                  <div className="flex justify-end">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleReply(selectedComplaint.id)}
                      disabled={isReplying || !replyMessage.trim()}
                      className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isReplying ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Send Reply</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
