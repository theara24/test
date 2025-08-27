'use client';

import Image from 'next/image';
import { BookOpen, Calendar, Award, Star, Download, Eye } from 'lucide-react';

interface HorizontalCardProps {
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
}

export default function HorizontalCard({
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
}: HorizontalCardProps) {
  return (
    <div className="w-[946px] h-[396px] bg-card overflow-hidden rounded-lg flex">
      {/* Left Section - Image Background */}
      <div className="w-1/3 relative">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Right Section - Research Paper Content */}
      <div className="w-2/3 p-6 flex flex-col">
        {/* Title */}
        <h3 className="text-subheadings font-bold text-foreground mb-3 line-clamp-2">
          {title}
        </h3>

        {/* Authors */}
        <div className="flex items-center mb-4">
          {authorImage && (
            <Image
              src={authorImage}
              alt={authors[0]}
              width={24}
              height={24}
              className="w-6 h-6 rounded-full mr-3"
            />
          )}
          <span className="text-small-text text-foreground">{authors.join(', ')}</span>
        </div>

        {/* Publication Metadata */}
        <div className="flex items-center space-x-4 mb-4 text-small-text text-foreground">
          <div className="flex items-center space-x-1">
            <BookOpen className="w-4 h-4 text-foreground" />
            <span>{journal}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4 text-foreground" />
            <span>{year}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Award className="w-4 h-4 text-foreground" />
            <span>{citations}</span>
          </div>
          <button
            onClick={onToggleBookmark}
            className="flex items-center space-x-1 hover:text-secondary transition-colors"
          >
            <Star
              className={`w-4 h-4 ${isBookmarked ? 'fill-accent text-accent' : 'text-foreground'}`}
            />
          </button>
        </div>

        {/* Abstract */}
        <p className="text-body-text text-foreground mb-4 line-clamp-3 flex-1">
          {abstract}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-card text-foreground text-small-text rounded-full font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3 mt-auto">
          <button
            onClick={onViewPaper}
            className="flex items-center space-x-2 px-4 py-2 bg-secondary text-white rounded-md hover:bg-secondary hover:bg-opacity-90 transition-colors text-buttons"
          >
            <Eye className="w-4 h-4 text-white" />
            <span>View Paper</span>
          </button>
          <button
            onClick={onDownloadPDF}
            className="flex items-center space-x-2 px-4 py-2 bg-foreground text-white rounded-md hover:bg-foreground hover:bg-opacity-90 transition-colors text-buttons"
          >
            <Download className="w-4 h-4 text-white" />
            <span>PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}