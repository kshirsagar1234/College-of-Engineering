import React from "react";
import "./CampusLife.css";

const CampusLife = () => {
  return (
    <section className="campus-life" id="campus">
      <div className="campus-overlay">
        <h2>Campus Life</h2>
        <p>
          At Sunrise College of Engineering, students experience vibrant campus life filled with sports,
          cultural events, clubs, and modern facilities.
        </p>

        <div className="campus-media">
          {/* Video */}
          <div className="campus-video">
            <video controls autoPlay loop muted>
              <source src="https://www.pexels.com/download/video/31847393/" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
             <video controls autoPlay loop muted>
              <source src="https://www.pexels.com/download/video/19314119/" type="video/mp4" />
              Your browser does not support the video tag.
            </video><br/>
             <video controls autoPlay loop muted>
              <source src="https://www.pexels.com/download/video/7945680/" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <video controls autoPlay loop muted>
              <source src="https://www.pexels.com/download/video/3209298/" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Images */}
          <div className="campus-images">
            <img src="https://images.unsplash.com/photo-1622604647545-0cada2f34470?q=80&w=875&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Sports" />
            <img src="https://plus.unsplash.com/premium_photo-1754251438585-424f57ed3baf?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Campus Life" />
            <img src="https://plus.unsplash.com/premium_photo-1664300897489-fd98eee64faf?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Library" />
           
          </div>
        </div>
      </div>
    </section>
  );
};

export default CampusLife;
