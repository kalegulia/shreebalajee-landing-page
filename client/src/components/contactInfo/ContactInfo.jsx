import './contactInfo.scss';
import { FaMobileAlt, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';

const ContactInfo = () => {
  const data = [
    {
      icon: <FaMobileAlt />,
      title: 'CALL US',
      detail: '+91 9450228648',
    },
     {
      icon: <FaEnvelope />,
      title: 'EMAIL US',
      detail: 'info@shreebalajeesansthan.org',
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Address',
      detail: 'Mirzapur , Uttar Pradesh - 231001',
    },
   
    {
      mapLink: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4481.211789128005!2d82.34464857608143!3d25.159284033234098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398ff333ae14b9cb%3A0xd66836ddb9252aa5!2sShree%20Balajee%20Sansthan!5e1!3m2!1sen!2sin!4v1771404630172!5m2!1sen!2sin",
    },
  ];

  return (
    <div className="contact-wrapper">
      <div className="contact-section">
        {data.map((item, index) => (
          item.mapLink ? (
            <div className="map-section" key={index}>
              <iframe
                src={item.mapLink}
                width="100%"
                height="100%"
                style={{ border: "2.5px solid  #b3b3b3ff", borderRadius: '18px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Shree Balajee Sansthan Location"
              ></iframe>
            </div>
          ) : (
            <div className="contact-card" key={index}>
              <div className="contact-icon">{item.icon}</div>
              <h4>{item.title}</h4>
              <p>{item.detail}</p>
            </div>
          )
        ))}
      </div>
    </div>
  );
};

export default ContactInfo;
