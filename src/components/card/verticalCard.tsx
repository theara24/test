'use client';

import Image from 'next/image';
import { BookOpen, Calendar, Award, Star, Download, Eye } from 'lucide-react';

interface VerticalCardProps {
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
  onViewPaper?: () => void;
  onDownloadPDF?: () => void;
  onToggleBookmark?: () => void;
  className?: string; // Added for additional styling flexibility
}

export default function VerticalCard({
  title,
  authors,
  authorImage,
  journal,
  year,
  citations,
  abstract,
  tags,
  image,
  isBookmarked = false,
  onViewPaper,
  onDownloadPDF,
  onToggleBookmark,
  className = '',
}: VerticalCardProps) {
  return (
    <div className={`w-[431px] bg-card overflow-hidden flex rounded-lg flex-col ${className}`}>
      {/* Header with Background Image */}
      <div className="relative w-full h-40">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Research Paper Content */}
      <div className="p-6 flex-1 flex flex-col">
        {/* Title */}
        <h3 className="text-subheadings font-bold text-foreground mb-2 line-clamp-2">
          {title}
        </h3>

        {/* Authors */}
        <div className="flex items-center mb-3">
          {authorImage && (
            <Image
              src={authorImage}
              alt={authors[0]}
              width={24}
              height={24}
              className="w-6 h-6 rounded-full mr-2"
            />
          )}
          <span className="text-small-text text-foreground">{authors.join(', ')}</span>
        </div>

        {/* Publication Metadata */}
        <div className="flex items-center space-x-4 mb-3 text-small-text text-foreground">
          <div className="flex items-center space-x-1">
            <BookOpen className="w-3 h-3 text-foreground" />
            <span>{journal}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar className="w-3 h-3 text-foreground" />
            <span>{year}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Award className="w-3 h-3 text-foreground" />
            <span>{citations}</span>
          </div>
          <button
            onClick={onToggleBookmark}
            className="flex items-center space-x-1 hover:text-secondary transition-colors"
          >
            <Star
              className={`w-3 h-3 ${isBookmarked ? 'fill-accent text-accent' : 'text-foreground'}`}
            />
          </button>
        </div>

        {/* Abstract */}
        <p className="text-body-text text-foreground mb-3 line-clamp-3 flex-1">
          {abstract}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-card text-foreground text-small-text rounded-full font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2 mt-auto">
          <button
            onClick={onViewPaper}
            className="flex items-center space-x-1 px-4 py-2 bg-secondary text-white rounded-md hover:bg-secondary hover:bg-opacity-90 transition-colors text-buttons"
          >
            <Eye className="w-3 h-3 text-white" />
            <span>View Paper</span>
          </button>
          <button
            onClick={onDownloadPDF}
            className="flex items-center space-x-1 px-4 py-2 bg-foreground text-white rounded-md hover:bg-foreground hover:bg-opacity-90 transition-colors text-buttons"
          >
            <Download className="w-3 h-3 text-white" />
            <span>PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}