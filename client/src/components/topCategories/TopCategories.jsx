import "./topCategories.scss";
import lineImage from '../../assets/line.png';
import img1 from '../../img/gr1.jpg';
import img2 from '../../img/gr2.jpg';
import img3 from '../../img/gr3.jpg';
import img4 from '../../img/gr4.jpg';
import img5 from '../../img/gr5.jpg';
import img6 from '../../img/gr6.jpg';

const journeyItems = [
  { image: img1, title: "Community gathering" },
  { image: img2, title: "Women skill training" },
  { image: img3, title: "Education program" },
  { image: img4, title: "Health awareness camp" },
  { image: img5, title: "Aid distribution" },
  { image: img6, title: "Community service" }
];

const TopCategories = () => {
  return (
    <section className="journey-section" id="TopCategories">
      <div className="journey-container">
        <div className="journey-header">
          <h2 className="journey-title">Our Journey of Change</h2>
          <img src={lineImage} alt="Line" className="title-line" />
          <p className="journey-subtitle">Moments that inspire us to keep working</p>
        </div>

        <div className="journey-grid">
          {journeyItems.map((item, index) => (
            <div key={index} className="journey-card">
              <img src={item.image} alt={item.title} className="journey-image" />
              <div className="journey-overlay">
                <h3 className="journey-card-title">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopCategories;
