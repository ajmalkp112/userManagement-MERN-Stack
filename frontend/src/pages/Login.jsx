import { useState } from "react";
import {loginUser} from "../services/userServices";
import {useNavigate} from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await loginUser({ username, password });
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      setUsername('');
      setPassword('');
      setError("Login Failed : " + (err.response?.data?.message));
    }
  }

  return (
    <main className="container mt-5">
      <form onSubmit={handleSubmit} className="shadow rounded p-4 w-50 m-auto">
        <h1 className="text-center">Login</h1>

        <div className="mb-4">
          <label htmlFor="username" className="form-label fw-bold">Username</label>
          <input type="text" id="username" name="username" className="form-control" required
            value={username}
            onChange={(e)=>{setUsername(e.target.value)}}
          />
        </div>

        <div className="mb-4">
          <label htmlFor="username" className="form-label fw-bold">Password</label>
          <input type="password" id="password" name="password" className="form-control" required
            value={password}
            onChange={(e)=>{setPassword(e.target.value)}}
          />
        </div>

        {error && <p className="bg-danger w-100 text-light rounded p-2">{error}</p>}

        <button type="submit" className="btn btn-primary w-100 mb-4 fw-bold">Login</button>
      </form>
    </main>
  )
}

export default Login