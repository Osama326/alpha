import React from "react";
export default function Login() {

  return (

    <div className="center-container">

      <div className="login-card">

        <h2 className="neon-outline">
          Login to Alpha
        </h2>

        <input
          type="text"
          placeholder="User ID"
        />

        <input
          type="password"
          placeholder="Password"
        />

        <button>
          Login
        </button>

      </div>

    </div>
  );
}
