import './about.scss';
import donateImage1 from '../../img/about.jpg';
import mobImage from '../../assets/mob.png';
import logo from '../../assets/logo1.png';
import lineImage from '../../assets/line.png';

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-wrapper">
        <div className="org-header">
          <img src={logo} alt="Logo" className="org-logo" />
          <div className="title-wrapper">
            <h1 className="org-title">Shree Balajee Sansthan</h1>
            <img src={lineImage} alt="Line" className="title-line" />
          </div>
        </div>

        <div className="about-container">
          <div className="title-section">
            <h2 className="about-title">About Us</h2>
            <img src={lineImage} alt="Line" className="about-line" />
          </div>
          
          <div className="about-content">
            <div className="about-left">
              <p className="about-intro">
                <span className="org-name">Shree Balajee Sansthan</span> is a Mirzapur-based NGO 
                dedicated to breaking the cycle of rural poverty. Through grassroots initiatives, 
                they have successfully educated over <span className="highlight-green">14,000 children</span> and 
                provided more than <span className="highlight-green">8 million</span> nutritious meals. 
                Their reach extends to <span className="highlight-green">1,000+ villages</span> offering 
                vital support to over <span className="highlight-green">8,000 families</span>.
              </p>

              <p className="about-description">
                By providing vocational training and financial literacy, they <span className="highlight-green">empower women</span> to 
                achieve lasting economic independence. The organization also strengthens communities through <span className="highlight-green">health camps</span> and 
                essential infrastructure development. Every contribution is transformed into tangible <span className="highlight-green">hope</span>, 
                dignity, and long-term social change for those in need.
              </p>
            </div>

            <div className="about-right">
              <div className="about-image-wrapper">
                <img src={donateImage1} alt="Child with food" className="about-image" />
                <img src={mobImage} alt="Mobile view" className="about-image-mobile" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
