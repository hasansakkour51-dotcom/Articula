import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import "bootstrap/dist/css/bootstrap.min.css";
import logo from '../../../assets/images/logo.png'
import { Link } from 'react-router-dom'
import './HeaderAuth.css'

const HeaderAuth = ({ text, linkText, linkTo }) => {
  return (
    <header>
      <Container>
        <nav>
          <Row className="align-items-center justify-content-between">
            <Col lg={2} md={10} sm={10}>
              <a href="/">
                <img src={logo} alt="logo" />
              </a>
            </Col>

            <Col lg={4} md={2} sm={2}>
              <div className='haveAnAccount d-flex align-items-center gap-3'>
                <p>{text}</p>
                <Link to={linkTo} className="signUp">
                  {linkText}
                </Link>
              </div>
            </Col>

          </Row>
        </nav>
      </Container>
    </header>
  )
}

export default HeaderAuth
