import "./advisors.scss";
import lineImage from '../../assets/line.png';
import advisor1 from "../../img/11.jpg";
import advisor2 from "../../img/12.jpg";
import advisor3 from "../../img/13.jpg";
import advisor4 from "../../img/14.jpg";
import advisor5 from "../../img/15.jpg";
import advisor6 from "../../img/16.jpg";
import advisor7 from "../../img/17.jpg";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const advisors = [
  {
    img: advisor1,
    name: "Abhishek-Gupta",
    title: "राष्ट्रीय कार्यवाहक",
    description: "“मुझे गर्व है कि मैं Shree Balajee Sansthan से जुड़ा हूँ। जब मैंने पहली बार योगदान दिया, तो लगा जैसे किसी ज़रूरतमंद के चेहरे पर मुस्कान मेरी वजह से आई हो। यह सिर्फ दान नहीं, एक भावनात्मक जुड़ाव है।”"
  },
  {
    img: advisor2,
    name: "K.P.-Gupta",
    title: "जिला उपाध्यक्ष मिर्जापुर",
    description: "“जब मैंने देखा कि मेरी दी गई राशि से Shree Balajee Sansthan ने एक बच्चे की पढ़ाई शुरू करवाई, तो लगा यही असली खुशी है। यह संस्था निःस्वार्थ भाव से मानवता की सेवा कर रही है।”"
  },
  {
    img: advisor3,
    name: "लक्ष्मी नारायण",
    title: "जिला अध्यक्ष मिर्जापुर मण्डल",
    description: "हर बार जब मैं Shree Balajee Sansthan को सहयोग करता हूँ, ऐसा लगता है जैसे मैं किसी परिवार का हिस्सा हूँ। हमारी छोटी कोशिशें किसी की ज़िंदगी में बड़ा बदलाव लाती हैं।"
  },
  // {
  //   img: advisor4,
  //   name: "R-K-Gupta",
  //   title: "राष्ट्रीय अध्यक्ष",
  //   description: "Shree Balajee Sansthan के कार्यों को देखकर मन में असीम संतोष होता है। यह संस्था सिर्फ सहायता नहीं करती, बल्कि लोगों को आत्मनिर्भर बनने की राह दिखाती है।"
  // },
  {
    img: advisor5,
    name: "Ram-Kailash-Gupta",
    title: "Co-ordinator",
    description: "मैंने जब Shree Balajee Sansthan के प्रयासों से गाँवों में खुशियाँ लौटती देखीं, तो लगा यही असली सेवा है। यह संस्था दिल से काम करती है और परिणाम आँखों से दिखते हैं।"
  },
  {
    img: advisor6,
    name: "कुलदीप सिंह",
    title: "प्रदेश अध्यक्ष उत्तर प्रदेश",
    description: "Shree Balajee Sansthan की बदौलत आज गाँवों में फिर से रौनक लौटी है। इनके कार्यों में न कोई दिखावा है, न स्वार्थ — बस एक सच्ची लगन और समाज को आगे बढ़ाने की भावना है, जो हर कदम पर महसूस होती है।"
  },
  {
    img: advisor7,
    name: "Rajeev Ranjan",
    title: "प्रदेश अध्यक्ष बिहार",
    description: "Shree Balajee Sansthan सिर्फ मदद नहीं करता, उम्मीद जगाता है। मैं सभी से कहना चाहता हूँ कि अगर आप समाज में बदलाव लाना चाहते हैं, तो इस मिशन का हिस्सा ज़रूर बनें।"
  },
];

const Advisors = () => {
  return (
    <section className="advisors-section">
      <div className="advisors-container">
        <div className="advisors-header">
          <h2 className="advisors-title">Our Team Members</h2>
          <img src={lineImage} alt="Line" className="title-line" />
          <p className="advisors-subtitle">Shree Balajee Sansthan में हम सभी के प्रेरणा स्रोत हमारे सदस्य</p>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={3}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 20
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 25
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 30
            }
          }}
          className="advisors-swiper"
        >
          {advisors.map((advisor, index) => (
            <SwiperSlide key={index}>
              <div className="advisor-card">
                <div className="advisor-image-wrapper">
                  <img src={advisor.img} alt={advisor.name} className="advisor-image" />
                </div>
                <div className="advisor-content">
                  <p className="advisor-description">{advisor.description}</p>
                  <h3 className="advisor-name">{advisor.name}</h3>
                  <p className="advisor-title">{advisor.title}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Advisors;
