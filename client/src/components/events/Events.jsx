import './events.scss';
import lineImage from '../../assets/line.png';
import img1 from '../../img/1.jpg';
import img2 from '../../img/2.jpg';
import img3 from '../../img/3.jpg';

const stories = [
  {
    img: img1,
    title: "प्रिया की नई सुबह",
    description: "कभी किताबें खरीदना भी मुश्किल था, पर अब आपकी मदद से मैं अपनी कक्षा की टॉपर हूँ। मेरा सपना है—एक दिन मैं भी अध्यापिका बनकर और बच्चों का भविष्य संवारूँ।",
    location: "प्रिय्या, उम्र 12 वर्ष"
  },
  {
    img: img2,
    title: "गीता की आत्मनिर्भरता",
    description: "कभी दूसरों पर निर्भर रहना पड़ता था, आज अपने हुनर से खुद कमाती हूँ। आपके सहयोग ने मुझे आत्मविश्वास और सम्मान दोनों दिया।",
    location: "गीता, 2 बच्चों की माँ"
  },
  {
    img: img3,
    title: "रोहन की मुस्कान",
    description: "भूख और बीमारी से जूझते हुए मैंने उम्मीद खो दी थी। लेकिन आपके दान से मिले पोषण ने मुझे फिर से जीवन दिया।",
    location: " रोहन, उम् 30 वर्ष"
  }
];

const Events = () => {
  return (
    <section className="events-section" id="Events">
      <div className="events-container">
        <div className="events-header">
          <h2 className="events-title">परिवर्तन की कहानियाँ</h2>
          <img src={lineImage} alt="Line" className="title-line" />
          <p className="events-subtitle">आपके सहयोग से बदली हुई ज़िंदगियाँ</p>
        </div>

        <div className="stories-grid">
          {stories.map((story, index) => (
            <div key={index} className="story-card">
              <div className="story-image-wrapper">
                <img src={story.img} alt={story.title} className="story-image" />
              </div>
              <div className="story-content">
                <h3 className="story-title">{story.title}</h3>
                <p className="story-description">{story.description}</p>
                <p className="story-location">{story.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
