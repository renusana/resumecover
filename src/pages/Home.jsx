// Home page

import { Link } from "react-router-dom";
import heroimg from "../assets/images/heroimg.avif";
import user1 from "../assets/images/user1.jpg";
import user2 from "../assets/images/user2.jpg";
import user3 from "../assets/images/user3.jpg";

export default function Home() {
    return (
        <>
            {/* Hero Section */}
            <section className="py-5 bg-primary-subtle">
                <div className="container">
                    <div className="row align-items-center">

                        {/* Left Content */}
                        <div className="col-md-6 text-center text-md-start mb-4 mb-md-0">
                            <h1 className="fw-bold display-5">
                                Build Your Resume with <span className="text-primary">AI</span>
                            </h1>
                            <p className="lead">
                                Auto-generate professional, ATS-friendly resumes
                                and cover letters in minutes.
                            </p>

                            <Link to="/builder" className="btn btn-primary btn-lg me-3">
                                Build Resume
                            </Link>
                            <Link to="/templates" className="btn btn-outline-secondary btn-lg">
                                View Templates
                            </Link>
                        </div>

                        {/* Right Image */}
                        <div className="col-md-6 text-center">
                            <img
                                src={heroimg}
                                alt="AI Resume Builder"
                                className="img-fluid rounded-4 shadow-sm"
                            />
                        </div>

                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-5">
                <div className="container">
                    <h2 className="fw-bold text-center mb-5">
                        Why Choose AI Resume Generator?
                    </h2>

                    <div className="row g-4">

                        <div className="col-md-4">
                            <div className="card h-100 text-center shadow-sm">
                                <div className="card-body">
                                    <h5 className="card-title">🤖 AI Powered</h5>
                                    <p className="card-text">
                                        Smart AI generates job-ready resumes based on your profile.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card h-100 text-center shadow-sm">
                                <div className="card-body">
                                    <h5 className="card-title">📄 ATS Friendly</h5>
                                    <p className="card-text">
                                        Optimized formats that pass Applicant Tracking Systems.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card h-100 text-center shadow-sm">
                                <div className="card-body">
                                    <h5 className="card-title">⚡ Fast & Easy</h5>
                                    <p className="card-text">
                                        Create a professional resume in under 5 minutes.
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
            {/* Testimonials Section */}
            <section className="py-5 bg-light">
                <div className="container">
                    <h2 className="fw-bold text-center mb-5">
                        What Our Users Say
                    </h2>

                    <div className="row g-4">

                        {/* Testimonial 1 */}
                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm text-center p-3">
                                <img
                                    src={user1}
                                    alt="Amit Sharma"
                                    className="rounded-circle mx-auto mb-3"
                                    style={{ width: "80px", height: "80px", objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <p className="card-text fst-italic">
                                        “This AI resume builder helped me land interviews within a week.
                                        Super easy and professional!”
                                    </p>
                                    <div className="mb-2 text-warning">
                                        ★★★★☆
                                    </div>
                                    <h6 className="fw-bold mt-2 mb-0">Amit Sharma</h6>
                                    <small className="text-muted">Software Engineer</small>
                                </div>
                            </div>
                        </div>

                        {/* Testimonial 2 */}
                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm text-center p-3">
                                <img
                                    src={user2}
                                    alt="Meghna Priya"
                                    className="rounded-circle mx-auto mb-3"
                                    style={{ width: "80px", height: "80px", objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <p className="card-text fst-italic">
                                        “The templates are clean and ATS-friendly.
                                        Best resume tool I've used so far.”
                                    </p>
                                    <div className="mb-2 text-warning">
                                        ★★★★★
                                    </div>
                                    <h6 className="fw-bold mt-2 mb-0">Priya Verma</h6>
                                    <small className="text-muted">Marketing Executive</small>
                                </div>
                            </div>
                        </div>

                        {/* Testimonial 3 */}
                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm text-center p-3">
                                <img
                                    src={user3}
                                    alt="Rahul Mehta"
                                    className="rounded-circle mx-auto mb-3"
                                    style={{ width: "80px", height: "80px", objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <p className="card-text fst-italic">
                                        “I created my resume in just 5 minutes.
                                        The AI suggestions were spot on!”
                                    </p>
                                    <div className="mb-2 text-warning">
                                        ★★★★☆
                                    </div>
                                    <h6 className="fw-bold mt-2 mb-0">Rahul Mehta</h6>
                                    <small className="text-muted">Fresh Graduate</small>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

        </>
    );
}
