import { useNavigate } from "react-router-dom"
import { logoutUser } from "../services/userServices";

const Logout = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logoutUser();
    navigate('/login');
  }

  return (
    <button className="btn btn-danger fw-bold box-shadow" onClick={handleLogout}><i class="bi bi-power"></i> Logout</button>
  )
}

export default Logout