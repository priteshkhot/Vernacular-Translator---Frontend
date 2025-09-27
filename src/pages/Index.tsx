import Navigation from "@/components/Navigation";
import TranslationInterface from "@/components/TranslationInterface";
import heroImage from "@/assets/hero-bg.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Adaptive STEM Translation
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
            Transform complex STEM content into grade-appropriate translations with AI-powered 
            cultural adaptation and technical term optimization.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="flex items-center gap-2 text-primary">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span className="font-medium">Grade-Level Adaptation</span>
            </div>
            <div className="flex items-center gap-2 text-secondary">
              <div className="w-2 h-2 bg-secondary rounded-full"></div>
              <span className="font-medium">Cultural Context</span>
            </div>
            <div className="flex items-center gap-2 text-accent">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span className="font-medium">Technical Precision</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Translation Interface */}
      <section className="py-12">
        <div className="container mx-auto px-6 max-w-6xl">
          <TranslationInterface />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-card/50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-primary">
            Intelligent Translation Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-primary-foreground">🎯</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">Grade-Level Targeting</h3>
              <p className="text-muted-foreground">
                Automatically adjusts complexity and vocabulary to match specific educational levels.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-accent-foreground">🧬</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">STEM Optimization</h3>
              <p className="text-muted-foreground">
                Preserves technical accuracy while making complex concepts accessible.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-accent-foreground">🌍</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">Cultural Adaptation</h3>
              <p className="text-muted-foreground">
                Incorporates cultural context and region-specific educational standards.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
