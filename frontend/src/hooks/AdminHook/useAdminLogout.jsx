import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logoutAdmin } from "../redux/authSlice";

export const useAdminLogout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logout = () => {
    // Remove admin data
    dispatch(logoutAdmin());
    localStorage.removeItem("admin");

    // Redirect to admin login page
    navigate("/adminlogin");
  };

  return { logout };
};
