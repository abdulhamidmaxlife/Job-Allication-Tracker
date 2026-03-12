import { Briefcase, Ghost } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 py-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
            <Link href="/" className="text-xl font-semibold text-primary hover:text-primary/80 flex items-center gap-2">
              <Briefcase /> JobTracker
            </Link>
        </div>
        <div className="flex items-center gap-4">
            <Link href="/sign-in" >
                <Button variant="ghost" className="text-gray-700 hover:text-black" >Log In</Button>
            </Link>  
            <Link href="/sign-up">
                <Button className="bg-primary text-white hover:bg-primary/80">Start for free</Button>
            </Link>          
        </div>
      </div>
    </nav>
  );
}