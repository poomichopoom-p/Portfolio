const socialLinks = [
  { label: "GitHub", href: "https://github.com/poomichopoom-p" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/thonwatchara-poomicho-68090521a/?locale=th",
  },
  /*{ label: 'Twitter', href: 'https://twitter.com' },
  { label: 'Dev.to', href: 'https://dev.to' },*/
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Portfolio. All rights reserved.
        </p>
        <div className="flex gap-6">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-500 hover:text-purple-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
