import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./Login";
import StudentForm from "./StudentForm";
import StudentStatus from "./StudentStatus";
import AdminLogin from "./AdminLogin";
import AdminDashboard from "./AdminDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Student Login */}
        <Route
          path="/"
          element={<Login />}
        />

        {/* Student Form */}
        <Route
          path="/student"
          element={<StudentForm />}
        />

        {/* Student Status */}
        <Route
          path="/status"
          element={<StudentStatus />}
        />

        {/* Admin Login */}
        <Route
          path="/admin-login"
          element={<AdminLogin />}
        />

        <Route
  path="/admin"
  element={
    localStorage.getItem("admin") === "true"
      ? <AdminDashboard />
      : <Navigate to="/admin-login" />
  }
/>
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;