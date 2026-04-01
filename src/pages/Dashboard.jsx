import { useState } from "react";
import ll1 from "../assets/ll1.jpeg";
import ll2 from "../assets/ll2.jpeg";
import ll3 from "../assets/ll3.jpeg";
import ll4 from "../assets/ll4.jpeg";
import ll5 from "../assets/ll5.jpeg";
import ll6 from "../assets/ll6.jpeg";
import ll7 from "../assets/ll7.jpeg";
import ll8 from "../assets/ll8.jpeg";
import ll9 from "../assets/ll9.jpeg";
import Img5 from "../assets/Img5.jpg";
import Img6 from "../assets/Img6.jpg";

export function Dashboard() {
  const [category, setCategory] = useState("Electrical");
  const [search, setSearch] = useState("");

  const booksData = {
    Electrical: [
      { title: "Basic Electrical Engineering", img: ll1 },
      { title: "Circuit Analysis", img: ll2 },
      { title: "Power Systems", img: ll3 },
      { title: "Control Systems", img: ll4 },
    ],
    Hardware: [
      { title: "Computer Hardware Basics", img: ll5 },
      { title: "PC Maintenance", img: ll6 },
      { title: "Motherboard Design", img: ll7 },
      { title: "Embedded Systems", img: ll8 },
    ],
    Building: [
      { title: "Building Construction", img: ll9 },
      { title: "Structural Design", img: ll1 },
      { title: "Surveying", img: ll2 },
      { title: "Construction Materials", img: ll3 },
    ],
    "Web Design": [
      { title: "HTML & CSS", img: ll4 },
      { title: "Responsive Design", img: ll5 },
      { title: "UI/UX Principles", img: ll6 },
      { title: "Bootstrap Mastery", img: ll7 },
    ],
    Software: [
      { title: "Python Programming", img: ll8 },
      { title: "Data Structures", img: ll9 },
      { title: "Software Engineering", img: ll1 },
      { title: "Database Systems", img: ll2 },
    ],
  };

  // FILTERED BOOKS
  const books = booksData[category].filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container-fluid p-4">
      <div className="row">

        {/* MAIN CONTENT */}
        <div className="col-lg-9">

          <h3 className="mb-3">Welcome back 👋</h3>

          {/* SEARCH */}
          <div className="input-group mb-4">
            <span className="input-group-text">🔍</span>
            <input
              type="text"
              className="form-control"
              placeholder={`Search in ${category}...`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* TOP PICKS */}
          <h5 className="mb-3">Top Picks</h5>
          <div className="row mb-4">
            {books.slice(0, 4).map((book, i) => (
              <div className="col-md-3 mb-4" key={i}>
                <div className="card border-0 shadow-sm p-2">
                  <img
                    src={book.img}
                    alt={book.title}
                    style={{
                      height: "230px",
                      objectFit: "cover",
                      borderRadius: "10px",
                    }}
                  />
                  <p className="mt-2 small fw-semibold">
                    {book.title}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* RECOMMENDED */}
          <h5 className="mb-3">Recommended</h5>
          <div className="row">
            {books.map((book, i) => (
              <div className="col-md-3 mb-4" key={i}>
                <div className="card border-0 shadow-sm p-2">
                  <img
                    src={book.img}
                    alt={book.title}
                    style={{
                      height: "230px",
                      objectFit: "cover",
                      borderRadius: "10px",
                    }}
                  />
                  
                  <p className="mt-2 small fw-semibold">
                    {book.title}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* RIGHT PANEL */}
        <div className="col-lg-3">

          {/* RECENT READS */}
          <div className="p-3 mb-5 shadow-sm" style={{ borderRadius: "15px", background: "#fff" }}>
            <h6 className="mb-3">Recent Reads</h6>

            {books.slice(0, 4).map((book, i) => (
              <div key={i} className="d-flex gap-3 mb-3">
                <img
                  src={book.img}
                  alt=""
                  style={{
                    width: "65px",
                    height: "90px",
                    objectFit: "cover",
                    borderRadius: "8px",
                  }}
                />
                <small>{book.title}</small>
              </div>
            ))}
          </div>

          {/* CATEGORIES */}
          <div className="p-3 shadow-sm" style={{ borderRadius: "15px", background: "#fff" }}>
            <h6 className="mb-3">Categories</h6>

            {Object.keys(booksData).map((cat, i) => (
              <div
                key={i}
                onClick={() => setCategory(cat)}
                className="d-flex justify-content-between align-items-center p-2 mb-2"
                style={{
                  borderRadius: "10px",
                  background: category === cat ? "#212529" : "#f8f9fa",
                  color: category === cat ? "#fff" : "#000",
                  cursor: "pointer",
                }}
              >
                <span>{cat}</span>
                <span>{booksData[cat].length}</span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}