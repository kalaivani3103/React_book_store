import React from 'react'
import './Home.css'
import { Carousel } from "react-bootstrap";

const ImageCarousel = () => {
    const carouselItems = [
        {
            src: "/HomePage.jpg",
            alt: "First Slide",
        },
        {
            src: "/booksSlide.jpg",
            alt: "second Slide",
        },
        {
            src: "/JavaSlide.jpg",
            alt: "Third Slide",
        },
        {
            src: "/PythonSlide.jpg",
            alt: "Fifth Slide",
        },
    ];

    return (
        <div className="container-fluid mt-4">
            <Carousel>
                {carouselItems.map((item, index) => (
                    <Carousel.Item key={index}>
                        <img
                            src={item.src}
                            alt={item.alt}
                            className="d-block mx-auto"
                            style={{ width: "1300px", height: "400px", objectFit: "cover" }}
                        />
                        <Carousel.Caption>
                            <h2 className="text-dark">{item.caption}</h2>
                        </Carousel.Caption>
                    </Carousel.Item>
                ))}
            </Carousel>
        </div>
    );
};

export default ImageCarousel;