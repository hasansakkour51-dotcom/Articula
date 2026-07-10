import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import Header from '../../shared/ui/Header/Header';
import img from '../../assets/images/notfound.png'
import Button from "react-bootstrap/Button";
import { Link } from 'react-router-dom';
import './NotFound.css'
const NotFound = () => {
  return (
    <>
    <Header/>
        <section className='NotFound d-flex flex-column justify-content-center align-items-center'>
            <img src={img} alt="" />
            <Button  type="submit" className='goBack'> <Link to="/">Go back</Link> </Button>
        </section>
    </>
  
  )
}

export default NotFound