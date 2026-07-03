import Link from "next/link";

const footerLinks = [
  {
    label: "Product",
    links: [
      { text: "Features", href: "#features" },
      { text: "How It Works", href: "#how-it-works" },
      { text: "Demo", href: "#demo" },
      { text: "Pricing", href: "#" },
    ],
  },
  {
    label: "Company",
    links: [
      { text: "About", href: "#" },
      { text: "Blog", href: "#" },
      { text: "Careers", href: "#" },
      { text: "Contact", href: "#" },
    ],
  },
  {
    label: "Resources",
    links: [
      { text: "Documentation", href: "#" },
      { text: "API Reference", href: "#" },
      { text: "Community", href: "#" },
      { text: "Status", href: "#" },
    ],
  },
  {
    label: "Legal",
    links: [
      { text: "Privacy", href: "#" },
      { text: "Terms", href: "#" },
      { text: "Security", href: "#" },
      { text: "Cookies", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-accent-cyan to-accent-purple">
                <span className="text-[10px] font-semibold text-bg-deep">
                  A
                </span>
              </div>
              <span className="text-sm font-medium tracking-tight text-text-primary">
                Achievement<span className="text-accent-cyan">OS</span>
              </span>
            </Link>
            <p className="mt-5 max-w-[200px] text-[13px] leading-relaxed text-text-muted">
              The ultimate portfolio for lifelong achievements.
            </p>
          </div>

          {/* Link columns */}
          {footerLinks.map((group) => (
            <div key={group.label}>
              <h4 className="mb-4 text-[11px] font-medium uppercase tracking-[0.1em] text-text-faint">
                {group.label}
              </h4>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.text}>
                    <a
                      href={link.href}
                      className="text-[13px] text-text-secondary transition-colors hover:text-text-primary"
                    >
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <hr className="hairline mt-14" />
        <div className="flex flex-col items-center justify-between gap-3 pt-6 sm:flex-row">
          <p className="text-xs text-text-muted">
            &copy; {new Date().getFullYear()} Questfolio.
          </p>
          <div className="flex gap-5">
            {["Twitter", "GitHub", "Discord", "YouTube"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-xs text-text-muted transition-colors hover:text-text-primary"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
