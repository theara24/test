"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Label } from "@/components/ui/label"
import Image from "next/image"

export function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Send Us a Message</h2>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Have a question, suggestion, or need assistance? Fill out the form below and our team will get back to you
            promptly.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Contact Form Fields:</h3>
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 text-blue-950">
              <div>
                <label htmlFor="fullName " className="mx-3">Full Name</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter Your Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <label htmlFor="email" className="mx-3">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <label htmlFor="subject" className="mx-3">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Type Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <label htmlFor="message" className="mx-3">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Type Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="mt-1"
                />
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 py-3 sm:py-4 text-base sm:text-lg">
                Submit
              </Button>
            </form>
          </div>

          <div className="order-1 lg:order-2 lg:pl-4 xl:pl-8">
            <div className="relative">
              <Image
                src="/contactUs/inputFormPic.png"
                alt="Person working on laptop"
                width={300}
                height={300}
                className="w-full h-auto rounded-lg shadow-lg max-h-[300px] sm:max-h-[400px] lg:max-h-none object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
