"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

const faqs = [
  {
    question: "What is DocuHub?",
    answer:
      "DocuHub is a comprehensive document management platform that helps you organize, share, and collaborate on documents efficiently.",
  },
  {
    question: "How long does the review process take?",
    answer:
      "The review process typically takes 2-3 business days, depending on the complexity and size of the documents submitted.",
  },
  {
    question: "Do I need an account to view content?",
    answer:
      "While some content is publicly available, creating an account gives you access to premium features and personalized content.",
  },
  {
    question: "Can I link my social after it's published?",
    answer:
      "Yes, you can link your social media accounts at any time through your profile settings, even after content is published.",
  },
  {
    question: "How do I submit my post?",
    answer:
      "You can submit your post through the submission form in your dashboard. Make sure to fill out all required fields before submitting.",
  },
  {
    question: "How do I continue support?",
    answer:
      "You can continue receiving support by contacting our help desk, checking our knowledge base, or scheduling a consultation with our team.",
  },
]

export function FAQSection() {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (index: number) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-section-headings sm:text-3xl lg:text-4xl font-bold mb-4">Check out our FAQ.</h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-3 sm:gap-4 lg:gap-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg border shadow-sm">
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full px-4 sm:px-6 py-3 sm:py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="font-medium text-gray-900 text-sm sm:text-base pr-2">{faq.question}</span>
                  {openItems.includes(index) ? (
                    <ChevronUp className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500 flex-shrink-0" />
                  )}
                </button>
                {openItems.includes(index) && (
                  <div className="px-4 sm:px-6 pb-3 sm:pb-4">
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
