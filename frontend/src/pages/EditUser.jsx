import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { editUser, showUser } from '../services/userServices';
import { getStoredUser } from '../utils/auth';

const EditUser = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  const userData = getStoredUser();
  const isAdmin = userData?.isAdmin;


  const navigate = useNavigate();

  useEffect(()=>{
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
    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await editUser(id, user);
      if(isAdmin)
        navigate('/users');
      else
        navigate('/profile');

    } catch (err) {
      setError(err.response?.data?.message || 'Error in updation');
    }

  };

  return (
    <main className='container mt-4 mb-5 w-50 rounded shadow p-3'>
      {error && <p>Error:{error}</p>}
      {user ? (
        <form onSubmit={handleSubmit}>
          <h4 className='text-center'>Edit User</h4>

          <div className='mb-3'>
            <label htmlFor="name" className='form-label fw-bold'>Name:</label>
            <input type='text' value={user.name} onChange={handleChange} name="name" id="name" className='form-control'/>  
          </div>

          <div className='mb-3'>
            <label htmlFor="username" className='form-label fw-bold'>Username:</label>
            <input type='text' value={user.username} onChange={handleChange} name="username" id="username" className='form-control'/>
          </div>

          <div className='mb-3'>
            <label htmlFor="phone" className='form-label fw-bold'>Phone:</label>
            <input type='text' value={user.phone} onChange={handleChange} name="phone" maxLength={10} id="phone" className='form-control'
             onInput={(e)=>e.target.value=e.target.value.replace(/\D/g, '')}
            />
          </div>
          
          <div className='mb-3'>
            <label htmlFor="age" className='form-label fw-bold'>Name:</label>
            <input type='number' value={user.age} onChange={handleChange} name="age" id='age' className='form-control'/>
          </div>

          <div className='text-center'>
            <button type='submit' className='btn btn-primary fw-bold w-100'>Update</button>
          </div>

        </form>
        ) : (
          <p>Loading... user</p>
        )
      }
    </main>
  )
}

export default EditUser