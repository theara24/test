'use client';

import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

export default function HomepageHeroSection() {
  return (
    <section className="relative bg-gray-50 overflow-hidden py-20 px-4">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Section - Text */}
        <div className="space-y-8">
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Discover, Share &amp; <br />
            Collaborate on <br />
            <span className="text-yellow-500">Academic Excellence</span>
          </h1>

          <p className="text-lg text-gray-600">
            <span className="font-semibold text-yellow-500">DocuHub</span> is
            your space for research and innovation. Explore papers, connect with
            experts, and showcase your work globally.
          </p>

          <div className="flex items-center gap-4">
            <div className="flex gap-1">
              <ChevronRight className="w-8 h-8 text-yellow-500 rotate-90" />
              <ChevronRight className="w-8 h-8 text-yellow-500 rotate-90" />
            </div>
            <p className="italic text-gray-600">
              &ldquo;Knowledge grows when it’s shared.&rdquo;
            </p>
          </div>
        </div>

        {/* Right Section - Hero Image + Circles */}
        <div className="relative flex justify-center items-center">
          {/* Outer Gradient Circle */}
          <div className="relative w-96 h-96 rounded-full overflow-hidden border-8 border-blue-200">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500 to-blue-300 opacity-40"></div>

            {/* Blur Circle */}
            <div className="absolute inset-4 rounded-full bg-blue-500/20 blur-2xl"></div>

            {/* Hero Image */}
            <div className="absolute inset-0 flex items-center justify-center">
              <Image
                src="https://c.animaapp.com/D8d91dKY/img/ca19f1a476ac78ba95345d556d59f4ee-1.png"
                alt="Hero Image"
                fill
                className="object-contain rounded-full"
              />
            </div>

            {/* Floating Icons */}
            <div className="absolute top-4 right-4 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
              <Image
                src="https://c.animaapp.com/D8d91dKY/img/material-symbols-school-outline-rounded.png"
                alt="Graduation Cap"
                width={24}
                height={24}
              />
            </div>

            <div className="absolute bottom-4 right-12 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
              <Image
                src="https://c.animaapp.com/D8d91dKY/img/whatsapp@2x.png"
                alt="WhatsApp"
                width={24}
                height={24}
              />
            </div>

            <div className="absolute bottom-16 left-4 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
              <Image
                src="https://c.animaapp.com/D8d91dKY/img/material-symbols-book-ribbon-outline-rounded.png"
                alt="Book Icon"
                width={24}
                height={24}
              />
            </div>

            <div className="absolute top-16 left-4 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
              <Image
                src="https://c.animaapp.com/D8d91dKY/img/material-symbols-edit-document-outline-rounded.png"
                alt="Document Icon"
                width={24}
                height={24}
              />
            </div>

            {/* Statistics Bubble */}
            <div className="absolute -left-8 top-1/3 bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-lg shadow-lg flex flex-col items-center">
              <div className="text-lg font-bold">980k+</div>
              <div className="text-sm">Happy Students</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
