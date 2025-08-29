import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import {
  FileText,
  CheckCircle,
  Upload,
  MessageSquare,
  Search,
  Filter,
  Download,
  Edit,
  Trash2,
  Eye,
  Plus,
  BookOpen,
  TrendingUp,
} from "lucide-react"
import Link from "next/link"

const studentStats = {
  submittedPapers: 4,
  approvedPapers: 2,
  pendingReview: 1,
  rejectedPapers: 1,
  activeProposals: 2,
  approvedProposals: 3,
  totalDownloads: 156,
  citationCount: 12,
}

const recentSubmissions = [
  {
    id: 1,
    title: "Machine Learning Applications in Healthcare",
    status: "approved",
    submittedDate: "2024-03-10",
    feedback: "Excellent work with comprehensive analysis",
    progress: 100,
    fileSize: "2.4 MB",
    downloads: 45,
    citations: 8,
  },
  {
    id: 2,
    title: "Climate Change Impact Analysis",
    status: "pending",
    submittedDate: "2024-03-15",
    feedback: "Under review by mentor",
    progress: 75,
    fileSize: "1.8 MB",
    downloads: 12,
    citations: 2,
  },
  {
    id: 3,
    title: "Economic Recovery Patterns",
    status: "revision",
    submittedDate: "2024-03-08",
    feedback: "Please address the methodology section",
    progress: 60,
    fileSize: "3.1 MB",
    downloads: 8,
    citations: 1,
  },
]

const proposals = [
  {
    id: 1,
    title: "AI Ethics in Modern Healthcare Systems",
    status: "approved",
    submittedDate: "2024-02-20",
    mentor: "Dr. Sarah Johnson",
    subject: "Computer Science",
    canSubmitDocument: true,
  },
  {
    id: 2,
    title: "Sustainable Energy Solutions for Urban Areas",
    status: "pending",
    submittedDate: "2024-03-01",
    mentor: "Pending Assignment",
    subject: "Environmental Science",
    canSubmitDocument: false,
  },
]

const documentTemplates = [
  { name: "Research Paper Template", description: "Standard academic paper format", type: "docx" },
  { name: "Thesis Proposal Template", description: "Comprehensive thesis proposal", type: "docx" },
  { name: "Literature Review Template", description: "Structured literature review", type: "docx" },
  { name: "Case Study Template", description: "Professional case study format", type: "docx" },
]

export default function StudentOverviewPage() {
  return (
    <DashboardLayout userRole="student" userName="Sarah Chen" userAvatar="/placeholder.svg?height=40&width=40">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Student Dashboard</h1>
            <p className="text-muted-foreground">Track your academic progress and manage documents</p>
          </div>
          <div className="flex gap-2">
            <Button asChild>
              <Link href="/student/proposals">
                <Plus className="h-4 w-4 mr-2" />
                New Proposal
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/student/submissions">
                <Upload className="h-4 w-4 mr-2" />
                Upload Document
              </Link>
            </Button>
          </div>
        </div>

        {/* Enhanced Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Submissions</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{studentStats.submittedPapers}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+2</span> this month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Approved Papers</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{studentStats.approvedPapers}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">50%</span> approval rate
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Downloads</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{studentStats.totalDownloads}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+23</span> this week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Citations</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{studentStats.citationCount}</div>
              <p className="text-xs text-muted-foreground">Academic impact</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="proposals">Proposals</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Submissions */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Submissions</CardTitle>
                  <CardDescription>Your latest paper submissions and their status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentSubmissions.slice(0, 3).map((submission) => (
                      <div key={submission.id} className="p-3 border border-border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-sm">{submission.title}</h4>
                          <Badge
                            variant={
                              submission.status === "approved"
                                ? "default"
                                : submission.status === "pending"
                                  ? "secondary"
                                  : "outline"
                            }
                            className="capitalize"
                          >
                            {submission.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <Progress value={submission.progress} className="flex-1" />
                          <span className="text-xs text-muted-foreground">{submission.progress}%</span>
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground mb-1">
                          <span>{submission.feedback}</span>
                          <span>{submission.fileSize}</span>
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Submitted: {submission.submittedDate}</span>
                          <span>
                            {submission.downloads} downloads • {submission.citations} citations
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
                    <Link href="/student/submissions">View All Submissions</Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Mentor Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Your Mentor</CardTitle>
                  <CardDescription>Connect with your assigned mentor</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 mb-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src="/placeholder.svg?height=48&width=48" alt="Dr. Sarah Johnson" />
                      <AvatarFallback>SJ</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-medium">Dr. Sarah Johnson</h4>
                      <p className="text-sm text-muted-foreground">Professor of Computer Science</p>
                      <p className="text-sm text-muted-foreground">Stanford University</p>
                    </div>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span>Last interaction:</span>
                      <span className="text-muted-foreground">2 days ago</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Total feedback received:</span>
                      <span className="text-muted-foreground">8 comments</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Response time:</span>
                      <span className="text-muted-foreground">~24 hours</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1" asChild>
                      <Link href="/student/mentorship">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Message
                      </Link>
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent" asChild>
                      <Link href="/mentors/1">View Profile</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Research Interests */}
            <Card>
              <CardHeader>
                <CardTitle>Research Interests</CardTitle>
                <CardDescription>Your areas of academic focus and interest</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {["Machine Learning", "Healthcare Technology", "Data Analysis", "Computer Vision"].map(
                    (interest, index) => (
                      <Badge key={index} variant="secondary">
                        {interest}
                      </Badge>
                    ),
                  )}
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/student/settings">Edit Interests</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documents" className="space-y-6">
            {/* Document Management */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Document Management</CardTitle>
                    <CardDescription>Manage your academic papers and submissions</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="Search documents..." className="pl-8 w-64" />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentSubmissions.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div className="flex items-center gap-4">
                        <FileText className="h-8 w-8 text-primary" />
                        <div>
                          <h4 className="font-medium">{doc.title}</h4>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>Submitted: {doc.submittedDate}</span>
                            <span>Size: {doc.fileSize}</span>
                            <Badge
                              variant={
                                doc.status === "approved"
                                  ? "default"
                                  : doc.status === "pending"
                                    ? "secondary"
                                    : "outline"
                              }
                            >
                              {doc.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="proposals" className="space-y-6">
            {/* Proposal Management */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Research Proposals</CardTitle>
                    <CardDescription>Track your proposal submissions and approvals</CardDescription>
                  </div>
                  <Button asChild>
                    <Link href="/student/proposals">
                      <Plus className="h-4 w-4 mr-2" />
                      New Proposal
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {proposals.map((proposal) => (
                    <div key={proposal.id} className="p-4 border border-border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">{proposal.title}</h4>
                        <Badge variant={proposal.status === "approved" ? "default" : "secondary"}>
                          {proposal.status}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground mb-3">
                        <div>
                          <span className="font-medium">Subject:</span> {proposal.subject}
                        </div>
                        <div>
                          <span className="font-medium">Mentor:</span> {proposal.mentor}
                        </div>
                        <div>
                          <span className="font-medium">Submitted:</span> {proposal.submittedDate}
                        </div>
                        <div>
                          <span className="font-medium">Status:</span> {proposal.status}
                        </div>
                      </div>
                      {proposal.canSubmitDocument && (
                        <div className="flex gap-2">
                          <Button size="sm" asChild>
                            <Link href="/student/submissions">
                              <Upload className="h-4 w-4 mr-2" />
                              Submit Document
                            </Link>
                          </Button>
                          <Button size="sm" variant="outline" asChild>
                            <Link href="/student/feedback">View Feedback</Link>
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="templates" className="space-y-6">
            {/* Document Templates */}
            <Card>
              <CardHeader>
                <CardTitle>Document Templates</CardTitle>
                <CardDescription>Download professional templates to get started</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {documentTemplates.map((template, index) => (
                    <div key={index} className="p-4 border border-border rounded-lg">
                      <div className="flex items-center gap-3 mb-2">
                        <FileText className="h-6 w-6 text-primary" />
                        <div>
                          <h4 className="font-medium">{template.name}</h4>
                          <p className="text-sm text-muted-foreground">{template.description}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <Download className="h-4 w-4 mr-2" />
                        Download {template.type.toUpperCase()}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
