# 🎓 Alumni Management System - Frontend

A modern, responsive frontend application for the Alumni Management System built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## ✨ Features

- 🔐 **Authentication**: Complete login and registration system
- 👥 **Alumni Directory**: Search and filter alumni by department, graduation year
- 📅 **Events Management**: View upcoming events with beautiful cards
- 📢 **Announcements**: Stay updated with latest news
- 👤 **Profile Management**: Update personal, academic, and professional information
- 🎨 **Admin Dashboard**: Statistics and quick actions for administrators
- 📱 **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- ✨ **Smooth Animations**: Framer Motion for delightful user experience

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- Backend API running on http://localhost:5000

### Installation

1. **Create Next.js App** (if you haven't already):
```bash
npx create-next-app@latest alumni-frontend
# Choose the following options:
# ✅ TypeScript
# ✅ ESLint
# ✅ Tailwind CSS
# ✅ App Router
# ❌ src/ directory
# ✅ Import alias (@/*)
```

2. **Navigate to project**:
```bash
cd alumni-frontend
```

3. **Install additional dependencies**:
```bash
npm install axios framer-motion react-hook-form zustand date-fns react-toastify lucide-react
```

4. **Create `.env.local` file**:
```bash
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

5. **Copy all the provided files** to their respective locations:
```
app/
├── globals.css
├── layout.tsx
├── page.tsx
├── login/
│   └── page.tsx
├── register/
│   └── page.tsx
├── alumni/
│   └── page.tsx
├── events/
│   └── page.tsx
├── announcements/
│   └── page.tsx
├── profile/
│   └── page.tsx
└── admin/
    └── page.tsx

components/
├── Navbar.tsx
├── ProtectedRoute.tsx
└── ToastProvider.tsx

lib/
└── api.ts

store/
└── authStore.ts

types/
└── index.ts
```

6. **Start the development server**:
```bash
npm run dev
```

7. **Open your browser**:
```
http://localhost:3000
```

## 📁 Project Structure

```
alumni-frontend/
├── app/                    # Next.js 14 App Router
│   ├── globals.css         # Global styles with Tailwind
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page
│   ├── login/              # Login page
│   ├── register/           # Registration page
│   ├── alumni/             # Alumni directory
│   ├── events/             # Events listing
│   ├── announcements/      # Announcements feed
│   ├── profile/            # User profile
│   └── admin/              # Admin dashboard
├── components/             # Reusable components
│   ├── Navbar.tsx          # Navigation bar
│   ├── ProtectedRoute.tsx  # Route protection HOC
│   └── ToastProvider.tsx   # Toast notifications
├── lib/                    # Utilities and configs
│   └── api.ts              # API client (Axios)
├── store/                  # State management
│   └── authStore.ts        # Auth state (Zustand)
├── types/                  # TypeScript types
│   └── index.ts            # Type definitions
├── .env.local              # Environment variables
└── next.config.js          # Next.js configuration
```

## 🎨 Pages Overview

### 1. Landing Page (`/`)
- Hero section with call-to-action
- Feature highlights
- Statistics display
- Links to login/register

### 2. Login Page (`/login`)
- Email and password authentication
- Form validation
- Auto-redirect after successful login

### 3. Register Page (`/register`)
- Comprehensive registration form
- Academic and personal information
- Password validation
- Auto-login after registration

### 4. Alumni Directory (`/alumni`)
- Grid view of all alumni
- Search by name/email
- Filter by department and graduation year
- Pagination support
- View alumni profiles

### 5. Events Page (`/events`)
- List of all events
- Filter: Upcoming vs All events
- Event details with date, location
- Admin: Create, edit, delete events

### 6. Announcements Page (`/announcements`)
- Feed-style announcements
- Author information
- Images support
- Admin: Create, edit, delete announcements

### 7. Profile Page (`/profile`)
- View and edit personal information
- Upload profile picture
- Update academic details
- Professional information (job, company)
- LinkedIn integration

### 8. Admin Dashboard (`/admin`)
- Statistics overview
- Alumni by department chart
- Alumni by graduation year
- Quick action buttons

## 🔐 Authentication Flow

1. User logs in/registers → receives JWT token
2. Token stored in localStorage
3. Zustand store manages auth state
4. ProtectedRoute component guards private pages
5. API client automatically includes token in requests
6. Auto-redirect to login if token expires

## 🎯 Key Features Explained

### State Management (Zustand)
```typescript
// Global auth state
const { user, isAuthenticated, setAuth, logout } = useAuthStore();
```

### Protected Routes
```typescript
<ProtectedRoute>
  <YourComponent />
</ProtectedRoute>

// For admin-only pages
<ProtectedRoute requireAdmin>
  <AdminComponent />
</ProtectedRoute>
```

### API Calls
```typescript
// Login
const response = await authApi.login({ email, password });

// Get alumni
const response = await usersApi.getAllAlumni({ 
  department: 'Computer Science',
  graduationYear: 2020 
});

// Update profile
const formData = new FormData();
formData.append('firstName', 'John');
formData.append('profileImage', imageFile);
const response = await usersApi.updateProfile(formData);
```

### Animations (Framer Motion)
```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  whileHover={{ scale: 1.05 }}
>
  Content
</motion.div>
```

## 🎨 Styling

### Tailwind CSS Classes
Custom utility classes defined in `globals.css`:
- `.btn-primary` - Primary button style
- `.btn-secondary` - Secondary button style
- `.input-field` - Input field style
- `.card` - Card container style

### Responsive Design
All pages are fully responsive:
- Mobile: Single column layout
- Tablet: 2-column grid
- Desktop: 3-4 column grid

## 🔧 Configuration

### Environment Variables
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Next.js Config
- Image optimization for Cloudinary
- API URL configuration

## 🧪 Testing the Application

1. **Start Backend**:
```bash
cd alumni-backend
npm run dev
```

2. **Start Frontend**:
```bash
cd alumni-frontend
npm run dev
```

3. **Test Flow**:
   - Visit http://localhost:3000
   - Click "Get Started" or "Sign In"
   - Register a new account
   - Browse alumni directory
   - View events and announcements
   - Update your profile
   - (If admin) Access admin dashboard

## 📱 Mobile Experience

- Hamburger menu on mobile
- Touch-friendly buttons
- Optimized images
- Responsive grid layouts
- Mobile-first design approach

## 🎨 Customization

### Colors
Edit Tailwind colors in `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    500: '#0ea5e9',  // Your brand color
  }
}
```

### Animations
Adjust animations in components:
```typescript
transition={{ duration: 0.5, delay: 0.2 }}
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
vercel deploy
```

### Environment Variables on Vercel
Add `NEXT_PUBLIC_API_URL` in Vercel dashboard

## 🐛 Common Issues

### Issue: "Network Error"
- **Solution**: Ensure backend is running on port 5000
- Check CORS settings in backend

### Issue: "Token expired"
- **Solution**: Login again to get new token
- Tokens expire after 7 days by default

### Issue: Images not loading
- **Solution**: Check Cloudinary configuration in backend
- Verify image URLs in network tab

### Issue: "Unauthorized" errors
- **Solution**: Clear localStorage and login again
- Check if token is being sent in requests

## 📚 Tech Stack Details

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Smooth animations
- **Axios**: HTTP client
- **Zustand**: State management
- **React Hook Form**: Form validation
- **React Toastify**: Toast notifications
- **date-fns**: Date formatting
- **Lucide React**: Icon library

## 🔜 Future Enhancements

- [ ] Real-time notifications
- [ ] Alumni messaging system
- [ ] Advanced search with filters
- [ ] Event RSVP functionality
- [ ] Photo gallery
- [ ] Job board
- [ ] Dark mode
- [ ] Email notifications
- [ ] Social media integration

## 📄 License

MIT

---

**Built with ❤️ for connecting alumni worldwide**