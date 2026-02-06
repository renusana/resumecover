// Signup page

import { useState } from "react";
import signupimg from "../assets/images/signupimg.jpg"; 
import { useNavigate } from "react-router-dom";

export default function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const navigate = useNavigate();

    const handleSignup = (e) => {
        e.preventDefault();
        setSubmitted(true);

        if (name && email && password) {
            alert("Account created ✔️ 🚀!");
            // navigate("/login"); // redirect after signup
        }
    };

    return (
        <div className="container rounded-4 shadow-sm bg-success-subtle mt-5">
            <div className="row">

                {/* Left Form */}
                <div className="col-md-6 d-flex align-items-center justify-content-center">
                    <form
                        onSubmit={handleSignup}
                        className="p-4 p-md-5"
                        style={{ width: "100%", maxWidth: "600px" }}
                    >
                        <h3 className="text-center mb-4">Create Account</h3>

                        {/* Name */}
                        <div className="mb-3">
                            <label htmlFor="name" className="form-label fw-bold">
                                Name
                            </label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-person-fill"></i>
                                </span>
                                <input
                                    type="text"
                                    id="name"
                                    className={`form-control ${submitted && !name ? "is-invalid" : ""}`}
                                    placeholder="Enter your name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                                <div className="invalid-feedback">
                                    Please enter your name.
                                </div>
                            </div>
                        </div>

                        {/* Email */}
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label fw-bold">
                                Email
                            </label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-envelope-fill"></i>
                                </span>
                                <input
                                    type="email"
                                    id="email"
                                    className={`form-control ${submitted && !email ? "is-invalid" : ""}`}
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <div className="invalid-feedback">
                                    Please enter your email.
                                </div>
                            </div>
                        </div>

                        {/* Password */}
                        <div className="mb-3">
                            <label htmlFor="password" className="form-label fw-bold">
                                Password
                            </label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-lock-fill"></i>
                                </span>
                                <input
                                    type="password"
                                    id="password"
                                    className={`form-control ${submitted && !password ? "is-invalid" : ""}`}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <div className="invalid-feedback">
                                    Please enter your password.
                                </div>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-success w-100 mt-3">
                            Sign Up
                        </button>
                    </form>
                </div>

                {/* Right Image */}
                <div className="col-md-6 d-none d-md-block p-0">
                    <img
                        src={signupimg}
                        alt="Sign Up"
                        className="img-fluid w-100 h-100"
                        style={{ objectFit: "cover" }}
                    />
                </div>

            </div>
        </div>
    );
}
