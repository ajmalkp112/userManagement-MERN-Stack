import api from "./api";

export const registerUser =  async(formData) => {
  return api.post('/register',formData);
};

export const loginUser = async (credentials) => {
  return api.post(`/login`,credentials);
};

export const logoutUser = async() => {
  try {
    await api.post('/logout');
    localStorage.removeItem("user");
  } catch (error) {
    console.error(error);
  }
};

export const showUsers = async() => {
  const res = await api.get('/users');
  return res.data;
};

export const showUser = async(id) => {
  const res = await api.get(`/users/${id}`);
  return res.data;
};

export const editUser = async(id,formData) => {
  return api.put(`/users/${id}`,formData);
};

export const deleteUser = async(id) => {
  return api.delete(`/users/${id}`);
};