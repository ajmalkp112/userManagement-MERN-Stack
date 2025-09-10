import api from "./api";

export const passwordChange = async (formData) => {
  return api.put('/passwordChange', formData);
}