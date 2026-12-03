import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../apiConfig";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const onsubmit = async (e) => {
    e.preventDefault();
   try {
    const response = await fetch(`${API_BASE_URL}/auth/signin`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: 'include', // Include credentials (cookies) in the request
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    navigate("/admin")
  } catch (err) {
    setError('Network error occurred: ' + err.message)
  }
}



  return (
    <form onSubmit={onsubmit} style={{ maxWidth: "600px", margin: "auto" }}>
      <h2>Login</h2>
      <div style={{ marginBottom: "10px" }}>
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ width: "100%", padding: "8px" }}
        />
      </div>
      <div style={{ marginBottom: "10px" }}>
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ width: "100%", padding: "8px" }}
        />
      </div>
      {/* <div style={{ marginBottom: "10px" }}>
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ width: "100%", padding: "8px" }}
        />
      </div> */}
      {/* <div style={{ marginBottom: "10px" }}>
        <label>Body</label>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
          style={{ width: "100%", padding: "8px", height: "200px" }}
        />
      </div> */}
      {/* <div style={{ marginBottom: "10px" }}>
        <label>Image URL</label>
        <input
          type="text"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          style={{ width: "100%", padding: "8px" }}
        />
      </div> */}
      {/* <div style={{ marginBottom: "10px" }}>
        <label>Author</label>
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
          style={{ width: "100%", padding: "8px" }}
        />
      </div> */}
      <button type="submit">Sign In</button>
    </form>
  );
};

export default Login;