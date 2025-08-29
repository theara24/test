<<<<<<< HEAD
"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import {
  Search,
  Download,
  Eye,
  MessageSquare,
  Calendar,
  User,
  Filter,
  Grid3X3,
  List,
  Star,
  BookOpen,
  Clock,
} from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import Link from "next/link"

const papers = [
  {
    id: 1,
    title: "Deep Learning Fundamentals: A Comprehensive Guide to Neural Networks",
    author: "Dr. Sarah Chen",
    mentor: "Prof. Michael Rodriguez",
    publishDate: "2024-01-15",
    category: "Machine Learning",
    subcategory: "Deep Learning",
    downloads: 1247,
    views: 3421,
    comments: 23,
    rating: 4.8,
    citations: 45,
    pages: 67,
    fileSize: "2.4 MB",
    language: "English",
    keywords: ["Deep Learning", "Neural Networks", "AI", "Machine Learning"],
    abstract:
      "This comprehensive guide explores the fundamental concepts of deep learning, covering neural network architectures, training methodologies, and practical applications in various domains.",
    difficulty: "Intermediate",
    readTime: 45,
    featured: true,
  },
  {
    id: 2,
    title: "Ethical Considerations in AI Development: A Framework for Responsible Innovation",
    author: "Prof. Michael Rodriguez",
    mentor: "Dr. Emily Watson",
    publishDate: "2024-01-12",
    category: "AI Ethics",
    subcategory: "Ethics",
    downloads: 892,
    views: 2156,
    comments: 31,
    rating: 4.6,
    citations: 28,
    pages: 42,
    fileSize: "1.8 MB",
    language: "English",
    keywords: ["AI Ethics", "Responsible AI", "Bias", "Fairness"],
    abstract:
      "An exploration of ethical frameworks for AI development, addressing bias, fairness, transparency, and accountability in machine learning systems.",
    difficulty: "Advanced",
    readTime: 35,
    featured: false,
  },
  {
    id: 3,
    title: "Computer Vision Applications in Healthcare: Diagnostic Imaging Analysis",
    author: "Dr. Emily Watson",
    mentor: "Dr. James Liu",
    publishDate: "2024-01-10",
    category: "Computer Vision",
    subcategory: "Healthcare",
    downloads: 654,
    views: 1789,
    comments: 18,
    rating: 4.7,
    citations: 32,
    pages: 58,
    fileSize: "3.2 MB",
    language: "English",
    keywords: ["Computer Vision", "Healthcare", "Medical Imaging", "Diagnostics"],
    abstract:
      "This paper presents novel computer vision techniques for medical image analysis, focusing on diagnostic accuracy improvements in radiology and pathology.",
    difficulty: "Advanced",
    readTime: 50,
    featured: true,
  },
  {
    id: 4,
    title: "Natural Language Processing Techniques for Multilingual Text Analysis",
    author: "Dr. James Liu",
    mentor: "Dr. Sarah Chen",
    publishDate: "2024-01-08",
    category: "NLP",
    subcategory: "Text Analysis",
    downloads: 743,
    views: 2034,
    comments: 27,
    rating: 4.5,
    citations: 19,
    pages: 73,
    fileSize: "2.9 MB",
    language: "English",
    keywords: ["NLP", "Multilingual", "Text Analysis", "Cross-lingual"],
    abstract:
      "A comprehensive study of NLP techniques for processing multilingual text data, including cross-lingual embeddings and transfer learning approaches.",
    difficulty: "Intermediate",
    readTime: 60,
    featured: false,
  },
  {
    id: 5,
    title: "Quantum Computing Applications in Machine Learning Optimization",
    author: "Dr. Alex Kumar",
    mentor: "Prof. Michael Rodriguez",
    publishDate: "2024-01-05",
    category: "Quantum Computing",
    subcategory: "Optimization",
    downloads: 421,
    views: 1245,
    comments: 15,
    rating: 4.9,
    citations: 12,
    pages: 89,
    fileSize: "4.1 MB",
    language: "English",
    keywords: ["Quantum Computing", "Machine Learning", "Optimization", "Quantum Algorithms"],
    abstract:
      "An investigation into quantum computing algorithms for solving complex optimization problems in machine learning, with focus on quantum advantage scenarios.",
    difficulty: "Advanced",
    readTime: 75,
    featured: true,
  },
]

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
]

const difficulties = ["Beginner", "Intermediate", "Advanced"]
const languages = ["English", "Spanish", "French", "German", "Chinese"]

export default function BrowsePapers() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("newest")
  const [viewMode, setViewMode] = useState<"grid" | "list">("list")
  const [showFilters, setShowFilters] = useState(false)
  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>([])
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([])
  const [ratingRange, setRatingRange] = useState([0])
  const [dateRange, setDateRange] = useState("all")
  const [featuredOnly, setFeaturedOnly] = useState(false)

  const filteredAndSortedPapers = useMemo(() => {
    const filtered = papers.filter((paper) => {
      // Search query filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesTitle = paper.title.toLowerCase().includes(query)
        const matchesAuthor = paper.author.toLowerCase().includes(query)
        const matchesAbstract = paper.abstract.toLowerCase().includes(query)
        const matchesKeywords = paper.keywords.some((keyword) => keyword.toLowerCase().includes(query))
        if (!matchesTitle && !matchesAuthor && !matchesAbstract && !matchesKeywords) {
          return false
        }
      }

      // Category filter
      if (selectedCategory !== "all" && paper.category !== selectedCategory) {
        return false
      }

      // Difficulty filter
      if (selectedDifficulties.length > 0 && !selectedDifficulties.includes(paper.difficulty)) {
        return false
      }

      // Language filter
      if (selectedLanguages.length > 0 && !selectedLanguages.includes(paper.language)) {
        return false
      }

      // Rating filter
      if (ratingRange[0] > 0 && paper.rating < ratingRange[0]) {
        return false
      }

      // Featured filter
      if (featuredOnly && !paper.featured) {
        return false
      }

      return true
    })

    // Sort papers
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
        case "oldest":
          return new Date(a.publishDate).getTime() - new Date(b.publishDate).getTime()
        case "most-downloaded":
          return b.downloads - a.downloads
        case "most-viewed":
          return b.views - a.views
        case "highest-rated":
          return b.rating - a.rating
        case "most-cited":
          return b.citations - a.citations
        default:
          return 0
      }
    })

    return filtered
  }, [searchQuery, selectedCategory, sortBy, selectedDifficulties, selectedLanguages, ratingRange, featuredOnly])

  const handleDifficultyChange = (difficulty: string, checked: boolean) => {
    if (checked) {
      setSelectedDifficulties([...selectedDifficulties, difficulty])
    } else {
      setSelectedDifficulties(selectedDifficulties.filter((d) => d !== difficulty))
    }
  }

  const handleLanguageChange = (language: string, checked: boolean) => {
    if (checked) {
      setSelectedLanguages([...selectedLanguages, language])
    } else {
      setSelectedLanguages(selectedLanguages.filter((l) => l !== language))
    }
  }

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedCategory("all")
    setSelectedDifficulties([])
    setSelectedLanguages([])
    setRatingRange([0])
    setFeaturedOnly(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 sm:py-8">
        <div className="space-y-6">
          <PageHeader
            title="Document Library"
            description="Discover and explore academic papers from our research community"
          />

          {/* Enhanced Search and Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5" />
                Search & Filter
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search papers, authors, keywords, or topics..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-full sm:w-[180px]">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category === "All Categories" ? "all" : category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-full sm:w-[160px]">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">Newest</SelectItem>
                      <SelectItem value="oldest">Oldest</SelectItem>
                      <SelectItem value="most-downloaded">Most Downloaded</SelectItem>
                      <SelectItem value="most-viewed">Most Viewed</SelectItem>
                      <SelectItem value="highest-rated">Highest Rated</SelectItem>
                      <SelectItem value="most-cited">Most Cited</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button
                    variant="outline"
                    className="w-full sm:w-auto bg-transparent"
                    onClick={() => setShowFilters(!showFilters)}
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    Advanced Filters
                  </Button>

                  {(selectedDifficulties.length > 0 ||
                    selectedLanguages.length > 0 ||
                    ratingRange[0] > 0 ||
                    featuredOnly) && (
                    <Button variant="ghost" onClick={clearFilters}>
                      Clear Filters
                    </Button>
                  )}
                </div>

                {/* Advanced Filters Panel */}
                {showFilters && (
                  <Card className="p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      <div>
                        <h4 className="font-medium mb-3">Difficulty Level</h4>
                        <div className="space-y-2">
                          {difficulties.map((difficulty) => (
                            <div key={difficulty} className="flex items-center space-x-2">
                              <Checkbox
                                id={difficulty}
                                checked={selectedDifficulties.includes(difficulty)}
                                onCheckedChange={(checked) => handleDifficultyChange(difficulty, checked as boolean)}
                              />
                              <label htmlFor={difficulty} className="text-sm">
                                {difficulty}
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-3">Language</h4>
                        <div className="space-y-2">
                          {languages.map((language) => (
                            <div key={language} className="flex items-center space-x-2">
                              <Checkbox
                                id={language}
                                checked={selectedLanguages.includes(language)}
                                onCheckedChange={(checked) => handleLanguageChange(language, checked as boolean)}
                              />
                              <label htmlFor={language} className="text-sm">
                                {language}
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-3">Minimum Rating</h4>
                        <div className="space-y-2">
                          <Slider
                            value={ratingRange}
                            onValueChange={setRatingRange}
                            max={5}
                            min={0}
                            step={0.5}
                            className="w-full"
                          />
                          <div className="text-sm text-muted-foreground">{ratingRange[0]} stars and above</div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-3">Special Filters</h4>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox id="featured" checked={featuredOnly} onCheckedChange={setFeaturedOnly} />
                            <label htmlFor="featured" className="text-sm">
                              Featured papers only
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Results Summary and View Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <p className="text-muted-foreground">
                Showing {filteredAndSortedPapers.length} of {papers.length} papers
              </p>
              {searchQuery && <Badge variant="outline">Search: "{searchQuery}"</Badge>}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">View:</span>
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Papers Display */}
          {viewMode === "list" ? (
            <div className="space-y-6">
              {filteredAndSortedPapers.map((paper) => (
                <Card key={paper.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4 sm:p-6">
                    <div className="space-y-4">
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                        <div className="flex-1 space-y-3">
                          <div className="flex items-start gap-2">
                            <Link href={`/papers/${paper.id}`}>
                              <h3 className="text-lg sm:text-xl font-semibold text-foreground hover:text-primary cursor-pointer line-clamp-2">
                                {paper.title}
                              </h3>
                            </Link>
                            {paper.featured && (
                              <Badge variant="default" className="bg-yellow-500 hover:bg-yellow-600">
                                <Star className="h-3 w-3 mr-1" />
                                Featured
                              </Badge>
                            )}
                          </div>

                          <div className="flex flex-wrap gap-2 sm:gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              {paper.author}
                            </div>
                            <div className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              Mentor: {paper.mentor}
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {paper.publishDate}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {paper.readTime} min read
                            </div>
                          </div>

                          <p className="text-muted-foreground line-clamp-2 sm:line-clamp-3">{paper.abstract}</p>

                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="secondary">{paper.category}</Badge>
                            <Badge variant="outline">{paper.difficulty}</Badge>
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium">{paper.rating}</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2 sm:gap-6 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Download className="h-4 w-4" />
                              {paper.downloads.toLocaleString()} downloads
                            </div>
                            <div className="flex items-center gap-1">
                              <Eye className="h-4 w-4" />
                              {paper.views.toLocaleString()} views
                            </div>
                            <div className="flex items-center gap-1">
                              <MessageSquare className="h-4 w-4" />
                              {paper.comments} comments
                            </div>
                            <div className="flex items-center gap-1">
                              <BookOpen className="h-4 w-4" />
                              {paper.citations} citations
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-row lg:flex-col gap-2 lg:ml-4">
                          <Button className="flex-1 lg:flex-none">
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </Button>
                          <Button variant="outline" className="flex-1 lg:flex-none bg-transparent" asChild>
                            <Link href={`/papers/${paper.id}`}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </Link>
                          </Button>
                          <Button variant="outline" className="flex-1 lg:flex-none bg-transparent">
                            <MessageSquare className="h-4 w-4 mr-2" />
                            Discuss
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAndSortedPapers.map((paper) => (
                <Card key={paper.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <Link href={`/papers/${paper.id}`}>
                          <h3 className="font-semibold text-foreground hover:text-primary cursor-pointer line-clamp-2">
                            {paper.title}
                          </h3>
                        </Link>
                        {paper.featured && (
                          <Badge variant="default" className="bg-yellow-500 hover:bg-yellow-600 flex-shrink-0">
                            <Star className="h-3 w-3" />
                          </Badge>
                        )}
                      </div>

                      <div className="text-sm text-muted-foreground">
                        <div>{paper.author}</div>
                        <div>{paper.publishDate}</div>
                      </div>

                      <p className="text-sm text-muted-foreground line-clamp-3">{paper.abstract}</p>

                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary" className="text-xs">
                          {paper.category}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {paper.difficulty}
                        </Badge>
                      </div>

                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          {paper.rating}
                        </div>
                        <div>{paper.downloads} downloads</div>
                      </div>

                      <div className="flex gap-1">
                        <Button size="sm" className="flex-1">
                          <Download className="h-3 w-3 mr-1" />
                          Download
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1 bg-transparent" asChild>
                          <Link href={`/papers/${paper.id}`}>
                            <Eye className="h-3 w-3 mr-1" />
                            View
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* No Results */}
          {filteredAndSortedPapers.length === 0 && (
            <Card>
              <CardContent className="p-8 text-center">
                <Search className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No papers found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search terms or filters to find what you're looking for.
                </p>
                <Button onClick={clearFilters}>Clear all filters</Button>
              </CardContent>
            </Card>
          )}

          {/* Pagination */}
          {filteredAndSortedPapers.length > 0 && (
            <div className="flex items-center justify-center gap-2">
              <Button variant="outline" disabled>
                Previous
              </Button>
              <Button variant="outline">1</Button>
              <Button>2</Button>
              <Button variant="outline">3</Button>
              <Button variant="outline">Next</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
=======
"use client";

import { useState } from "react";
import Image from "next/image";

export default function BrowsePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  // Sample search results data
  const searchResults = [
    {
      id: 1,
      title: "Advancements in Quantum Computing: A Comprehensive Review of Error Correction Methods",
      authors: "Dr. Sarah Johnson, Prof. Michael Chen",
      journal: "Nature",
      year: "2024",
      views: "156",
      thumbnail: "/subject-logo/blockchain.png",
      snippet: "This paper presents a comprehensive review of recent advancements in quantum computing, focusing on error correction methods and their applications in modern quantum systems.",
      tags: ["#Quantum Computing", "#Error Correction"],
      isFavorited: false
    },
    {
      id: 2,
      title: "Machine Learning Applications in Climate Change Prediction Models",
      authors: "Dr. Emily Rodriguez, Prof. David Kim",
      journal: "Science",
      year: "2024",
      views: "89",
      thumbnail: "/subject-logo/dataanalix.png",
      snippet: "An innovative approach to climate modeling using advanced machine learning algorithms to predict long-term climate patterns and extreme weather events.",
      tags: ["#Machine Learning", "#Climate Change"],
      isFavorited: true
    },
    {
      id: 3,
      title: "Blockchain Technology in Supply Chain Management: A Systematic Review",
      authors: "Prof. James Wilson, Dr. Lisa Thompson",
      journal: "IEEE Transactions",
      year: "2024",
      views: "234",
      thumbnail: "/subject-logo/blockchain.png",
      snippet: "This systematic review examines the implementation of blockchain technology in supply chain management and its impact on transparency and efficiency.",
      tags: ["#Blockchain", "#Supply Chain"],
      isFavorited: false
    },
    {
      id: 4,
      title: "DevOps Practices in Modern Software Development: Best Practices and Implementation",
      authors: "Dr. Robert Chen, Prof. Amanda Davis",
      journal: "ACM Computing Surveys",
      year: "2024",
      views: "167",
      thumbnail: "/subject-logo/devops.png",
      snippet: "A comprehensive analysis of DevOps methodologies, tools, and best practices for implementing continuous integration and deployment in software projects.",
      tags: ["#DevOps", "#Software Development"],
      isFavorited: false
    },
    {
      id: 5,
      title: "Data Science Approaches to Healthcare Analytics: Improving Patient Outcomes",
      authors: "Dr. Maria Garcia, Prof. Thomas Brown",
      journal: "Journal of Medical Internet Research",
      year: "2024",
      views: "198",
      thumbnail: "/subject-logo/dataanalix.png",
      snippet: "This research explores how data science and analytics can be leveraged to improve healthcare delivery and patient outcomes through predictive modeling.",
      tags: ["#Data Science", "#Healthcare"],
      isFavorited: true
    },
    {
      id: 6,
      title: "Spring Framework Integration Patterns: A Developer's Guide to Enterprise Applications",
      authors: "Prof. Kevin Lee, Dr. Jennifer White",
      journal: "IEEE Software",
      year: "2024",
      views: "145",
      thumbnail: "/subject-logo/spring.png",
      snippet: "A comprehensive guide to implementing Spring Framework integration patterns for building scalable and maintainable enterprise applications.",
      tags: ["#Spring Framework", "#Enterprise"],
      isFavorited: false
    }
  ];

  const categories = [
    "Spring Framework",
    "DevOps", 
    "Data Science",
    "Blockchain",
    "Machine Learning",
    "Web Development",
    "Mobile Development",
    "Database Systems"
  ];

  const popularSearches = [
    "Machine Learning",
    "Quantum Computing", 
    "Climate Change",
    "Artificial Intelligence"
  ];

  const handleSearch = () => {
    // Handle search functionality
    console.log("Searching for:", searchQuery);
  };

  const toggleFavorite = (id: number) => {
    // Handle favorite toggle
    console.log("Toggling favorite for:", id);
  };

  return (
    <div className="min-h-screen bg-background">

      {/* Main Search Section */}
      <section className="py-25 px-6 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-hero-title font-bold text-dark mb-4">
            Explore Academic Research
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Search through millions of scholarly papers and publications
          </p>
          
          {/* Search Bar */}
          <div className="flex max-w-2xl mx-auto mb-8">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search for papers, authors, keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
            </div>
            <button
              onClick={handleSearch}
              className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-6 py-3 rounded-r-lg font-semibold transition-colors"
            >
              Search
            </button>
          </div>

          {/* Popular Searches */}
          <div className="text-left max-w-2xl mx-auto">
            <span className="text-sm text-gray-600">Popular searches: </span>
            <div className="flex flex-wrap gap-2 mt-2">
              {popularSearches.map((search, index) => (
                <button
                  key={index}
                  onClick={() => setSearchQuery(search)}
                  className="text-[#F59E0B] hover:text-[#D97706] text-sm font-medium transition-colors"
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
                <h2 className="text-2xl font-bold text-gray-900">Search Results</h2>
                <span className="text-sm text-gray-600">Showing {searchResults.length} of 1,247 results</span>
              </div>

              <div className="space-y-6">
                {searchResults.map((result) => (
                  <div key={result.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
                    <div className="flex gap-4">
                      {/* Thumbnail */}
                      <div className="flex-shrink-0">
                        <div className="w-20 h-20 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Image
                            src={result.thumbnail}
                            alt={result.title}
                            width={60}
                            height={60}
                            className="object-contain"
                          />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                          {result.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {result.authors}
                        </p>
                        
                        {/* Metadata */}
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                          <span className="flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {result.journal}
                          </span>
                          <span>{result.year}</span>
                          <span className="flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                              <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                            </svg>
                            {result.views}
                          </span>
                          <button
                            onClick={() => toggleFavorite(result.id)}
                            className={`flex items-center ${result.isFavorited ? 'text-yellow-500' : 'text-gray-400'} hover:text-yellow-500 transition-colors`}
                          >
                            <svg className="w-4 h-4" fill={result.isFavorited ? "currentColor" : "none"} viewBox="0 0 20 20" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                            </svg>
                          </button>
                        </div>

                        {/* Snippet */}
                        <p className="text-gray-700 mb-3 line-clamp-2">
                          {result.snippet}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {result.tags.map((tag, index) => (
                            <span key={index} className="text-xs text-[#2563EB] bg-blue-50 px-2 py-1 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex space-x-3">
                          <button className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                            View Paper
                          </button>
                          <button className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center">
                            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                            PDF
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Filters */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
                  </svg>
                  Filters
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Categories:
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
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
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Selected Categories:</h4>
                    <div className="space-y-2">
                      {categories.slice(0, 4).map((category, index) => (
                        <label key={index} className="flex items-center">
                          <input
                            type="checkbox"
                            className="rounded border-gray-300 text-[#2563EB] focus:ring-[#2563EB]"
                          />
                          <span className="ml-2 text-sm text-gray-700">{category}</span>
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
      <section className="py-16 px-6 bg-gradient-to-r from-blue-50 to-indigo-50">
         <div className="max-w-6xl mx-auto">
           <div className="text-center mb-12">
             <h2 className="text-3xl font-bold text-gray-900 mb-4">Browse by Category</h2>
             <p className="text-lg text-gray-600">Explore research papers organized by subject areas</p>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
             {[
               { name: "Computer Science", icon: "💻", count: "12.5k" },
               { name: "Physics", icon: "⚛️", count: "8.9k" },
               { name: "Biology", icon: "🧬", count: "15.2k" },
               { name: "Chemistry", icon: "🧪", count: "9.7k" },
               { name: "Mathematics", icon: "📐", count: "6.3k" },
               { name: "Engineering", icon: "⚙️", count: "11.8k" },
               { name: "Medicine", icon: "🏥", count: "18.4k" },
               { name: "Economics", icon: "📊", count: "7.1k" },
               { name: "Psychology", icon: "🧠", count: "5.9k" },
               { name: "Environmental Science", icon: "🌍", count: "4.6k" },
               { name: "Materials Science", icon: "🔬", count: "3.8k" },
               { name: "Astronomy", icon: "🌌", count: "2.9k" }
             ].map((category, index) => (
               <div key={index} className="bg-white rounded-lg p-4 text-center hover:shadow-md transition-shadow cursor-pointer">
                 <div className="text-3xl mb-2">{category.icon}</div>
                 <h3 className="text-sm font-medium text-gray-900 mb-1">{category.name}</h3>
                 <p className="text-xs text-gray-500">{category.count} papers</p>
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
                 <svg className="w-6 h-6 text-[#F59E0B] mr-3" fill="currentColor" viewBox="0 0 20 20">
                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                 </svg>
                 <h2 className="text-2xl font-bold text-gray-900">Recommended for You</h2>
               </div>
               <button className="text-[#2563EB] hover:text-[#1D4ED8] text-sm font-medium transition-colors">
                 View All Recommendations →
               </button>
             </div>

            {/* 2x3 Grid of Recommendation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Card 1 - Flutter Development */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-32 bg-[#1e3a8a] relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-blue-300 mb-2">F</div>
                      <div className="text-white text-sm">Flutter</div>
                    </div>
                  </div>
                  <div className="absolute top-2 right-2 text-xs text-blue-200">TRISTATE</div>
                  <div className="absolute bottom-2 right-2 w-8 h-12 bg-blue-300 rounded border-2 border-white"></div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    Deep Learning for Flutter Develop...
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Dr. Anna Chen, Prof. Mark Johnson • 2024
                  </p>
                  <button className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                    View Paper
                  </button>
                </div>
              </div>

              {/* Card 2 - UI/UX Design */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-32 bg-[#1e3a8a] relative overflow-hidden">
                  <div className="absolute top-2 left-2 text-white font-bold text-lg">UI UX DESIGN</div>
                  <div className="absolute top-8 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">RECOMMENDATIONS</div>
                  <div className="absolute bottom-2 right-2 w-8 h-12 bg-blue-300 rounded border-2 border-white flex flex-col items-center justify-center">
                    <div className="w-4 h-1 bg-white mb-1"></div>
                    <div className="w-4 h-1 bg-white mb-1"></div>
                    <div className="w-4 h-1 bg-white"></div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    Deep Learning for UX/UI...
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Dr. Anna Chen, Prof. Mark Johnson • 2024
                  </p>
                  <button className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                    View Paper
                  </button>
                </div>
              </div>

              {/* Card 3 - Blockchain Technology */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-32 bg-[#1e3a8a] relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center border-4 border-blue-400">
                      <span className="text-white text-xs font-bold text-center leading-tight">BLOCKCHAIN<br/>TECHNOLOGY</span>
                    </div>
                  </div>
                  <div className="absolute top-2 left-2 w-3 h-3 bg-blue-400 rounded"></div>
                  <div className="absolute top-2 right-2 w-3 h-3 bg-blue-400 rounded"></div>
                  <div className="absolute bottom-2 left-2 w-3 h-3 bg-blue-400 rounded"></div>
                  <div className="absolute bottom-2 right-2 w-3 h-3 bg-blue-400 rounded"></div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    Deep Learning for Medical Image...
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Dr. Anna Chen, Prof. Mark Johnson • 2024
                  </p>
                  <button className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                    View Paper
                  </button>
                </div>
              </div>

              {/* Card 4 - DevOps */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-32 bg-[#1e3a8a] relative overflow-hidden">
                  <div className="absolute top-2 left-2 text-white font-bold text-lg">DevOps</div>
                  <div className="absolute top-8 left-2 text-white text-sm">In Digital Transformation</div>
                  <div className="absolute top-2 right-2 text-xs text-blue-200">Cloud&Code</div>
                  <div className="absolute bottom-2 right-2 w-12 h-12 border-4 border-blue-300 rounded-full flex items-center justify-center">
                    <div className="w-8 h-8 border-4 border-blue-400 rounded-full"></div>
                  </div>
                  <div className="absolute bottom-4 left-4 w-2 h-2 bg-blue-400 rounded-full"></div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    Deep Learning for Medical Image...
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Dr. Anna Chen, Prof. Mark Johnson • 2024
                  </p>
                  <button className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                    View Paper
                  </button>
                </div>
              </div>

              {/* Card 5 - DevOps (Duplicate) */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-32 bg-[#1e3a8a] relative overflow-hidden">
                  <div className="absolute top-2 left-2 text-white font-bold text-lg">DevOps</div>
                  <div className="absolute top-8 left-2 text-white text-sm">In Digital Transformation</div>
                  <div className="absolute top-2 right-2 text-xs text-blue-200">Cloud&Code</div>
                  <div className="absolute bottom-2 right-2 w-12 h-12 border-4 border-blue-300 rounded-full flex items-center justify-center">
                    <div className="w-8 h-8 border-4 border-blue-400 rounded-full"></div>
                  </div>
                  <div className="absolute bottom-4 left-4 w-2 h-2 bg-blue-400 rounded-full"></div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    Deep Learning for Medical Image...
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Dr. Anna Chen, Prof. Mark Johnson • 2024
                  </p>
                  <button className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                    View Paper
                  </button>
                </div>
              </div>

              {/* Card 6 - Blockchain Technology (Duplicate) */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-32 bg-[#1e3a8a] relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center border-4 border-blue-400">
                      <span className="text-white text-xs font-bold text-center leading-tight">BLOCKCHAIN<br/>TECHNOLOGY</span>
                    </div>
                  </div>
                  <div className="absolute top-2 left-2 w-3 h-3 bg-blue-400 rounded"></div>
                  <div className="absolute top-2 right-2 w-3 h-3 bg-blue-400 rounded"></div>
                  <div className="absolute bottom-2 left-2 w-3 h-3 bg-blue-400 rounded"></div>
                  <div className="absolute bottom-2 right-2 w-3 h-3 bg-blue-400 rounded"></div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    Deep Learning for Medical Image...
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Dr. Anna Chen, Prof. Mark Johnson • 2024
                  </p>
                  <button className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                    View Paper
                  </button>
                </div>
              </div>
             </div>
           </div>
         </div>
       </section>

       {/* Featured Researchers Section */}
       <section className="py-16 px-6">
         <div className="max-w-6xl mx-auto">
           <div className="text-center mb-12">
             <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Researchers</h2>
             <p className="text-lg text-gray-600">Meet the leading experts in their fields</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {[
               {
                 name: "Dr. Sarah Johnson",
                 field: "Quantum Computing",
                 institution: "MIT",
                 papers: "47",
                 citations: "2.3k",
                 avatar: "/memberTeam/BUTSEAVTHONG.jpg"
               },
               {
                 name: "Prof. Michael Chen",
                 field: "Machine Learning",
                 institution: "Stanford",
                 papers: "89",
                 citations: "5.1k",
                 avatar: "/memberTeam/KRYSOBOTHTY.jpg"
               },
               {
                 name: "Dr. Emily Rodriguez",
                 field: "Climate Science",
                 institution: "UC Berkeley",
                 papers: "34",
                 citations: "1.8k",
                 avatar: "/memberTeam/ChimTheara.jpg"
               }
             ].map((researcher, index) => (
               <div key={index} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                 <div className="flex items-center mb-4">
                   <img
                     src={researcher.avatar}
                     alt={researcher.name}
                     className="w-16 h-16 rounded-full object-cover mr-4"
                   />
                   <div>
                     <h3 className="text-lg font-semibold text-gray-900">{researcher.name}</h3>
                     <p className="text-sm text-gray-600">{researcher.field}</p>
                     <p className="text-xs text-gray-500">{researcher.institution}</p>
                   </div>
                 </div>
                 <div className="grid grid-cols-2 gap-4 text-center">
                   <div>
                     <div className="text-xl font-bold text-[#2563EB]">{researcher.papers}</div>
                     <div className="text-xs text-gray-500">Papers</div>
                   </div>
                   <div>
                     <div className="text-xl font-bold text-[#F59E0B]">{researcher.citations}</div>
                     <div className="text-xs text-gray-500">Citations</div>
                   </div>
                 </div>
                 <button className="w-full mt-4 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors">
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
>>>>>>> 4a40a7f7a812c6b18dc7758cdf3db6fdf47536e2
