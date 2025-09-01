"use client";

import { useState } from "react";
import Image from "next/image";
import HorizontalCard from "@/components/card/HorizontalCard.tsx";


  

const categories = [
  "All Categories",
  "Machine Learning",
  "AI Ethics",
  "Computer Vision",
  "NLP",
  "Quantum Computing",
  "Data Science",
  "Robotics",
  "Cybersecurity",
];


export default function BrowsePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  // Sample search results data
  const searchResults = [
    {
      id: 1,
      title:
        "Advancements in Quantum Computing: A Comprehensive Review of Error Correction Methods",
      authors: "Dr. Sarah Johnson, Prof. Michael Chen",
      journal: "Nature",
      year: "2024",
      views: "156",
      thumbnail: "/subject-logo/blockchain.png",
      snippet:
        "This paper presents a comprehensive review of recent advancements in quantum computing, focusing on error correction methods and their applications in modern quantum systems.",
      tags: ["#Quantum Computing", "#Error Correction"],
      isFavorited: false,
    },
    {
      id: 2,
      title:
        "Machine Learning Applications in Climate Change Prediction Models",
      authors: "Dr. Emily Rodriguez, Prof. David Kim",
      journal: "Science",
      year: "2024",
      views: "89",
      thumbnail: "/subject-logo/dataanalix.png",
      snippet:
        "An innovative approach to climate modeling using advanced machine learning algorithms to predict long-term climate patterns and extreme weather events.",
      tags: ["#Machine Learning", "#Climate Change"],
      isFavorited: true,
    },
    {
      id: 3,
      title:
        "Blockchain Technology in Supply Chain Management: A Systematic Review",
      authors: "Prof. James Wilson, Dr. Lisa Thompson",
      journal: "IEEE Transactions",
      year: "2024",
      views: "234",
      thumbnail: "/subject-logo/blockchain.png",
      snippet:
        "This systematic review examines the implementation of blockchain technology in supply chain management and its impact on transparency and efficiency.",
      tags: ["#Blockchain", "#Supply Chain"],
      isFavorited: false,
    },
    {
      id: 4,
      title:
        "DevOps Practices in Modern Software Development: Best Practices and Implementation",
      authors: "Dr. Robert Chen, Prof. Amanda Davis",
      journal: "ACM Computing Surveys",
      year: "2024",
      views: "167",
      thumbnail: "/subject-logo/devops.png",
      snippet:
        "A comprehensive analysis of DevOps methodologies, tools, and best practices for implementing continuous integration and deployment in software projects.",
      tags: ["#DevOps", "#Software Development"],
      isFavorited: false,
    },
    {
      id: 5,
      title:
        "Data Science Approaches to Healthcare Analytics: Improving Patient Outcomes",
      authors: "Dr. Maria Garcia, Prof. Thomas Brown",
      journal: "Journal of Medical Internet Research",
      year: "2024",
      views: "198",
      thumbnail: "/subject-logo/dataanalix.png",
      snippet:
        "This research explores how data science and analytics can be leveraged to improve healthcare delivery and patient outcomes through predictive modeling.",
      tags: ["#Data Science", "#Healthcare"],
      isFavorited: true,
    },
    {
      id: 6,
      title:
        "Spring Framework Integration Patterns: A Developer's Guide to Enterprise Applications",
      authors: "Prof. Kevin Lee, Dr. Jennifer White",
      journal: "IEEE Software",
      year: "2024",
      views: "145",
      thumbnail: "/subject-logo/spring.png",
      snippet:
        "A comprehensive guide to implementing Spring Framework integration patterns for building scalable and maintainable enterprise applications.",
      tags: ["#Spring Framework", "#Enterprise"],
      isFavorited: false,
    },
  ];

  const popularSearches = [
    "Machine Learning",
    "Quantum Computing",
    "Climate Change",
    "Artificial Intelligence",
  ];

  // Recommendation data
  const recommendations = [
    {
      id: 1,
      title: "Deep Learning for Flutter Development in Mobile Application",
      authors: "Dr. Anna Chen, Prof. Mark Johnson",
      year: "2024",
      type: "Flutter",
      icon: "F",
      badge: "TRISTATE",
      decoration: "flutter",
    },
    {
      id: 2,
      title: "Deep Learning for UX/UI Design in Web Application",
      authors: "Dr. Anna Chen, Prof. Mark Johnson",
      year: "2024",
      type: "UI/UX Design",
      icon: "UI UX DESIGN",
      badge: "RECOMMENDATIONS",
      decoration: "ui-ux",
    },
    {
      id: 3,
      title: "Deep Learning for Medical Image Analysis",
      authors: "Dr. Anna Chen, Prof. Mark Johnson",
      year: "2024",
      type: "Blockchain Technology",
      icon: "BLOCKCHAIN TECHNOLOGY",
      decoration: "blockchain",
    },
    {
      id: 4,
      title: "Deep Learning for Medical Image Analysis",
      authors: "Dr. Anna Chen, Prof. Mark Johnson",
      year: "2024",
      type: "DevOps",
      icon: "DevOps",
      subtitle: "In Digital Transformation",
      badge: "Cloud&Code",
      decoration: "devops",
    },
    {
      id: 5,
      title: "Deep Learning for Medical Image Analysis",
      authors: "Dr. Anna Chen, Prof. Mark Johnson",
      year: "2024",
      type: "DevOps",
      icon: "DevOps",
      subtitle: "In Digital Transformation",
      badge: "Cloud&Code",
      decoration: "devops",
    },
    {
      id: 6,
      title: "Deep Learning for Medical Image Analysis",
      authors: "Dr. Anna Chen, Prof. Mark Johnson",
      year: "2024",
      type: "Blockchain Technology",
      icon: "BLOCKCHAIN TECHNOLOGY",
      decoration: "blockchain",
    },
  ];

  // Featured researchers data
  const featuredResearchers = [
    {
      id: 1,
      name: "Mr. But SeavThong",
      field: "Quantum Computing",
      institution: "MIT",
      papers: "47",
      citations: "2.3k",
      avatar: "/memberTeam/BUTSEAVTHONG.jpg",
    },
    {
      id: 2,
      name: "Mr. Kry Sobothty",
      field: "Machine Learning",
      institution: "Stanford",
      papers: "89",
      citations: "5.1k",
      avatar: "/memberTeam/KRYSOBOTHTY.jpg",
    },
    {
      id: 3,
      name: "Ms. Chim Theara",
      field: "Climate Science",
      institution: "UC Berkeley",
      papers: "34",
      citations: "1.8k",
      avatar: "/memberTeam/ChimTheara.jpg",
    },
  ];

  const handleSearch = () => {
    // Handle search functionality
    console.log("Searching for:", searchQuery);
  };

  const toggleFavorite = (id: number) => {
    // Handle favorite toggle
    console.log("Toggling favorite for:", id);
  };

  // Helper function to render card decoration based on type
  const renderCardDecoration = (decoration: string) => {
    switch (decoration) {
      case "flutter":
        return (
          <>
            <div className="absolute top-2 right-2 text-small-text text-blue-200">
              TRISTATE
            </div>
            <div className="absolute bottom-2 right-2 w-8 h-12 bg-blue-300 rounded border-2 border-white"></div>
          </>
        );
      case "ui-ux":
        return (
          <>

            <div className="absolute bottom-2 right-2 w-8 h-12 bg-blue-300 rounded border-2 border-white flex flex-col items-center justify-center">
              <div className="w-4 h-1 bg-white mb-1"></div>
              <div className="w-4 h-1 bg-white mb-1"></div>
              <div className="w-4 h-1 bg-white"></div>
            </div>
          </>
        );
      case "blockchain":
        return (
          <>
            <div className="absolute top-2 left-2 w-3 h-3 bg-blue-400 rounded"></div>
            <div className="absolute top-2 right-2 w-3 h-3 bg-blue-400 rounded"></div>
            <div className="absolute bottom-2 left-2 w-3 h-3 bg-blue-400 rounded"></div>
            <div className="absolute bottom-2 right-2 w-3 h-3 bg-blue-400 rounded"></div>
          </>
        );
      case "devops":
        return (
          <>
            <div className="absolute top-2 right-2 text-small-text text-blue-200">
              Cloud&Code
            </div>
            <div className="absolute bottom-2 right-2 w-12 h-12 border-4 border-blue-300 rounded-full flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-blue-400 rounded-full"></div>
            </div>
            <div className="absolute bottom-4 left-4 w-2 h-2 bg-blue-400 rounded-full"></div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Main Search Section */}
      <section className="py-25 px-6 bg-background relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/img/browse.jpg"
            alt="Research background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40 dark:bg-black/60"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-hero-title font-bold text-white mb-4 drop-shadow-lg">
            Explore Academic Research
          </h1>
          <p className="text-body-text text-white/90 mb-8 drop-shadow-md">
            Search through millions of scholarly papers and publications
          </p>
          {/* Enhanced Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="bg-black/30 dark:bg-black/50 backdrop-blur-md rounded-2xl p-2 shadow-xl border border-white/10">
              <div className="flex">
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg
                      className="h-4 w-5 text-white/70"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Search for papers, authors, keywords..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="block w-full pl-10 pr-4 py-3 text-white placeholder-white/70 caret-white bg-transparent border-0 focus:outline-none focus:ring-0 text-base"
                  />
                </div>
                <button
                  onClick={handleSearch}
                  className="bg-secondary hover:bg-secondary-hover text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-lg flex items-center gap-2"
                >
                  <span>Search</span>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          {/* Popular Searches */}
          <div className="text-left max-w-2xl mx-auto">
            <span className="text-small-text text-white/80 drop-shadow-md">
              Popular searches:{" "}
            </span>
            <div className="flex flex-wrap gap-2 mt-2">
              {popularSearches.map((search, index) => (
                <button
                  key={index}
                  onClick={() => setSearchQuery(search)}
                  className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 text-small-text font-medium px-3 py-1 rounded-full transition-all duration-300 border border-white/20 hover:border-white/40"
                >
                  {search}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Search Results and Filters Section */}
      <section className="py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Left Column - Search Results */}
            <div className="lg:col-span-3">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-subheadings font-bold text-foreground">
                  Search Results
                </h2>
                <span className="text-small-text text-foreground">
                  Showing {searchResults.length} of 1,247 results
                </span>
              </div>

              <div className="space-y-6">
                {searchResults.map((result) => (
                  <HorizontalCard
                    key={result.id}
                    title={result.title}
                    authors={result.authors.split(', ')}
                    journal={result.journal}
                    year={result.year}
                    citations={result.views}
                    abstract={result.snippet}
                    tags={result.tags.map(tag => tag.replace('#', ''))}
                    image={result.thumbnail}
                    isBookmarked={result.isFavorited}
                    onViewPaper={() => console.log('View paper:', result.id)}
                    onDownloadPDF={() => console.log('Download PDF:', result.id)}
                    onToggleBookmark={() => toggleFavorite(result.id)}
                  />
                ))}
              </div>
            </div>

            {/* Right Column - Filters */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-lg border border-border p-6 sticky top-6">
                <h3 className="text-subheadings font-semibold text-foreground mb-4 flex items-center">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Filters
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-small-text font-medium text-foreground mb-2">
                      Categories:
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full border border-border rounded-lg px-3 py-2 bg-card text-foreground hover:bg-card dark:bg-card dark:text-foreground dark:hover:bg-card focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
                    >
                      <option value="">Select categories</option>
                      {categories.map((category, index) => (
                        <option key={index} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="pt-4">
                    <h4 className="text-small-text font-medium text-foreground mb-2">
                      Selected Categories:
                    </h4>
                    <div className="space-y-2">
                      {categories.slice(0, 4).map((category, index) => (
                        <label key={index} className="flex items-center">
                          <input
                            type="checkbox"
                            className="rounded border-border bg-card text-secondary dark:bg-card focus:ring-secondary"
                          />
                          <span className="ml-2 text-small-text text-foreground hover:text-foreground dark:hover:text-foreground">
                            {category}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Categories Section */}
      <section className="py-16 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-section-headings font-bold text-foreground mb-4">
              Browse by Category
            </h2>
            <p className="text-body-text text-foreground">
              Explore research papers organized by subject areas
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: "Algorithms", icon: "🧮", count: "12.5k" },
              { name: "Data Structures", icon: "🧱", count: "10.8k" },
              { name: "Operating Systems", icon: "🖥️", count: "9.7k" },
              { name: "Computer Networks", icon: "🌐", count: "8.9k" },
              { name: "Databases", icon: "🗄️", count: "11.2k" },
              { name: "Software Engineering", icon: "👩‍💻", count: "13.6k" },
              { name: "Web Development", icon: "🕸️", count: "14.1k" },
              { name: "Mobile Development", icon: "📱", count: "9.3k" },
              { name: "Artificial Intelligence", icon: "🤖", count: "7.8k" },
              { name: "Machine Learning", icon: "📊", count: "12.1k" },
              { name: "Cybersecurity", icon: "🔐", count: "10.4k" },
              { name: "Cloud Computing", icon: "☁️", count: "8.2k" },
            ].map((category, index) => (
                             <div
                 key={index}
                 className="bg-card rounded-lg p-6 text-center hover:shadow-md transition-shadow border border-border"
               >
                 <div className="text-5xl mb-3">{category.icon}</div>
                 <h3 className="text-small-text font-medium text-foreground mb-2">
                   {category.name}
                 </h3>
                 <p className="text-small-text text-foreground">
                   {category.count} papers
                 </p>
               </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended for You Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="p-8">
            {/* Header with Star Icon */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center">
                <svg
                  className="w-6 h-6 text-accent mr-3"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <h2 className="text-section-headings font-bold text-foreground">
                  Recommended for You
                </h2>
              </div>
              <button className="text-secondary hover:text-secondary-hover text-small-text font-medium transition-colors">
                View All Recommendations →
              </button>
            </div>

            {/* 2x3 Grid of Recommendation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.map((recommendation) => (
                <div
                  key={recommendation.id}
                  className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="h-32 bg-secondary relative overflow-hidden">
                    {/* Card-specific content based on type */}
                                         {recommendation.type === "Flutter" ? (
                       <div className="absolute inset-0 flex items-center justify-center">
                         <div className="text-center">
                           <div className="text-6xl font-bold text-blue-300 mb-2">
                             {recommendation.icon}
                           </div>
                           <div className="text-white text-small-text">{recommendation.type}</div>
                         </div>
                       </div>
                     ) : recommendation.type === "UI/UX Design" ? (
                       <div className="absolute inset-0 flex items-center justify-center">
                         <div className="w-28 h-28 bg-blue-600 rounded-full flex items-center justify-center border-4 border-blue-400">
                           <span className="text-white text-small-text font-bold text-center leading-tight line-clamp-2 px-2">
                             {recommendation.icon}
                           </span>
                         </div>
                       </div>
                     ) : recommendation.type === "Blockchain Technology" ? (
                       <div className="absolute inset-0 flex items-center justify-center">
                         <div className="w-28 h-28 bg-blue-600 rounded-full flex items-center justify-center border-4 border-blue-400">
                           <span className="text-white text-small-text font-bold text-center leading-tight">
                             {recommendation.icon}
                           </span>
                         </div>
                       </div>
                     ) : recommendation.type === "DevOps" ? (
                       <div className="absolute inset-0 flex items-center justify-center">
                         <div className="text-center">
                           <div className="text-white font-bold text-2xl">{recommendation.icon}</div>
                           {recommendation.subtitle && (
                             <div className="text-white text-small-text">{recommendation.subtitle}</div>
                           )}
                         </div>
                       </div>
                     ) : null}
                    
                    {/* Render decorations */}
                    {renderCardDecoration(recommendation.decoration)}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                      {recommendation.title}
                    </h3>
                    <p className="text-small-text text-foreground mb-3 line-clamp-1">
                      {recommendation.authors} • {recommendation.year}
                    </p>
                    <button className="w-full bg-secondary hover:bg-secondary-hover text-white py-2 px-4 rounded-lg text-small-text font-medium transition-colors">
                      View Paper
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Researchers Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-section-headings font-bold text-foreground mb-4">
              Featured Researchers
            </h2>
            <p className="text-body-text text-foreground">
              Meet the leading experts in their fields
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredResearchers.map((researcher) => (
              <div
                key={researcher.id}
                className="bg-card rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow border border-border"
              >
                <div className="flex items-center mb-4">
                  <Image
                    src={researcher.avatar}
                    alt={researcher.name}
                    width={96}
                    height={96}
                    className="w-24 h-24 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h3 className="text-subheadings font-semibold text-foreground">
                      {researcher.name}
                    </h3>
                    <p className="text-small-text text-foreground">
                      {researcher.field}
                    </p>
                    <p className="text-small-text text-foreground">
                      {researcher.institution}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-xl font-bold text-secondary">
                      {researcher.papers}
                    </div>
                    <div className="text-small-text text-foreground">
                      Papers
                    </div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-accent">
                      {researcher.citations}
                    </div>
                    <div className="text-small-text text-foreground">
                      Citations
                    </div>
                  </div>
                </div>
                <button className="w-full mt-4 bg-muted hover:bg-muted/80 text-foreground py-2 px-4 rounded-lg text-small-text font-medium transition-colors">
                  View Profile
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
