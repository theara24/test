// components/HeroSection.tsx
import Image from 'next/image';
import { FC } from 'react';

const HeroSection: FC = () => {
  return (
    <section className="w-full bg-gray-100 px-6 lg:px-16 py-16 flex flex-col lg:flex-row items-center justify-between">
      {/* Left Content */}
      <div className="max-w-xl lg:max-w-md text-left">
        <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
          Discover, Share <br />
          &amp; Collaborate <br />
          on Academic Excellence
        </h1>
        <p className="mb-6 text-gray-700 text-lg">
          <span className="text-orange-500 font-semibold">DocuHub</span> is your
          space for research and innovation. Explore papers, connect with
          experts, and showcase your work globally.
        </p>

        <p className="italic text-gray-600 text-lg">
          Knowledge grows when it’s shared.{' '}
          <span
            className="text-orange-500 text-2xl align-middle"
            aria-label="quote"
          >
            👌👌
          </span>
        </p>
      </div>

      {/* Right Image and Badges */}
      <div className="relative mt-12 lg:mt-0 flex-shrink-0 w-80 h-80 lg:w-[480px] lg:h-[480px]">
        {/* Blue circle background */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-b from-blue-500 to-blue-900 opacity-90" />

        {/* Person Image */}
        <div className="relative z-10 -top-20 flex justify-center items-center w-full h-full">
          <Image
            src="/hero-section/hero-section-image.png" // Replace with your actual image path
            alt="Person holding laptop"
            width={480}
            height={480}
            className="rounded-full object-cover"
            priority
          />
        </div>

        {/* Badges */}
        <div className="relative">
          {/* Blurred Background Shapes */}
          <div
            className="absolute -top-12 -left-12 w-74  bg-blue-600 rounded-lg filter drop-shadow-lg"
            style={{ filter: 'blur(8px)' }}
          ></div>
          <div className="absolute top-20 left-0 bg-blue-500 rounded-lg px-4 py-2 flex items-center space-x-3 max-w-xs shadow-lg filter drop-shadow-lg backdrop-blur-md"></div>

          {/* Card Section */}
          <div className="absolute top-20 left-0 bg-blue-500 rounded-lg px-4 py-2 flex items-center space-x-3 max-w-xs shadow-lg">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center overflow-hidden relative">
              <Image
                src="/icons/research-docs-icon.png"
                alt="Research Docs icon"
                width={120}
                height={120}
                className="absolute left-0 top-0 z-[-1] opacity-20 object-contain"
              />
            </div>
            <div className="text-white">
              <p className="font-bold text-lg">980k+</p>
              <p className="text-sm font-medium">Research Documents</p>
            </div>
          </div>
        </div>

        {/* Happy Students */}
        <div className="absolute top-12 right-0 bg-blue-500 rounded-lg px-4 py-2 flex items-center space-x-3 max-w-xs shadow-lg">
          <div className="w-10 h-10 rounded-full overflow-hidden">
            <Image
              src="/avatars/happy-students.jpg" // replace with your avatar image path
              alt="Happy Students"
              width={40}
              height={40}
              className="object-cover"
            />
          </div>
          <div className="text-white">
            <p className="font-bold text-lg">980k+</p>
            <p className="text-sm font-medium">Happy Students</p>
          </div>
        </div>

        {/* Icon decorations */}
        {/* Document Icon */}
        <svg
          className="absolute top-24 left-16 w-8 h-8 stroke-blue-600"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <line x1="10" y1="9" x2="9" y2="9" />
        </svg>

        {/* Graduation cap icon */}
        <svg
          className="absolute top-16 right-20 w-8 h-8 stroke-blue-600"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M22 10L12 15 2 10l10-5 10 5z" />
          <path d="M12 15v7" />
          <path d="M7 21h10" />
        </svg>

        {/* Book icon */}
        <svg
          className="absolute bottom-16 left-12 w-10 h-10 stroke-blue-600"
          fill="none"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H18" />
          <path d="M4 4.5A2.5 2.5 0 0 1 6.5 7H18v10H6.5A2.5 2.5 0 0 1 4 14.5z" />
        </svg>

        {/* WhatsApp icon */}
        <svg
          className="absolute bottom-6 right-10 w-8 h-8 fill-blue-600 cursor-pointer"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.149-.67.15-.198.297-.767.967-.94 1.164-.173.198-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.173.198-.297.298-.495.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.5-.67-.51-.173-.007-.371-.009-.57-.009-.198 0-.52.074-.792.373s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.625.711.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.413-.074-.124-.273-.198-.57-.347z" />
          <path d="M20.52 3.48A11.883 11.883 0 0 0 12 0C5.377 0 0 5.377 0 12c0 2.115.552 4.099 1.518 5.865L0 24l6.327-1.63a11.893 11.893 0 0 0 5.66 1.424c6.623 0 12-5.377 12-12 0-3.2-1.247-6.202-3.48-8.52zM12 21.6a9.59 9.59 0 0 1-4.859-1.429l-.348-.207-3.75.966.995-3.651-.226-.374A9.604 9.604 0 0 1 2.4 12c0-5.313 4.287-9.6 9.6-9.6 2.566 0 4.978 1 6.785 2.814a9.54 9.54 0 0 1 2.816 6.786c0 5.313-4.288 9.6-9.6 9.6z" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
