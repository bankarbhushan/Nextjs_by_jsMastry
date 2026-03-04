import Image from "next/image";
import logosrc from "../icons/logo.png";
import Link from "next/link";

const Navbar = () => {
  return (
    <header>
      <nav>
        <Link href="/" className="logo">
          <Image src={logosrc} alt="logo" width={24} height={24} />
          <p>DevEvents</p>
        </Link>

        <ul>
          <Link href="/">Home</Link>
          <Link href="/events">Events</Link>
          <Link href="/ereate Event">Create Event</Link>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
