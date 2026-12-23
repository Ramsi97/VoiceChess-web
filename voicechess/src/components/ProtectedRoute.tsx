import { Navigate, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "../auth/useAuth";

/**
 * Wrap any route that requires a logged-in user.
 * Guests are sent to /login with the current path in location.state.from,
 * so AuthPage can send them back after a successful sign-in.
 */
const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { status } = useAuth();
  const location = useLocation();

  if (status === "loading") {
    return (
      <div className="chessboard-bg min-h-screen flex items-center justify-center">
        <span className="text-[#C9A84C] text-5xl animate-pulse drop-shadow-[0_0_24px_rgba(201,168,76,0.5)]">♞</span>
      </div>
    );
  }

  if (status === "guest") {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
