import { Navigate } from "react-router-dom";
import { is_logged_in } from "../../services/auth_service";

// Protects pages that require a logged-in user.
function ProtectedRoute({ children }) {
    if (!is_logged_in()) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default ProtectedRoute;
