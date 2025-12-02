import React from "react";
import "./Home.css";
/*import profile from "../assets/profile.png";*/

function Home() {
    return(
       <div className="home-container">
          <div className="='home-left">

            <p>Hi. I am Swati.</p>
           <h3>Software Engineer | UI Developer</h3>

           <p> I build clean, responsive web applications using React, JavaScript,
               HTML/CSS and SQL. I enjoy creating beautiful user interfaces and
               solving real-world problems through code.</p>
       </div>
      
       <div className="contact-info">
          <p>📧 swatibandaru09@gmail.com</p>
          <p>📞 +91 9182012061</p>
        </div>

       </div>
       

    );
}
export default Home;