import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // Your backend URL
});

// Auth
export const login = (data) => API.post("/auth/login", data);
export const register = (data) => API.post("/auth/register", data);

// Quiz
export const getQuizQuestions = () => API.get("/quizzes");
export const submitQuiz = (answers) => API.post("/quizzes/submit", answers);
