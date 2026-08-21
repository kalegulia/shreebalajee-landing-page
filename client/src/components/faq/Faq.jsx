import "./faq.scss";
import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const Faq = () => {
  return (
    <>
        <div className="container home_faq_container">
                <div className="home_faq_heading">
                    <h2>Frequently Asked Question</h2>
                </div>
                <div className="faq_home_content">
                    <Accordion>
                        <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel1-content"
                        id="panel1-header"
                        >
                        What services does Technospert Engineers and Contractors Private Limited offer?
                        </AccordionSummary>
                        <AccordionDetails>
                       	We offer a wide range of services including infrastructure development, commercial construction, residential projects, industrial facilities, renovation and remodeling, and project management.
                        </AccordionDetails>
                    </Accordion>
                    <Accordion>
                        <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel2-content"
                        id="panel2-header"
                        >
                       How does Technospert ensure the quality of their projects?
                        </AccordionSummary>
                        <AccordionDetails>
                       We adhere to stringent quality control measures at every stage of the project lifecycle. Our rigorous inspection protocols and commitment to continuous improvement ensure that we deliver projects that meet industry standards and stand the test of time.                       
                        </AccordionDetails>
                    </Accordion>
                    <Accordion>
                        <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel2-content"
                        id="panel2-header"
                        >
                        What technologies do you use in your projects?
                        </AccordionSummary>
                        <AccordionDetails>
                        We leverage state-of-the-art tools, software, and equipment to enhance productivity, accuracy, and efficiency. Our investment in the latest technologies ensures we stay ahead of industry trends and provide innovative solutions.                       
                        </AccordionDetails>
                    </Accordion>
                    <Accordion>
                        <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel2-content"
                        id="panel2-header"
                        >
                        How do you ensure timely delivery of projects?
                        </AccordionSummary>
                        <AccordionDetails>
                            Our meticulous planning, efficient processes, and proactive approach ensure that we meet deadlines without compromising on quality. We are committed to delivering projects on time, every time.  
                        </AccordionDetails>
                    </Accordion>
                    <Accordion>
                        <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel2-content"
                        id="panel2-header"
                        >
                        What makes your team special?
                        </AccordionSummary>
                        <AccordionDetails>
                        Our dedicated team of professionals is our greatest asset. They bring a wealth of knowledge, experience, and passion to every project. We value collaboration, continuous learning, and professional growth, striving to achieve excellence and deliver outstanding results.
                        </AccordionDetails>
                    </Accordion>
                    <Accordion>
                        <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel2-content"
                        id="panel2-header"
                        >
                            Can you handle large-scale infrastructure projects?
                        </AccordionSummary>
                        <AccordionDetails>
                        Yes, we specialize in large-scale infrastructure projects, including roads, bridges, highways, and public utilities. Our comprehensive services encompass planning, design, construction, and maintenance.  
                        </AccordionDetails>
                    </Accordion>
                    <Accordion>
                        <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel2-content"
                        id="panel2-header"
                        >
                             Do you offer services for residential construction?
                        </AccordionSummary>
                        <AccordionDetails>
                       Yes, we provide high-quality residential construction services, including single-family homes and large residential complexes. We focus on delivering sustainable and comfortable living spaces.  
                        </AccordionDetails>
                    </Accordion>
                </div>
            </div>
    </>
  )
}

export default Faq