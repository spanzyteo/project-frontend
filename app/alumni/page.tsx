/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Filter, MapPin, Briefcase, GraduationCap } from "lucide-react";
import { usersApi } from "../lib/api";
import { User } from "../types";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import ProtectedRoute from "../components/ProtectedRoute";

export default function AlumniPage() {
  return (
    <ProtectedRoute>
      <AlumniContent />
    </ProtectedRoute>
  );
}

function AlumniContent() {
  const [alumni, setAlumni] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchAlumni();
  }, [page, selectedDepartment, selectedYear, searchTerm]);

  const fetchAlumni = async () => {
    setIsLoading(true);
    try {
      const params: any = { page, limit: 12 };
      if (selectedDepartment) params.department = selectedDepartment;
      if (selectedYear) params.graduationYear = selectedYear;
      if (searchTerm) params.search = searchTerm;

      const response = await usersApi.getAllAlumni(params);
      setAlumni(response.data.data.alumni);
      setTotalPages(response.data.data.pagination.totalPages);
    } catch (error) {
      toast.error("Failed to fetch alumni");
    } finally {
      setIsLoading(false);
    }
  };

  const departments = [
    "Computer Science",
    "Engineering",
    "Business",
    "Medicine",
    "Law",
    "Arts",
  ];
  const years = Array.from(
    { length: 30 },
    (_, i) => new Date().getFullYear() - i
  );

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
            Alumni Directory
          </h1>
          <p className="text-gray-600">
            Connect with fellow graduates from your alma mater
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="card mb-8"
        >
          <div className="grid md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setPage(1);
                }}
                className="input-field pl-10"
              />
            </div>

            {/* Department Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={selectedDepartment}
                onChange={(e) => {
                  setSelectedDepartment(e.target.value);
                  setPage(1);
                }}
                className="input-field pl-10 appearance-none"
              >
                <option value="">All Departments</option>
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            {/* Year Filter */}
            <div className="relative">
              <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={selectedYear}
                onChange={(e) => {
                  setSelectedYear(e.target.value);
                  setPage(1);
                }}
                className="input-field pl-10 appearance-none"
              >
                <option value="">All Years</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Alumni Grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2 mx-auto"></div>
              </div>
            ))}
          </div>
        ) : alumni.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No alumni found
            </h3>
            <p className="text-gray-600">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {alumni.map((alumnus, index) => (
              <motion.div
                key={alumnus.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="card text-center cursor-pointer hover:shadow-lg transition-shadow"
              >
                {/* Profile Image */}
                {alumnus.profileImage ? (
                  <img
                    src={alumnus.profileImage}
                    alt={`${alumnus.firstName} ${alumnus.lastName}`}
                    className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-blue-100"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mx-auto mb-4 border-4 border-blue-100">
                    <span className="text-white text-2xl font-bold">
                      {alumnus.firstName[0]}
                      {alumnus.lastName[0]}
                    </span>
                  </div>
                )}

                {/* Name */}
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {alumnus.firstName} {alumnus.lastName}
                </h3>

                {/* Department & Year */}
                <div className="flex items-center justify-center space-x-2 text-sm text-gray-600 mb-3">
                  <GraduationCap className="w-4 h-4" />
                  <span>
                    {alumnus.department} &apos;
                    {alumnus.graduationYear.toString().slice(-2)}
                  </span>
                </div>

                {/* Current Job */}
                {alumnus.currentJob && (
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-600 mb-2">
                    <Briefcase className="w-4 h-4" />
                    <span className="truncate">{alumnus.currentJob}</span>
                  </div>
                )}

                {/* Location */}
                {alumnus.location && (
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{alumnus.location}</span>
                  </div>
                )}

                {/* Bio */}
                {alumnus.bio && (
                  <p className="text-sm text-gray-600 mt-3 line-clamp-2">
                    {alumnus.bio}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex justify-center space-x-2">
            <button
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
              className="px-4 py-2 rounded-lg bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`px-4 py-2 rounded-lg ${
                  page === i + 1
                    ? "bg-blue-600 text-white"
                    : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => setPage(page + 1)}
              disabled={page === totalPages}
              className="px-4 py-2 rounded-lg bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
