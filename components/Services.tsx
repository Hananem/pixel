export default function Services() {
  return (
    <section
      className="relative w-full px-8"
      style={{
        backgroundImage: "url('/services.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
      }}
    >
      <style>{`
        @font-face {
          font-family: 'GokenDemo-Bold';
          src: url('/font/GokenDemo-Bold.otf') format('woff2'),
               url('/font/GokenDemo-Bold.otf') format('woff'),
               url('/font/GokenDemo-Bold.otf') format('truetype');
          font-weight: bold;
          font-style: normal;
        }
        @font-face {
          font-family: 'PixelPurl';
          src: url('/font/PixelPurl.ttf') format('truetype');
          font-weight: normal;
          font-style: normal;
        }
      `}</style>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/45" />

      <div
        className="relative z-10 max-w-7xl mx-auto w-full flex flex-col justify-between"
        style={{paddingLeft: "3rem", height: "100vh", paddingTop: "5rem", paddingBottom: "5rem" }}
      >
        {/* Heading — يسار أعلى */}
        <div className="max-w-2xl text-left">
          <h2
            className="text-[100px] text-white"
            style={{   fontFamily: "'GokenDemo-Bold', sans-serif" }}
          >
            Our Workshops
          </h2>
          <p className="mt-5 text-xl leading-relaxed text-white/85">
            Discover hands-on creative experiences designed to inspire
            imagination, build new skills, and create memorable moments for all
            ages.
          </p>
        </div>

        {/* Cards — يمين أسفل */}
        <div className="flex justify-end gap-6 flex-wrap">
          <div
            className="w-72 p-10 shadow-lg"
            style={{ backgroundColor: "#e4f5f7",paddingTop: "1rem",  paddingLeft: "1rem", borderRadius: "6px", transform: "rotate(-1deg)", fontFamily: "'PixelPurl', sans-serif" }}
          >
            <h3 className="text-4xl font-semibold text-black">Painting</h3>
            <p className="mt-4 text-black/70">
              Explore colors, techniques, and self-expression through guided
              painting workshops.
            </p>
          </div>

          <div
            className="w-72 p-10 shadow-lg"
            style={{ backgroundColor: "#e4f7e7",paddingTop: "1rem",    paddingLeft: "1rem", borderRadius: "6px", transform: "rotate(1deg)", fontFamily: "'PixelPurl', sans-serif" }}
          >
            <h3 className="text-4xl font-semibold text-black">Craft Making</h3>
            <p className="mt-4 text-black/70">
              Create beautiful handmade pieces using a variety of materials and
              creative methods.
            </p>
          </div>

          <div
            className="w-72 shadow-lg px-10"
            style={{
              paddingLeft: "1rem",
paddingTop: "1rem",  
              paddingBottom: "7rem",
              backgroundColor: "#fcf5dc",
              borderRadius: "6px",
              transform: "rotate(-0.5deg)",
              fontFamily: "'PixelPurl', sans-serif",
            }}
          >
            <h3 className="text-4xl font-semibold text-black">Family Sessions</h3>
            <p className="mt-4 text-black/70">
              Enjoy fun and meaningful creative activities designed for families
              and friends.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}