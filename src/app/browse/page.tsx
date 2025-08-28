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
