import { Link } from "react-router-dom";
import { Building2, HardHat, Paintbrush, ClipboardList, TrendingUp, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Building2,
    title: "Building Construction",
    description: "Complete residential and commercial building solutions from foundation to finish.",
  },
  {
    icon: HardHat,
    title: "Civil & Infrastructure",
    description: "Roads, bridges, and essential infrastructure projects built to last.",
  },
  {
    icon: Paintbrush,
    title: "Renovation & Maintenance",
    description: "Transform and maintain existing structures with expert craftsmanship.",
  },
  {
    icon: ClipboardList,
    title: "Project Management",
    description: "End-to-end project coordination ensuring on-time, on-budget delivery.",
  },
  {
    icon: TrendingUp,
    title: "Investment Services",
    description: "Strategic real estate investment and development opportunities.",
  },
];

export const ServicesOverview = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-accent font-semibold mb-2">WHAT WE DO</p>
          <h2 className="section-title mb-4">Our Core Services</h2>
          <p className="section-subtitle mx-auto">
            We provide comprehensive construction and investment services tailored to meet 
            your unique needs and exceed your expectations.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card 
              key={service.title} 
              className="card-hover border-0 shadow-md bg-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="w-14 h-14 gradient-primary rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="text-primary-foreground" size={28} />
                </div>
                <h3 className="font-display font-bold text-xl mb-2 text-card-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {service.description}
                </p>
                <Link 
                  to="/services" 
                  className="inline-flex items-center text-primary font-medium hover:text-primary/80 transition-colors"
                >
                  Learn More <ArrowRight className="ml-1" size={16} />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link 
            to="/services" 
            className="btn-primary inline-flex items-center"
          >
            View All Services <ArrowRight className="ml-2" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};
