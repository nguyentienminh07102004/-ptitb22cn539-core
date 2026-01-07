import Carousel from "./Carousel";
import CarouselSlider from "./Carousel/Slider";

function App() {
  return (
    <div className="App">
      <Carousel numberOfSlides={3}>
        <CarouselSlider>
          <h2>Slide 1</h2>
        </CarouselSlider>
        <CarouselSlider>
          <h2>Slide 2</h2>
        </CarouselSlider>
        <CarouselSlider>
          <h2>Slide 3</h2>
        </CarouselSlider>
        <CarouselSlider>
          <h2>Slide 4</h2>
        </CarouselSlider>
        <CarouselSlider>
          <h2>Slide 5</h2>
        </CarouselSlider>
        <CarouselSlider>
          <h2>Slide 6</h2>
        </CarouselSlider>
        <CarouselSlider>
          <h2>Slide 7</h2>
        </CarouselSlider>
        <CarouselSlider>
          <h2>Slide 8</h2>
        </CarouselSlider>
        <CarouselSlider>
          <h2>Slide 9</h2>
        </CarouselSlider>
        <CarouselSlider>
          <h2>Slide 10</h2>
        </CarouselSlider>
        <CarouselSlider>
          <h2>Slide 11</h2>
        </CarouselSlider>
      </Carousel>
    </div>
  );
}

export default App;
