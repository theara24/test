import { StudentPublicProfile } from "@/components/profiles/student-public-profile"

// Mock student data - in a real app, this would come from a database
const studentData = {
  name: "Sarah Chen",
  school: "Stanford University",
  year: "Graduate Student - 2nd Year",
  major: "Computer Science",
  avatar: "/placeholder.svg?height=128&width=128",
  bio: "Graduate student passionate about machine learning applications in healthcare. Currently working on research projects involving AI-driven diagnostic tools and exploring the intersection of technology and medicine. Interested in developing solutions that can improve patient outcomes through intelligent systems.",
  researchInterests: ["Machine Learning", "Healthcare Technology", "Data Analysis", "Computer Vision", "AI Ethics"],
  publishedPapers: [
    {
      title: "Machine Learning Applications in Healthcare Diagnostics",
      year: "2024",
      status: "published",
      link: "#",
    },
    {
      title: "AI-Driven Patient Monitoring Systems",
      year: "2024",
      status: "under review",
      link: "#",
    },
  ],
  mentor: {
    name: "Dr. Sarah Johnson",
    title: "Professor of Computer Science",
    profileLink: "/mentors/sarah-johnson",
  },
  stats: {
    papersPublished: 2,
    papersInProgress: 3,
    academicYear: "2nd",
  },
  contact: {
    email: "sarah.chen@stanford.edu",
    portfolio: "https://sarahchen.dev",
  },
  socialLinks: {
    linkedin: "https://linkedin.com/in/sarah-chen-cs",
    github: "https://github.com/sarahchen",
    orcid: "https://orcid.org/0000-0000-0000-0001",
  },
}

export default function StudentProfilePage() {
  return (
    <div className="min-h-screen bg-background py-8 px-6">
      <StudentPublicProfile student={studentData} />
    </div>
  )
}
