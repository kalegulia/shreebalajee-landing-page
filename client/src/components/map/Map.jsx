import React, {useEffect} from 'react';
import "./map.scss";
// import { getMapThunk } from '../../features/map/mapSlice';
// import { useDispatch, useSelector } from 'react-redux';

const Map = () => {

  // const dispatch = useDispatch()

  // useEffect(() => {
  //   dispatch(getMapThunk());
  // }, []);

  // const mapState = useSelector((state) => state?.map?.map);

  return (
    <>
    {/* {
        mapState?.map((mapL, index) => {
          return (
            <>
              <iframe key={index} src={mapL?.link} width="100%" height="350" style={{border:'0'}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </>
          )
        })
    } */}
        
    
              <iframe  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4481.211789128005!2d82.34464857608143!3d25.159284033234098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398ff333ae14b9cb%3A0xd66836ddb9252aa5!2sShree%20Balajee%20Sansthan!5e1!3m2!1sen!2sin!4v1771404630172!5m2!1sen!2sin" width="100%" height="550" style={{border:'0'}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            
        
    </>
  )
}

export default Map;