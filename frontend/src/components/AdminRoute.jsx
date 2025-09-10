import { Navigate } from "react-router-dom";
import { getStoredUser } from "../utils/auth";

const AdminRoute = ({ children }) => {
  const user = getStoredUser();
  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.isAdmin) {
    return children;
  } else {
    return <Navigate to="/unauthorized" />;
  }
}

export default AdminRoute;