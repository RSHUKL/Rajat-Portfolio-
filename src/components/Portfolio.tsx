import { useState, useEffect } from "react";
import { useMobileMenu } from "@/hooks/use-mobile-menu";
import profileImage from "@/assets/rajat-profile.jpg";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  Download,
  Code,
  Brain,
  Database,
  Cpu,
  BarChart3,
  Bot,
  ExternalLink,
  ChevronDown
} from "lucide-react";

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const skills = [
    { name: "Python", detail: "Pandas, NumPy, Matplotlib, Seaborn", icon: Code, level: 90 },
    { name: "Machine Learning", detail: "Scikit-Learn, SciPy", icon: Brain, level: 85 },
    { name: "Deep Learning", detail: "OpenCV, NLTK", icon: Cpu, level: 80 },
    { name: "Data Visualization", detail: "Power BI, Advanced Excel", icon: BarChart3, level: 88 },
    { name: "Automation", detail: "N8N, MCP Server, Custom Chatbots", icon: Bot, level: 75 },
    { name: "Databases", detail: "SQL, NoSQL, Data Preprocessing", icon: Database, level: 82 }
  ];

  const projects = [
    {
      title: "RAG Model (Retrieval-Augmented Generation)",
      description: "Implemented a mini-RAG pipeline using Hugging Face Transformers & FAISS, combining retrieval with BERT & GPT.",
      tech: ["Python", "Transformers", "FAISS", "BERT", "GPT"],
      category: "AI/ML"
    },
    {
      title: "Brain Tumor Detection Using ML",
      description: "Built a deep learning model for MRI image classification with preprocessing, feature extraction, and evaluation.",
      tech: ["Deep Learning", "OpenCV", "Python", "Medical Imaging"],
      category: "Computer Vision"
    },
    {
      title: "Ticket Booking with Chatbot",
      description: "Designed an AI-powered chatbot with seat availability check, booking confirmation, and payment flow simulation using Python, NLP, and N8N workflows.",
      tech: ["NLP", "Python", "N8N", "Chatbot", "Automation"],
      category: "Automation"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Professional Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-glass-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">RS</span>
              </div>
              <div>
                <div className="text-lg font-semibold text-foreground">Rajat Shukla</div>
                <div className="text-xs text-muted-foreground">Data Science & AI</div>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              {["hero", "about", "skills", "experience", "projects", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`text-sm font-medium transition-all duration-300 hover:text-primary relative ${
                    activeSection === section 
                      ? "text-primary after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-0.5 after:bg-primary after:rounded-full" 
                      : "text-muted-foreground"
                  }`}
                >
                  {section === "hero" ? "Home" : section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
            </div>
            
            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => {
                  const menu = document.getElementById('mobile-menu');
                  menu?.classList.toggle('hidden');
                }}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </Button>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-3">
              <Button variant="outline" size="sm" className="flex">
                <Download className="mr-2 h-4 w-4" />
                Resume
              </Button>
              <Button variant="default" size="sm">
                <Mail className="mr-2 h-4 w-4" />
                Contact
              </Button>
            </div>

            {/* Mobile Menu */}
            <div id="mobile-menu" className="hidden fixed top-[4rem] left-0 right-0 bg-background/95 backdrop-blur-md border-b border-glass-border p-4 md:hidden">
              {["hero", "about", "skills", "experience", "projects", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => {
                    scrollToSection(section);
                    document.getElementById('mobile-menu')?.classList.add('hidden');
                  }}
                  className="block w-full text-left px-4 py-2 text-sm hover:bg-primary/10 rounded-lg capitalize"
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Professional Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        {/* Subtle 3D Background Elements */}
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <div className="absolute top-32 left-20 w-24 h-24 border border-primary/20 rounded-full animate-float"></div>
          <div className="absolute top-60 right-32 w-16 h-16 border border-accent/20 rotate-45 animate-float" style={{ animationDelay: "1s" }}></div>
          <div className="absolute bottom-60 left-32 w-20 h-20 border border-secondary/20 rounded-lg animate-float" style={{ animationDelay: "2s" }}></div>
        </div>

        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between max-w-6xl gap-8 md:gap-0">
          {/* Left side - Photo */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-start animate-slide-in-left">
            <div className="relative">
              <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-[450px] rounded-2xl overflow-hidden glass-card hover-lift">
                <img 
                  src={profileImage} 
                  alt="Rajat Shukla - Data Science & AI Developer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-primary rounded-full flex items-center justify-center glow-primary">
                <Brain className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="flex-1 text-center md:text-left z-10 animate-slide-in-right md:pl-12">
            <div className="mb-12">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                <span className="text-foreground">Rajat</span>{" "}
                <span className="gradient-text">Shukla</span>
              </h1>
              <div className="space-y-2 mb-8">
                <p className="text-xl md:text-2xl text-primary font-medium">Data Science Enthusiast</p>
                <p className="text-lg md:text-xl text-accent">AI Developer & Machine Learning Engineer</p>
                <p className="text-muted-foreground max-w-lg mt-4">
                  Passionate about transforming data into actionable insights and building intelligent solutions 
                  that drive real-world impact.
                </p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4 justify-center md:justify-start mb-8">
              <Button 
                variant="hero" 
                size="lg" 
                className="shadow-lg"
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = '/Rajat-Shukla-Resume.pdf';
                  link.download = 'Rajat-Shukla-Resume.pdf';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
              >
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </Button>
              <Button variant="outline" size="lg" className="hover-lift">
                <Github className="mr-2 h-5 w-5" />
                View Projects
              </Button>
              <Button variant="secondary" size="lg" className="hover-lift">
                <Linkedin className="mr-2 h-5 w-5" />
                Connect
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <button
            onClick={() => scrollToSection("about")}
            className="text-primary hover:text-primary-glow transition-colors animate-bounce"
          >
            <ChevronDown className="h-6 w-6" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 gradient-text">About Me</h2>
          
          <div className="max-w-4xl mx-auto">
            <Card className="glass-card hover-lift transform-3d animate-scale-in">
              <div className="p-8">
                <p className="text-lg leading-relaxed text-center">
                  Motivated Data Science graduate with hands-on experience in data preprocessing, 
                  exploratory data analysis, and model development. Currently pursuing Master of 
                  Computer Applications (MCA) at AKTU University (2023–2025). Passionate about 
                  solving real-world problems and driving business growth with AI and Data Science.
                </p>
                
                <div className="flex justify-center mt-8 space-x-8">
                  <div className="text-center animate-float">
                    <Code className="h-12 w-12 text-primary mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Python</p>
                  </div>
                  <div className="text-center animate-float" style={{ animationDelay: "0.5s" }}>
                    <Brain className="h-12 w-12 text-secondary mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">AI</p>
                  </div>
                  <div className="text-center animate-float" style={{ animationDelay: "1s" }}>
                    <BarChart3 className="h-12 w-12 text-accent mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Power BI</p>
                  </div>
                  <div className="text-center animate-float" style={{ animationDelay: "1.5s" }}>
                    <Bot className="h-12 w-12 text-primary mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Chatbots</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 sm:mb-16 gradient-text">Skills & Expertise</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {skills.map((skill, index) => (
              <Card key={skill.name} className="glass-card hover-lift animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <skill.icon className="h-8 w-8 text-primary mr-3" />
                    <h3 className="text-xl font-semibold">{skill.name}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{skill.detail}</p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Proficiency</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-gradient-primary h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 gradient-text">Experience</h2>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-primary"></div>
              
              <div className="relative">
                <div className="flex items-start space-x-8 animate-slide-in-left">
                  <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center glow-primary">
                    <Database className="h-8 w-8 text-white" />
                  </div>
                  
                  <Card className="glass-card flex-1 hover-lift">
                    <div className="p-6">
                      <div className="flex flex-wrap justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-semibold gradient-text">Data Science Intern</h3>
                          <p className="text-primary font-medium">Exponent Solutions</p>
                        </div>
                        <Badge variant="secondary" className="bg-secondary/20 text-secondary border-secondary/30">
                          Mar 2025 – Aug 2025
                        </Badge>
                      </div>
                      
                      <ul className="space-y-2 text-muted-foreground">
                        <li>• Worked on real-world data preprocessing, visualization, and predictive modeling</li>
                        <li>• Applied ML algorithms on structured/unstructured datasets</li>
                        <li>• Built dashboards in Power BI & Excel for insights</li>
                        <li>• Collaborated in team discussions to improve model accuracy & deployment</li>
                      </ul>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 gradient-text">Featured Projects</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <Card key={project.title} className="glass-card hover-lift transform-3d animate-scale-in" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <Badge variant="outline" className="border-accent/30 text-accent">
                      {project.category}
                    </Badge>
                    <ExternalLink className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3 gradient-text">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs bg-secondary/10 text-secondary border-secondary/20">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 gradient-text">Get In Touch</h2>
          
          <div className="max-w-4xl mx-auto">
            <Card className="glass-card animate-scale-in">
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <h3 className="text-2xl font-semibold mb-6">Let's Connect</h3>
                    
                    <div className="space-y-4">
                      <a href="mailto:ipemrajat@gmail.com" className="flex items-center space-x-3 text-muted-foreground hover:text-primary transition-colors group">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <Mail className="h-5 w-5" />
                        </div>
                        <span>ipemrajat@gmail.com</span>
                      </a>
                      
                      <a href="tel:8924957326" className="flex items-center space-x-3 text-muted-foreground hover:text-secondary transition-colors group">
                        <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                          <Phone className="h-5 w-5" />
                        </div>
                        <span>+91 8924957326</span>
                      </a>
                      
                      <a href="https://www.linkedin.com/in/rajat-shukla-34842a2a1/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 text-muted-foreground hover:text-accent transition-colors group">
                        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                          <Linkedin className="h-5 w-5" />
                        </div>
                        <span>LinkedIn Profile</span>
                      </a>
                      
                      <a href="https://github.com/rshukl" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 text-muted-foreground hover:text-primary transition-colors group">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <Github className="h-5 w-5" />
                        </div>
                        <span>GitHub Profile</span>
                      </a>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <h3 className="text-2xl font-semibold">Currently</h3>
                    <div className="space-y-4">
                      <div className="p-4 bg-accent/5 border border-accent/20 rounded-lg">
                        <p className="text-sm text-accent font-medium">🎓 Studying</p>
                        <p className="text-muted-foreground">Master of Computer Applications (MCA)</p>
                        <p className="text-sm text-muted-foreground">AKTU University (2023–2025)</p>
                      </div>
                      
                      <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                        <p className="text-sm text-primary font-medium">💼 Open to</p>
                        <p className="text-muted-foreground">Data Science & AI opportunities</p>
                        <p className="text-sm text-muted-foreground">Remote & On-site positions</p>
                      </div>
                      
                      <div className="p-4 bg-secondary/5 border border-secondary/20 rounded-lg">
                        <p className="text-sm text-secondary font-medium">🌍 Languages</p>
                        <p className="text-muted-foreground">Hindi (Fluent), English (Intermediate)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-glass-border glass">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground">
            &copy; 2024 Rajat Shukla. Built with passion for Data Science & AI.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;