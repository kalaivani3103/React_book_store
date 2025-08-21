

import React from "react";
// import { asset } from "../assets/asset";
import ImageCarousel from "./ImageCarousel";

const Home = () => {
    const card_items = [

        {
            src: "/booksSlide.jpg",
            alt: "First Slide",
            title: "Productivity Books",
            caption: "Productivity Books to Read in 2023",
        },
        {
            src: "/JavaSlide.jpg",
            alt: "second Slide",
            title: "Productivity Books",
            caption: "Productivity Books to Read in 2023",
        },
        {
            src: "/PythonSlide.jpg",
            alt: "Third Slide",
            title: "Productivity Books",
            caption: "Productivity Books to Read in 2023",
        }
    ];

    return (
        <>
            <div className="text-center mt-3">
                <h1 className="text-secondary fs-24 caveat">Welcome to e-Book Store</h1>
            </div>

            <ImageCarousel />
            <div className="container mt-3">
                <div className="row">
                    {/* <div className="col-md-12">
                        <p className="text-center">Explore our collection of books!</p>
                    </div> */}
                    {card_items.map((item, index) => (
                        <div className="col-md-4 mb-4" key={index}>
                            <div className="card h-100 shadow-sm">
                                <img src={item.src} className="card-img-top img-fluid" alt={item.alt} style={{ height: "200px", objectFit: "cover" }} />
                                <div className="card-body">
                                    <h5 className="card-title">{item.title}</h5>
                                    <p className="card-text">{item.caption}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Home;