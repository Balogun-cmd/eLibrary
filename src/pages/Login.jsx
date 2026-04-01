import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Img1 from "../assets/Img1.jpg";
import Img2 from "../assets/Img2.jpg";
import Img3 from "../assets/Img3.jpg";
import Logo3 from "../assets/logo3.jpg";

export function Login() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        matric: "",
        name: "",
        department: "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const validateMatric = (matric) => {
        const pattern = /^MITC\/\d{4}\/\d{3}$/;
        return pattern.test(matric);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateMatric(form.matric)) {
            alert("Invalid MITC Matric Number format");
            return;
        }

        navigate("/dashboard");
    };

    return (
        <div className="container-fluid vh-100">
            <div className="row h-100">

                {/* LEFT SIDE */}
                <div className="col-md-7 d-none d-md-block p-0 position-relative">

                    {/* DARK OVERLAY */}
                    <div
                        style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            backgroundColor: "rgba(0,0,0,0.6)",
                            zIndex: 1
                        }}
                    ></div>

                    {/* CAROUSEL */}
                    <div
                        id="carouselExample"
                        className="carousel slide h-100"
                        data-bs-ride="carousel"
                    >
                        <div className="carousel-inner h-100">

                            <div className="carousel-item active h-100">
                                <img src={Img1} className="d-block w-100 h-100" alt="slide1" />
                            </div>

                            <div className="carousel-item h-100">
                                <img src={Img2} className="d-block w-100 h-100" alt="slide2" />
                            </div>

                            <div className="carousel-item h-100">
                                <img src={Img3} className="d-block w-100 h-100" alt="slide3" />
                            </div>

                        </div>
                    </div>

                    {/* CENTER TEXT */}
                    <div
                        className="position-absolute top-50 start-50 translate-middle text-center text-white"
                        style={{ zIndex: 2, width: "80%" }}
                    >
                        <img
                            src={Logo3}
                            alt="logo"
                            style={{ width: "150px", height: "80px", marginBottom: "35px" }}
                        />

                        <h1 className="fw-bold" style={{ fontFamily: "monospace" }}>
                            Welcome to MITC E-Library
                        </h1>

                        <p className="fs-5" style={{ fontFamily: "monospace" }}>
                            A smart online library platform designed to help MITC students access books,
                            study materials, and academic resources with ease.
                        </p>
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="col-md-5 d-flex align-items-center justify-content-center">
                    <div className="w-75">

                        <div className="text-center pb-4">
                            <h3 className="mb-2 fw-bold">Login to Your Account</h3>
                            <p>
                                Access your e-library to explore a wide range of digital books,
                                research materials, and academic resources.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit}>

                            {/* MATRIC */}
                            <div className="mb-3">
                                <label className="form-label">Matric Number</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="matric"
                                    placeholder="MITC/2024/001"
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* PASSWORD */}
                            <div className="mb-3">
                                <label className="form-label">Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    name="password"
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* REMEMBER */}
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <div>
                                    <input type="checkbox" className="form-check-input me-2" id="remember" />
                                    <label htmlFor="remember" className="form-check-label">
                                        Remember me
                                    </label>
                                </div>

                                <a href="#" className="text-decoration-none">
                                    Forgot Password?
                                </a>
                            </div>

                            {/* BUTTON */}
                            <button className="btn btn-primary w-100">
                                Login
                            </button>

                        </form>
                    </div>
                </div>

            </div>
        </div>
    );
}