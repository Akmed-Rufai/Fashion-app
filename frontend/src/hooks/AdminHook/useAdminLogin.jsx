import { useState } from "react"
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom"
import {login as loginAdmin} from '../../redux/adminSlice'

const API_URL = import.meta.env.VITE_API_URL;

export const useAdminLogin = ()=>{
    const dispatch = useDispatch();
    const[error, setError] = useState(null)
    const[isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()

    const login = async(username, password)=>{
        setIsLoading(true)
        setError(null)

    const response = await fetch(`${API_URL}/api/admin/login`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({username, password})
     })

        const json = await response.json()

        if(!response.ok){
            setIsLoading(false)
            setError(json.error)
            
        }
        if(response.ok){
            dispatch(loginAdmin(json));
            setIsLoading(false)
            navigate('/admin/uploads')
        }
    }
    return {login, error, isLoading}
}