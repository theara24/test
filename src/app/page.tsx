'use client';

import StickyBanner from '@/components/header/StickyBanner';
import NavbarComponent from '@/components/header/NavbarComponent';
import HomepageHeroSection from '@/components/heroSection/HomepageHeroSection';
import ContactFooter from '@/components/footer/Footer';
import ButtonScrollHorizontal from '@/components/scrollHorizontal/buttonScrollHorizontal';
import HorizontalCard from '@/components/card/verticalCard';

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
      <main className="mt-20">
        <HomepageHeroSection />

        <div className="container mx-auto px-4 py-8 mt-10 items-center justify-center">
          <h2 className="text-section-headings text-center">
            New Documents Post
          </h2>
          <ButtonScrollHorizontal />
        </div>

        {/* Research Papers Section */}
        <div className="container mx-auto px-4 py-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {researchPapers.map((paper) => (
              <HorizontalCard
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
                onViewPaper={() => handleViewPaper(paper.id)}
                onDownloadPDF={() => handleDownloadPDF(paper.id)}
                onToggleBookmark={() => handleToggleBookmark(paper.id)}
              />
            ))}
          </div>
        </div>
      </main>
      <ContactFooter />
    </div>
  );
}
