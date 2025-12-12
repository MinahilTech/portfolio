export default function BlogSection() {
  return (
    <section id="Qualifications" className="text-black body-font">
      <div className="container px-5 py-12 mx-auto">
        <h1 className="text-3xl font-bold text-black mb-8 text-center">Qualification</h1>

        <div className="flex flex-wrap -m-4">

          <div className="p-4 md:w-1/3">
            <div className="h-full border border-black rounded-lg overflow-hidden p-5 hover:translate-y-4 hover:shadow-xl transition duration-300">
              <img
                src="/pick2.jpg"
                alt="Web Development"
                className="w-full h-40 object-cover rounded mb-4"
              />
              <h2 className="text-xl font-semibold text-black mb-2">Web Development</h2>
              <p className="leading-relaxed text-black">
                2025 Ideoversity
              </p>
            </div>
          </div>

          <div className="p-4 md:w-1/3">
            <div className="h-full border border-black rounded-lg overflow-hidden p-5 hover:translate-y-4 hover:shadow-xl transition duration-300">
              <img
                src="/pick3.jpg"
                alt="ICS Physics"
                className="w-full h-40 object-cover rounded mb-4"
              />
              <h2 className="text-xl font-semibold text-black mb-2">ICS-Physics</h2>
              <p className="leading-relaxed text-black">
                2023-2025 — Gulberg College Lahore
              </p>
            </div>
          </div>

         
          <div className="p-4 md:w-1/3">
            <div className="h-full border border-black rounded-lg overflow-hidden p-5 hover:translate-y-4 hover:shadow-xl transition duration-300">
              <img
                src="/pick1.jpg"
                alt="Computer"
                className="w-full h-40 object-cover rounded mb-4"
              />
              <h2 className="text-xl font-semibold text-black mb-2">Computer</h2>
              <p className="leading-relaxed text-black">
                Government High School
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
