const SOCIAL_LINKS = [
  { href: "https://github.com/yourhandle", label: "GitHub" },
  { href: "https://linkedin.com/in/yourhandle", label: "LinkedIn" },
  { href: "mailto:you@example.com", label: "Email" },
] as const;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--navbar-border)]">
      <div className="container-custom flex h-16 items-center justify-between">

        <p
          className="text-sm"
          style={{ color: "var(--text-secondary)" }}
        >
          © {year} Zarcia Maevason
        </p>

        <ul className="flex items-center gap-6" role="list">
          {SOCIAL_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="navbar-link text-sm transition-colors duration-300 hover:text-[var(--text-hover)]"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

      </div>
    </footer>
  );
}