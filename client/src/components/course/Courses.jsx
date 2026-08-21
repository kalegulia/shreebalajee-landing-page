import "./courses.scss";
import bannerImage from '../../img/banner.jpg';

const Courses = () => {
  return (
    <section className="courses-section" id="courses">
      <div className="courses-banner">
        <img src={bannerImage} alt="Children learning" className="banner-image" />
        <div className="banner-overlay"></div>
      </div>
    </section>
  );
};

export default Courses;
