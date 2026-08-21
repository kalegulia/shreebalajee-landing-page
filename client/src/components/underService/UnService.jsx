import React from 'react';
import "./unService.scss"
import { Link } from 'react-router-dom';

const UnService = () => {


  return (
    <>
        <div className="container-fluid unserv__container_fluid">
            <div className="container">
                <div className="row">
                     <div className="col-lg-4 col-sm-12 mb-3">
                        <div data-aos="fade-up" className="unserv_card_wrap">
                            <div className="icon_unserv d-flex">
                               <i className="fa-brands fa-slack"></i>
                                <div className="man_un">
                                    <h3>DCA + Internet with AI</h3>
                                    <Link to={""} className='buttn'>READ MORE</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-sm-12 mb-3">
                        <div data-aos="fade-up" className="unserv_card_wrap">
                           <div className="icon_unserv d-flex">
                                <i className="icon fa-solid fa-chalkboard"></i>
                                <div className="man_un">
                                    <h3>Data Analyst</h3>
                                    <Link to={""} className='buttn'>READ MORE</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-sm-12 mb-3">
                        <div data-aos="fade-up" className="unserv_card_wrap">
                            <div className="icon_unserv d-flex">
                              <i className="icon1 fa-solid fa-book"></i>
                                <div className="man_un">
                                    <h3>Web Development</h3>
                                    <Link to={""} className='buttn'>READ MORE</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>
    </>
  )
}

export default UnService