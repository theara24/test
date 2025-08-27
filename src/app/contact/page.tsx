import { ContactForm } from '@/components/contact/ContactForm'
import { ContactHero } from '@/components/contact/ContactHero'
import { FAQSection } from '@/components/contact/FaqSection'
import { LocationSection } from '@/components/contact/LocationSection'
import React from 'react'

export default function ContactPage() {
  return (
    <>
    <main className="min-h-screen">
      <ContactHero/>
      <ContactForm/>
      <LocationSection/>
      <FAQSection/>

    </main>
    </>
  )
}
