import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { CTASection } from "@/components/home/CTASection";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Metro Business Tower",
    category: "Commercial",
    location: "Downtown Business District",
    year: "2023",
    description: "A 25-story commercial tower featuring modern office spaces, retail areas, and underground parking. This landmark project showcases our expertise in high-rise construction.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    status: "Completed",
  },
  {
    id: 2,
    title: "Riverside Residences",
    category: "Residential",
    location: "Riverside Park Area",
    year: "2023",
    description: "Luxury residential complex with 150 units, featuring premium amenities including swimming pool, gym, and landscaped gardens.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
    status: "Completed",
  },
  {
    id: 3,
    title: "Highway 101 Extension",
    category: "Infrastructure",
    location: "Northern Corridor",
    year: "2022",
    description: "15km highway extension project including bridges, overpasses, and modern drainage systems to improve regional connectivity.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
    status: "Completed",
  },
  {
    id: 4,
    title: "Central Mall Complex",
    category: "Commercial",
    location: "City Center",
    year: "2024",
    description: "State-of-the-art shopping mall with entertainment facilities, food courts, and multi-level parking structure.",
    image: "https://images.unsplash.com/photo-1567449303078-57ad995bd17f?w=800&h=600&fit=crop",
    status: "Ongoing",
  },
  {
    id: 5,
    title: "Green Valley Villas",
    category: "Residential",
    location: "Suburban Development Zone",
    year: "2023",
    description: "Eco-friendly residential development featuring 50 sustainable homes with solar panels and rainwater harvesting systems.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
    status: "Completed",
  },
  {
    id: 6,
    title: "Industrial Park Phase 2",
    category: "Industrial",
    location: "Eastern Industrial Zone",
    year: "2024",
    description: "Expansion of industrial facilities including warehouses, manufacturing units, and logistics centers.",
    image: "https://images.unsplash.com/photo-1553522991-71439e5c5f7a?w=800&h=600&fit=crop",
    status: "Ongoing",
  },
  {
    id: 7,
    title: "City Bridge Restoration",
    category: "Infrastructure",
    location: "Historic District",
    year: "2022",
    description: "Complete restoration and strengthening of the historic city bridge while preserving its architectural heritage.",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=600&fit=crop",
    status: "Completed",
  },
  {
    id: 8,
    title: "Healthcare Center",
    category: "Institutional",
    location: "Medical District",
    year: "2023",
    description: "Modern healthcare facility with specialized departments, emergency services, and patient care units.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
    status: "Completed",
  },
];

const categories = ["All", "Commercial", "Residential", "Infrastructure", "Industrial", "Institutional"];

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

  const currentIndex = selectedProject ? projects.findIndex(p => p.id === selectedProject.id) : -1;

  const goToPrevious = () => {
    if (currentIndex > 0) {
      setSelectedProject(projects[currentIndex - 1]);
    }
  };

  const goToNext = () => {
    if (currentIndex < projects.length - 1) {
      setSelectedProject(projects[currentIndex + 1]);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 bg-primary">
          <div className="container-custom">
            <div className="max-w-3xl">
              <p className="text-accent font-semibold mb-2">OUR PORTFOLIO</p>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                Projects That Speak Excellence
              </h1>
              <p className="text-xl text-primary-foreground/80">
                Explore our portfolio of completed and ongoing projects that showcase 
                our commitment to quality and innovation.
              </p>
            </div>
          </div>
        </section>

        {/* Filter */}
        <section className="py-8 border-b border-border sticky top-20 bg-background z-30">
          <div className="container-custom">
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <Dialog key={project.id}>
                  <DialogTrigger asChild>
                    <div
                      onClick={() => setSelectedProject(project)}
                      className="group relative overflow-hidden rounded-lg shadow-lg card-hover cursor-pointer"
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                      <div className="absolute top-4 right-4">
                        <span className={`px-3 py-1 text-xs font-semibold rounded ${
                          project.status === "Completed" 
                            ? "bg-success text-success-foreground" 
                            : "bg-accent text-accent-foreground"
                        }`}>
                          {project.status}
                        </span>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded mb-2">
                          {project.category}
                        </span>
                        <h3 className="font-display text-xl font-bold text-background group-hover:text-accent transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-background/70 text-sm mt-1">{project.location}</p>
                      </div>
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl p-0 overflow-hidden">
                    <div className="relative">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full aspect-video object-cover"
                      />
                      <div className="absolute top-4 right-4">
                        <span className={`px-3 py-1 text-xs font-semibold rounded ${
                          project.status === "Completed" 
                            ? "bg-success text-success-foreground" 
                            : "bg-accent text-accent-foreground"
                        }`}>
                          {project.status}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded mb-3">
                        {project.category}
                      </span>
                      <h2 className="font-display text-2xl font-bold mb-2 text-foreground">{project.title}</h2>
                      <p className="text-muted-foreground text-sm mb-4">
                        {project.location} • {project.year}
                      </p>
                      <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                    </div>
                    {/* Navigation */}
                    <div className="flex justify-between p-4 border-t border-border">
                      <button
                        onClick={goToPrevious}
                        disabled={currentIndex <= 0}
                        className="flex items-center space-x-2 text-muted-foreground hover:text-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <ChevronLeft size={20} />
                        <span>Previous</span>
                      </button>
                      <button
                        onClick={goToNext}
                        disabled={currentIndex >= projects.length - 1}
                        className="flex items-center space-x-2 text-muted-foreground hover:text-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <span>Next</span>
                        <ChevronRight size={20} />
                      </button>
                    </div>
                  </DialogContent>
                </Dialog>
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

export default Projects;
