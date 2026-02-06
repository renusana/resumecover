// Cover letter page

import { useState } from "react";
import coverimg from "../assets/images/coverimg.jpg";

export default function CoverLetter() {
    const [job, setJob] = useState("");

    return (
        <>
            {/* Banner Image */}
            <div className="container-fluid px-0">
                <img
                    src={coverimg}
                    alt="Cover Letter Banner"
                    className="img-fluid w-100"
                    style={{ height: "400px", objectFit: "cover" }}
                />
            </div>

            <div className="container py-5">
                <h2 className="mb-4 text-center">Cover Letter Generator</h2>

                {/* Job Input */}
                <div className="mb-3">
                    <label htmlFor="job" className="form-label fw-bold">
                        Job Title
                    </label>
                    <div className="input-group">
                        <span className="input-group-text">
                            <i className="bi bi-briefcase-fill"></i>
                        </span>
                        <input
                            type="text"
                            id="job"
                            className={`form-control ${job.trim() === "" ? "is-invalid" : "is-valid"}`}
                            placeholder="Enter job title"
                            value={job}
                            onChange={(e) => setJob(e.target.value)}
                        />
                        <div className="invalid-feedback">
                            Please enter a job title before generating a cover letter.
                        </div>
                    </div>
                </div>

                {/* Generate Button */}
                <button
                    className="btn btn-primary mb-3 w-100"
                    disabled={job.trim() === ""}
                    onClick={() => {
                        // Optional: trigger AI generation here
                        alert(`Generating cover letter for: ${job}`);
                    }}
                >
                    Generate Cover Letter
                </button>

                {/* Generated Cover Letter */}
                <div className="border p-3">
                    <p>
                        Dear Hiring Manager,<br />
                        I am applying for the position of <strong>{job || "..."}</strong>.<br />
                        AI-generated cover letter content will appear here...
                    </p>
                </div>
            </div>


            {/* Features Section */}
            <section className="py-5 bg-light">
                <div className="container">
                    <h3 className="fw-bold text-center mb-5">
                        Why Use AI for Your Cover Letter?
                    </h3>

                    <div className="row g-4">
                        <div className="col-md-4 text-center">
                            <div className="p-3 shadow-sm rounded">
                                <h5>✍️ Personalized Content</h5>
                                <p>
                                    AI crafts cover letters tailored to your experience and the job role.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4 text-center">
                            <div className="p-3 shadow-sm rounded">
                                <h5>⚡ Quick & Easy</h5>
                                <p>
                                    Generate a professional cover letter in minutes, saving time and effort.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4 text-center">
                            <div className="p-3 shadow-sm rounded">
                                <h5>✅ ATS Optimized</h5>
                                <p>
                                    AI ensures your cover letter meets modern hiring standards and passes ATS checks.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
