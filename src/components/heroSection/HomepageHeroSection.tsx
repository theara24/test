'use client';

import Link from 'next/link';
import { Button } from '../ui/button';
import Image from 'next/image';
import {
  GraduationCap,
  FileText,
  BookOpen,
  MessageCircle,
  ChevronRight,
} from 'lucide-react';

export default function HomepageHeroSection() {
  return (
    <section className="bg-gray-50 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Section - Text Content */}
          <div className="space-y-8">
            {/* Main Heading */}
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Discover, Share &<br />
              Collaborate on
              <br />
              <span className="text-[var(--accent)]">Academic Excellence</span>
            </h1>

            {/* Description */}
            <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
              <span className="text-[var(--accent)] font-semibold">
                DocuHub
              </span>{' '}
              is your space for research and innovation. Explore papers, connect
              with experts, and showcase your work globally.
            </p>

            {/* Quote */}
            <div className="flex items-center space-x-4">
              <div className="flex space-x-1">
                <ChevronRight className="w-8 h-8 text-[var(--accent)] rotate-90" />
                <ChevronRight className="w-8 h-8 text-[var(--accent)] rotate-90" />
              </div>
              <p className="text-lg text-gray-600 italic">
                &ldquo;Knowledge grows when it&apos;s shared.&rdquo;
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button className="bg-[var(--accent)] hover:bg-[var(--hover)] text-white px-8 py-4 text-lg font-semibold rounded-lg transition-colors">
                Get Started
              </Button>
              <Button
                variant="outline"
                className="border-2 border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white px-8 py-4 text-lg font-semibold rounded-lg transition-colors"
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Right Section - Visual Elements */}
          <div className="relative">
            {/* Main Blue Circle Background */}
            <div className="relative w-96 h-96 mx-auto">
              <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl"></div>
              <div className="absolute inset-4 bg-blue-500/30 rounded-full"></div>

              {/* Central Figure - Woman with Laptop */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  {/* Woman holding laptop */}
                  <div className="relative z-10">
                    <Image
                      src="/hero-section/hero-section-image.png"
                      alt="Woman holding laptop"
                      width={400}
                      height={400}
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Floating Icons */}
              {/* Graduation Cap - Top Right with dashed line */}
              <div className="absolute top-8 right-8 bg-blue-500 p-3 rounded-full shadow-lg">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              {/* Dashed line trail */}
              <div className="absolute top-12 right-16 w-8 h-0.5 bg-blue-500 opacity-50">
                <div className="w-full h-full border-t-2 border-dashed border-blue-500"></div>
              </div>

              {/* Document with pencil - Top Left */}
              <div className="absolute top-16 left-8 bg-blue-500 p-3 rounded-full shadow-lg">
                <FileText className="w-6 h-6 text-white" />
              </div>

              {/* Book - Bottom Left */}
              <div className="absolute bottom-16 left-8 bg-blue-500 p-3 rounded-full shadow-lg">
                <BookOpen className="w-6 h-6 text-white" />
              </div>

              {/* WhatsApp - Bottom Right */}
              <div className="absolute bottom-8 right-16 bg-blue-500 p-3 rounded-full shadow-lg">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>

              {/* Statistics Bubbles */}
              {/* Research Documents - Left Bubble */}
              <div className="absolute -left-4 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-lg">980k+</div>
                    <div className="text-sm">Research Documents</div>
                  </div>
                </div>
              </div>

              {/* Happy Students - Right Bubble */}
              <div className="absolute -right-4 top-1/3 bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-lg">980k+</div>
                    <div className="text-sm">Happy Students</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
