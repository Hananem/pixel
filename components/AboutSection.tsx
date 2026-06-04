export default function AboutSection() {
  return (
    <section className="min-h-screen grid md:grid-cols-2">

      {/* Content Side */}
      <div className="flex items-center justify-center px-8 py-16" style={{ background: "#FFFBEF" }}>
        <div className="max-w-md">
          <h2 className="mb-4 text-4xl font-bold text-gray-900"  style={{   fontFamily: "'GokenDemo-Bold', sans-serif" }}>
            Create, Connect & Have Fun
          </h2>
          <p className="text-lg leading-relaxed text-gray-600" 
             style={{ fontFamily: "'PixelPurl', sans-serif" }}>
            Join our beadwork workshops and enjoy a creative experience
            filled with color, imagination, and great memories. No
            experience needed—just bring your creativity and have fun!
          </p>
        </div>
      </div>

      {/* Image Side */}
      <div className="h-full md:h-screen">
        <img
          src="/about.jpeg"
          alt="Beadwork Workshop"
          className="w-full h-full object-cover"
        />
      </div>

    </section>
  );
}