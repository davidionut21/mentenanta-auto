import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./useAuth.js";

export default function ProtectedRoute() {
    const { user, verificare } = useAuth();
    const location = useLocation();

    if (verificare) {
        return (
            <p className="info" data-testid="loading">
                Se verifică sesiunea...
            </p>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace state={{ from: location }} />;
    }

    return <Outlet />;
}
