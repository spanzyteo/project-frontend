/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  register: (data: any) => api.post("/auth/register", data),
  login: (data: any) => api.post("/auth/login", data),
  getProfile: () => api.get("/auth/profile"),
};

// Users API
export const usersApi = {
  getAllAlumni: (params?: any) => api.get("/users", { params }),
  getUserById: (id: string) => api.get(`/users/${id}`),
  updateProfile: (data: FormData) =>
    api.put("/users/profile", data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  deleteUser: (id: string) => api.delete(`/users/${id}`),
  getStatistics: () => api.get("/users/statistics"),
};

// Events API
export const eventsApi = {
  getAllEvents: (params?: any) => api.get("/events", { params }),
  getEventById: (id: string) => api.get(`/events/${id}`),
  createEvent: (data: FormData) =>
    api.post("/events", data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  updateEvent: (id: string, data: FormData) =>
    api.put(`/events/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  deleteEvent: (id: string) => api.delete(`/events/${id}`),
};

// Announcements API
export const announcementsApi = {
  getAllAnnouncements: (params?: any) => api.get("/announcements", { params }),
  getAnnouncementById: (id: string) => api.get(`/announcements/${id}`),
  createAnnouncement: (data: FormData) =>
    api.post("/announcements", data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  updateAnnouncement: (id: string, data: FormData) =>
    api.put(`/announcements/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  deleteAnnouncement: (id: string) => api.delete(`/announcements/${id}`),
};
