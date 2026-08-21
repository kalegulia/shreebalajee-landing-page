import React, { useEffect } from 'react';
import "./footer.css";
import { FaLocationDot } from "react-icons/fa6";
import { MdAddIcCall } from "react-icons/md";
import { MdEmail } from "react-icons/md";
import { FaShare } from "react-icons/fa6";
import { Link } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { getSocMediaThunk } from '../../features/socialMedia/socialSlice';
// import { getEmail } from '../../features/emails/emailSlice';
// import { getPhone } from '../../features/phone/phoneSlice';
// import { getAddress } from '../../features/addressed/addressSlice';

const Footer = () => {


    // const dispatch = useDispatch();

    // useEffect(() => {
    //     dispatch(getAddress());
    //     dispatch(getEmail());
    //     dispatch(getPhone());
    //     dispatch(getSocMediaThunk());
    //   }, []);

    //   const phState = useSelector((state) => state?.phone?.phone);
    //   const emState = useSelector((state) => state?.email?.email);
    //   const addState = useSelector((state) => state?.address?.address);

    // const socState = useSelector((state) => state?.socMedia?.socMedia);

    return (
        <>
            <div className="container-fluid footerContainer">
                <div className="container">
                    {/* <div className="row footer__row">
                        <div className="col-lg-4 col-md-4 col-sm-12 footer__column">
                            <div className="digital__marketing">
                                <h3>ABOUT US</h3>
                                <p className='text-light'>
                                    RPS Society for Education empowers rural youth with skills and employment support to build sustainable futures. We also promote traffic awareness and road safety, fostering stronger and safer communities
                                </p>
                            </div>
                            <div className="digital__marketing mt-5">
                                <h3>FOLLOW US</h3>
                                <div className="footer__media__icons">
                                    <ul className='d-flex'>
                                        <li><a style={{ color: "#fff", marginLeft: "10px", fontSize: "20px" }} target='_blank' href={"https://www.facebook.com/share/1Ax8bjLQXN/"}><i className="fa-brands fa-facebook-f"></i></a></li>
                                        <li><a style={{ color: "#fff", marginLeft: "10px", fontSize: "20px" }} target='_blank' href={"#"}><i className="fa-brands fa-youtube"></i></a></li>
                                        <li><a style={{ color: "#fff", marginLeft: "10px", fontSize: "20px" }} target='_blank' href={"https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=yoffmy3"}><i className="fa-brands fa-instagram"></i></a></li>
                                        <li><a style={{ color: "#fff", marginLeft: "10px", fontSize: "20px" }} target='_blank' href={"#"}><i className="fa-brands fa-linkedin"></i></a></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-4 col-sm-12 footer__column">

                            <div className="digital__marketing">
                                <h3>LOCATION</h3>
                                {
                                addState?.map((add, index) => {
                                    return (
                                        <>
                                <p className='text-light'>
                                    <FaLocationDot style={{ marginRight: "5px", height: "30px", color: "#F3A42C" }} /> MAIN MARKET,HASAYAN,HATHRAS, UTTAR PRADESH,204212
                                </p>
                                </>
                                    )
                                })
                            }

                            </div>


                            <div className="contact__footer mt-5">
                                <h3>CONTACT US</h3>
                                {
                                emState?.map((em, index) => {
                                    return (
                                        <>
                                <p >
                                    <MdEmail style={{ marginRight: "5px", height: "30px", color: '#F3A42C' }} /> <a href={`mailto:`}>Email Us : rpssocietyhasayan@gmail.com</a>
                                </p>
                                </>
                                    )
                                })
                            }
                                {
                                phState?.map((ph, index) => {
                                    return (
                                        <>
                                <p >
                                    <MdAddIcCall style={{ marginRight: "5px", height: "30px", color: '#F3A42C' }} /> <a href={`tel: +91 `}>Call Us : 9927327263</a>
                                </p>
                                </>
                                    )
                                })
                            }

                            </div>

                        </div>

                        <div className="col-lg-4 col-md-4 col-sm-12 footer__column" >
                            <div className="digital__marketing">
                                <h3>Quick Links</h3>
                                <ul>
                                    <li><a href="#home">Home</a></li>
                                    <li><a href="#about">About Us</a></li>
                                    <li><a href="#courses">Courses</a></li>
                                    <li><a href="#Events">Events</a></li>
                                    <li><a href="#footer">Contact Us</a></li>
                                </ul>
                            </div>
                        </div>
                    </div> */}
                    <hr style={{ color: "#fff", marginBottom: "20px", marginTop: "-30px" }} />
                    <div className="copy_right">
                        <p className="text-center text-light">Copyright © {new Date().getFullYear()}. Shree Balajee Sansthan |  All Rights Reserved.</p>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Footer