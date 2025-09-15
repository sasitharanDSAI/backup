import { ToastContainer } from "react-toastify";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { useEffect, useState } from "react";
import PTOCalendar from "./pages/PTOCalendar";
import Login from "./pages/Login";
import AdminLayout from "./pages/AdminLayout";
import EmployeeList from "./pages/EmployeeList";
import EmployeeForm from "./pages/EmployeeForm";
import DepartmentList from "./pages/DepartmentList";
import Profile from "./pages/Profile";
import ForgotSimple from "./pages/ForgotSimple";
import ResetSimple from "./pages/ResetSimple";
import EmployeeBulk from "./pages/EmployeeBulk";
import AdminLogin from "./pages/AdminLogin";
import EmployeeLogin from "./pages/EmployeeLogin";
import EmployeeLayout from "./pages/EmployeeLayout";
import ProtectedRoute from "./components/ProtectedRoute"; // wrapper that enforces role
import LoginTabs from "./pages/LoginTabsOnly";
import LoginSelector from "./pages/LoginSelector";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";

export default function App() {
  const [session, setSession] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const s = localStorage.getItem("session");
    setSession(s ? JSON.parse(s) : null);
    setReady(true);
  }, []);

  const onLogin = (data) => {
    localStorage.setItem("session", JSON.stringify(data));
    setSession(data);
  };
  const onLogout = () => {
    localStorage.removeItem("session");
    setSession(null);
  };

  if (!ready) return null;

  const isAdmin = session?.role === "ADMIN";
  const theme = createTheme({
    palette: { mode: "light", primary: { main: "#1976d2" } },
    shape: { borderRadius: 10 },
  });

  return (
    <>
    <BrowserRouter>
      <Routes>
        {/* public login pages */}
        <Route path="/login/admin" element={<AdminLogin onLogin={onLogin} />} />
        <Route path="/login/employee" element={<EmployeeLogin onLogin={onLogin} />} />

        {/* neutral selector page that shows only the tabs */}
        <Route path="/login" element={<LoginTabs />} />

        {/* default landing for unauthenticated vs authenticated */}
     <Route
         path="/"
         element={
           session
             ? <Navigate to={session.role === "ADMIN" ? "/admin" : "/employee"} replace />
             : <LoginSelector />
         }
       />

        {/* admin area */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute session={session} requireRole="ADMIN">
              <AdminLayout onLogout={onLogout} />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="employees" replace />} />
          <Route path="employees" element={<EmployeeList />} />
          <Route path="employees/new" element={<EmployeeForm />} />
          <Route path="employees/:id/edit" element={<EmployeeForm />} />
          <Route path="employees/bulk" element={<EmployeeBulk />} />
          <Route path="departments" element={<DepartmentList />} />
        </Route>

        {/* employee area */}
        <Route
          path="/employee/*"
          element={
            <ProtectedRoute session={session} requireRole="EMPLOYEE">
              <EmployeeLayout onLogout={onLogout} />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="home" replace />} />
          <Route path="home" element={<Profile session={session} onLogout={onLogout} />} />
          <Route path="pto" element={<PTOCalendar />} />
        </Route>

        {/* forgot/reset and profile */}
        <Route path="/forgot-simple" element={<ForgotSimple />} />
        <Route path="/reset-password-simple" element={<ResetSimple />} />
        <Route
          path="/me"
          element={
            session
              ? <Profile session={session} onLogout={onLogout} />
              : <Navigate to="/login" replace />
          }
        />


        {/* catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
      <ToastContainer position="top-right" autoClose={1500} newestOnTop closeOnClick pauseOnHover={false} draggable={false} theme="light" />
    </>
  );
}
