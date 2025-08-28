import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Download,
  Eye,
  MessageSquare,
  Calendar,
  User,
  Star,
  BookOpen,
  Clock,
  FileText,
  Share2,
  Bookmark,
} from "lucide-react"
import Link from "next/link"

// Mock paper data - in real app, this would come from API/database
const paperData = {
  id: 1,
  title: "Deep Learning Fundamentals: A Comprehensive Guide to Neural Networks",
  author: "Dr. Sarah Chen",
  authorBio:
    "Professor of Computer Science at Stanford University, specializing in machine learning and artificial intelligence.",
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
  keywords: ["Deep Learning", "Neural Networks", "AI", "Machine Learning", "Backpropagation", "CNN", "RNN"],
  abstract:
    "This comprehensive guide explores the fundamental concepts of deep learning, covering neural network architectures, training methodologies, and practical applications in various domains. The paper provides both theoretical foundations and practical implementations, making it suitable for researchers and practitioners alike.",
  difficulty: "Intermediate",
  readTime: 45,
  featured: true,
  doi: "10.1000/182",
  license: "Creative Commons",
  fullContent: `
    This paper presents a comprehensive overview of deep learning fundamentals, designed to bridge the gap between theoretical concepts and practical applications. 

    ## Introduction
    Deep learning has revolutionized the field of artificial intelligence, enabling breakthrough achievements in computer vision, natural language processing, and many other domains. This guide aims to provide readers with a solid foundation in deep learning principles.

    ## Neural Network Architectures
    We explore various neural network architectures, including:
    - Feedforward Neural Networks
    - Convolutional Neural Networks (CNNs)
    - Recurrent Neural Networks (RNNs)
    - Transformer Networks

    ## Training Methodologies
    The paper covers essential training techniques such as backpropagation, gradient descent optimization, regularization methods, and hyperparameter tuning.

    ## Practical Applications
    Real-world applications are discussed across multiple domains, including healthcare, finance, autonomous systems, and creative AI.

    ## Conclusion
    Deep learning continues to evolve rapidly, with new architectures and techniques emerging regularly. This guide provides the foundational knowledge necessary to understand and contribute to this exciting field.
  `,
}

const relatedPapers = [
  {
    id: 2,
    title: "Advanced Neural Network Architectures",
    author: "Dr. Michael Chen",
    rating: 4.6,
    downloads: 892,
  },
  {
    id: 3,
    title: "Machine Learning in Practice",
    author: "Prof. Emily Watson",
    rating: 4.7,
    downloads: 654,
  },
  {
    id: 4,
    title: "AI Ethics and Responsible Development",
    author: "Dr. James Liu",
    rating: 4.5,
    downloads: 743,
  },
]

const comments = [
  {
    id: 1,
    author: "Dr. Alex Kumar",
    date: "2024-01-20",
    content: "Excellent comprehensive guide! The section on CNN architectures was particularly insightful.",
    rating: 5,
  },
  {
    id: 2,
    author: "Sarah Johnson",
    date: "2024-01-18",
    content: "Very helpful for understanding the fundamentals. Would love to see more practical examples.",
    rating: 4,
  },
  {
    id: 3,
    author: "Prof. David Brown",
    date: "2024-01-16",
    content:
      "Well-structured paper with clear explanations. Great resource for both beginners and intermediate learners.",
    rating: 5,
  },
]

export default function PaperDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 sm:py-8 max-w-6xl">
        <div className="space-y-6">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link href="/browse" className="hover:text-foreground">
                Browse
              </Link>
              <span>/</span>
              <span>{paperData.category}</span>
              <span>/</span>
              <span className="text-foreground">Paper Details</span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div className="flex-1 space-y-4">
                <div className="flex items-start gap-3">
                  <h1 className="text-2xl sm:text-3xl font-bold text-foreground leading-tight">{paperData.title}</h1>
                  {paperData.featured && (
                    <Badge variant="default" className="bg-yellow-500 hover:bg-yellow-600 flex-shrink-0">
                      <Star className="h-3 w-3 mr-1" />
                      Featured
                    </Badge>
                  )}
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src="/placeholder.svg?height=24&width=24" alt={paperData.author} />
                      <AvatarFallback className="text-xs">
                        {paperData.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <Link href={`/authors/${paperData.author}`} className="hover:text-foreground">
                      {paperData.author}
                    </Link>
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    <span>Mentor: {paperData.mentor}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{paperData.publishDate}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{paperData.readTime} min read</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">{paperData.category}</Badge>
                  <Badge variant="outline">{paperData.subcategory}</Badge>
                  <Badge variant="outline">{paperData.difficulty}</Badge>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{paperData.rating}</span>
                    <span className="text-sm text-muted-foreground">({paperData.comments} reviews)</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-row lg:flex-col gap-2 lg:w-48">
                <Button className="flex-1 lg:flex-none">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
                <Button variant="outline" className="flex-1 lg:flex-none bg-transparent">
                  <Bookmark className="h-4 w-4 mr-2" />
                  Save
                </Button>
                <Button variant="outline" className="flex-1 lg:flex-none bg-transparent">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              <Tabs defaultValue="abstract" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="abstract">Abstract</TabsTrigger>
                  <TabsTrigger value="content">Content</TabsTrigger>
                  <TabsTrigger value="comments">Comments</TabsTrigger>
                  <TabsTrigger value="citations">Citations</TabsTrigger>
                </TabsList>

                <TabsContent value="abstract" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Abstract</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">{paperData.abstract}</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Keywords</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {paperData.keywords.map((keyword, index) => (
                          <Badge key={index} variant="outline">
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="content" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Full Content</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="prose prose-sm max-w-none">
                        <div
                          dangerouslySetInnerHTML={{
                            __html: paperData.fullContent
                              .replace(/\n/g, "<br>")
                              .replace(/## /g, "<h2>")
                              .replace(/<h2>/g, '<h2 class="text-xl font-semibold mt-6 mb-3">'),
                          }}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="comments" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Comments & Reviews ({comments.length})</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {comments.map((comment) => (
                          <div key={comment.id} className="border-b border-border pb-4 last:border-0">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <Avatar className="h-6 w-6">
                                  <AvatarFallback className="text-xs">
                                    {comment.author
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="font-medium text-sm">{comment.author}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="flex items-center gap-1">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`h-3 w-3 ${i < comment.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                                    />
                                  ))}
                                </div>
                                <span className="text-xs text-muted-foreground">{comment.date}</span>
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground">{comment.content}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="citations" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Citation Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-2">APA Citation</h4>
                        <div className="p-3 bg-muted rounded-lg text-sm font-mono">
                          {paperData.author} ({new Date(paperData.publishDate).getFullYear()}). {paperData.title}.{" "}
                          <em>IPUB Academic Platform</em>. DOI: {paperData.doi}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">BibTeX</h4>
                        <div className="p-3 bg-muted rounded-lg text-sm font-mono">
                          @article{`{chen2024deep,`}
                          <br />
                          &nbsp;&nbsp;title={`{${paperData.title}}`},<br />
                          &nbsp;&nbsp;author={`{${paperData.author}}`},<br />
                          &nbsp;&nbsp;year={`{${new Date(paperData.publishDate).getFullYear()}}`},<br />
                          &nbsp;&nbsp;doi={`{${paperData.doi}}`}
                          <br />
                          {`}`}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Paper Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Paper Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Download className="h-4 w-4 text-muted-foreground" />
                      <span>Downloads</span>
                    </div>
                    <span className="font-medium">{paperData.downloads.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4 text-muted-foreground" />
                      <span>Views</span>
                    </div>
                    <span className="font-medium">{paperData.views.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-muted-foreground" />
                      <span>Citations</span>
                    </div>
                    <span className="font-medium">{paperData.citations}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-muted-foreground" />
                      <span>Comments</span>
                    </div>
                    <span className="font-medium">{paperData.comments}</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span>Pages</span>
                    </div>
                    <span className="font-medium">{paperData.pages}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>File Size</span>
                    <span className="font-medium">{paperData.fileSize}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Language</span>
                    <span className="font-medium">{paperData.language}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>License</span>
                    <span className="font-medium">{paperData.license}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Author Info */}
              <Card>
                <CardHeader>
                  <CardTitle>About the Author</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3 mb-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src="/placeholder.svg?height=48&width=48" alt={paperData.author} />
                      <AvatarFallback>
                        {paperData.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-medium">{paperData.author}</h4>
                      <p className="text-sm text-muted-foreground">Author</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{paperData.authorBio}</p>
                  <Button variant="outline" size="sm" className="w-full bg-transparent" asChild>
                    <Link href={`/authors/${paperData.author}`}>View Profile</Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Related Papers */}
              <Card>
                <CardHeader>
                  <CardTitle>Related Papers</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {relatedPapers.map((paper) => (
                      <div
                        key={paper.id}
                        className="p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <Link href={`/papers/${paper.id}`}>
                          <h4 className="font-medium text-sm mb-1 hover:text-primary">{paper.title}</h4>
                          <p className="text-xs text-muted-foreground mb-2">{paper.author}</p>
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <span>{paper.rating}</span>
                            </div>
                            <span className="text-muted-foreground">{paper.downloads} downloads</span>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
