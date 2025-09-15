// If you have a type or interface for props, add paperId:
export interface HorizontalCardProps {
  id: string;
  title: string;
  authors: string[];
  authorImage?: string;
  journal: string;
  year: string;
  citations: string;
  abstract: string;
  tags: string[];
  image: string;
  isBookmarked?: boolean;
  onViewPaper?: () => void;
  onDownloadPDF?: () => void;
  onToggleBookmark?: () => void;
}

// If you use destructuring in the component, add paperId:
export default function HorizontalCard({
  id,
  title,
  authors,
  authorImage,
  journal,
  year,
  citations,
  abstract,
  tags,
  image,
  isBookmarked = false,
  onViewPaper,
  onDownloadPDF,
  onToggleBookmark,
}: HorizontalCardProps) {
  // Minimal card layout for demonstration
  return (
    <div className="flex border rounded-lg p-4 gap-4 bg-background shadow-sm">
      <img
        src={image}
        alt={title}
        className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
      />
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-lg">{title}</h3>
          <button
            onClick={onToggleBookmark}
            className={`ml-2 text-sm px-2 py-1 rounded ${
              isBookmarked ? 'bg-yellow-300' : 'bg-gray-200'
            }`}
          >
            {isBookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>
        </div>
        <div className="text-sm text-muted-foreground mb-1">
          {authors.join(', ')} &middot; {journal} &middot; {year}
        </div>
        <div className="text-xs text-muted-foreground mb-2">
          {citations} citations
        </div>
        <div className="text-sm mb-2">{abstract}</div>
        <div className="flex flex-wrap gap-1 mb-2">
          {tags.map((tag, idx) => (
            <span key={idx} className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-xs">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            onClick={onDownloadPDF}
            className="text-xs px-2 py-1 bg-blue-500 text-white rounded"
          >
            Download PDF
          </button>
          {onViewPaper && (
            <button
              onClick={onViewPaper}
              className="text-xs px-2 py-1 bg-gray-200 rounded"
            >
              View Paper
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
