import { MapPin, Mail, Phone } from "lucide-react";
import Image from "next/image";

export function LocationSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="sm:text-3xl lg:text-4xl text-section-headings">
            Reach Us Directly
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-start">
          <div className="order-2 lg:order-1">
            <div className="bg-background rounded-lg p-2 sm:p-4 h-64 sm:h-80 lg:h-96 flex items-center justify-center">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.631478132756!2d104.89921187481747!3d11.578254588623496!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x310951e96d257a6f%3A0x6b66703c5fc0c7cc!2sScience%20and%20Technology%20Advanced%20Development%20Co.%2C%20Ltd.!5e0!3m2!1sen!2skh!4v1756431275512!5m2!1sen!2skh"
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* <Image
                src="/contactUs/map.jpg"
                alt="Location Map"
                width={300}
                height={300}
                className="w-full h-full object-cover rounded items-center"
              /> */}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="bg-background rounded-lg p-4 sm:p-6 mb-6 sm:mb-8">
              <h3 className="text-lg sm:text-xl text-subheadings mb-2">
                Visit Our Place
              </h3>
              <p className=" sm:text-base .text-body-text leading-relaxed">
                Discover a welcoming space to learn, share, and connect. At
                Docuhub, ideas grow and collaboration thrives.
              </p>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className=" p-2 rounded flex-shrink-0">
                  <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-orange-600" />
                </div>
                <div>
                  <h4 className="text-subheadings  sm:text-base">Address</h4>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    123 Business Street
                    <br />
                    City, State 12345
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className=" p-2 rounded flex-shrink-0">
                  <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-orange-600" />
                </div>
                <div>
                  <h4 className="text-subheadings  sm:text-base">Email</h4>
                  <p className="text-gray-600 text-sm sm:text-base">
                    contact@docuhub.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className=" p-2 rounded flex-shrink-0">
                  <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-orange-600" />
                </div>
                <div>
                  <h4 className="text-subheadings  sm:text-base">Phone</h4>
                  <p className="text-gray-600 text-sm sm:text-base">
                    +1 (555) 123-4567
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
