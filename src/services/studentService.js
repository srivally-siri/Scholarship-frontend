import API from "./api";

// Get Student Profile by User ID
export const getStudentByUserId = async (userId) => {
  const response = await API.get(`/students/user/${userId}`);
  return response.data;
};

// Create Student Profile
export const createStudentProfile = async (studentData) => {
  const response = await API.post("/students/create", studentData);
  return response.data;
};

// Get Saved Scholarships
export const getSavedScholarships = async (studentId) => {
  const response = await API.get(`/saved/${studentId}`);
  return response.data;
};

// Get Student Applications
export const getApplications = async (studentId) => {
  const response = await API.get(`/applications/${studentId}`);
  return response.data;
};

// Check Eligibility
export const checkEligibility = async (studentId) => {
  const response = await API.get(`/eligibility/${studentId}`);
  return response.data;
};


// Get Student Profile by Student ID
export const getStudentProfile = async (studentId) => {
  const response = await API.get(`/students/${studentId}`);
  return response.data;
};

// Update Student Profile
export const updateStudentProfile = async (studentId, studentData) => {
  const response = await API.put(
    `/students/${studentId}`,
    studentData
  );

  return response.data;
};

// Get All Students (Admin)
export const getAllStudents = async () => {
  const response = await API.get("/students");
  return response.data;
};

