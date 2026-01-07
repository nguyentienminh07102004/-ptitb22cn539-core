import React from "react";
import CarouselSlider, { CarouselSliderProps } from "./Slider";
import "./styles/Carousel.css";
import { calculateSlideActive } from "../Utils/CarouselUtil";
export interface CarouselProps {
  children:
    | Array<React.ReactElement<CarouselSliderProps, typeof CarouselSlider>>
    | React.ReactElement<CarouselSliderProps, typeof CarouselSlider>;
  numberOfSlides?: number;
}
export default function Carousel({
  children,
  numberOfSlides = 1,
}: CarouselProps): React.ReactElement<CarouselProps> {
  const childrenArray = Array.isArray(children) ? children : [children];
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [activeSlides, setActiveSlides] = React.useState<number[]>(
    calculateSlideActive(0, numberOfSlides - 1)
  );
  const handlePrev = () => {
    if (childrenArray.length <= numberOfSlides) return;
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? childrenArray.length - 1 : prevIndex - 1
    );
  };
  const handleNext = () => {
    if (childrenArray.length <= numberOfSlides) return;
    setCurrentIndex((prevIndex) =>
      prevIndex === childrenArray.length - 1 ? 0 : prevIndex + 1
    );
  };
  console.log("Active Slides:", activeSlides);
  React.useEffect(() => {
    setActiveSlides(calculateSlideActive(numberOfSlides, currentIndex));
  }, [currentIndex, numberOfSlides]);
  return (
    <div className="carousel carousel-container">
      <button className="carousel-button prev" onClick={handlePrev}>
        {"<"}
      </button>
      <div className="carousel-wrapper">
        {childrenArray.map((child, index) =>
          React.cloneElement<CarouselSliderProps>(child, {
            key: index,
            className: activeSlides.includes(index) ? "active-slide" : "",
            numberOfSlides: numberOfSlides,
          })
        )}
      </div>
      <button className="carousel-button next" onClick={handleNext}>
        {">"}
      </button>
    </div>
  );
}
