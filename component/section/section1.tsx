export default function ProductSection() {
  return (
    <section id="About" className="text-black body-font overflow-hidden">
      <div className="container px-4 py-24 mx-auto">
        <div className="lg:w-4/5 mx-auto flex flex-wrap items-center">

         
          <div className="lg:w-1/2 w-full lg:pr-10 lg:py-6 mb-6 lg:mb-0">
            <h1 className="text-black text-4xl font-bold mb-6">I'm Minahil, a Web Developer</h1>
            <p className="leading-relaxed mb-7 text-lg">
              I’m Minahil — a dedicated and passionate web developer who loves transforming ideas into clean, modern, and functional digital experiences. With a strong interest in both frontend and backend development, I enjoy building websites that not only look great but also perform smoothly.
              <br /><br />
              I work with HTML, CSS, Tailwind, JavaScript, React, Node.js, MongoDB, and NestJS. I believe in writing clean code, learning continuously, and improving with every project. My goal is to grow as a full-stack developer and contribute to meaningful projects that create value and solve real problems.
            </p>
          </div>

         
          <div className="lg:w-1/2 w-full flex justify-center">
            <img
              alt="Minahil"
              src="/picture.jpg"
              className="lg:h-[28rem] h-80 w-auto object-cover object-top rounded-xl shadow-lg"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
