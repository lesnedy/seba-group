import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["+255 0755019307", "+255 0785064620"],
    action: "tel:+2550755019307",
  },
  {
    icon: Mail,
    title: "Email",
    details: ["sabwesebastian366@gmail.com", "lesnedycharles@gmail.com"],
    action: "mailto:sabwesebastian366@gmail.com",
  },
  {
    icon: MapPin,
    title: "Address",
    details: ["599 SWAYA MBEYA", "SWAYA, MBEYA, TANZANIA"],
    action: null,
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Mon - Fri: 8:00 AM - 6:00 PM", "Sat: 9:00 AM - 2:00 PM"],
    action: null,
  },
];

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "Message Sent Successfully!",
      description: "We'll get back to you within 24 hours.",
    });
    
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 bg-primary">
          <div className="container-custom">
            <div className="max-w-3xl">
              <p className="text-accent font-semibold mb-2">CONTACT US</p>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                Let's Build Something Great Together
              </h1>
              <p className="text-xl text-primary-foreground/80">
                Have a project in mind? Get in touch with our team and let's discuss 
                how we can bring your vision to life.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-12 -mt-12 relative z-10">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {contactInfo.map((info) => (
                <Card key={info.title} className="card-hover border-0 shadow-lg bg-card">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center mb-4">
                      <info.icon className="text-primary-foreground" size={24} />
                    </div>
                    <h3 className="font-display font-bold text-lg mb-2 text-card-foreground">{info.title}</h3>
                    {info.details.map((detail, index) => (
                      info.action ? (
                        <a 
                          key={index} 
                          href={info.action} 
                          className="block text-muted-foreground hover:text-primary transition-colors text-sm"
                        >
                          {detail}
                        </a>
                      ) : (
                        <p key={index} className="text-muted-foreground text-sm">{detail}</p>
                      )
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Form */}
              <div>
                <h2 className="section-title mb-2">Send Us a Message</h2>
                <p className="text-muted-foreground mb-8">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Joan Mosha"
                        required
                        className="bg-card"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="joanmosha48@gmail.com"
                        required
                        className="bg-card"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+255 0755 019 307"
                        className="bg-card"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                        Subject *
                      </label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Project Inquiry"
                        required
                        className="bg-card"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Your Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project..."
                      rows={6}
                      required
                      className="bg-card resize-none"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="btn-accent w-full sm:w-auto"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>Sending...</>
                    ) : (
                      <>
                        <Send className="mr-2" size={18} />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </div>

              {/* Map */}
              <div>
                <h2 className="section-title mb-2">Our Location</h2>
                <p className="text-muted-foreground mb-8">
                  Visit our office or project sites to see our work firsthand.
                </p>
                <div className="rounded-lg overflow-hidden shadow-lg h-[400px] lg:h-[500px]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31759.12345678901!2d33.4584!3d-8.9668!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18513a5c9f0dc6f5%3A0xabcdef1234567890!2sSwaya%2C%20Mbeya%20Region%2C%20Tanzania!5e0!3m2!1sen!2sus!4v255755019307"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="SGI Office Location"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Preview */}
        <section className="section-padding bg-secondary">
          <div className="container-custom">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="section-title mb-4">Frequently Asked Questions</h2>
              <p className="section-subtitle mx-auto">
                Quick answers to common questions about our services.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {[
                { q: "How do I get a project quote?", a: "Simply fill out the contact form above or call us directly. We'll schedule a consultation to discuss your needs and provide a detailed estimate." },
                { q: "What areas do you serve?", a: "We primarily operate in the metropolitan area and surrounding regions, but we're open to discussing projects in other locations." },
                { q: "How long does a typical project take?", a: "Project timelines vary based on scope and complexity. We provide detailed schedules during the planning phase." },
                { q: "Do you offer warranties?", a: "Yes, we provide comprehensive warranties on all our construction work, typically ranging from 1-10 years depending on the project type." },
              ].map((faq, index) => (
                <Card key={index} className="border-0 shadow-md bg-card">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="text-accent flex-shrink-0 mt-1" size={20} />
                      <div>
                        <h3 className="font-display font-semibold text-card-foreground mb-2">{faq.q}</h3>
                        <p className="text-muted-foreground text-sm">{faq.a}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default Contact;
