// Navbar page

import { NavLink } from "react-router-dom";
import ailogo from "../assets/images/ailogo.jpg";
import "./Navbar.css";

export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark gradient-navbar px-4">
            {/* Brand */}
            <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
                <img src={ailogo} alt="AI Resume Logo" width="45" className="rounded-circle" />
                <span className="fw-bold">AI Resume</span>
            </NavLink>

            {/* Toggle */}
            <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#mainNavbar"
            >
                <span className="navbar-toggler-icon"></span>
            </button>

            {/* Links */}
            <div className="collapse navbar-collapse" id="mainNavbar">
                <ul className="navbar-nav mx-auto">
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/">Home</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/builder">Resume Builder</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/templates">Templates</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/cover-letter">Cover Letter</NavLink>
                    </li>
                </ul>

                <div className="d-flex">
                    <NavLink className="btn btn-outline-light me-2" to="/login">
                        Login
                    </NavLink>
                    <NavLink className="btn btn-success" to="/signup">
                        Sign Up
                    </NavLink>
                </div>
            </div>
        </nav>
    );
}
