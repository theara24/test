"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="text-center mb-12">
            <h2 className="text-section-headings mb-4">Send Us a Message</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Have a question, suggestion, or need assistance? Fill out the form below and our team will get back to you
              promptly.
            </p>
          </div>
        <div className="grid lg:grid-cols-2 gap-4 sm:gap-12 lg:gap-16">
          
          <div className="order-2 lg:order-1 mx-auto px-4  ">
            <h3 className="text-section-headings text-center mb-6">Contact Form Fields:</h3>

            <form
              onSubmit={handleSubmit}
              className="space-y-4  m-auto sm:space-y-9 mx-9  w-full"
            >
              <div className="space-y-6 ">
                <div className="space-y-4 ">
                  <div>
                    <label className="block text-sm  text-subheadings mb-2">
                      Full Name
                    </label>
                    <input placeholder="Andrew Garfield" className="w-full  " />
                  </div>

                  <div>
                    <label className="block text-sm  text-subheadings mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="andrew@docuhub.net"
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-subheadings mb-2">
                      Subject
                    </label>
                    <input placeholder="Type here!" className="w-full mt-3" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-subheadings mb-2">
                      Message
                    </label>
                    <textarea
                      placeholder="Type here!"
                      rows={4}
                      className="w-full mt-3"
                    />

                  <Button className="w-full text-buttons py-3">Submit</Button>
                </div>
              </div>
            </div>

            </form>

           
          </div>

          <div className="lg:order-2 lg:pl-4 xl:pl-8 ">
            <div className="relative">
              <Image
                src="/contactUs/inputFormPic.png"
                alt="Person working on laptop"
                width={200}
                height={60}
                className="w-lg  h-fit rounded-lg shadow-lg max-h-[300px] sm:max-h-[400px] lg:max-h-fit object-cover"
              />
            </div>
          </div>
        </div>
    </section>
  );
}
