import axios from "axios"

const API = axios.create({
  baseURL: "https://fms-backend-f5k1.onrender.com"
})

export const getSurvey = () => API.get("/api/survey/")