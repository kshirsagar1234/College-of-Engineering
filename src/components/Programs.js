import React from "react";
import "./Programs.css";

const Programs = () => {
  return (
    <section className="programs" id="programs">
      <h2>Our Programs</h2>
      <div className="program-list">
        <div className="program-card">
          <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
          <p>Computer Science Engineering</p>
        </div>
        <div className="program-card">
          <img src="https://images.unsplash.com/photo-1581092333203-42374bcf7d89?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="ME" />
          <p>Mechanical Engineering</p>
        </div>
        <div className="program-card">
          <img src="https://plus.unsplash.com/premium_photo-1667509248428-658d1be12141?q=80&w=872&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="CE" />
          <p>Civil Engineering</p>
        </div>
        <div className="program-card">
          <img src="https://plus.unsplash.com/premium_photo-1682088344933-f70f2a5a083f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="ECE" />
          <p>Electronics Engineering</p>
        </div>
      </div>

      {/* ---------- Our Blog Section ---------- */}
      <h2>Our Blog & College Information</h2>
      <div className="blog-list">
        <div className="blog-card">
          <h3>Life at Sunrise College</h3>
          <p>
            🌅 Campus Environment

            Sunrise College offers a vibrant campus life where students can engage in various activities beyond academics. The campus is designed to foster a sense of community and belonging, providing spaces for social interaction, relaxation, and recreation. Students often participate in outdoor events, engage in group studies, and enjoy the serene surroundings that the campus offers....
          </p>
          <a

            target="_blank"
            rel="noopener noreferrer"
            className="read-more"
          >
            Read More
          </a>
        </div>

        <div className="blog-card">
          <h3>Placements & Opportunities</h3>
          <p>
            🎯 Placement Assistance & Support

            Sunrise College emphasizes early career readiness, providing 100% placement assistance to its students. The college's proactive approach includes:

            Hands-on Experience: Students engage in practical projects and internships to build real-world skills.

            Career Coaching: Regular sessions on resume building, interview preparation, and soft skills development.

            Industry Exposure: Collaborations with various industries to offer students insights into their respective fields.
          </p>
          <a

            target="_blank"
            rel="noopener noreferrer"
            className="read-more"
          >
            Read More
          </a>
        </div>

        <div className="blog-card">
          <h3>Research & Innovation</h3>
          <p>
            🔬 Research and Innovation Initiatives

            Innovative Curriculum: Tailored for programs like BBA, BCA, and BCom, the curriculum aims to cultivate thought leaders and visionaries by integrating contemporary knowledge and practices.
            ExeSunrise
            Holistic Development Programs: Recognizing the importance of skills like leadership, organization, and communication, Sunrise College has pioneered programs to address these areas, fostering holistic development through innovative approaches.
            ExeSunrise
          </p>
          <a

            target="_blank"
            rel="noopener noreferrer"
            className="read-more"
          >
            Read More
          </a>
        </div>
      </div>
    </section>
  );
};

export default Programs;
