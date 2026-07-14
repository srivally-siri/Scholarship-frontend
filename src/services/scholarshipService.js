import API from "./api";

// Get All Scholarships
export const getScholarships = async () => {
  const response = await API.get("/scholarships");
  return response.data;
};

// Get Scholarship By ID
export const getScholarshipById = async (id) => {
  const response = await API.get(`/scholarships/${id}`);
  return response.data;
};

// Save Scholarship
export const saveScholarship = async (studentId, scholarshipId) => {
  const response = await API.post("/saved/save", {
    studentId,
    scholarshipId,
  });

  return response.data;
};

// Search Scholarships
export const searchScholarships = async (keyword) => {
  const response = await API.get(`/scholarships/search?keyword=${keyword}`);
  return response.data;
};

// Apply Scholarship
export const applyScholarship = async (studentId, scholarshipId) => {
  const response = await API.post("/applications/apply", {
    studentId,
    scholarshipId,
  });

  return response.data;
};

// Add Scholarship
export const addScholarship = async (scholarshipData) => {
  const response = await API.post(
    "/scholarships/add",
    scholarshipData
  );
  return response.data;
};

// Update Scholarship
export const updateScholarship = async (id, scholarshipData) => {
  const response = await API.put(
    `/scholarships/${id}`,
    scholarshipData
  );
  return response.data;
};

// Delete Scholarship
export const deleteScholarship = async (id) => {
  const response = await API.delete(
    `/scholarships/${id}`
  );
  return response.data;
};