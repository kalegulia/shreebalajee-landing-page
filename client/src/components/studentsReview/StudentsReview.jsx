import React from 'react';
import './studentsReview.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import img1 from '../../img/7.jpg';
import img2 from '../../img/8.jpg';
import img3 from '../../img/9.jpg';

const reviews = [
  {
    name: 'Anjali Sharma',
    title: 'Development Student',
    text: 'The training here is very practical and industry-focused. It really helped me improve my skills and confidence.',
    image: img1,
  },
  {
    name: 'Rahul Verma',
    title: 'Biology Student',
    text: 'RPS Society for Education gave me the opportunity to learn Web Development with hands-on projects. Now I feel job-ready.',
    image: img2,
  },
   {
    name: 'Amit Kumar',
    title: 'Development Student',
    text: 'Along with technical skills, they also guided us in career growth and discipline. I truly recommend RPS to every student',
    image: img3,
  },
  // Add more objects for additional reviews
];

const StudentsReview = () => {
  return (
    <div className="students-review">
      <div className="container">
        <h2 className="section-title">Students Review</h2>
        <p className="subtitle">
          Able an hope of body. Any nay shyness article matters own removal nothing his forming. Gay
          own additions education satisfied the perpetual. If he cause manor happy. Without farther
          she exposed saw man led. Along on happy could cease green oh.
        </p>

        <Swiper
          slidesPerView={1}
          spaceBetween={30}
        //   pagination={{ clickable: true }}
        //   navigation={true}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
          }}
          modules={[Autoplay]}
           autoplay={{ delay: 2000 }}
          className="students-swiper"
        >
          {reviews.map((review, index) => (
            <SwiperSlide key={index}>
              <div className="card">
                <img src={review.image} alt={review.name} />
                <div className="card-content">
                  <p className="text">{review.text}</p>
                  <h4 className="name">{review.name}</h4>
                  <p className="title">{review.title}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default StudentsReview;
