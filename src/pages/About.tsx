import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { CheckCircle2, Target, Eye, Users, Award, Shield, Clock } from "lucide-react";

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for excellence in every project, ensuring the highest quality standards.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "Honest and transparent dealings with all our clients and partners.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working together with clients to achieve shared success and goals.",
  },
  {
    icon: Clock,
    title: "Reliability",
    description: "Delivering projects on time and within budget, every single time.",
  },
];

const whyChooseUs = [
  "Over 6 years of industry experience",
  "Fully licensed and insured company",
  "Award-winning project delivery",
  "Sustainable and eco-friendly practices",
  "State-of-the-art equipment and technology",
  "Highly skilled and certified workforce",
  "Competitive pricing with quality guarantee",
  "24/7 customer support and communication",
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 bg-primary">
          <div className="container-custom">
            <div className="max-w-3xl">
              <p className="text-accent font-semibold mb-2">ABOUT US</p>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                Building Dreams Into Reality Since 2020
              </h1>
              <p className="text-xl text-primary-foreground/80">
                SEBA GROUP INVESTMENT (SGI) is a leading construction, infrastructure, and investment 
                services company committed to delivering excellence in every project.
              </p>
            </div>
          </div>
        </section>

        {/* Company Background */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=600&fit=crop"
                  alt="SGI Construction Site"
                  className="rounded-lg shadow-xl w-full"
                />
              </div>
              <div>
                <h2 className="section-title mb-6">Our Story</h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Founded in 2020, SEBA GROUP INVESTMENT (SGI) began as a small construction firm 
                  with a big vision: to transform the construction industry through quality, 
                  innovation, and unwavering commitment to our clients.
                  Ilianzishwa mwaka 2020, SEBA GROUP INVESTMENT (SGI) ilianza kama kampuni ndogo ya ujenzi yenye maono makubwa:
                   kubadilisha sekta ya ujenzi kupitia ubora, 
                  ubunifu, na kujitolea kwa dhati kwa wateja wetu
                </p>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Over the past 6+ years, we have grown into one of the region's most trusted 
                  construction and investment companies, completing over 50 projects ranging from 
                  residential complexes to major infrastructure developments.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, SGI continues to lead the industry with innovative solutions, sustainable 
                  practices, and a team of over 20 dedicated professionals who share our passion 
                  for building excellence.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="section-padding bg-secondary">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Mission */}
              <div className="bg-card p-8 rounded-lg shadow-md">
                <div className="w-14 h-14 gradient-primary rounded-lg flex items-center justify-center mb-4">
                  <Target className="text-primary-foreground" size={28} />
                </div>
                <h3 className="font-display text-2xl font-bold mb-4 text-card-foreground">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
To deliver exceptional construction and investment services that exceed client expectations 
while maintaining the highest standards of safety, quality, and environmental responsibility. 
We aim to build lasting structures a
nd relationships that contribute positively to our communities.

                </p>
              </div>

              {/* Vision */}
              <div className="bg-card p-8 rounded-lg shadow-md">
                <div className="w-14 h-14 gradient-accent rounded-lg flex items-center justify-center mb-4">
                  <Eye className="text-accent-foreground" size={28} />
                </div>
                <h3 className="font-display text-2xl font-bold mb-4 text-card-foreground">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the most trusted and innovative construction company in the region, 
                  recognized for our commitment to excellence, sustainable practices, 
                  and positive impact on the communities we serve. 
                  We envision a future where every structure we build stands as a testament to quality and integrity"

                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <p className="text-accent font-semibold mb-2">OUR VALUES</p>
              <h2 className="section-title mb-4">What Drives Us</h2>
              <p className="section-subtitle mx-auto">
                Our core values guide every decision we make and every project we undertake.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <div key={value.title} className="text-center p-6 bg-card rounded-lg shadow-md card-hover">
                  <div className="w-16 h-16 mx-auto mb-4 gradient-primary rounded-full flex items-center justify-center">
                    <value.icon className="text-primary-foreground" size={32} />
                  </div>
                  <h3 className="font-display text-xl font-bold mb-2 text-card-foreground">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="section-padding bg-primary">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-accent font-semibold mb-2">WHY CHOOSE SGI</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
                  The SGI Difference
                </h2>
                <p className="text-primary-foreground/80 mb-8 text-lg">
                  Choosing SEBA GROUP INVESTMENT means partnering with a company that puts 
                  your success first. Here's what sets us apart:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {whyChooseUs.map((item) => (
                    <div key={item} className="flex items-start space-x-3">
                      <CheckCircle2 className="text-accent flex-shrink-0 mt-0.5" size={20} />
                      <span className="text-primary-foreground text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <img
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&h=500&fit=crop"
                  alt="Construction team"
                  className="rounded-lg shadow-xl w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-secondary">
          <div className="container-custom">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="font-display text-4xl md:text-5xl font-bold text-primary">6+</p>
                <p className="text-muted-foreground">Years Experience</p>
              </div>
              <div>
                <p className="font-display text-4xl md:text-5xl font-bold text-primary">50+</p>
                <p className="text-muted-foreground">Projects Completed</p>
              </div>
              <div>
                <p className="font-display text-4xl md:text-5xl font-bold text-primary">20+</p>
                <p className="text-muted-foreground">Team Members</p>
              </div>
              <div>
                <p className="font-display text-4xl md:text-5xl font-bold text-primary">98%</p>
                <p className="text-muted-foreground">Client Satisfaction</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default About;
