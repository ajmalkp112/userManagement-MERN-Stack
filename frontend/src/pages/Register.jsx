import { useState } from "react"
import { registerUser } from "../services/userServices";
import { useNavigate } from "react-router-dom";

const Register = () => {
  // const [name, setName] = useState('');
  // const [username, setUsername] = useState('');
  // const [age, setAge] = useState('');
  // const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name:'',
    username:'',
    password:'',
    phone:'',
    age:''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(formData);
      alert('New User Registered');
      navigate('/login');
    } catch (err) {
      console.error('Registration Error:', err.response || err);
      setError(err.response?.data?.message || "Registration Failed");
    }
  }

  return (
    <main className="container mt-4 mb-5">
      <form className="container-fluid w-50 p-3 rounded-2 shadow" onSubmit={handleSubmit}>
        <h4 className="text-center">Registration Form</h4>
        
        {error && <p className="bg-danger w-100 text-light rounded p-2">{error}</p>}

        <div className="mb-3">
          <label htmlFor="name" className="form-label fw-bold">Name:</label>
          <input type="text" name="name" id="name" value={formData.name} className="form-control" required
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="username" className="form-label fw-bold">Username:</label>
          <input type="text" name="username" id="username" value={formData.username} className="form-control" required
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label fw-bold">Password:</label>
          <input type="password" name="password" id="password" value={formData.password} className="form-control" required
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="phone" className="form-label fw-bold">Phone:</label>
          <input type="text" name="phone" id="phone" value={formData.phone} className="form-control" maxLength={10} required
            onInput={(e)=>{e.target.value = e.target.value.replace(/\D/g, '');}}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="age" className="form-label fw-bold">Age:</label>
          <input type="number" name="age" id="age" value={formData.age} className="form-control" required
            onChange={handleChange}
          />
        </div>

        <div className="text-center">
          <button type="submit" className="btn btn-primary fw-bold">Register</button>
        </div>

      </form>
    </main>
  )
}

export default Register