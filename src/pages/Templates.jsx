// Templates page

import template1 from "../assets/images/template1.jpg";
import template2 from "../assets/images/template2.jpg";
import template3 from "../assets/images/template3.jpg";
import template4 from "../assets/images/template4.jpg";
import template5 from "../assets/images/template5.png";
import template6 from "../assets/images/template6.jpg";

export default function Templates() {
    const templates = [
        { id: 1, image: template1 },
        { id: 2, image: template2 },
        { id: 3, image: template3 },
        { id: 4, image: template4 },
        { id: 5, image: template5 },
        { id: 6, image: template6 },
    ];

    return (
        <div className="container py-5">
            <h2 className="text-center mb-4">Resume Templates</h2>

            <div className="row g-4">
                {templates.map((t) => (
                    <div className="col-md-4" key={t.id}>
                        <div className="card h-100 shadow-sm position-relative overflow-hidden">

                            {/* Template Image */}
                            <img
                                src={t.image}
                                alt={`Template ${t.id}`}
                                className="card-img-top"
                                style={{ height: "250px", objectFit: "contain" }}
                            />

                            {/* Hover Overlay */}
                            <div
                                className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark bg-opacity-50 text-white fs-5 fw-bold"
                                style={{
                                    opacity: 0,
                                    transition: "opacity 0.3s"
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                                onMouseLeave={(e) => e.currentTarget.style.opacity = 0}
                            >
                                Preview
                            </div>

                            {/* Card Body */}
                            <div className="card-body text-center">
                                <h5 className="card-title">Template {t.id}</h5>
                                <button className="btn btn-outline-primary btn-sm mt-2">
                                    Use Template
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
