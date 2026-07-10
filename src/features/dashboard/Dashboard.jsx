import React, { useState } from "react";
import Sidebar from "./Components/Sidebar";
import { Outlet } from "react-router-dom";
import Header from "../../shared/ui/Header/Header";
import Footer from "../../shared/ui/Footer/Footer";
import { Container, Row, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const Dashboard = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Header />

      <button className="menuToggleBtn d-md-none" onClick={() => setOpen(true)}>
        ☰
      </button>

      <div className="dashboardLayout">
        <div className={`sidebar ${open ? "open" : ""}`}>
          <button
            className="closeSidebarBtn d-md-none"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>

          <Sidebar />
        </div>

        <div className="dashboardContent">
          <Container>
            <Row className="py-4">
              <Col xs={12}>
                <Outlet />
              </Col>
            </Row>
          </Container>

          <Footer />
        </div>
      </div>
    </>
  );
};

export default Dashboard;
