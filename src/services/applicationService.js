import API from "./api";

// Get all applications of a student
export const getApplications = async (studentId) => {
  const response = await API.get(`/applications/${studentId}`);
  return response.data;
};

// Update application status (Admin)
export const updateApplicationStatus = async (id, status) => {
  const response = await API.put(
    `/applications/${id}/status`,
    { status }
  );

  return response.data;
};