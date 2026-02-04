import Link from 'next/link';

const Navbar = () => {
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="flex justify-center py-4 bg-slate-900 text-white sticky top-0 z-50">
      <ul className="flex gap-1">
        {navLinks.map((link) => (
          <li key={link.name}>
            <Link href={link.href} className="px-6 py-2 rounded-full hover:bg-white hover:text-slate-900 transition-all duration-300 font-medium">
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;