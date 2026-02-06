// resume builder page

import { useState } from "react";
import jsPDF from "jspdf";
import builderimg from "../assets/images/builderimg.png";

export default function ResumeBuilder() {
    const [name, setName] = useState("");
    const [role, setRole] = useState("");
    const [summary, setSummary] = useState("");
    const [skills, setSkills] = useState("");

    // AI MOCK GENERATION
    const generateResume = () => {
        setSummary(
            `Highly motivated ${role} with strong problem-solving skills and a passion for building scalable applications.`
        );
        setSkills("JavaScript, React, HTML, CSS, Git");
    };

    // EXPORT PDF
    const exportPDF = () => {
        const doc = new jsPDF();

        doc.setFontSize(18);
        doc.text(name, 20, 20);

        doc.setFontSize(12);
        doc.text(role, 20, 30);

        doc.text("Summary:", 20, 45);
        doc.text(summary, 20, 55, { maxWidth: 170 });

        doc.text("Skills:", 20, 80);
        doc.text(skills, 20, 90);

        doc.save("resume.pdf");
    };

    return (
        <>
            {/* Banner Image */}
            <div className="container-fluid px-0">
                <img
                    src={builderimg}
                    alt="Resume Builder Banner"
                    className="img-fluid w-100"
                    style={{ height: "350px", objectFit: "cover" }}
                />
            </div>
            <div className="container py-5">
                <h2 className="mb-4 text-center">Resume Builder</h2>

                <div className="row rounded-4 shadow-sm p-5">
                    {/* INPUT */}
                    <div className="col-md-6">

                        {/* Full Name */}
                        <div className="mb-3">
                            <label htmlFor="name" className="form-label fw-bold">
                                Full Name
                            </label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-person-fill"></i>
                                </span>
                                <input
                                    type="text"
                                    id="name"
                                    className="form-control"
                                    placeholder="Enter your full name"
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Job Role */}
                        <div className="mb-3">
                            <label htmlFor="role" className="form-label fw-bold">
                                Job Role
                            </label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-briefcase-fill"></i>
                                </span>
                                <input
                                    type="text"
                                    id="role"
                                    className="form-control"
                                    placeholder="Enter your job role"
                                    onChange={(e) => setRole(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Buttons */}
                        <button
                            className="btn btn-primary w-100 mb-3"
                            onClick={generateResume}
                        >
                            Generate with AI
                        </button>

                        <button
                            className="btn btn-success w-100"
                            onClick={exportPDF}
                            disabled={!summary}
                        >
                            Export PDF
                        </button>
                    </div>

                    {/* PREVIEW */}
                    <div className="col-md-6">
                        <div className="border p-3">
                            <h4>{name || "Your Name"}</h4>
                            <p className="text-muted">{role || "Job Role"}</p>

                            <h6>Summary</h6>
                            <p>{summary || "AI summary will appear here..."}</p>

                            <h6>Skills</h6>
                            <p>{skills || "AI skills will appear here..."}</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
