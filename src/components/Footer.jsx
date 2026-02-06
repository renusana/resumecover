// Footer page

import { Link } from "react-router-dom";
import ailogo from "../assets/images/ailogo.jpg";

export default function Footer() {
    return (
        <footer className="bg-dark text-white mt-5">
            {/* Main Footer */}
            <div className="container py-5">
                <div className="row">

                    {/* Brand Section */}
                    <div className="col-md-4 mb-4">
                        <div className="d-flex align-items-center mb-3">
                            <img
                                src={ailogo}
                                alt="AI Resume Generator"
                                width="45"
                                className="me-2 rounded-circle"
                            />
                            <h5 className="mb-0">AI Resume</h5>
                        </div>
                        <p className="small">
                            Create professional, ATS-friendly resumes in minutes using AI.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="col-md-4 mb-4">
                        <h5 className="text-uppercase fw-bold mb-3 text-info">Quick Links</h5>
                        <ul className="list-unstyled">
                            <li>
                                <Link to="/" className="text-white text-decoration-none">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/templates" className="text-white text-decoration-none">
                                    Resume Templates
                                </Link>
                            </li>
                            <li>
                                <Link to="/builder" className="text-white text-decoration-none">
                                    Resume Builder
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-white text-decoration-none">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="col-md-4 mb-4">
                        <h5 className="text-uppercase fw-bold mb-3 text-info">Contact</h5>
                        <p className="mb-1"><i className="bi bi-envelope-fill"></i> support@airesume.com</p>
                        <p className="mb-1"><i className="bi bi-telephone-fill"></i> +91 98765 43210</p>
                        <p className="mb-0"><i className="bi bi-geo-fill"></i> India</p>
                    </div>

                </div>
            </div>

            {/* Copyright */}
            <div className="bg-black text-center py-3 small">
                © 2026 AI Resume Generator. All rights reserved.
            </div>
        </footer>
    );
}
