import React, { useEffect } from 'react';
import "./topbar.css";
import { MdEmail } from "react-icons/md";
import { MdAddIcCall } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';

const TopBar = () => {


  return (
    <>

      <section className="container-fluid top__bar">
        <div className="container top_bar_container">

          <span className='details__top'>


            <MdEmail style={{ marginRight: "6px", height: "30px", color: "#fff" }} /> <a style={{ color: "#fff" }} className=''> rpssocietyhasayan@gmail.com</a>



            &nbsp;&nbsp;&nbsp;


            <MdAddIcCall style={{ marginRight: "6px", height: "30px", color: "#fff", marginLeft: "18px" }} />  <a style={{ color: "#fff" }} className='' to={`tel:+91 $`}>(+91) 9927327263</a>




          </span>
          <ul className='d-flex'>
            <li><a target='_blank' href={`https://www.facebook.com/ngoguru`}><i className="fa-brands fa-facebook-f"></i></a></li>
            <li><a target='_blank' href={`https://twitter.com/carajesh_verma`}><i className="fa-brands fa-twitter"></i></a></li>
            <li><a target='_blank' href={`https://www.youtube.com/c/NGOWorldNews`}><i className="fa-brands fa-youtube"></i></a></li>
            <li><a target='_blank' href={`https://www.instagram.com/vermacarajesh/`}><i className="fa-brands fa-instagram"></i></a></li>
          </ul>

        </div>
      </section>

    </>
  )
}

export default TopBar;