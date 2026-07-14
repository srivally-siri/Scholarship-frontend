import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

// Student Pages
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import Dashboard from "./pages/Dashboard/Dashboard";
import Scholarships from "./pages/Scholarships/Scholarships";
import ScholarshipDetails from "./pages/ScholarshipDetails/ScholarshipDetails";
import Eligibility from "./pages/Eligibility/Eligibility";
import SavedScholarships from "./pages/SavedScholarships/SavedScholarships";
import Applications from "./pages/Applications/Applications";
import Profile from "./pages/Profile/Profile";
import AIChat from "./pages/AIChat/AIChat";

// Admin Pages
import AdminDashboard from "./pages/Admin/AdminDashboard";
import Students from "./pages/Admin/Students";
import AdminScholarships from "./pages/Admin/Scholarships";
import AdminApplications from "./pages/Admin/Applications";

// Not Found Page
import NotFound from "./pages/NotFound/NotFound";

function App() {
  return (
    <Routes>

      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Student Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route path="/scholarships" element={<Scholarships />} />

      <Route
        path="/scholarships/:id"
        element={<ScholarshipDetails />}
      />

      <Route
        path="/eligibility"
        element={<Eligibility />}
      />

      <Route
        path="/saved"
        element={
          <ProtectedRoute>
            <SavedScholarships />
          </ProtectedRoute>
        }
      />

      <Route
        path="/applications"
        element={
          <ProtectedRoute>
            <Applications />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/chat"
        element={
          <ProtectedRoute>
            <AIChat />
          </ProtectedRoute>
        }
      />

      {/* Admin Routes (temporarily public) */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/students" element={<Students />} />
      <Route
        path="/admin/scholarships"
        element={<AdminScholarships />}
      />
      <Route
        path="/admin/applications"
        element={<AdminApplications />}
      />

      {/* 404 Route */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default App;