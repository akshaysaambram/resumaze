import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";
import Link from "next/link";

export function Navbar() {
  return (
    <header className="border-b">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <FileText className="size-6" />
          <span className="font-bold text-xl">Resumaze</span>
        </Link>
        <div className="flex items-center space-x-4">
          <Link href="/about">
            <Button variant="ghost">About</Button>
          </Link>
          <Link href="/templates">
            <Button variant="ghost">Templates</Button>
          </Link>
          <Link href="https://github.com/akshaysaambram-work/resumaze">
            <Button variant="ghost">Github</Button>
          </Link>
          <Link href="/builder">
            <Button>Start Building</Button>
          </Link>
        </div>
      </nav>
    </header>
  );
}
