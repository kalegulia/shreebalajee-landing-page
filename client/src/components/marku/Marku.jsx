import React from 'react'
import Marquee from "react-fast-marquee";
import { Box, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
const Marku = () => {
  return (
    <>
    <Link to="https://rpssociety.org" target='blank'>
      <Typography sx={{
        width: "100%",
        height: "50px",
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#F3A42C',
        py: 0.9,
        color: '#de1f0d',
      }}>
        {/* Hare Krishna */}
    
        <Box sx={{ flexGrow: 1, overflow: 'hidden', color: '#1B0400', padding: "", cursor: "pointer" }}>
          <Marquee>
            <Link to="https://rpssociety.org" target='blank'>  Shree Balajee Sansthan। Shree Balajee Sansthan।।
            &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp; </Link><Link to="https://rpssociety.org" target='blank'>  Shree Balajee Sansthan, Shree Balajee Sansthan &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;</Link><Link to="https://rpssociety.org" target='blank'>  Shree Balajee Sansthan। Shree Balajee Sansthan।।&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;</Link> <Link to="https://rpssociety.org" target='blank'> Shree Balajee Sansthan, Shree Balajee Sansthan &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;</Link>
          </Marquee>
        </Box>
       
      </Typography>
       </Link>
    </>
  )
}

export default Marku
