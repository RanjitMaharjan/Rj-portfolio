import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/resume", label: "Resume" },
];

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="container nav-bar" aria-label="Main navigation">
        <Link className="brand" href="/">PORTFOLIO<span>.</span></Link>
        <div className="nav-links">
          {links.map((link) => (
            <Link href={link.href} key={link.href}>{link.label}</Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
