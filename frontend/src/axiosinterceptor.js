
import axios from "axios";
 const axiosInstance = axios.create({
     
    baseURL: "http://localhost:4000",
 })
 axiosInstance.interceptors.request.use(
    (config) => {
        console.log(config);
        const accessToken = localStorage.getItem("token");//to read the value of token back from localstorage
        if (accessToken) {
            if(config){
                config.headers.token=accessToken;//keep the token in the header part of the http request
            }
        }
        return config;
    },(error)=>{
        return Promise.reject(error);
    }
 )
 export default axiosInstance