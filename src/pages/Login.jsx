import { useState } from "react";
import loginimg from "../assets/images/loginimg.avif"; 
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        setSubmitted(true);

        if (email && password) {
            alert("Login successful 🎉 🎉!");
            // navigate("/"); // redirect after login
        }
    };

    return (
        <div className="container rounded-4 shadow-sm bg-success-subtle mt-5">
            <div className="row">

                {/* Left Image */}
                <div className="col-md-6 d-none d-md-block p-0">
                    <img
                        src={loginimg}
                        alt="Login"
                        className="img-fluid"
                        style={{ objectFit: "contain" }}
                    />
                </div>

                {/* Login Form */}
                <div className="col-md-6 d-flex align-items-center justify-content-center">
                    <form
                        onSubmit={handleLogin}
                        className="p-4 p-md-5"
                        style={{ width: "100%", maxWidth: "600px" }}
                    >
                        <h3 className="text-center mb-4">Login</h3>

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

                        <button type="submit" className="btn btn-primary w-100 mt-3">
                            Login
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
