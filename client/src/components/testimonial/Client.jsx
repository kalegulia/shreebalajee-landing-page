import React, { useEffect } from 'react';
import "./client.css";
import { useDispatch, useSelector } from 'react-redux';
// import { getTestimonialThunk } from '../../features/testimonial/testimonialSlice';

const Client = () => {

    // const dispatch = useDispatch();

    // useEffect(() => {
    //     dispatch(getTestimonialThunk());
    // }, [])

    // const clientState = useSelector((state) => state?.testimonial?.testimonial)
    // const items = Array.isArray(clientState) ? clientState : [];

    useEffect(() => {
        const swiper = new Swiper('.js__client__slider',{
            grabCursor: true,
            loop: true,
            spaceBetween: 30,
            autoplay: {
                delay: 2000,
            },
            // pagination:{
            //     el: '.js__gallery__pagination',
            //     clickable: true,
            // },
            breakpoints:{
                767:{
                    slidesPerView: 3
                }
            }
        })
    }, []);

  return (
    <>
        <div className="container testimonial_main_container">
            <div className="testimonial_heading_wrap">
                <h4>Our Testimonials</h4>
                <h2>What Our Customers Say About Us</h2>
            </div>
            <div className="clients__contaienr">
                <div className="swiper js__client__slider">
                    <div className='swiper-wrapper'>
{/* 
                      {
                        items?.map((test,index) =>{
                            return(
                                <>
                                    <div key={index} data-aos="fade-up" className="swiper-slide team__card">
                                        <div className="client_name">
                                            <h3>{test?.name}</h3>
                                        </div>
                                        <div className="testi_img">
                                        <img className='img-fluid' src={test?.images[0]?.url} alt="" />
                                        </div>
                                        <p></p>
                                        <div className="testimonials__ratings">
                                            <i className="fa fa-star"></i>
                                            <i className="fa fa-star"></i>
                                            <i className="fa fa-star"></i>
                                            <i className="fa fa-star"></i>
                                            <i className="fa fa-star"></i>
                                        </div>
                                        <div className="client_review_conte">
                                            <p>{test?.comment}</p>
                                        </div>
                                    </div>
                                </>
                            )
                        })
                      } */}

                         <div data-aos="fade-up" className="swiper-slide team__card">
                            <div className="client_name">
                                <h3>Vasant Kumar</h3>
                            </div>
                            <div className="testi_img">
                                <img src={`https://cdn-icons-png.flaticon.com/512/3135/3135715.png`} alt="" />
                            </div>
                            <p></p>
                            <div className="testimonials__ratings">
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                            </div>
                            <div className="client_review_conte">
                                <p>Thanks to Technospert Seva Foundation, my children now have access to nutritious meals and educational support. They have truly made a difference in our lives.</p>
                            </div>
                        </div> 

                        <div data-aos="fade-up" className="swiper-slide team__card">
                            <div className="client_name">
                                <h3>Karun Mishra</h3>
                            </div>
                            <div className="testi_img">
                                <img src={`https://cdn-icons-png.flaticon.com/512/3135/3135715.png`} alt="" />
                            </div>
                            <p></p>
                            <div className="testimonials__ratings">
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                            </div>
                            <div className="client_review_conte">
                                <p>I've seen firsthand the impact of their programs in empowering communities through education and support</p>
                            </div>
                        </div> 

                        <div data-aos="fade-up" className="swiper-slide team__card">
                            <div className="client_name">
                                <h3>Amit Kinha</h3>
                            </div>
                            <div className="testi_img">
                                <img src={`https://cdn-icons-png.flaticon.com/512/3135/3135715.png`} alt="" />
                            </div>
                            <p></p>
                            <div className="testimonials__ratings">
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                            </div>
                            <div className="client_review_conte">
                                <p>Receiving clothing and hygiene kits from Technospert Seva Foundation has restored our dignity. We are grateful for their compassion and support during challenging times.</p>
                            </div>
                        </div>  
                        <div data-aos="fade-up" className="swiper-slide team__card">
                            <div className="client_name">
                                <h3>Jatin</h3>
                            </div>
                            <div className="testi_img">
                                <img src={`https://cdn-icons-png.flaticon.com/512/3135/3135715.png`} alt="" />
                            </div>
                            <p></p>
                            <div className="testimonials__ratings">
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                            </div>
                            <div className="client_review_conte">
                                <p>The professionals at Technospert demonstrate a high level of expertise and dedication. They deliver results on time and are always open to feedback..</p>
                            </div>
                        </div> 
                        
                    </div>
                </div>
                <div className="swiper-pagination js__gallery__pagination"></div>
            </div>

        </div>
    </>
  )
}

export default Client