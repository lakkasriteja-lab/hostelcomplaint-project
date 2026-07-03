import { useState } from "react";
import { useNavigate } from "react-router-dom";
import collegeBg from "./college.jpg/college.jpg";

function Login() {
  const [rollno, setRollno] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const validateRollNo = (roll) => {
    const pattern = /^2[A-Z0-9]881A05[A-Z]{2}$/;
    return pattern.test(roll);
  };

  const handleLogin = () => {
    const formatted = rollno.toUpperCase();

    if (!validateRollNo(formatted)) {
      setError("Invalid Roll Number (Format: 2X881A05YY)");
      return;
    }

    setError("");
    localStorage.setItem("rollno", formatted);
    navigate("/student");
  };

  return (
    <div
      style={{
        backgroundImage: `url(${collegeBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "400px",
          padding: "40px",
          backgroundColor: "rgba(255,255,255,0.92)",
          borderRadius: "15px",
          boxShadow: "0px 4px 20px rgba(0,0,0,0.4)",
          textAlign: "center",
        }}
      >
        <h2>Student Login</h2>

        <input
          type="text"
          placeholder="Enter Roll No (e.g. 2X881A05YY)"
          value={rollno}
          onChange={(e) => setRollno(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            marginBottom: "20px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            boxSizing: "border-box",
          }}
        />

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          Login
        </button>

        {error && (
          <p
            style={{
              color: "red",
              marginTop: "15px",
            }}
          >
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

export default Login;