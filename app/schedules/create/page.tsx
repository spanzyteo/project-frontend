/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, MapPin, FileText, ArrowLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { schedulesApi } from "../../lib/api";
import Navbar from "../../components/Navbar";
import ProtectedRoute from "../../components/ProtectedRoute";

interface ScheduleForm {
  title: string;
  description: string;
  activityDate: string;
  location?: string;
  status: "UPCOMING" | "COMPLETED";
}

export default function CreateSchedulePage() {
  return (
    <ProtectedRoute requireAdmin>
      <CreateScheduleContent />
    </ProtectedRoute>
  );
}

function CreateScheduleContent() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ScheduleForm>({
    defaultValues: {
      status: "UPCOMING",
    },
  });

  const selectedStatus = watch("status");

  const onSubmit = async (data: ScheduleForm) => {
    setIsLoading(true);
    try {
      await schedulesApi.createSchedule(data);
      toast.success("Schedule added successfully!");
      router.push("/schedules");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to create schedule");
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
            href="/schedules"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Schedules
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Add Service Schedule
          </h1>
          <p className="text-gray-600">Create a new activity schedule</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Activity Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Activity Title *
              </label>
              <div className="relative">
                <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  {...register("title", {
                    required: "Title is required",
                    minLength: {
                      value: 3,
                      message: "Title must be at least 3 characters",
                    },
                    maxLength: {
                      value: 200,
                      message: "Title must be less than 200 characters",
                    },
                  })}
                  className="input-field pl-10"
                  placeholder="e.g., Community Cleanup Drive"
                />
              </div>
              {errors.title && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.title.message}
                </p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                {...register("description", {
                  required: "Description is required",
                  minLength: {
                    value: 10,
                    message: "Description must be at least 10 characters",
                  },
                })}
                rows={5}
                className="input-field"
                placeholder="Describe the activity in detail..."
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.description.message}
                </p>
              )}
            </div>

            {/* Activity Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Activity Date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  {...register("activityDate", {
                    required: "Activity date is required",
                  })}
                  type="datetime-local"
                  className="input-field pl-10"
                />
              </div>
              {errors.activityDate && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.activityDate.message}
                </p>
              )}
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location (Optional)
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  {...register("location")}
                  className="input-field pl-10"
                  placeholder="e.g., University Grounds, City Park"
                />
              </div>
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status *
              </label>
              <div className="grid grid-cols-2 gap-4">
                <label
                  className={`flex items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    selectedStatus === "UPCOMING"
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                >
                  <input
                    {...register("status")}
                    type="radio"
                    value="UPCOMING"
                    className="sr-only"
                  />
                  <div className="text-center">
                    <Calendar
                      className={`w-6 h-6 mx-auto mb-2 ${
                        selectedStatus === "UPCOMING"
                          ? "text-blue-600"
                          : "text-gray-600"
                      }`}
                    />
                    <span
                      className={`font-medium ${
                        selectedStatus === "UPCOMING"
                          ? "text-blue-600"
                          : "text-gray-900"
                      }`}
                    >
                      Upcoming
                    </span>
                    <p className="text-xs text-gray-500 mt-1">
                      Future activity
                    </p>
                  </div>
                </label>

                <label
                  className={`flex items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    selectedStatus === "COMPLETED"
                      ? "border-green-600 bg-green-50"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                >
                  <input
                    {...register("status")}
                    type="radio"
                    value="COMPLETED"
                    className="sr-only"
                  />
                  <div className="text-center">
                    <CheckCircle2
                      className={`w-6 h-6 mx-auto mb-2 ${
                        selectedStatus === "COMPLETED"
                          ? "text-green-600"
                          : "text-gray-600"
                      }`}
                    />
                    <span
                      className={`font-medium ${
                        selectedStatus === "COMPLETED"
                          ? "text-green-600"
                          : "text-gray-900"
                      }`}
                    >
                      Completed
                    </span>
                    <p className="text-xs text-gray-500 mt-1">Past activity</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-4 pt-6 border-t">
              <Link href="/schedules">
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
                className="btn-primary px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Creating...</span>
                  </div>
                ) : (
                  "Add Schedule"
                )}
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

// Import CheckCircle2 at the top
import { CheckCircle2 } from "lucide-react";
