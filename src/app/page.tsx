'use client';

import StickyBanner from '@/components/header/StickyBanner';
import NavbarComponent from '@/components/header/NavbarComponent';
import HomepageHeroSection from '@/components/heroSection/HomepageHeroSection';
import ContactFooter from '@/components/footer/Footer';
import ButtonScrollHorizontal from '@/components/scrollHorizontal/buttonScrollHorizontal';
import VerticalCard from '@/components/card/verticalCard';
import HorizontalCardCarousel from '@/components/carousel/horizontalCardCarousel';
import FeatureCardGrid from '@/components/cardGrid/FeatureCardGrid';
import AdventureSection from '@/components/ctaBanner/CtaBanner';
import WorksCardGrid from '@/components/cardGrid/WorksCardGrid';
import FeedbackCardCarousel from '@/components/carousel/FeedbackCarousel';

// Sample research paper data
const researchPapers = [
  {
    id: 1,
    title:
      'Advancements in Quantum Computing: A Comprehensive Review of Recent Developments in Error Correction and Algorithm Optimization',
    authors: ['Dr. Sarah Johnson', 'Prof. Michael Chen'],
    authorImage: '/authors/sarah-johnson.jpg',
    journal: 'Nature',
    year: '2024',
    citations: '156',
    abstract:
      'This paper presents a comprehensive review of recent advancements in quantum computing, focusing on error correction techniques and algorithm optimization strategies that have emerged in the past decade. We analyze the current state of quantum hardware and software development, providing insights into future directions for the field.',
    tags: ['Quantum Computing', 'Error Correction'],
    isBookmarked: false,
    image: '/images/quantum.jpg', // 🔥 add image
  },
  {
    id: 2,
    title:
      'Blockchain Technology in Supply Chain Management: A Systematic Literature Review',
    authors: ['Dr. Emily Rodriguez', 'Prof. David Kim'],
    authorImage: '/authors/emily-rodriguez.jpg',
    journal: 'IEEE Transactions',
    year: '2024',
    citations: '89',
    abstract:
      'This systematic literature review examines the application of blockchain technology in supply chain management. We identify key challenges, opportunities, and implementation strategies for integrating blockchain solutions into existing supply chain systems.',
    tags: ['Blockchain', 'Supply Chain'],
    isBookmarked: true,
    image: '/images/blockchain.jpg',
  },
  {
    id: 3,
    title:
      'Machine Learning Approaches for Cybersecurity: Deep Learning vs Traditional Methods',
    authors: ['Dr. Alex Thompson', 'Prof. Lisa Wang'],
    authorImage: '/authors/alex-thompson.jpg',
    journal: 'ACM Computing Surveys',
    year: '2024',
    citations: '234',
    abstract:
      'This study compares deep learning approaches with traditional machine learning methods in cybersecurity applications. We evaluate performance metrics, computational efficiency, and real-world applicability across various security domains.',
    tags: ['Machine Learning', 'Cybersecurity'],
    isBookmarked: false,
    image: '/images/machine-learning.jpg',
  },
  {
    id: 4,
    title:
      'Sustainable Software Development: Green Computing Practices in Modern Applications',
    authors: ['Dr. Maria Garcia', 'Prof. James Wilson'],
    authorImage: '/authors/maria-garcia.jpg',
    journal: 'Software Engineering',
    year: '2024',
    citations: '67',
    abstract:
      'This research explores sustainable software development practices and their impact on environmental conservation. We present case studies of green computing implementations and provide guidelines for eco-friendly software design.',
    tags: ['Green Computing', 'Sustainability'],
    isBookmarked: false,
    image: '/images/green-computing.jpg',
  },
  {
    id: 5,
    title:
      'Artificial Intelligence in Healthcare: Enhancing Diagnosis and Personalized Treatment',
    authors: ['Dr. Sophia Lee', 'Prof. John Carter'],
    authorImage: '/authors/sophia-lee.jpg',
    journal: 'The Lancet Digital Health',
    year: '2024',
    citations: '198',
    abstract:
      'This paper investigates the role of artificial intelligence in transforming healthcare delivery, focusing on diagnostic accuracy, personalized treatment planning, and ethical implications of AI-driven medical decisions.',
    tags: ['Artificial Intelligence', 'Healthcare'],
    isBookmarked: true,
    image: '/images/ai-healthcare.jpg',
  },
  {
    id: 6,
    title:
      'Augmented Reality in Education: Bridging the Gap Between Theory and Practice',
    authors: ['Dr. Kevin Martinez', 'Prof. Hannah Brown'],
    authorImage: '/authors/kevin-martinez.jpg',
    journal: 'Educational Technology Research',
    year: '2024',
    citations: '112',
    abstract:
      'This study examines the integration of augmented reality (AR) into educational environments, highlighting its effectiveness in improving student engagement, comprehension, and practical application of theoretical knowledge.',
    tags: ['Augmented Reality', 'Education'],
    isBookmarked: false,
    image: '/images/augmented-reality.jpg',
  },
];

const feedbacksData = [
  {
    id: '1',
    userName: 'Chim Theara',
    userTitle: 'ISTAD’s Student',
    content:
      'IPUB AcademicHub helped me publish my first research paper and connect with mentors who guided me every step of the way.',
    rating: 5,
    userImage: '/memberTeam/ChimTheara.JPG', // Correct public folder path
  },
  {
    id: '2',
    userName: 'Sorn Sophamarinet',
    userTitle: 'ISTAD’s Student',
    content:
      'The platform streamlines mentorship and feedback, making it easier to guide multiple students and track their progress.',
    rating: 4,
    userImage: '/memberTeam/SornSophamarinet.JPG',
  },
  {
    id: '3',
    userName: 'BUT SEAVTHONG',
    userTitle: 'ISTAD’s Student',
    content:
      'I discovered valuable research in my field and received constructive feedback that greatly improved a lot of my works.',
    rating: 5,
    userImage: '/memberTeam/BUTSEAVTHONG.jpg',
  },
  {
    id: '4',
    userName: 'KRY SOBOTHTY',
    userTitle: 'ISTAD’s Student',
    content:
      'The advanced search and project discovery features helped me find relevant studies and collaborate with peers worldwide.',
    rating: 4,
    userImage: '/memberTeam/KrySobothty.JPG',
  },
];

export default function Home() {
  const handleViewPaper = (paperId: number) => {
    console.log('View paper:', paperId);
    // Add your view paper logic here
  };

  const handleDownloadPDF = (paperId: number) => {
    console.log('Download PDF:', paperId);
    // Add your download logic here
  };

  const handleToggleBookmark = (paperId: number) => {
    console.log('Toggle bookmark:', paperId);
    // Add your bookmark logic here
  };

  return (
    <div className="min-h-screen flex flex-col">
      <StickyBanner />
      <NavbarComponent />
      <main className="mt-20 bg-light-bg">
        <HomepageHeroSection />

        {/* New Document Post */}
        {/* New Document Post */}
        <div className="container mx-auto px-4 py-8 mt-10 items-center justify-center">
          <h2 className="text-section-headings text-center mb-20">
            New Documents Post
          </h2>
          <ButtonScrollHorizontal />
          {/* Research Papers Section */}
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-wrap justify-center gap-6">
              {researchPapers.map((paper) => (
                <VerticalCard
                  key={paper.id}
                  title={paper.title}
                  authors={paper.authors}
                  authorImage={paper.authorImage}
                  journal={paper.journal}
                  year={paper.year}
                  citations={paper.citations}
                  abstract={paper.abstract}
                  tags={paper.tags}
                  isBookmarked={paper.isBookmarked}
                  image={paper.image}
                  onViewPaper={() => handleViewPaper(paper.id)}
                  onDownloadPDF={() => handleDownloadPDF(paper.id)}
                  onToggleBookmark={() => handleToggleBookmark(paper.id)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* The most popular Document */}
        <div className="w-full px-4 py-12 mt-10">
          <h2 className="text-section-headings text-center mb-20">
            The Most Popular Documents
          </h2>

          {/* Research Papers Section */}
          <HorizontalCardCarousel
            papers={researchPapers}
            onViewPaper={handleViewPaper}
            onDownloadPDF={handleDownloadPDF}
            onToggleBookmark={handleToggleBookmark}
          />
        </div>

        {/* Feature Section */}

        <FeatureCardGrid />
        <AdventureSection />
        <WorksCardGrid />
        {/* Feedback Ssection */}
        <div className="container py-12 overflow-visible my-0">
          <div className="relative pl-20 pt-20 bg-[url('/banner/feedbackBanner.png')] bg-cover bg-center bg-no-repeat h-80">
            {/* Black overlay */}
            <div className="absolute inset-0 bg-black/60"></div>

            {/* Text content */}
            <div className="relative z-10">
              <h1 className="text-4xl font-bold text-white mb-4">
                We Prominent Truly Trusted
              </h1>
              <p className="text-xl text-gray-200">
                Hear what our users have to say
              </p>
            </div>
          </div>

          <div className="max-w-7xl mx-auto">
            <FeedbackCardCarousel
              feedbacks={feedbacksData}
              autoPlay={true}
              autoPlayInterval={6000}
              showControls={true}
              showIndicators={true}
            />
          </div>
        </div>
      </main>
      <ContactFooter />
    </div>
  );
}
