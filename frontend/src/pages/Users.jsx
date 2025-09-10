import { useEffect, useState } from "react";
import { showUsers } from "../services/userServices"
import { Link } from "react-router-dom"
import { toDate } from "../utils/toDate";
import DeleteUser from "../components/DeleteUser";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  useEffect(()=>{
    const fetchUsers = async () => {
      try {
        const data = await showUsers();
        setUsers(data); 
      } catch (err) {
        console.error(err);
        setError(err?.response?.data.message);
      }
    }
    fetchUsers();
  }, []);
  
  const handleDeleteSuccess = (id) => {
    setUsers((prev) => prev.filter((u) => u._id !== id));
  };

  let slno = 1;

  return (
    <main className="mt-5 container w-75 shadow rounded p-3">
      <h2 className="text-center mb-3">All Users</h2>
      {error && <p>{error}</p>}
      <table className="table table-striped table-hover m-auto">

        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Username</th>
            <th>Phone</th>
            <th>Age</th>
            <th>Created At</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{slno++}</td>
              <td>{user.name}</td>
              <td>{user.username}</td>
              <td>{user.phone}</td>
              <td>{user.age}</td>
              <td>{
                <span>{
                  toDate(user.createdAt)
                }</span>
              }</td>
              <td>
                <Link to={`/editUser/${user._id}`} className="btn btn-secondary" style={{ padding: "2px 8px", backgroundColor: "darkblue" }} >
                  <i className="bi bi-pencil-square"></i>
                </Link>
              </td>
              <td>
                <DeleteUser id={user._id} name={user.name} onDeleteSuccess={handleDeleteSuccess}/>
              </td>
            </tr>
          ))}
        </tbody>
        
      </table>
    </main>
  )
}

export default Users