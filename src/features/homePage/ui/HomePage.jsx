import React from "react";
import Header from "../../../shared/ui/Header/Header";
import OurJob from "../../../shared/ui/ourJob/OurJob";
import Banner from "./components/Banner/Banner";
import Categories from "./components/Categories/Categories";
import Articles from "./components/Articles/Articles";
import TopWriters from "./components/topWriters/topWriters";

import Partner from "../../../shared/ui/Partner/Partner";
import AOS from "aos";
import "aos/dist/aos.css";
import Footer from "../../../shared/ui/Footer/Footer";

const HomePage = () => {
  console.log(localStorage.getItem("token"))
  return (
    <>
      <Header />
      <Banner />
      <Categories />
      <Articles />
      <TopWriters />
      <OurJob />
      <Partner />
      <Footer />
    </>
  );
};

export default HomePage;
