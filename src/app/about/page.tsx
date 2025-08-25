export default function AboutUsPage() {
  return (
    <div className="min-h-screen">
      <section className="relative h-screen flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://i.pinimg.com/736x/49/0a/4f/490a4f8305de38a1eba50c1fc6abad20.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">About Us</h1>
          <p className="text-xl md:text-2xl mb-8 leading-relaxed">
            DocuHub is your trusted platform for discovering academic documents,
            sharing your work, and connecting with mentors — all in one place.
          </p>
          <button className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors">
            See more
          </button>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#E0E0E0] dark:bg-[#0F172A]">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-[#FFFFFF]">
            About Us
          </h1>
        </div>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-[#FFFFFF]">
                The Vision Behind DocuHub
              </h2>
              <p className="text-lg text-gray-600 dark:text-[#4B4B4B] mb-6 leading-relaxed">
                DocuHub was created with a simple but powerful vision — to make
                high-quality academic resources available to all.
              </p>
              <p className="text-lg text-gray-600 dark:text-[#4B4B4B] leading-relaxed">
                DocuHub was created with a simple but powerful vision — to make
                high-quality academic resources available to all.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                {/* Blue L-shape decoration (top-left) */}
                <div className="absolute -top-4 -left-4 w-20 h-20 bg-blue-500 rounded-tl-2xl z-0"></div>
                {/* Orange L-shape decoration (bottom-right) */}
                <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-orange-500 rounded-br-2xl z-0"></div>

                <div className="relative bg-white rounded-lg shadow-lg p-4 max-w-md z-10">
                  <img
                    src="https://i.pinimg.com/1200x/3c/bc/9a/3cbc9abb85d4abae78a98d0f8a141600.jpg"
                    alt="Main content image"
                    className="rounded-lg w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#E0E0E0] dark:bg-[#0F172A] ">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center order-2 md:order-1">
              <img
                src="https://i.pinimg.com/736x/25/66/cb/2566cb36ba99259a28058f3183e4b0b6.jpg"
                alt="How it all started illustration"
                className="rounded-lg max-w-md w-full h-90"
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="inline-block bg-[#F59E0B] hover:bg-[#D97706] text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                Our Story
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-[#FFFFFF]">
                How It All Started
              </h2>
              <p className="text-lg text-gray-600 dark:text-[#4B4B4B] leading-relaxed mb-8">
                We started DocuHub to transform how academic knowledge is
                shared. Students, mentors, and researchers struggled with
                scattered papers and slow feedback, so we built one hub where
                every paper and idea can find its audience.
              </p>

              <div className="mb-6">
                <h3 className="text-xl font-bold mb-4 text-orange-400">
                  Our mission is to:
                </h3>
              </div>

              <ul className="space-y-4 text-gray-600 dark:text-[#4B4B4B]">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  </div>
                  <span className="text-lg">
                    Bridge the gap between knowledge creators and seekers.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  </div>
                  <span className="text-lg">
                    Make academic resources accessible to everyone, anytime,
                    anywhere.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  </div>
                  <span className="text-lg">
                    Foster collaboration and innovation in research and
                    learning.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#E0E0E0] dark:bg-[#0F172A]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-[#F59E0B] hover:bg-[#D97706] text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                Our Values
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-[#FFFFFF]">
                What We Stand For
              </h2>
              <p className="text-lg text-gray-600 dark:text-[#4B4B4B] leading-relaxed mb-8">
                We started DocuHub to transform how academic knowledge is
                shared. Students, mentors, and researchers struggled with
                scattered papers and slow feedback, so we built one hub where
                every paper and idea can find its audience.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-orange-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">
                      Collaboration
                    </h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    We believe knowledge grows when shared.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-orange-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">Quality</h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    We ensure papers meet high standards before publication.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-orange-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path
                          fillRule="evenodd"
                          d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">
                      Accessibility
                    </h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Everyone should have access to learning resources.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-orange-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.533 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.533 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">
                      Innovation
                    </h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    We keep improving our tools to serve you better.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-center relative">
              <img
                src="https://i.pinimg.com/736x/2b/2f/d6/2b2fd6b21b6051afc2c51bc9769b9b7e.jpg"
                alt="Person with checklist illustration"
                className="rounded-lg max-w-md"
              />
              <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-3 flex items-center gap-2">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-gray-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    Finished
                  </div>
                  <div className="text-xs text-gray-500">
                    18 <span className="text-green-500">+8 tasks</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="py-20 px-6 bg-[#E0E0E0] dark:bg-[#0F172A] ">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-4xl font-bold text-center mb-12 text-gray-900 dark:text-[#FFFFFF]">
            Who We Serve
          </h2>
          <div className="grid md:grid-cols-3 gap-8 ">
            <div className="bg-gray-50 rounded-lg p-6 ">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <svg
                  className="w-6 h-6 text-[#F59E0B] "
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm0 2h12v8H4V6z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-center text-gray-900 dark:text-[#FFFFFF]">
                Public Users
              </h3>
              <p className="text-gray-600 dark:text-[#4B4B4B]">
                Access thousands of academic papers, and resources in one place.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <svg
                  className="w-6 h-6 text-[#F59E0B]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm0 2h12v8H4V6z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-[#FFFFFF] text-center">Students</h3>
              <p className="text-gray-600 dark:text-[#4B4B4B]">
                Showcase research, get mentorship, access feedback.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <svg
                  className="w-6 h-6 text-[#F59E0B]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm0 2h12v8H4V6z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-[#FFFFFF] text-center ">Adviser</h3>
              <p className="text-gray-600 dark:text-[#4B4B4B]">
                Guide learners, review papers, share expertise.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Our mentors */}
      <section className="py-20 px-6 bg-[#E0E0E0] dark:bg-[#0F172A]">
        <div className="text-center mb-[100px]">
          <h2 className="text-4xl md:text-4xl font-bold text-gray-900 dark:text-[#FFFFFF]">
            Our Mentors
          </h2>
        </div>
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center">
            {/* Single Mentor Card Template */}
            <div className="relative">
              {/* Blue L-shape decoration (top-left) */}
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-blue-500 rounded-tl-2xl z-0"></div>
              {/* Orange L-shape decoration (bottom-right) */}
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-orange-500 rounded-br-2xl z-0"></div>

              {/* Main card content */}
              <div className="relative bg-white rounded-lg shadow-lg p-10 max-w-lg z-10">
                <div className="flex items-start space-x-8">
                  <img
                    src="https://i.pinimg.com/1200x/01/4d/b5/014db573cb5ccf0dee67cf369f88ccf3.jpg"
                    alt="Mentor Name"
                    className="w-40 h-40 rounded-lg object-cover -mt-10"
                  />
                  <div className="flex-1 ">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-[#FFFFFF] mb-2">
                      Kim Chansokpheng
                    </h3>
                    <p className="text-[#F59E0B] text-sm font-medium mb-4 text-center">
                      Mentor
                    </p>
                    <div className="flex space-x-4 justify-center">
                      <a
                        href="#"
                        className="w-8 h-8  bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
                      >
                        <svg
                          className="w-4 h-4 text-white"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 4.624-5.479 4.862.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                      </a>
                      <a
                        href="#"
                        className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
                      >
                        <svg
                          className="w-4 h-4 text-white"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M0 3v18c0 1.1.9 2 2 2h20c0 1.1-.9 2-2 2H2c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2H2c-1.1 0-2 .9-2 2zm2 0h20v2H2V3zm0 4h20v12H2V7zm0 4h20v2H2v-2z" />
                        </svg>
                      </a>
                      <a
                        href="#"
                        className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
                      >
                        <svg
                          className="w-4 h-4 text-white"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.047-1.852-3.047-1.853 0-2.136 1.445-2.136 2.939v5.677H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                      </a>
                      <a
                        href="#"
                        className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
                      >
                        <svg
                          className="w-4 h-4 text-white"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Our Team Member Section */}
      <section className="py-20 px-6" style={{ backgroundColor: "#E0E0E0" }}>
        <div className="text-center mb-[150px]">
          <h2 className="text-4xl md:text-4xl font-bold text-gray-900">
            Our Team Members
          </h2>
        </div>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Single Team Member Card Template */}
            <div className="relative">
              {/* Blue L-shape decoration (top-left) */}
              <div className="absolute -top-3 -left-3 w-16 h-16 bg-blue-500 rounded-tl-xl z-0"></div>
              {/* Orange L-shape decoration (bottom-right) */}
              <div className="absolute -bottom-3 -right-3 w-16 h-16 bg-orange-500 rounded-br-xl z-0"></div>

              {/* Main card content */}
              <div className="relative bg-white rounded-lg shadow-lg p-4 z-10">
                <div className="text-center">
                  <img
                    src="https://i.pinimg.com/736x/58/6a/8a/586a8aaf461f8ff54fe5a0cd4bd762da.jpg"
                    alt="Team Member"
                    className="w-35 h-35 rounded-sm object-cover mx-auto mb-3 -mt-20 border-2 border-white shadow-lg"
                  />
                  <div className="mb-3">
                    <h3 className="text-lg font-bold text-gray-900 mb-1 leading-tight">
                      But 
                    </h3>
                    <p className="text-lg font-bold text-gray-900">
                    SeavThong
                    </p>
                  </div>
                  <p className="text-orange-500 text-xs font-bold mb-3">
                    Team Leader
                  </p>
                  <div className="flex justify-center space-x-2">
                    <a
                      href="#"
                      className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
                    >
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 4.624-5.479 4.862.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                    </a>
                    <a
                      href="#"
                      className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
                    >
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M0 3v18c0 1.1.9 2 2 2h20c0 1.1-.9 2-2 2H2c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2H2c-1.1 0-2 .9-2 2zm2 0h20v2H2V3zm0 4h20v12H2V7zm0 4h20v2H2v-2z" />
                      </svg>
                    </a>
                    <a
                      href="#"
                      className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
                    >
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.047-1.852-3.047-1.853 0-2.136 1.445-2.136 2.939v5.677H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </a>
                    <a
                      href="#"
                      className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
                    >
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
