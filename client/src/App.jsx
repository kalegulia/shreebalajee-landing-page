import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.scss'
import About from './components/about/About'
import Advisors from './components/advisors/Advisors'
import Banner from './components/banner/Banner'
import ContactInfo from './components/contactInfo/ContactInfo'
import Courses from './components/course/Courses'
import CourseSlider from './components/courseSlider/CourseSlider'
import Events from './components/events/Events'
import Faq from './components/faq/Faq'
import Footer from './components/footer/Footer'
import Gallery from './components/gallery/Gallery'
import Map from './components/map/Map'
import Navbar from './components/navBar/Navbar'
import Numcount from './components/numcount/Numcount'
import StudentsReview from './components/studentsReview/StudentsReview'
import SwiperLayout from './components/swiper/SwiperLayout'
import Client from './components/testimonial/Client'
import TopCategories from './components/topCategories/TopCategories'
import UnService from './components/underService/UnService'
import ThankYou from './components/thankYou/ThankYou'

function HomePage() {
  return (
    <>
      <section id='home' className='header__wrapper__container'>
        <Navbar />
      </section>
      <section id='banner' className='header__wrapper__container'>
        <Banner />
      </section>
        <section id='Numcount' className='courses__container_fluid'>
        <Numcount />
      </section>
       <section id='about' className='header__wrapper__container'>
        <About />
      </section>
      <section id='courses' className='courses__container_fluid'>
        <Courses />
      </section> 
      
       <section id='TopCategories' className='courses__container_fluid'>
        <TopCategories />
      </section>
       <section id='Advisors' className='courses__container_fluid'>
        <Advisors />
      </section>
      {/* <section id='SwiperLayout' className='courses__container_fluid'>
        <SwiperLayout />
      </section> */}
      {/* <section id='CourseSlider' className='courses__container_fluid'>
        <CourseSlider />
      </section> */}

     
      {/* <section id='services' className='service__container__fluid'>
        <UnService />
      </section> */}
     
      
    
      <section id='Events' className='courses__container_fluid'>
        <Events />
      </section>
      <section id='Gallery' className='courses__container_fluid'>
        <Gallery />
      </section>
      {/* <section id='StudentsReview' className='courses__container_fluid'>
        <StudentsReview />
      </section> */}
      <section id='ContactInfo' className='courses__container_fluid'>
        <ContactInfo />
      </section>
      {/* <section id='faq' className='container-fluid client_container_fluid'>
        <Faq />
      </section>
      <section id='testimonials' className='container-fluid client_container_fluid'>
        <Client />
      </section> */}

      {/* <div className="map__container__fluid">
        <Map />
      </div> */}
      <div id='footer' className="footer__container__main container-fluid">
        <Footer />
      </div>
    
    </>
  )
}

function App() {

  useEffect(() => {
    if (window.fbq) {
      window.fbq('track', 'PageView');
    }
  }, []);
  
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/thank-you" element={<ThankYou />} />
    </Routes>
  )
}

export default App
