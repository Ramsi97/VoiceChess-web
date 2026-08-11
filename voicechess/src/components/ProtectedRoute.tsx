import { Navigate, useLocation } from "react-router-dom";
import type { ReactNode } from "react";

type ProtectedRouteProps = {
  children: ReactNode;
  /** Pass your real auth check here once the auth service is wired up */
  isAuthenticated?: boolean;
};

/**
 * Wrap any route that requires a logged-in user.
 * When the user is not authenticated they are sent to /login,
 * and the current path is stored in location.state.from so that
 * AuthPage can redirect them back after a successful sign-in.
 *
 * Usage in main.tsx:
 *   element: <ProtectedRoute><ProfilePage /></ProtectedRoute>
 */
const ProtectedRoute = ({
  children,
  isAuthenticated = false,
}: ProtectedRouteProps) => {
  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
