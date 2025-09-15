import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ session, requireRole, children }) {
  const location = useLocation();
  if (!session) return <Navigate to="/login/employee" replace state={{ from: location }} />;
  if (requireRole && session.role !== requireRole) {
    const target = requireRole === "ADMIN" ? "/login/admin" : "/login/employee";
    return <Navigate to={target} replace />;
  }
  return children;
}
