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
  const [cardsToShow, setCardsToShow] = useState(1); // default mobile
  const containerRef = useRef<HTMLDivElement>(null);

  // Only 1 card for small screens, 2 cards for large
  useEffect(() => {
    const updateCardsToShow = () => {
      if (window.innerWidth < 1024) {
        setCardsToShow(1); // mobile/tablet
      } else {
        setCardsToShow(2); // laptop/desktop
      }
    };

    updateCardsToShow();
    window.addEventListener('resize', updateCardsToShow);
    return () => window.removeEventListener('resize', updateCardsToShow);
  }, []);

  const totalSlides = Math.ceil(papers.length / cardsToShow);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === totalSlides - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? totalSlides - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const handleToggleBookmark = (paperId: number) => {
    setBookmarkedPapers((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(paperId)) {
        newSet.delete(paperId);
      } else {
        newSet.add(paperId);
      }
      return newSet;
    });
    onToggleBookmark?.(paperId);
  };

  // Auto-scroll effect
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex, totalSlides]);

  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 mt-20">
      {/* Carousel Container */}
      <div className="relative overflow-hidden">
        {/* Cards Container */}
        <div
          ref={containerRef}
          className="flex transition-transform duration-500 ease-in-out gap-5 justify-center"
          style={{
            transform: `translateX(-${currentIndex * (100 / cardsToShow)}%)`,
          }}
        >
          {papers.map((paper) => (
            <div
              key={paper.id}
              className="flex-shrink-0 flex justify-center"
              style={{ width: `${100 / cardsToShow}%` }}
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

        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-full shadow-lg flex items-center justify-center transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-full shadow-lg flex items-center justify-center transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center mt-6 space-x-2">
        {Array.from({ length: totalSlides }, (_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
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
