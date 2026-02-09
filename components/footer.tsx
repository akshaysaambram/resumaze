import { FileText } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-primary/25 rounded-t-3xl mt-12 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <FileText className="size-6" />
              <span className="font-bold text-xl">Resumaze</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Create professional resumes in minutes with our easy-to-use
              builder
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Resumaze. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

const quickLinks = [
  { href: "/templates", label: "Templates" },
  { href: "/builder", label: "Resume Builder" },
  { href: "/about", label: "About Us" },
];
