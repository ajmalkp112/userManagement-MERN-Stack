import { Link, useLocation } from "react-router-dom"
import Logout from "./Logout"
import { getStoredUser } from "../utils/auth";

const Navbar = () => {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";
  const isRegisterPage = location.pathname === "/register";
  const isUsersPage = location.pathname === "/users";
  const isProfilePage = location.pathname === "/profile";
  const isUnAuthorized = location.pathname === "/unauthorized";
  const isEditUserPage = location.pathname.startsWith("/editUser/");

  const user = getStoredUser();

  const isAdmin = user?.isAdmin || false;

  return (
    <header className="container-fluid p-3 shadow">
      <nav className="container navbar navbar-expand justify-content-between">
        <div className="navbar-brand fw-bold fs-5"> MERNSTACK APP - USER CRUD </div>
        <div className="d-flex gap-3">
          {(isUsersPage || isProfilePage || isUnAuthorized || isEditUserPage) &&
            <Link className="btn btn-success fw-bold box-shadow" to="/dashboard"><i className="bi bi-house-fill"></i> Home</Link>
          }

          {(isAdmin && !isUsersPage && !isLoginPage && !isRegisterPage) && (
            <Link to="/users" className="btn btn-primary fw-bold box-shadow"> <i className="bi bi-people-fill"></i> View Users </Link>
          )}
          {isLoginPage && <Link className="btn btn-success fw-bold box-shadow" to="/register"><i className="bi bi-person-plus-fill"></i> Register</Link>}
          {isRegisterPage && <Link className="btn btn-primary fw-bold box-shadow" to="/login"><i className="bi bi-box-arrow-in-right"></i> Login</Link>} 
          {(!isRegisterPage && !isLoginPage) && 
            <>
              {!isProfilePage &&
                <Link className="btn btn-info fw-bold box-shadow" to={`/profile`}><i className="bi bi-person-fill"></i> Profile</Link>
              }
              <Logout/>
            </>
          }
        </div>
      </nav>
    </header>
  )
}

export default Navbar