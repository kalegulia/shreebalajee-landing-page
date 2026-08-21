import { useState, useEffect } from 'react';
import './banner.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { FaFacebookF, FaWhatsapp, FaYoutube, FaInstagram } from "react-icons/fa";
import JoinusModal from '../JoinusModal/JoinusModal';
import manImage from '../../assets/maan.png';
import phoImage from '../../assets/pho.png';

const Banner = () => {
  const [openModal, setOpenModal] = useState(false);
  const [showDonateButton, setShowDonateButton] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const isMobile = window.innerWidth <= 1024;
      
      if (isMobile) {
        setShowDonateButton(true);
      } else {
        if (scrollPosition > 100) {
          setShowDonateButton(true);
        } else {
          setShowDonateButton(false);
        }
      }
    };

    // Initial check
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div className="banner-carousel">
      <Swiper
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide>
          <div className="slide charity-slide-new">
            <img 
              src={manImage} 
              alt="Banner" 
              className="banner-full-image banner-desktop-image"
            />
            <img 
              src={phoImage} 
              alt="Banner Mobile" 
              className="banner-full-image banner-mobile-image"
            />
          </div>
        </SwiperSlide>
      </Swiper>

      <div className={`fixed-donate-button ${showDonateButton ? 'visible' : 'hidden'}`}>
        <a 
          href="https://u.payu.in/trCS6yHpzdfu"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            if (window.fbq) {
              window.fbq('track', 'InitiateCheckout', {}, { eventID: 'donate_click_' + Date.now() });
            }
          }}
        >
          Donate Us
        </a>
      </div>

      <aside className="social-rail" aria-label="Social links">
        <a href="https://www.facebook.com/share/1BkEAid7gQ/" className="social-rail__btn social-rail__btn--fb" aria-label="Facebook" target="_blank">
          <FaFacebookF />
        </a>

        <a
          href="https://chat.whatsapp.com/BtPCkOLUSfGKGSXA06bVts"
          target="_blank"
          rel="noopener noreferrer"
          className="social-rail__btn social-rail__btn--wa"
          aria-label="WhatsApp"
        >
          <FaWhatsapp />
        </a>

        <a href="https://www.instagram.com/shreebalajeesansthan?igsh=Z2QwNjMxdXh0ZTdq" className="social-rail__btn social-rail__btn--int" aria-label="Instagram" target="_blank">
          <FaInstagram />
        </a>

        <a href="https://www.youtube.com/@ShreebalajeeSansthan/videos" className="social-rail__btn social-rail__btn--yt" aria-label="YouTube" target="_blank">
          <FaYoutube />
        </a>
      </aside>

      <JoinusModal open={openModal} onClose={() => setOpenModal(false)} />
    </div>
  );
};

export default Banner;
