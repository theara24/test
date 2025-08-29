export function ContactHero() {
  return (
    <section className="relative min-h-[60vh] sm:min-h-[70vh] lg:h-96 bg-cover bg-center flex items-center justify-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/contactUs/Herosection .jpg')",
        }}
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8">
        <h1 className="text-section-headings">Contact Us</h1>
        <p className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Have a question, suggestion, or need assistance? Fill out the form below and our team will get back to you
          promptly.
        </p>
      </div>
    </section>
  )
}
