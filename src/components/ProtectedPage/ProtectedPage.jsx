import { getAuth } from "../../context/getAuth";
import { Navigate } from "react-router";

function ProtectedPage({ children }) {
	// Grabbing the authentication state from AuthContext.jsx
	const auth = getAuth();
	const isAuthenticated = auth.isAuthenticated;

	if (!isAuthenticated) {
		return <Navigate to="/" replace />;
	}
	console.log(isAuthenticated);

	return children;
}

export default ProtectedPage;
