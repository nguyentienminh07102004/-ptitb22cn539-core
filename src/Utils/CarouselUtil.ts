export function calculateSlideActive(numberOfSlides: number, currentIndex: number): number[] {
  return Array.from({ length: numberOfSlides }, (_, i) => (currentIndex + i));
}