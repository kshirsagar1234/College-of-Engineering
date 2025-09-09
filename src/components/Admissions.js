import React, { useState } from "react";
import "./Admissions.css";

const Admissions = () => {
  const [showForm, setShowForm] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("");

  const courses = [
    {
      name: "Computer Science Engineering",
      details: "Learn AI, ML, Data Science, and Software Development.",
      image:
        "https://plus.unsplash.com/premium_photo-1678565869434-c81195861939?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Mechanical Engineering",
      details: "Focus on design, manufacturing, and thermodynamics.",
      image:
        "https://plus.unsplash.com/premium_photo-1664910842853-0d643f6db30c?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Civil Engineering",
      details: "Build infrastructure, smart cities, and bridges.",
      image:
        "https://plus.unsplash.com/premium_photo-1681989486976-9ec9d2eac57a?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Electronics Engineering",
      details: "Work with circuits, IoT, robotics, and communication.",
      image:
        "https://images.unsplash.com/photo-1563770660941-20978e870e26?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "MCA - Master of Computer Applications",
      details: "Advanced computing, application development, and IT solutions.",
      image:
        "https://images.unsplash.com/photo-1632910121591-29e2484c0259?q=80&w=1931&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
       name: "Aerospace Engineering",
      details: "Aircraft design, space technology, and propulsion.",
      image:
        "https://plus.unsplash.com/premium_photo-1661512251519-6e22fde220bf?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
       name: "Biotechnology",
      details: "Genetics, microbiology, bioinformatics, and pharma.",
      image:
        "https://images.unsplash.com/photo-1581594549595-35f6edc7b762?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  return (
    <section className="admissions" id="admissions">
      <h2>Admissions</h2>
      <p>
        Explore our courses and apply online to kickstart your journey with{" "}
        <b>Sunrise College of Engineering</b>.
      </p>

      {/* Course Cards */}
      <div className="course-list">
        {courses.map((course, index) => (
          <div className="course-card" key={index}>
            <img src={course.image} alt={course.name} />
            <h3>{course.name}</h3>
            <p>{course.details}</p>
            <button
              className="apply-btn"
              onClick={() => {
                setSelectedCourse(course.name);
                setShowForm(true);
              }}
            >
              Apply
            </button>
          </div>
        ))}
      </div>

      {/* Admission Form */}
      {showForm && (
        <div className="form-overlay">
          <div className="form-container">
            <h3>Application Form</h3>
            <form>
              <input type="text" placeholder="Full Name" required />
              <input type="email" placeholder="Email Address" required />
              <input type="tel" placeholder="Phone Number" required />
              <select required defaultValue={selectedCourse}>
                <option value="">Select Course</option>
                {courses.map((c, i) => (
                  <option key={i} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
              <button type="submit">Submit</button>
              <button
                type="button"
                className="close-btn"
                onClick={() => setShowForm(false)}
              >
                Close
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default Admissions;
