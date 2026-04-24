"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");

  const handleLogin = async () => {
  const res = await fetch("http://localhost:5000/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username: input }),
  });

  const data = await res.json();
  console.log(data);
};

<button className="primary-btn" onClick={handleLogin}>
  Next
</button>

  return (
    <main className="container">
      <div className="login-box">
        
        <button className="close-btn">×</button>

       
        <div className="logo">𝕏</div>

        <h1>Sign in to X</h1>

       
        <button className="social-btn google">
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" />
          Sign in with Google
        </button>

      
        <button className="social-btn apple">
          <img src="https://www.svgrepo.com/show/303128/apple-logo.svg" />
          Sign in with Apple
        </button>

        <div className="divider">
          <span>or</span>
        </div>

     
        <input
          type="text"
          placeholder="Phone, email, or username"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button className="primary-btn">Next</button>

       
        <button className="outline-btn">Forgot password?</button>

        <p className="signup">
          Don’t have an account? <a href="#">Sign up</a>
        </p>
      </div>
    </main>
  );
}