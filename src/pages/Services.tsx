import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { CTASection } from "@/components/home/CTASection";
import { Building2, HardHat, Paintbrush, ClipboardList, TrendingUp, CheckCircle2, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Building2,
    title: "Building Construction",
    description: "Complete residential and commercial building solutions from foundation to finish. We handle projects of all sizes with precision and care.",
    features: [
      "Residential homes and apartments",
      "Commercial buildings and offices",
      "Industrial facilities",
      "Mixed-use developments",
      "Custom architectural designs",
    ],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop",
  },
  {
    icon: HardHat,
    title: "Civil & Infrastructure Works",
    description: "Roads, bridges, and essential infrastructure projects built to last. Our civil engineering expertise ensures durable and safe infrastructure.",
    features: [
      "Road construction and rehabilitation",
      "Bridge and overpass construction",
      "Drainage and water systems",
      "Utility installations",
      "Land development and grading",
    ],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
  },
  {
    icon: Paintbrush,
    title: "Renovation & Maintenance",
    description: "Transform and maintain existing structures with expert craftsmanship. We breathe new life into aging buildings while preserving their character.",
    features: [
      "Complete building renovations",
      "Interior and exterior upgrades",
      "Structural repairs and reinforcement",
      "Preventive maintenance programs",
      "Historic building restoration",
    ],
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&h=400&fit=crop",
  },
  {
    icon: ClipboardList,
    title: "Project Management",
    description: "End-to-end project coordination ensuring on-time, on-budget delivery. Our experienced managers oversee every aspect of your project.",
    features: [
      "Comprehensive project planning",
      "Budget and cost management",
      "Quality control and assurance",
      "Timeline and milestone tracking",
      "Stakeholder communication",
    ],
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
  },
  {
    icon: TrendingUp,
    title: "Investment & Development Services",
    description: "Strategic real estate investment and development opportunities. We help clients identify and capitalize on profitable construction investments.",
    features: [
      "Real estate development consulting",
      "Investment property analysis",
      "Joint venture partnerships",
      "Property acquisition support",
      "Development feasibility studies",
    ],
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop",
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 bg-primary">
          <div className="container-custom">
            <div className="max-w-3xl">
              <p className="text-accent font-semibold mb-2">OUR SERVICES</p>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                Comprehensive Construction Solutions
              </h1>
              <p className="text-xl text-primary-foreground/80">
                From concept to completion, we offer a full range of construction and investment 
                services tailored to meet your unique needs.
              </p>
            </div>
          </div>
        </section>

        {/* Services List */}
        <section className="section-padding">
          <div className="container-custom space-y-16">
            {services.map((service, index) => (
              <div 
                key={service.title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="rounded-lg shadow-xl w-full aspect-[3/2] object-cover"
                  />
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="w-14 h-14 gradient-primary rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="text-primary-foreground" size={28} />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start space-x-3">
                        <CheckCircle2 className="text-accent flex-shrink-0 mt-0.5" size={20} />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="btn-primary">
                    <Link to="/contact">
                      Get a Quote <ArrowRight className="ml-2" size={18} />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Process Section */}
        <section className="section-padding bg-secondary">
          <div className="container-custom">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <p className="text-accent font-semibold mb-2">OUR PROCESS</p>
              <h2 className="section-title mb-4">How We Work</h2>
              <p className="section-subtitle mx-auto">
                Our streamlined process ensures efficient project delivery from start to finish.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { step: "01", title: "Consultation", desc: "We discuss your needs, vision, and budget to understand your project requirements." },
                { step: "02", title: "Planning", desc: "Our team creates detailed plans, timelines, and cost estimates for your approval." },
                { step: "03", title: "Execution", desc: "We begin construction with regular updates and quality control at every stage." },
                { step: "04", title: "Delivery", desc: "Final inspection, handover, and ongoing support to ensure your satisfaction." },
              ].map((item) => (
                <Card key={item.step} className="card-hover border-0 shadow-md bg-card text-center">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 mx-auto mb-4 gradient-accent rounded-full flex items-center justify-center">
                      <span className="font-display text-2xl font-bold text-accent-foreground">{item.step}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold mb-2 text-card-foreground">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default Services;
