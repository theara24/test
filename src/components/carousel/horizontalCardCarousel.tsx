'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import HorizontalCard from '@/components/card/horizontalCard';

interface ResearchPaper {
  id: number;
  title: string;
  authors: string[];
  authorImage?: string;
  journal: string;
  year: string;
  citations: string;
  abstract: string;
  tags: string[];
  image: string;
  isBookmarked?: boolean;
}

interface HorizontalCardCarouselProps {
  papers: ResearchPaper[];
  onViewPaper?: (paperId: number) => void;
  onDownloadPDF?: (paperId: number) => void;
  onToggleBookmark?: (paperId: number) => void;
}

export default function HorizontalCardCarousel({
  papers,
  onViewPaper,
  onDownloadPDF,
  onToggleBookmark,
}: HorizontalCardCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [bookmarkedPapers, setBookmarkedPapers] = useState<Set<number>>(
    new Set()
  );
  const [cardsToShow, setCardsToShow] = useState(1);
  const [slideHeight, setSlideHeight] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Responsive breakpoints
  useEffect(() => {
    const updateCardsToShow = () => {
      setCardsToShow(window.innerWidth < 1024 ? 1 : 2);
    };
    updateCardsToShow();
    window.addEventListener('resize', updateCardsToShow);
    return () => window.removeEventListener('resize', updateCardsToShow);
  }, []);

  const totalSlides = Math.ceil(papers.length / cardsToShow);

  // Auto-scroll effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === totalSlides - 1 ? 0 : prevIndex + 1
      );
    }, 6000);
    return () => clearInterval(interval);
  }, [totalSlides]);

  const nextSlide = () =>
    setCurrentIndex((prevIndex) =>
      prevIndex === totalSlides - 1 ? 0 : prevIndex + 1
    );
  const prevSlide = () =>
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? totalSlides - 1 : prevIndex - 1
    );

  const goToSlide = (index: number) => setCurrentIndex(index);

  const handleToggleBookmark = (paperId: number) => {
    setBookmarkedPapers((prev) => {
      const newSet = new Set(prev);
      newSet.has(paperId) ? newSet.delete(paperId) : newSet.add(paperId);
      return newSet;
    });
    onToggleBookmark?.(paperId);
  };

  // Calculate max height of cards in current slide
  useEffect(() => {
    if (!containerRef.current) return;
    const cardElements = Array.from(
      containerRef.current.children
    ) as HTMLDivElement[];
    const start = currentIndex * cardsToShow;
    const end = start + cardsToShow;
    const currentSlideCards = cardElements.slice(start, end);
    const maxHeight = Math.max(
      ...currentSlideCards.map((el) => el.offsetHeight)
    );
    setSlideHeight(maxHeight);
  }, [currentIndex, cardsToShow, papers]);

  return (
    <div className="relative w-full max-w-7xl mx-auto px-2 sm:px-4 mt-10 md:mt-16">
      <div className="relative overflow-hidden">
        <div
          ref={containerRef}
          className="flex transition-transform duration-500 ease-in-out gap-4 md:gap-6"
          style={{
            transform: `translateX(-${currentIndex * (100 / cardsToShow)}%)`,
          }}
        >
          {papers.map((paper) => (
            <div
              key={paper.id}
              className="flex-shrink-0"
              style={{
                width: `${100 / cardsToShow}%`,
                height: slideHeight || 'auto',
              }}
            >
              <HorizontalCard
                title={paper.title}
                authors={paper.authors}
                authorImage={paper.authorImage}
                journal={paper.journal}
                year={paper.year}
                citations={paper.citations}
                abstract={paper.abstract}
                tags={paper.tags}
                image={paper.image}
                isBookmarked={bookmarkedPapers.has(paper.id)}
                onViewPaper={() => onViewPaper?.(paper.id)}
                onDownloadPDF={() => onDownloadPDF?.(paper.id)}
                onToggleBookmark={() => handleToggleBookmark(paper.id)}
              />
            </div>
          ))}
        </div>

        {/* Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 bg-gray-800/80 hover:bg-gray-700 rounded-full shadow-lg flex items-center justify-center transition-colors"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 bg-gray-800/80 hover:bg-gray-700 rounded-full shadow-lg flex items-center justify-center transition-colors"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
        </button>
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-6 space-x-2">
        {Array.from({ length: totalSlides }, (_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-colors ${
              index === currentIndex
                ? 'bg-secondary'
                : 'bg-gray-400 hover:bg-gray-500'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
