import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "John Davidson",
    role: "CEO, Davidson Properties",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    content: "SGI delivered our commercial complex on time and within budget. Their attention to detail and professionalism is unmatched. Highly recommend for any construction project.",
    rating: 5,
  },
  {
    name: "Sarah Mitchell",
    role: "Director, Urban Developments",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    content: "Working with SEBA GROUP was a fantastic experience. They understood our vision and brought it to life with exceptional quality. The project management was seamless.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Project Manager, Metro Corp",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    content: "The infrastructure project SGI completed for us exceeded all expectations. Their team's expertise and commitment to safety made them the perfect partner.",
    rating: 5,
  },
];

export const Testimonials = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-accent font-semibold mb-2">TESTIMONIALS</p>
          <h2 className="section-title mb-4">What Our Clients Say</h2>
          <p className="section-subtitle mx-auto">
            Don't just take our word for it. Here's what our valued clients have to say 
            about working with SEBA GROUP INVESTMENT.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.name} 
              className="card-hover border-0 shadow-md bg-card relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                {/* Quote Icon */}
                <Quote className="text-accent/20 absolute top-4 right-4" size={48} />
                
                {/* Rating */}
                <div className="flex space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-accent fill-accent" size={18} />
                  ))}
                </div>

                {/* Content */}
                <p className="text-muted-foreground mb-6 relative z-10">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center space-x-3">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-display font-semibold text-card-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
