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
  image: string; // 🔥 new field for header image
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
    <div className="w-[946px] h-[396px] bg-white rounded-lg overflow-hidden flex">
      {/* Left Section - Image Background */}
      <div className="w-1/3 relative">
        <Image src={image} alt={title} fill className="object-cover" priority />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Right Section - Research Paper Content */}
      <div className="w-2/3 p-6 flex flex-col">
        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2">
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
          <span className="text-gray-700 text-sm">{authors.join(', ')}</span>
        </div>

        {/* Publication Metadata */}
        <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <BookOpen className="w-4 h-4" />
            <span>{journal}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{year}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Award className="w-4 h-4" />
            <span>{citations}</span>
          </div>
          <button
            onClick={onToggleBookmark}
            className="flex items-center space-x-1 hover:text-blue-600 transition-colors"
          >
            <Star
              className={`w-4 h-4 ${
                isBookmarked ? 'fill-yellow-400 text-yellow-400' : ''
              }`}
            />
          </button>
        </div>

        {/* Abstract */}
        <p className="text-gray-700 text-sm mb-4 line-clamp-3 flex-1">
          {abstract}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3 mt-auto">
          <button
            onClick={onViewPaper}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium text-sm"
          >
            <Eye className="w-4 h-4" />
            <span>View Paper</span>
          </button>
          <button
            onClick={onDownloadPDF}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-700 text-white rounded-md hover:bg-gray-800 transition-colors font-medium text-sm"
          >
            <Download className="w-4 h-4" />
            <span>PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
