import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux";
import { loginUser } from "../redux/authSlice";

const API_URL = import.meta.env.VITE_API_URL;

export const useSignup = ()=>{
    const[error, setError] = useState(null)
    const[isLoading, setIsLoading] = useState(null)
    const navigate = useNavigate()
    const dispatch = useDispatch();

    const signup = async(username, password)=>{
        setIsLoading(true)
        setError(null)

    const response = await fetch(`${API_URL}/api/user/signup`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({username, password})
     })

        const json = await response.json()

        if(!response.ok){
            setIsLoading(false)
            setError(json.error)
            return;
        }
        if(response.ok){
            dispatch(loginUser(json));
            navigate('/')
            
        }
    }
    return {signup, error, isLoading}
}