// ProtectedRoute.jsx
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ allowedRoles, children }) => {
  const { token, user } = useSelector((state) => state.auth || {});

  // Not logged in: Redirect to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Logged in, but user data hasn't loaded yet
  if (!user) {
    return <div>Loading user data...</div>; // You can replace this with a spinner component
  }

  // Extract role safely
  const userRole = user?.role || "guest";

  // Not authorized: Redirect to home or error page
  if (!allowedRoles.includes(userRole)) {
    return <Navigate to="/" replace />;
  }

  // Authorized: render children
  return children;
};

export default ProtectedRoute;
