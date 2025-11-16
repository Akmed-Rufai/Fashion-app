import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux";
import { loginUser } from "../redux/authSlice";

const API_URL = import.meta.env.VITE_API_URL;

export const useLogin = ()=>{
    const[error, setError] = useState(null)
    const[isLoading, setIsLoading] = useState(false)
    const dispatch  = useDispatch()
    const navigate = useNavigate()

    const login = async(username, password)=>{
        setIsLoading(true)
        setError(null)

    const response = await fetch(`${API_URL}/api/user/login`, {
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
            setIsLoading(false)
            navigate('/')
        }
    }
    return {login, error, isLoading}
}