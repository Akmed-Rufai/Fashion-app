import { useState } from "react"
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../../redux/adminSlice";

const API_URL = import.meta.env.VITE_API_URL;

export const useAdminSignup = ()=>{
    const[error, setError] = useState(null)
    const[isLoading, setIsLoading] = useState(null)
    const dispatch = useDispatch();
    const navigate = useNavigate()
    

    const signup = async(username, password, passwordMatch, type, bio, address, tel)=>{
        setIsLoading(true)
        setError(null)

    const response = await fetch(`${API_URL}/api/admin/signup`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({username, password, passwordMatch, type, bio, address, tel})
     })

        const json = await response.json()

        if(!response.ok){
            setIsLoading(false)
            setError(json.error)
            return;
        }
        if(response.ok){
            dispatch(login(json));
            setIsLoading(false)
            navigate('/adminlogin')
        }
    }
    return {signup, error, isLoading, setError}
}