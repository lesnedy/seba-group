import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const highlights = [
  "6+ years of industry experience",
  "Licensed and fully insured",
  "Award-winning project delivery",
  "Sustainable building practices",
  "Dedicated project management",
  "Quality guarantee on all work",
];

export const AboutPreview = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop"
                  alt="Construction workers"
                  className="rounded-lg shadow-lg w-full h-48 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&h=400&fit=crop"
                  alt="Building architecture"
                  className="rounded-lg shadow-lg w-full h-64 object-cover"
                />
              </div>
              <div className="pt-8 space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=400&fit=crop"
                  alt="Construction site"
                  className="rounded-lg shadow-lg w-full h-64 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1590644365607-2e89c11dc08f?w=400&h=300&fit=crop"
                  alt="Modern building"
                  className="rounded-lg shadow-lg w-full h-48 object-cover"
                />
              </div>
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground p-6 rounded-lg shadow-xl">
              <p className="font-display text-4xl font-bold">6+</p>
              <p className="font-medium">Years of Excellence</p>
            </div>
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <p className="text-accent font-semibold mb-2">ABOUT SGI</p>
            <h2 className="section-title mb-6">
              Your Trusted Partner in Construction Excellence
            </h2>
            <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
              Since our founding, SEBA GROUP INVESTMENT (SGI) has been at the forefront of 
              the construction industry, delivering exceptional projects that stand the test of time. 
              Our commitment to quality, safety, and client satisfaction has made us a leader in 
              building construction, infrastructure development, and investment services.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              We combine traditional craftsmanship with modern technology to create structures 
              that not only meet but exceed expectations. Every project we undertake is a 
              testament to our dedication to excellence.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {highlights.map((item) => (
                <div key={item} className="flex items-center space-x-2">
                  <CheckCircle2 className="text-accent flex-shrink-0" size={20} />
                  <span className="text-foreground text-sm">{item}</span>
                </div>
              ))}
            </div>

            <Button asChild size="lg" className="btn-primary">
              <Link to="/about">
                Learn More About Us <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
