import { useState } from 'react';
import './gallery.scss';
import { FaYoutube, FaChevronLeft, FaChevronRight, FaImage, FaVideo } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import pic from "../../assets/1.jpg"
import pic1 from "../../assets/2.jpg"
import pic2 from "../../assets/3.jpg"
import pic3 from "../../assets/4.jpg"
import pic4 from "../../assets/5.jpg"
import pic5 from "../../assets/6.jpg"
import pic6 from "../../assets/7.jpg"
import pic7 from "../../assets/8.jpg"
import vid from "../../assets/vid.png"
import vid1 from "../../assets/vid1.png"
import vid2 from "../../assets/vid2.png"
import vid3 from "../../assets/vid3.png"




const Gallery = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [showVideo, setShowVideo] = useState(false);
  const [activeTab, setActiveTab] = useState('photos'); // 'photos' or 'videos'

  const galleryImages = [
    { id: 1, src: pic , alt: 'Shree Balajee Sansthan' },
    { id: 2, src: pic1 , alt: 'Shree Balajee Sansthan' },
    { id: 3, src: pic2 , alt: 'Shree Balajee Sansthan' },
    { id: 4, src: pic3, alt: 'Shree Balajee Sansthan' },
    { id: 5, src: pic4 , alt: 'Shree Balajee Sansthan' },
    { id: 6, src: pic5 , alt: 'Shree Balajee Sansthan' },
    { id: 7, src: pic6, alt: 'Shree Balajee Sansthan' },
    { id: 8, src: pic7, alt: 'Shree Balajee Sansthan' },
  ];

  const galleryVideos = [
    { id: 1, videoId: 'Ptl5A_dUi34', title: 'Shree Balajee Sansthan', thumbnail: vid },
    { id: 2, videoId: 'Lo_a-GK10MI', title: 'Shree Balajee Sansthan', thumbnail: vid1 },
    { id: 3, videoId: 'JrdblVEKGLo', title: 'Education Program', thumbnail: vid2 },
    { id: 4, videoId: 'ZV8Sj_0c818', title: 'Success Stories', thumbnail: vid3 },
  ];

  const handlePrevious = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

  const openVideo = (videoId) => {
    setShowVideo(videoId);
  };

  return (
    <section className="gallery-section">
      <div className="gallery-header">
        <h2>Our Gallery</h2>
        <p>Moments that inspire change</p>
        
        <div className="tab-buttons">
          <button 
            className={`tab-btn ${activeTab === 'photos' ? 'active' : ''}`}
            onClick={() => setActiveTab('photos')}
          >
            <FaImage /> Photos
          </button>
          <button 
            className={`tab-btn ${activeTab === 'videos' ? 'active' : ''}`}
            onClick={() => setActiveTab('videos')}
          >
            <FaVideo /> Videos
          </button>
        </div>
      </div>

      {activeTab === 'photos' && (
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={10}
          slidesPerView={2}
          slidesPerGroup={2}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
          breakpoints={{
            768: {
              slidesPerView: 4,
              slidesPerGroup:4,
              spaceBetween: 20
            }
          }}
          className="gallery-swiper"
        >
          {galleryImages.map((image, index) => (
            <SwiperSlide key={image.id}>
              <div 
                className="gallery-item"
                onClick={() => setSelectedIndex(index)}
              >
                <img src={image.src} alt={image.alt} />
                <div className="gallery-overlay">
                  <span>{image.alt}</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}

      {activeTab === 'videos' && (
        <div className="gallery-grid">
          {galleryVideos.map((video) => (
            <div 
              key={video.id} 
              className="gallery-item video-item"
              onClick={() => openVideo(video.videoId)}
            >
              <img src={video.thumbnail} alt={video.title} />
              <div className="gallery-overlay">
                <FaYoutube className="play-icon" />
                <span>{video.title}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedIndex !== null && (
        <div className="gallery-modal" onClick={() => setSelectedIndex(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedIndex(null)}>×</button>
            <button className="nav-btn prev-btn" onClick={handlePrevious}>
              <FaChevronLeft />
            </button>
            <img src={galleryImages[selectedIndex].src} alt={galleryImages[selectedIndex].alt} />
            <button className="nav-btn next-btn" onClick={handleNext}>
              <FaChevronRight />
            </button>
          </div>
        </div>
      )}

      {showVideo && (
        <div className="video-modal" onClick={() => setShowVideo(false)}>
          <div className="video-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowVideo(false)}>×</button>
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${showVideo}?autoplay=1`}
              title="YouTube video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
