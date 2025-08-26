'use client';

import Image from 'next/image';
import { BookOpen, Calendar, Award, Star, Download, Eye } from 'lucide-react';

interface VerticalCard {
  title: string;
  authors: string[];
  authorImage?: string;
  journal: string;
  year: string;
  citations: string;
  abstract: string;
  tags: string[];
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
  isBookmarked = false,
  onViewPaper,
  onDownloadPDF,
  onToggleBookmark,
}: VerticalCard) {
  return (
    <div className="w-[431px] bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden flex flex-col">
      {/* Blockchain Technology Header */}
      <div className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-black p-6">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-3 left-3 w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></div>
          <div className="absolute top-6 right-6 w-1 h-1 bg-blue-400 rounded-full animate-pulse delay-100"></div>
          <div className="absolute bottom-4 left-8 w-1 h-1 bg-blue-400 rounded-full animate-pulse delay-200"></div>
          <div className="absolute bottom-8 right-12 w-0.5 h-0.5 bg-blue-400 rounded-full animate-pulse delay-300"></div>
        </div>

        {/* Central Blockchain Emblem */}
        <div className="relative z-10 flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/50 mb-3">
            <div className="text-center">
              <div className="text-white font-bold text-sm leading-tight">
                BLOCKCHAIN
              </div>
              <div className="text-blue-100 font-medium text-xs">
                TECHNOLOGY
              </div>
            </div>
          </div>
        </div>

        {/* Hexagonal Icons */}
        <div className="relative z-10 grid grid-cols-5 gap-2 mt-4">
          {/* Distributed Ledger */}
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 bg-blue-500/20 rounded-md flex items-center justify-center border border-blue-400/30">
              <div className="grid grid-cols-2 gap-0.5">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 bg-blue-400 rounded-sm"
                  ></div>
                ))}
              </div>
            </div>
          </div>

          {/* Cloud Integration */}
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 bg-blue-500/20 rounded-md flex items-center justify-center border border-blue-400/30">
              <div className="relative">
                <div className="w-4 h-3 bg-blue-400 rounded-full"></div>
                <div className="absolute -top-0.5 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-blue-400 rounded-full"></div>
                <div className="absolute -top-0.5 left-0 w-2 h-2 bg-blue-400 rounded-full"></div>
                <div className="absolute -top-0.5 right-0 w-2 h-2 bg-blue-400 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Mining */}
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 bg-blue-500/20 rounded-md flex items-center justify-center border border-blue-400/30">
              <div className="relative">
                <div className="w-4 h-3 bg-blue-400 rounded-t-md"></div>
                <div className="absolute -bottom-0.5 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                <div className="absolute -bottom-0.5 left-0 w-1 h-1 bg-blue-400 rounded-full"></div>
                <div className="absolute -bottom-0.5 right-0 w-1 h-1 bg-blue-400 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Secure Transactions */}
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 bg-blue-500/20 rounded-md flex items-center justify-center border border-blue-400/30">
              <div className="flex items-center space-x-0.5">
                <div className="w-2 h-3 bg-blue-400 rounded-sm"></div>
                <div className="text-blue-400 text-xs font-bold">B=B</div>
                <div className="w-2 h-3 bg-blue-400 rounded-sm"></div>
              </div>
            </div>
          </div>

          {/* Network */}
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 bg-blue-500/20 rounded-md flex items-center justify-center border border-blue-400/30">
              <div className="grid grid-cols-3 gap-0.5">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 bg-blue-400 rounded-sm"
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>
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
