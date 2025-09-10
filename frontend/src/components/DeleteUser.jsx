import { deleteUser } from "../services/userServices";

const DeleteUser = ({ id, name, onDeleteSuccess }) => {
  const handleDelete = async () => {
    if (!window.confirm(`Are you sure want to remove the user ${name}?`)) return;
    try {
      await deleteUser(id);
      alert("User Deleted");
      if (onDeleteSuccess) onDeleteSuccess(id);
    } catch (err) {
      console.error(err);
      alert("User Deletion failed");
    }
  }

  return (
    <button type='button' className="btn btn-danger" style={{ padding: "2px 8px", backgroundColor: "red" }} onClick={handleDelete}>
      <i className="bi bi-trash-fill"></i>
    </button>
  )
};

export default DeleteUser