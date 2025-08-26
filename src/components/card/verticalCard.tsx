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
  image: string; // 🔥 new
  isBookmarked?: boolean;
  onViewPaper?: () => void;
  onDownloadPDF?: () => void;
  onToggleBookmark?: () => void;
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
}: VerticalCardProps) {
  return (
    <div className="w-[431px] bg-white rounded-lg overflow-hidden flex flex-col">
      {/* Header with Background Image */}
      <div className="relative w-full h-40">
        <Image
          src={image} // 🔥 dynamic from props
          alt={title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Research Paper Content */}
      <div className="p-4 flex-1 flex flex-col">
        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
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
          <span className="text-gray-700 text-xs">{authors.join(', ')}</span>
        </div>

        {/* Publication Metadata */}
        <div className="flex items-center space-x-4 mb-3 text-xs text-gray-600">
          <div className="flex items-center space-x-1">
            <BookOpen className="w-3 h-3" />
            <span>{journal}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar className="w-3 h-3" />
            <span>{year}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Award className="w-3 h-3" />
            <span>{citations}</span>
          </div>
          <button
            onClick={onToggleBookmark}
            className="flex items-center space-x-1 hover:text-blue-600 transition-colors"
          >
            <Star
              className={`w-3 h-3 ${
                isBookmarked ? 'fill-yellow-400 text-yellow-400' : ''
              }`}
            />
          </button>
        </div>

        {/* Abstract */}
        <p className="text-gray-700 text-xs mb-3 line-clamp-3 flex-1">
          {abstract}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2 mt-auto">
          <button
            onClick={onViewPaper}
            className="flex items-center space-x-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium text-xs"
          >
            <Eye className="w-3 h-3" />
            <span>View Paper</span>
          </button>
          <button
            onClick={onDownloadPDF}
            className="flex items-center space-x-1 px-4 py-2 bg-gray-700 text-white rounded-md hover:bg-gray-800 transition-colors font-medium text-xs"
          >
            <Download className="w-3 h-3" />
            <span>PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
