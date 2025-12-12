import Link from "next/link";

export default function Header() {
  return (
    <header className="text-black body-font">
      <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
          <h1 className="ml-25 text-5xl font-bold">Minahil</h1>
        

        <nav className="md:ml-auto text-gray-800 gap-5 md:mr-auto flex flex-wrap items-center text-base justify-center ">
          <Link className="mr-5 hover:text-black" href="#">Home</Link>
          <Link className="mr-5 hover:text-black" href="#About">About</Link>
          <Link className="mr-5 hover:text-black" href="#Qualifications">Qualifications</Link>
          <Link className="mr-5 hover:text-black" href="#Contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}