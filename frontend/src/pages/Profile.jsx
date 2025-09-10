import { useEffect, useState } from "react";
import { deleteUser, showUser } from "../services/userServices";
import { toDate } from "../utils/toDate";
import { getStoredUser } from "../utils/auth";
import { Link, useNavigate } from "react-router-dom";
import { passwordChange } from "../services/passwordChange";
import DeleteUser from "../components/DeleteUser";

const Profile = () => {
  const data = getStoredUser();
  const id = data.id;

  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [errorPasswordChange, setErrorPasswordChange] = useState(null);

  const [showPassword, setShowPassword] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [errorDelete, setErrorDelete] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await showUser(id);
        setUser(data);
      } catch (err) {
        setError(err.response?.data?.error || "Server Error");
      }
    }
  
    fetchUser();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {
      setErrorPasswordChange("Passwords not matching");
      return;
    }

    try {
      await passwordChange(formData);
      navigate('/login');
    } catch (errorPassword) {
      setErrorPasswordChange(errorPassword?.response?.data?.message || errorPassword.message)
    }
  }

  const togglePassword = (field) => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  const handleDelete = async () => {
    if(!window.confirm('Are you sure want to delete this account?'))
      return;
    try{
      await deleteUser(id);
      alert('Account removed.');
      navigate('/login');
    } catch(errDelete){
      serErrorDelete(errDelete?.message);
    }
  };

  return (
    <main className="container-fluid">
      <section className='container mt-4 mb-4 w-50 rounded shadow p-3'>
        <h3 className="text-center">User Profile</h3>
        {error && <p>Error:{error}</p>}
        {user ? (
          <>
            <table className="table table-striped table-hover mt-2">
              <tbody>
                <tr><th>Name</th><td>{ user.name }</td></tr>
                <tr><th>Username</th><td>{ user.username }</td></tr>
                <tr><th>Phone</th><td>{ user.phone }</td></tr>
                <tr><th>Age</th><td>{ user.age }</td></tr>
                <tr><th>Created At</th><td>{ toDate(user.createdAt) }</td></tr>
              </tbody>
            </table>
            <div className="text-center"><Link className="btn btn-primary fw-bold w-100" to={`/editUser/${id}`}>Edit</Link></div>
          </>
          ): (
            <p>Loading... user</p>
          )
        }
      </section>

      <section className='container mt-2 mb-2 w-50 rounded shadow p-3'>
        {errorPasswordChange && <p className="text-danger text-center">Error:{errorPasswordChange}</p>}
        <form onSubmit={handlePasswordSubmit}>
          <div className="mb-3 d-flex gap-1 position-relative">
            <label htmlFor="oldPassword" className="form-label fw-bold w-25">Old Password</label>
            <input 
              type={showPassword.oldPassword ? 'text' : 'password'}
              name="oldPassword" id="oldPassword" required className="form-control w-75"
              value={formData.oldPassword} onChange={handleChange} />
            <i class={`bi ${showPassword.oldPassword ? "bi-eye-slash-fill" : "bi-eye-fill"} absolute`} onClick={() => togglePassword("oldPassword")}></i>
          </div>

          <div className="mb-3 d-flex gap-1 position-relative">
            <label htmlFor="newPassword" className="form-label fw-bold w-25">New Password</label>
            <input
              type={showPassword.newPassword ? 'text' : 'password'}
              name="newPassword" id="newPassword" required className="form-control w-75" 
              value={formData.newPassword} onChange={handleChange} />
            <i class={`bi ${showPassword.newPassword ? "bi-eye-slash-fill" : "bi-eye-fill"} absolute`} onClick={() => togglePassword("newPassword")}></i>
          </div>
          
          <div className="mb-3 d-flex gap-1 position-relative">
            <label htmlFor="confirmPassword" className="form-label fw-bold w-25">Confirm Password</label>
            <input
              type={showPassword.confirmPassword ? 'text' : 'password'}
              name="confirmPassword" id="confirmPassword" required className="form-control w-75" value={formData.confirmPassword}
              onChange={handleChange} />
            <i class={`bi ${showPassword.confirmPassword ? "bi-eye-slash-fill" : "bi-eye-fill"} absolute`} onClick={() => togglePassword("confirmPassword")}></i>
          </div>

          <div className="text-end">
            <button type="submit" className="btn btn-primary fw-bold">Change Password</button>
          </div>
        </form>
      </section>
      
      <section className='container mt-2 mb-5 w-50 rounded shadow p-3 text-end'>
        {errorPasswordChange && <p className="text-danger text-center">Error:{errorPasswordChange}</p>}
        <button className="btn btn-danger fw-bold" onClick={handleDelete}>Delete Account</button>
      </section>
    </main>
  )
}

export default Profile