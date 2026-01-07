import "./styles/CarouselSlider.css";
export interface CarouselSliderProps {
  children: React.ReactElement;
  className?: string;
  numberOfSlides?: number;
}
export default function CarouselSlider({
  children,
  className,
  numberOfSlides = 1,
}: CarouselSliderProps): React.ReactElement<CarouselSliderProps> {
  return (
    <>
      <div
        className={`carousel-slide ${className ?? ""}`}
        style={{ width: `${100 / numberOfSlides}%` }}
      >
        {children}
      </div>
    </>
  );
}
