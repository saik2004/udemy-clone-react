import React from "react";
import Navbar from "./components/Navbar";
import Categories from "./components/Categories";
import SaleImage from "./components/SaleImage";
import CourseCard from "./components/CourseCard";
import Topics from "./components/Topic";
import PopularSection from "./components/PopularSection";
import Footer from "./components/Footer";


function App() {
  return (
    <>
    <Navbar></Navbar>
    <Categories></Categories>
    <SaleImage></SaleImage>
    <CourseCard></CourseCard>
    <Topics></Topics>
    <PopularSection></PopularSection>
    <Footer></Footer>
    </>
  );
}

export default App;
