import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./courseSlider.scss";

import courseImage from "../../img/gr1.jpg"; 
import courseImag from "../../img/gr.jpg"; 
import courseImag1 from "../../img/gr2.jpg";
import courseImag2 from "../../img/gr3.jpg";
import courseImag3 from "../../img/gr4.jpg";
import courseImag4 from "../../img/gr5.jpg";
import courseImag5 from "../../img/gr6.jpg";
import courseImag6 from "../../img/gr7.jpg";
import courseImag7 from "../../img/gr8.jpg";
import courseImag8 from "../../img/gr9.jpg";
import courseImag9 from "../../img/gr10.jpg";
import courseImag10 from "../../img/gr11.jpg";
import JoinusModal from '../JoinusModal/JoinusModal';




const CourseSlider = () => {
  const [openModal, setOpenModal] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const courses = [
    {
      title: "DCA + Internet With AI",
      description:
        "RPS Society for Education’s DCA + Internet with AI program builds strong computer fundamentals with MS Office, internet skills, and typing. It also introduces you to the basics of Artificial Intelligence for a future-ready career.",
        learning1:"NotePad",
        learning2:"WordPad",
        learning3:"MS Paint",
        learning4:"MS Word",
        learning5:"MS Excel",
        learning6:"Hindi + English Typing",
      author: "R.P.S. Society for Education",
      students: 155,
      rating: 4.5,
      image: courseImage,
    },
    {
      title: "Graphic And Interactive Design",
      description:
        "RPS Society for Education’s Graphic & Interactive Design program blends creativity with technology to craft engaging visuals and user experiences. Learn design tools and interactive media to build a future in digital creativity.",
      learning1:"Adobe PageMaker",
      learning2:"Photoshop 2020",
      learning3:"CorelDRAW",
      learning4:"Canva",
      learning5:"Social Media & Digital Content Creation",
      learning6:"Basics of Branding & Layout Design",
      author: "R.P.S. Society for Education",
      students: 455,
      rating: 4.5,
      image: courseImag,
    },
    {
      title: "Web Development",
      description:
        "RPS Society for Education’s Web Development program trains students in HTML, CSS, JavaScript, PHP, Node.js, SQL, and MongoDB. Learn to build responsive, dynamic websites with hands-on projects and industry tools.RPS Society for Education’s Web Development program trains students in HTML, CSS, JavaScript, PHP, Node.js, SQL, and MongoDB. Learn to build responsive, dynamic websites with hands-on projects and industry tools.",
      learning1:"HTML",
      learning2:"CSS",
      learning3:"JavaScript",
      learning4:"GitHub",
      learning5:"Node.jsn",
      learning6:"MongoDB etc.",
      author: "R.P.S. Society for Education",
      students: 455,
      rating: 4.5,
      image: courseImag1,
    },
    {
      title: "Data Analyst",
      description:
        "RPS Society for Education’s Data Analyst program builds strong skills in Math, Statistics, Excel, SQL, Python, and Power BI. Students learn to analyze, visualize, and interpret data effectively. This course prepares you to transform data into insights for smarter business decisions.",
      learning1:"Math & Statistics",
      learning2:"Excel",
      learning3:"SQL",
      learning4:"Python",
      learning5:"Data Visualization",
      learning6:"Power BI",
      author: "R.P.S. Society for Education",
      students: 455,
      rating: 4.5,
      image: courseImag2,
    },
    {
      title: "Digital Marketing",
      description:
        "The Digital Marketing Program by RPS Society for Education is designed to provide complete practical knowledge of online marketing. This course helps students understand how to grow businesses online, increase brand visibility, and generate quality leads and sales.",
      learning1:"Digital Marketing Fundamentals",
      learning2:"Search Engine Optimization (SEO)",
      learning3:"Social Media Marketing (Facebook, Instagram, YouTube)",
      learning4:"Google Ads & Paid Advertising",
      learning5:"Content Marketing & Copywriting",
      learning6:"Email Marketing",
      author: "R.P.S. Society for Education",
      students: 455,
      rating: 4.5,
      image: courseImag3,
    },
    {
      title: "Programming",
      description:
        "The Programming Program by RPS Society for Education is designed to build a strong foundation in coding and software development. This course helps students understand core programming concepts, logic building, and real-world problem solving.",
      learning1:"Programming Logic & Problem Solving",
      learning2:"C & C++ Programming",
      learning3:"Java Programming",
      learning4:"Python Programming",
      learning5:"Object-Oriented Programming (OOPs)",
      learning6:"Data Structures & Algorithms (Basics)",
      author: "R.P.S. Society for Education",
      students: 455,
      rating: 4.5,
      image: courseImag4,
    },
    {
      title: "Diploma in Computer Teacher Training (D.C.T.T.)",
      description:
        "The Diploma in Computer Teacher Training (D.C.T.T.) by RPS Society for Education is designed to prepare skilled and confident computer teachers. This program builds strong knowledge of computer fundamentals along with modern teaching methodologies.",
      learning1:"Computer Fundamentals & Operating Systems",
      learning2:"MS Office (Word, Excel, PowerPoint)",
      learning3:"Programming Basics (C / C++ / Python – Introduction)",
      learning4:"Internet, Email & Digital Tools",
      learning5:"Computer Hardware & Troubleshooting",
      learning6:"Teaching Methodology & Classroom Management",
      author: "R.P.S. Society for Education",
      students: 455,
      rating: 4.5,
      image: courseImag5,
    },
    {
      title: "Tally Prime + GST",
      description:
        "The Tally Prime + GST Program by RPS Society for Education is designed to provide complete practical training in accounting, taxation, and business compliance. This course helps students gain hands-on experience in Tally Prime with real-world GST concepts.",
      learning1:"Accounting Fundamentals",
      learning2:"Tally Prime Software",
      learning3:"Company Creation & Ledger Management",
      learning4:"GST Concepts & Compliance",
      learning5:"GST Returns (GSTR-1, GSTR-3B)",
      learning6:"Purchase, Sales & Inventory Management",
      author: "R.P.S. Society for Education",
      students: 455,
      rating: 4.5,
      image: courseImag6,
    },
    {
      title: "Desktop Publishing (D.T.P.)",
      description:
        "The Desktop Publishing (D.T.P.) Program by RPS Society for Education is designed to develop creative and technical skills in digital design and print media. This course provides hands-on training in industry-standard design tools and layout techniques.",
      learning1:"Fundamentals of Desktop Publishing",
      learning2:"Adobe Photoshop",
      learning3:"CorelDRAW",
      learning4:"Adobe InDesign",
      learning5:"Page Layout & Design Principles",
      learning6:"Logo, Banner & Poster Designing",
      author: "R.P.S. Society for Education",
      students: 455,
      rating: 4.5,
      image: courseImag7,
    },
    {
      title: "Diploma in Computer Application with AI",
      description:
        "The Diploma in Computer Application with AI Program by RPS Society for Education is designed to build strong computer fundamentals along with an introduction to Artificial Intelligence. This course equips students with practical IT skills, programming basics, and AI concepts required in today’s digital world.",
      learning1:"Computer Fundamentals & Operating Systems",
      learning2:"MS Office (Word, Excel, PowerPoint)",
      learning3:"Programming Basics (C / Python)",
      learning4:"Database Fundamentals",
      learning5:"Introduction to Artificial Intelligence",
      learning6:"Machine Learning Concepts (Basics)",
      author: "R.P.S. Society for Education",
      students: 455,
      rating: 4.5,
      image: courseImag8,
    },
    {
      title: "Artificial Intelligence (AI) Fundamentals",
      description:"RPS Society for Education’s Artificial Intelligence (AI) program introduces learners to smart technologies shaping the future. The course covers AI basics, machine learning concepts, practical tools, and real-world applications to build a future-ready digital career.",
      learning1: "Introduction to Artificial Intelligence",
      learning2: "Basics of Machine Learning",
      learning3: "AI Tools & Applications",
      learning4: "Chatbots & Virtual Assistants",
      learning5: "Data Handling & AI Logic",
      learning6: "Ethics & Future Scope of AI",
      author: "R.P.S. Society for Education",
      students: 155,
      rating: 4.5,
      image: courseImag9,
    },
    {
      title: "Professional Content Creator",
      description:"RPS Society for Education’s Content Creator program is designed to develop creative and digital skills for modern platforms. The course focuses on content planning, graphic designing, video editing, social media management, and personal branding to help learners build a successful online career.",
      learning1: "Content Planning & Scripting",
      learning2: "Graphic Designing (Post & Thumbnail)",
      learning3: "Video Editing & Reels Creation",
      learning4: "Social Media Platforms & Growth",
      learning5: "YouTube & Instagram Monetization",
      learning6: "Freelancing & Personal Branding",
      author: "R.P.S. Society for Education",
      students: 155,
      rating: 4.5,
      image: courseImag10,
    },
  ];

  const renderCourseCard = (course, index) => (
    <div className={`course-card ${index % 2 === 0 ? 'card-left' : 'card-right'}`}>
      <div className="card-number">{String(index + 1).padStart(2, '0')}</div>
      
      <div className="image-section">
        <img src={course.image} alt={course.title} />
        <div className="image-overlay">
          <div className="overlay-pattern"></div>
        </div>
        <div className="course-overlay">
          <span className="course-badge">
            <i className="fa-solid fa-star"></i>
            FEATURED
          </span>
        </div>
      </div>
      
      <div className="content-section">
        <div className="course-header">
          <div className="course-category">
            <span className="category-dot"></span>
            Professional Course
          </div>
          <h2 className="course-title">{course.title}</h2>
          <div className="course-rating">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="star">★</span>
              ))}
            </div>
            <span className="rating-text">({course.rating}) • {course.students}+ Students</span>
          </div>
        </div>
        
        <p className="course-description">{course.description}</p>

        <div className="learning-outcomes">
          <h4>
            <i className="fa-solid fa-graduation-cap"></i>
            What You'll Master
          </h4>
          <div className="skills-container">
            <div className="skills-grid">
              <div className="skill-item">
                <span className="skill-icon">🎯</span>
                {course.learning1}
              </div>
              <div className="skill-item">
                <span className="skill-icon">💻</span>
                {course.learning2}
              </div>
              <div className="skill-item">
                <span className="skill-icon">🚀</span>
                {course.learning3}
              </div>
              <div className="skill-item">
                <span className="skill-icon">⚡</span>
                {course.learning4}
              </div>
              <div className="skill-item">
                <span className="skill-icon">🎨</span>
                {course.learning5}
              </div>
              <div className="skill-item">
                <span className="skill-icon">📊</span>
                {course.learning6}
              </div>
            </div>
          </div>
        </div>

        <div className="course-footer">
          <div className="instructor-info">
            <div className="instructor-avatar">
              <i className="fa-solid fa-user-tie"></i>
            </div>
            <div className="instructor-details">
              <span className="instructor-label">Expert Instructor</span>
              <span className="instructor-name">{course.author}</span>
            </div>
          </div>
          
          <button
            className="enroll-btn"
            onClick={() => setOpenModal(true)}
          >
            <span className="btn-text">Enroll Now</span>
            <div className="btn-icon">
              <i className="fa-solid fa-arrow-right"></i>
            </div>
            <div className="btn-ripple"></div>
          </button>
        </div>
      </div>
      
      <div className="card-decoration">
        <div className="decoration-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="container course-slider">
      <div className="section-header">
        <div className="header-decoration">
          <div className="decoration-circle circle-1"></div>
          <div className="decoration-circle circle-2"></div>
          <div className="decoration-circle circle-3"></div>
        </div>
        <h2 className="section-title">
          <span className="title-highlight">Our Featured</span> Courses
        </h2>
        <p className="section-subtitle">Discover our comprehensive range of professional courses designed to enhance your skills</p>
        <div className="title-underline"></div>
      </div>
      
      {/* Desktop: Swiper, Mobile: Grid */}
      {!isMobile ? (
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation={true}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop={true}
          className="course-swiper"
        >
          {courses.map((course, index) => (
            <SwiperSlide key={index}>
              {renderCourseCard(course, index)}
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <div className="courses-grid">
          {courses.map((course, index) => (
            <div key={index}>
              {renderCourseCard(course, index)}
            </div>
          ))}
        </div>
      )}
      
      <JoinusModal open={openModal} onClose={() => setOpenModal(false)} />
    </div>
  );
};

export default CourseSlider;
