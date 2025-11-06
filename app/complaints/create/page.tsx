/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { MessageSquare, ArrowLeft, AlertCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { complaintsApi } from "../../lib/api";
import Navbar from "../../components/Navbar";
import ProtectedRoute from "../../components/ProtectedRoute";

interface ComplaintForm {
  subject: string;
  message: string;
}

export default function CreateComplaintPage() {
  return (
    <ProtectedRoute>
      <CreateComplaintContent />
    </ProtectedRoute>
  );
}

function CreateComplaintContent() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ComplaintForm>();

  const onSubmit = async (data: ComplaintForm) => {
    setIsLoading(true);
    try {
      await complaintsApi.createComplaint(data);
      toast.success("Complaint submitted successfully!");
      router.push("/complaints");
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Failed to submit complaint"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link
            href="/complaints"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Complaints
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Submit a Complaint
          </h1>
          <p className="text-gray-600">
            Let us know about any issues or concerns
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1">
                    Important
                  </h4>
                  <p className="text-sm text-blue-800">
                    Your complaint will be reviewed by the admin team. You&apos;ll
                    receive a response within 24-48 hours. Please be as specific
                    as possible.
                  </p>
                </div>
              </div>
            </div>

            {/* Subject */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subject *
              </label>
              <input
                {...register("subject", {
                  required: "Subject is required",
                  minLength: {
                    value: 3,
                    message: "Subject must be at least 3 characters",
                  },
                  maxLength: {
                    value: 200,
                    message: "Subject must be less than 200 characters",
                  },
                })}
                className="input-field"
                placeholder="Brief description of your complaint"
              />
              {errors.subject && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.subject.message}
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Detailed Message *
              </label>
              <textarea
                {...register("message", {
                  required: "Message is required",
                  minLength: {
                    value: 10,
                    message: "Message must be at least 10 characters",
                  },
                })}
                rows={8}
                className="input-field"
                placeholder="Provide detailed information about your complaint..."
              />
              {errors.message && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-4 pt-6 border-t">
              <Link href="/complaints">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  className="btn-secondary px-6 py-3"
                >
                  Cancel
                </motion.button>
              </Link>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                className="btn-primary px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <MessageSquare className="w-5 h-5" />
                    <span>Submit Complaint</span>
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
