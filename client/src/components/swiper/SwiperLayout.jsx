// SwiperLayout.jsx
import React, { useState } from 'react';
import './swiperLayout.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import img1 from '../../img/cr1.jpg';
import img2 from '../../img/gr3.jpg';
import img3 from '../../img/gr1.jpg';
import img4 from '../../img/gr.jpg';

// import JoinusModal
import JoinusModal from '../JoinusModal/JoinusModal';

const courseData = [
  {
    image: img1,
    price: '$100',
    teacher: 'JONATHON KIYAM',
    rating: '4.9 (2,655)',
    title: 'Web Development',
    description:
      'RPS Society for Education’s Web Development program trains students in HTML, CSS, JavaScript, PHP, Node.js, SQL, and MongoDB. Learn to build responsive, dynamic websites with hands-on projects and industry tools.',
    students: '6,690',
    duration: '16:00',
  },
  {
    image: img2,
    price: '$48',
    teacher: 'HUMA PARK',
    rating: '4.4 (16,465)',
    title: 'Data Analyst',
    description:
      'RPS Society for Education’s Data Analyst program trains students in Excel, SQL, Python, Power BI, and Data Visualization. Master the skills to turn raw data into meaningful insights for better decision-making.',
    students: '6,690',
    duration: '16:00',
  },
  {
    image: img3,
    price: '$54',
    teacher: 'PROKASH TIMER',
    rating: '5 (7,890)',
    title: 'DCA + Internet with AI',
    description:
      'The Diploma in Computer Applications (DCA) + Internet with AI program at RPS Society for Education provides a strong foundation in computer skills, internet usage, and an introduction to Artificial Intelligence.',
    students: '6,690',
    duration: '16:00',
  },
  {
    image: img4,
    price: '$14',
    teacher: 'PROKASH TIMER',
    rating: '5 (7,890)',
    title: 'Graphic Design Course',
    description:
      'At RPS Society for Education, our Graphic Design course helps students master the art of visual communication using industry-standard tools. From print to digital media, we prepare you to create impactful designs.',
    students: '6,690',
    duration: '16:00',
  },
];

const SwiperLayout = () => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <div className="popular-courses">
      <div className="container">
        <div className="section-header">
          <h2>Popular Courses</h2>
          <p>
            Discourse assurance estimable applauded to so. Him everything
            melancholy uncommonly but solitude inhabiting projection off.
            Connection stimulated estimating excellence an to impression.
          </p>
        </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          loop
          spaceBetween={30}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          autoplay={{ delay: 2000 }}
        >
          {courseData.map((course, index) => (
            <SwiperSlide key={index}>
              <div className="course-card">
                <img src={course.image} alt="course" />
                <div className="price">Price: {course.price}</div>
                <div className="info">
                  <h4>{course.title}</h4>
                  <p>{course.description}</p>
                  <div className="meta">
                    <button
                      className="enroll-btn"
                      onClick={() => setOpenModal(true)}
                    >
                      ENROLL NOW
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Modal integrate */}
        <JoinusModal open={openModal} onClose={() => setOpenModal(false)} />
      </div>
    </div>
  );
};

export default SwiperLayout;
