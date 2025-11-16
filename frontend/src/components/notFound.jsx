import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const NotFound = () => {
  return (
    <motion.div
      className="not-found"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.1 }}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        textAlign: "center",
        background: "#f8f9fa",
      }}
    >
      <h1 style={{ fontSize: "6rem", margin: 0, color: "#ff4757" }}>404</h1>
      <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>
        Page Not Found
      </h2>
      <p style={{ marginBottom: "2rem", color: "#555" }}>
        The page you are looking for doesn’t exist or has been moved.
      </p>
      <Link
        to="/"
        style={{
          textDecoration: "none",
          background: "#2f3542",
          color: "#fff",
          padding: "0.75rem 1.5rem",
          borderRadius: "8px",
          transition: "background 0.3s",
        }}
      >
        Go Back Home
      </Link>
    </motion.div>
  );
};

export default NotFound;
