import axios from "axios";
const api = axios.create({
    baseURL: "http://localhost:8080/api",
})
export function readError(error) {
    if (error.response) {
        const data = error.response.data;
        const text = typeof data === "string" ? data :data.error;
        return error.response.status + ": " + text;
    }
    return "Cannot reach the server. Is spring Boot running?";
    
}
export default api;