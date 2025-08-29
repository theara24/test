'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  CheckCircle,
  XCircle,
  Clock,
  User,
  BookOpen,
  MessageSquare,
  Search,
} from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';

const mockProposals = [
  {
    id: 1,
    title: 'Machine Learning Applications in Healthcare',
    student: 'John Smith',
    studentEmail: 'john.smith@university.edu',
    subject: 'Computer Science',
    description:
      'Exploring the use of ML algorithms for medical diagnosis and treatment optimization...',
    objectives:
      '1. Analyze current ML applications in healthcare 2. Develop new diagnostic algorithms 3. Evaluate effectiveness',
    methodology:
      'Literature review, algorithm development, clinical data analysis',
    submittedDate: '2024-01-15',
    status: 'pending_mentor',
  },
  {
    id: 2,
    title: 'Advanced Neural Network Architectures',
    student: 'Emily Davis',
    studentEmail: 'emily.davis@university.edu',
    subject: 'Computer Science',
    description:
      'Research on transformer architectures and their applications in natural language processing...',
    objectives:
      'Study transformer models, implement custom architectures, evaluate performance',
    methodology: 'Literature review, model implementation, benchmark testing',
    submittedDate: '2024-01-18',
    status: 'approved',
  },
  {
    id: 3,
    title: 'Blockchain in Supply Chain Management',
    student: 'Michael Brown',
    studentEmail: 'michael.brown@university.edu',
    subject: 'Computer Science',
    description:
      'Investigating blockchain technology for supply chain transparency and traceability...',
    objectives:
      'Analyze current supply chain issues, design blockchain solution, test implementation',
    methodology:
      'Case study analysis, prototype development, performance evaluation',
    submittedDate: '2024-01-12',
    status: 'rejected',
    feedback:
      'The scope is too broad for an undergraduate thesis. Please focus on a specific industry or use case for blockchain implementation.',
  },
];

export default function MentorProposalsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [reviewingProposal, setReviewingProposal] = useState<number | null>(
    null
  );
  const [feedback, setFeedback] = useState('');
  const [decision, setDecision] = useState<'approve' | 'reject' | null>(null);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending_mentor':
        return (
          <Badge variant="secondary">
            <Clock className="w-3 h-3 mr-1" />
            Pending Review
          </Badge>
        );
      case 'approved':
        return (
          <Badge variant="default" className="bg-green-500">
            <CheckCircle className="w-3 h-3 mr-1" />
            Approved
          </Badge>
        );
      case 'rejected':
        return (
          <Badge variant="destructive">
            <XCircle className="w-3 h-3 mr-1" />
            Rejected
          </Badge>
        );
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const handleSubmitReview = (proposalId: number) => {
    if (decision && feedback.trim()) {
      console.log(
        `${decision} proposal ${proposalId} with feedback: ${feedback}`
      );
      // Handle review submission logic
      setReviewingProposal(null);
      setFeedback('');
      setDecision(null);
    }
  };

  const filteredProposals = mockProposals.filter(
    (proposal) =>
      proposal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      proposal.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
      proposal.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout userRole="mentor">
      <div className="space-y-6">
        <PageHeader
          title="Student Documents"
          description="Review and provide feedback on student documents"
        />

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search proposals..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Proposals List */}
        <div className="space-y-4">
          {filteredProposals.map((proposal) => (
            <Card key={proposal.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{proposal.title}</CardTitle>
                    <CardDescription>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {proposal.student}
                        </span>
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-3 h-3" />
                          {proposal.subject}
                        </span>
                        <span>Submitted: {proposal.submittedDate}</span>
                      </div>
                    </CardDescription>
                  </div>
                  {getStatusBadge(proposal.status)}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Description</h4>
                    <p className="text-sm text-muted-foreground">
                      {proposal.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Research Objectives</h4>
                      <p className="text-sm text-muted-foreground">
                        {proposal.objectives}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Methodology</h4>
                      <p className="text-sm text-muted-foreground">
                        {proposal.methodology}
                      </p>
                    </div>
                  </div>

                  {/* Existing Feedback */}
                  {proposal.feedback && (
                    <div className="bg-muted p-3 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <MessageSquare className="w-4 h-4" />
                        <span className="font-medium text-sm">
                          Your Feedback
                        </span>
                      </div>
                      <p className="text-sm">{proposal.feedback}</p>
                    </div>
                  )}

                  {/* Review Actions */}
                  {proposal.status === 'pending_mentor' && (
                    <div className="border-t pt-4">
                      {reviewingProposal === proposal.id ? (
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="feedback">Feedback</Label>
                            <Textarea
                              id="feedback"
                              value={feedback}
                              onChange={(e) => setFeedback(e.target.value)}
                              placeholder="Provide detailed feedback on the proposal..."
                              rows={4}
                              className="mt-1"
                            />
                          </div>
                          <div className="flex gap-2">
                            <Button
                              onClick={() => {
                                setDecision('approve');
                                handleSubmitReview(proposal.id);
                              }}
                              className="bg-green-500 hover:bg-green-600"
                              disabled={!feedback.trim()}
                            >
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Approve
                            </Button>
                            <Button
                              onClick={() => {
                                setDecision('reject');
                                handleSubmitReview(proposal.id);
                              }}
                              variant="destructive"
                              disabled={!feedback.trim()}
                            >
                              <XCircle className="w-4 h-4 mr-2" />
                              Reject
                            </Button>
                            <Button
                              variant="outline"
                              onClick={() => {
                                setReviewingProposal(null);
                                setFeedback('');
                                setDecision(null);
                              }}
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <Button
                          onClick={() => setReviewingProposal(proposal.id)}
                        >
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Review Proposal
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
