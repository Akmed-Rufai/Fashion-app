import { useDispatch } from "react-redux";
import { logoutUser } from "../redux/authSlice";
import { useNavigate } from "react-router-dom"

export const useLogout = ()=>{
      const dispatch = useDispatch();
      const navigate = useNavigate();

      const logout = () => {
        // Remove user data
        dispatch(logoutUser());
        localStorage.removeItem("user");

        // Redirect to homepage
        navigate("/");
      };

    return{ logout }
} 