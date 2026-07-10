import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import './TopWriters.css'
import writer from '../../../../../assets/images/writer.png'
import TopWritersTile from './topWritersTile/topWritersTile';
import { Container, Row } from 'react-bootstrap';
import { fetchWriters } from '../../../data/writersServices';
import { useEffect, useState } from "react";

const TopWriters = () => {
    const [writers, setWriters] = useState([]);

    useEffect(() => {
        const loadWriters = async () => {
          const fetchedWriters = await fetchWriters();
          setWriters(fetchedWriters);
        };
        loadWriters();
      }, []);
    
  return (
    <Container>
        <Row>
    <div className='topWriters my-5' data-aos="zoom-in" data-aos-delay="500">
        <div className="headingBranches d-flex justify-content-between align-items-center mb-4">
            <h4>Check out our Top Writers</h4>
            <p>Thousands of users waiting for a Articles. Start writing & earning now!.
                <a href="">Browse All</a>
            </p>
        </div>
        <div className='writersGrid'>
            {writers.map((writer, index) => (
                <TopWritersTile key={index}
                name={writer.full_name}
                bgColor={writer.bgColor}
                img={writer.image}
                rating = {writer.rating}
                description = {writer.body}
                />
            ))}
        </div>
    </div>
    </Row>
</Container>
  )
}

export default TopWriters