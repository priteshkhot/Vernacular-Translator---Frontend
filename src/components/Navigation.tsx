import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";

const Navigation = () => {
  return (
    <nav className="w-full bg-card/80 backdrop-blur-sm border-b border-border shadow-card sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center">
              <img src="LOGO trans.ico" alt="My Icon" width="75" height="64"></img>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Adaptive STEM Translator
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <ul className="hidden md:flex items-center space-x-8">
              <li>
                <a
                  href="#home"
                  className="text-foreground hover:text-primary transition-colors font-medium"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  className="text-foreground hover:text-primary transition-colors font-medium"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-foreground hover:text-primary transition-colors font-medium"
                >
                  About
                </a>
              </li>
            </ul>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;