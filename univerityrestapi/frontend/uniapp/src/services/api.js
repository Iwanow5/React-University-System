//const API_BASE_URL = 'http://127.0.0.1:8000/api/';
export const API_BASE = "http://127.0.0.1:8000/api";

const handleResponse = async (response) => {
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Something went wrong');
    }
    return response.json();
  };
  
  export const apiService = {
    // Degree endpoints
    getDegrees: () => fetch(`${API_BASE_URL}degree/`).then(handleResponse),
    getDegree: (code) => fetch(`${API_BASE_URL}degree/${code}/`).then(handleResponse),
    createDegree: (data) => fetch(`${API_BASE_URL}degree/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(handleResponse),
  
    // Cohort endpoints
    getCohorts: () => fetch(`${API_BASE_URL}cohort/`).then(handleResponse),
    getCohort: (id) => fetch(`${API_BASE_URL}cohort/${id}/`).then(handleResponse),
    getCohortsByDegree: (degree) => fetch(`${API_BASE_URL}cohort/?degree=${degree}`).then(handleResponse),
    createCohort: (data) => fetch(`${API_BASE_URL}cohort/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(handleResponse),
  
    // Student endpoints
    getStudent: (id) => fetch(`${API_BASE_URL}student/${id}/`).then(handleResponse),
    getStudentsByCohort: (cohort) => fetch(`${API_BASE_URL}student/?cohort=${cohort}`).then(handleResponse),
    createStudent: (data) => fetch(`${API_BASE_URL}student/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(handleResponse),
  
    // Module endpoints
    getModules: () => fetch(`${API_BASE_URL}module/`).then(handleResponse),
    getModule: (code) => fetch(`${API_BASE_URL}module/${code}/`).then(handleResponse),
    getModulesByCohort: (cohort) => fetch(`${API_BASE_URL}module/?delivered_to=${cohort}`).then(handleResponse),
    createModule: (data) => fetch(`${API_BASE_URL}module/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(handleResponse),
  
    // Grade endpoints
    getGradesByStudent: (student) => fetch(`${API_BASE_URL}grade/?student=${student}`).then(handleResponse),
    setStudentGrade: (data) => fetch(`${API_BASE_URL}grade/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(handleResponse)
  };  