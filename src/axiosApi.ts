import axios from "axios";

export const axiosApi = axios.create({
    baseURL: "https://contactslist-8203b-default-rtdb.europe-west1.firebasedatabase.app",
});