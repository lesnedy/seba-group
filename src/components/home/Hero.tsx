import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&h=1080&fit=crop"
          alt="Construction site"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 pt-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-accent/20 border border-accent/30 rounded-full mb-6 animate-fade-up">
            <span className="text-accent font-medium text-sm">Trusted by 50+ Clients</span>
          </div>

          {/* Main Heading */}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-background leading-tight mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Building the Future with{" "}
            <span className="text-accent">Strength</span> &{" "}
            <span className="text-accent">Trust</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-background/80 mb-8 max-w-2xl animate-fade-up" style={{ animationDelay: "0.2s" }}>
            SEBA GROUP INVESTMENT (SGI) delivers excellence in construction, infrastructure, 
            and investment services. From concept to completion, we build with precision and integrity.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <Button asChild size="lg" className="btn-accent text-lg px-8">
              <Link to="/contact">
                Get a Quote
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-background/30 text-background hover:bg-background/10 text-lg px-8">
              <Link to="/projects">
                <Play className="mr-2" size={20} />
                View Our Work
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-background/20 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <div>
              <p className="font-display text-3xl md:text-4xl font-bold text-accent">6+</p>
              <p className="text-background/70 text-sm md:text-base">Years Experience</p>
            </div>
            <div>
              <p className="font-display text-3xl md:text-4xl font-bold text-accent">50+</p>
              <p className="text-background/70 text-sm md:text-base">Projects Completed</p>
            </div>
            <div>
              <p className="font-display text-3xl md:text-4xl font-bold text-accent">98%</p>
              <p className="text-background/70 text-sm md:text-base">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="w-8 h-12 border-2 border-background/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-accent rounded-full" />
        </div>
      </div>
    </section>
  );
};
