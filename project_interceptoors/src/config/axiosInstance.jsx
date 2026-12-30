import axios from "axios";

export const axiosInstance = axios.create({
    baseURL: "https://fakestoreapi.com",
})
// sending request to backend from frontend

axiosInstance.interceptors.response.use(
    (response)=>{
        console.log("in interceptors->", response);
        return response
        // this callback is to bring the response
    },
    (error)=>{
        console.log(error);        
        // this one is for error
    }

    // this always has two callabcks
)