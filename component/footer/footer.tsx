import Image from "next/image"; import Link from "next/link";

export default function Portfolio() { return ( <div id="Contact" className="min-h-screen bg-gray-100 text-gray-900 p-6 flex flex-col items-center justify-center">

<div className="bg-white rounded-3xl shadow-lg p-6 w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">
    <div className="flex flex-col items-center text-center gap-4">
      <Image
        src="/picture.jpg"
        alt="Profile"
        width={150}
        height={150}
        className="rounded-full object-cover"
      />
      <h1 className="text-2xl font-bold">Minahil </h1>
      <p className="text-sm leading-relaxed text-gray-600">
        Passionate web developer skilled in HTML, CSS, JavaScript, React, Node.js, and MongoDB.
        I love building clean, modern, and fast websites.
      </p>
    </div>
    <div className="flex flex-col justify-center text-right gap-3 text-sm">
      <h2 className="text-xl font-semibold mb-2">Connect With Me</h2>

      <Link href="https://wa.me/923311343819" target="_blank" className="hover:text-purple-600">
        WhatsApp: +92 331 1343819
      </Link>

      <Link href="https://www.snapchat.com/add/minahilmahi2006" target="_blank" className="hover:text-purple-600">
        Snapchat: minahilmahi2006
      </Link>

      <Link href="https://instagram.com/" target="_blank" className="hover:text-purple-600">
        Instagram : minahilmahi2006
      </Link>
    </div>
  </div>
</div>

); }