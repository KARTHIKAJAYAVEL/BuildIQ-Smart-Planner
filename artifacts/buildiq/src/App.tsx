import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Building2, Calculator, HardHat, Ruler, Phone, Menu, X, 
  ChevronRight, MapPin, Mail, Instagram, Facebook, Linkedin, 
  ArrowRight, CheckCircle2, Hammer, PaintBucket, Wrench
} from 'lucide-react';
import { useForm } from 'react-hook-form';

// --- Components ---

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['Home', 'Calculator', 'About', 'Services', 'Gallery', 'Contact'];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-background/95 backdrop-blur-md border-b border-border' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo('home')}>
            <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-lg">
              <Building2 className="text-primary-foreground w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">Build<span className="text-primary">IQ</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <button 
                key={link} 
                onClick={() => scrollTo(link)}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {link}
              </button>
            ))}
            <button onClick={() => scrollTo('calculator')} className="bg-primary text-primary-foreground px-6 py-2.5 rounded-md font-semibold hover:bg-primary/90 transition-colors">
              Get Estimate
            </button>
          </div>

          {/* Mobile Nav Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-20 left-0 w-full bg-background border-b border-border shadow-2xl"
          >
            <div className="flex flex-col p-6 gap-4">
              {links.map((link) => (
                <button 
                  key={link} 
                  onClick={() => scrollTo(link)}
                  className="text-left text-lg font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  {link}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/hero.png" 
          alt="Construction Site" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-6 z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6">
              <HardHat className="w-4 h-4" />
              <span className="text-sm font-medium tracking-wide uppercase">India's Smart Construction Planner</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] mb-6">
              Build <span className="text-primary">Smarter.</span><br/>
              Build <span className="text-white">Better.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed">
              We transform ambitious blueprints into concrete realities. Premium construction, precise estimation, and uncompromising quality for your next big project.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group"
              >
                Plan Your Project
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-secondary text-secondary-foreground border border-border px-8 py-4 rounded-lg font-bold text-lg hover:bg-secondary/80 transition-all flex items-center justify-center gap-2"
              >
                View Our Work
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const formatINR = (value: number) => {
  if (value >= 10000000) {
    return `₹${(value / 10000000).toFixed(2)} Crores`;
  }
  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(2)} Lakhs`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
};

const CalculatorSection = () => {
  const [sqft, setSqft] = useState('');
  const [budget, setBudget] = useState('');
  const [floors, setFloors] = useState('1');
  const [results, setResults] = useState<any>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCalculating(true);
    
    setTimeout(() => {
      const area = parseFloat(sqft) || 0;
      const numFloors = parseInt(floors) || 1;
      const userBudget = parseFloat(budget) || 0;

      // Base cost ₹1800/sqft, +10% per additional floor
      let costPerSqft = 1800;
      if (numFloors > 1) {
        costPerSqft += costPerSqft * 0.1 * (numFloors - 1);
      }

      const totalCost = area * numFloors * costPerSqft;

      let buildingType = 'Small House';
      if (userBudget >= 3000000) buildingType = 'Luxury Villa';
      else if (userBudget >= 1000000) buildingType = 'Medium House';

      const materials = {
        cement: Math.ceil(area * numFloors * 0.4), // bags
        steel: +(area * numFloors * 0.004).toFixed(1), // tons
        bricks: Math.ceil(area * numFloors * 0.015), // thousands
        sand: Math.ceil(area * numFloors * 1.8), // cubic ft
        labor: Math.ceil(area * numFloors * 0.5), // days
      };

      setResults({ totalCost, buildingType, materials, userBudget });
      setIsCalculating(false);
    }, 800);
  };

  return (
    <section id="calculator" className="py-24 bg-card relative">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Smart Cost <span className="text-primary">Calculator</span></h2>
          <p className="text-muted-foreground text-lg">
            Get an instant, data-driven estimate for your construction project. 
            Input your requirements to see cost breakdowns and material requirements.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Input Form */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-background border border-border rounded-2xl p-8 shadow-2xl"
          >
            <form onSubmit={handleCalculate} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Land Size (Sq. Ft.)</label>
                <div className="relative">
                  <Ruler className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input 
                    type="number" 
                    required
                    min="100"
                    value={sqft}
                    onChange={(e) => setSqft(e.target.value)}
                    className="w-full bg-secondary border border-border rounded-lg py-3 pl-12 pr-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="e.g. 1200"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Estimated Budget (INR)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-medium text-muted-foreground">₹</span>
                  <input 
                    type="number" 
                    required
                    min="100000"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-secondary border border-border rounded-lg py-3 pl-12 pr-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="e.g. 5000000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Number of Floors</label>
                <div className="relative">
                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <select 
                    value={floors}
                    onChange={(e) => setFloors(e.target.value)}
                    className="w-full bg-secondary border border-border rounded-lg py-3 pl-12 pr-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none"
                  >
                    {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Floor' : 'Floors'}</option>)}
                  </select>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isCalculating}
                className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-bold text-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isCalculating ? (
                  <div className="w-6 h-6 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Calculator className="w-5 h-5" />
                    Calculate Estimate
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Results Display */}
          <div className="relative h-full min-h-[400px]">
            <AnimatePresence mode="wait">
              {!results && !isCalculating && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center text-center p-8"
                >
                  <Calculator className="w-16 h-16 text-muted mb-4" />
                  <h3 className="text-xl font-medium text-muted-foreground">Awaiting Input</h3>
                  <p className="text-sm text-muted-foreground/60 mt-2">Enter your project details to see the smart estimate</p>
                </motion.div>
              )}

              {results && !isCalculating && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 bg-background border border-primary/30 rounded-2xl p-8 shadow-[0_0_40px_rgba(245,197,24,0.1)] flex flex-col"
                >
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <p className="text-sm font-medium text-primary mb-1 uppercase tracking-wide">Estimated Cost</p>
                      <h3 className="text-4xl md:text-5xl font-bold text-white">{formatINR(results.totalCost)}</h3>
                    </div>
                    <div className="bg-primary/10 border border-primary/20 text-primary px-4 py-2 rounded-full text-sm font-semibold">
                      {results.buildingType}
                    </div>
                  </div>

                  {results.totalCost > results.userBudget && (
                    <div className="bg-destructive/10 border border-destructive/20 text-destructive-foreground px-4 py-3 rounded-lg mb-8 text-sm flex items-start gap-3">
                      <span className="text-destructive mt-0.5">⚠️</span>
                      <p>Estimated cost exceeds your stated budget by {formatINR(results.totalCost - results.userBudget)}.</p>
                    </div>
                  )}

                  <div className="flex-1">
                    <h4 className="text-lg font-medium text-white mb-4 border-b border-border pb-2">Material Breakdown</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-secondary rounded-lg p-4">
                        <span className="text-xs text-muted-foreground block mb-1">Cement</span>
                        <span className="text-xl font-bold text-white">{results.materials.cement} <span className="text-sm font-normal text-muted-foreground">Bags</span></span>
                      </div>
                      <div className="bg-secondary rounded-lg p-4">
                        <span className="text-xs text-muted-foreground block mb-1">Steel</span>
                        <span className="text-xl font-bold text-white">{results.materials.steel} <span className="text-sm font-normal text-muted-foreground">Tons</span></span>
                      </div>
                      <div className="bg-secondary rounded-lg p-4">
                        <span className="text-xs text-muted-foreground block mb-1">Bricks</span>
                        <span className="text-xl font-bold text-white">{results.materials.bricks}k <span className="text-sm font-normal text-muted-foreground">Units</span></span>
                      </div>
                      <div className="bg-secondary rounded-lg p-4">
                        <span className="text-xs text-muted-foreground block mb-1">Sand</span>
                        <span className="text-xl font-bold text-white">{results.materials.sand} <span className="text-sm font-normal text-muted-foreground">cu.ft</span></span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-border flex justify-between items-center">
                    <div className="text-sm text-muted-foreground">
                      Estimated Labor: <strong className="text-white">{results.materials.labor} days</strong>
                    </div>
                    <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="text-primary hover:text-white font-medium text-sm flex items-center gap-1 transition-colors">
                      Discuss Details <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const stats = [
    { label: "Projects Completed", value: "500+" },
    { label: "Years Experience", value: "20+" },
    { label: "Client Satisfaction", value: "98%" },
    { label: "Expert Engineers", value: "150+" }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Building The Future <span className="text-primary">Together</span></h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                BuildIQ is more than a construction company. We are a technology-driven planning and execution firm dedicated to modernizing India's infrastructure. By combining traditional engineering excellence with smart cost-estimation algorithms, we deliver projects on time, within budget, and beyond expectations.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-border">
              {stats.map((stat, i) => (
                <div key={i}>
                  <h4 className="text-4xl font-bold text-white mb-2">{stat.value}</h4>
                  <p className="text-primary font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden relative">
              <img src="/images/gallery-4.png" alt="Smart Building Blueprint" className="w-full h-full object-cover" />
              <div className="absolute inset-0 border-4 border-primary/20 rounded-2xl m-4 pointer-events-none" />
            </div>
            
            <div className="absolute -bottom-8 -left-8 bg-card border border-border p-8 rounded-2xl shadow-2xl max-w-xs">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-bold text-lg text-white">ISO 9001:2015</h4>
              </div>
              <p className="text-sm text-muted-foreground">Certified for quality management systems in construction.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Smart Construction",
      desc: "End-to-end construction services from foundation to finish, leveraging modern tech for precision."
    },
    {
      icon: <PaintBucket className="w-8 h-8" />,
      title: "Interior Design",
      desc: "Premium interior planning and execution that matches your lifestyle and architectural flow."
    },
    {
      icon: <Hammer className="w-8 h-8" />,
      title: "Renovation",
      desc: "Breathe new life into old structures with our structural reinforcement and aesthetic upgrades."
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Project Management",
      desc: "Comprehensive oversight ensuring contractors, materials, and timelines align perfectly."
    }
  ];

  return (
    <section id="services" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Our <span className="text-primary">Services</span></h2>
          <p className="text-muted-foreground text-lg">Comprehensive solutions tailored for modern demands. We handle every aspect of your project with uncompromising quality.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-background border border-border p-8 rounded-2xl hover:border-primary/50 transition-colors group cursor-pointer"
            >
              <div className="w-16 h-16 bg-secondary rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    { src: "/images/gallery-1.png", title: "Modern Residential", category: "Villa" },
    { src: "/images/gallery-2.png", title: "Commercial Tech Hub", category: "Commercial" },
    { src: "/images/gallery-3.png", title: "Premium Interiors", category: "Interior" },
    { src: "/images/gallery-5.png", title: "Luxury Apartments", category: "Residential" },
    { src: "/images/gallery-6.png", title: "Heavy Operations", category: "Infrastructure" },
    { src: "/images/hero.png", title: "Smart City Project", category: "Mega Project" }
  ];

  return (
    <section id="gallery" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Featured <span className="text-primary">Projects</span></h2>
            <p className="text-muted-foreground text-lg">A glimpse into our portfolio of excellence. Every structure we build stands as a testament to our commitment to quality.</p>
          </div>
          <button className="text-primary hover:text-white font-medium flex items-center gap-2 transition-colors">
            View Full Portfolio <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-secondary cursor-pointer"
            >
              <img 
                src={img.src} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-primary text-sm font-bold uppercase tracking-wider mb-2 block">{img.category}</span>
                <h3 className="text-2xl font-bold text-white">{img.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const { register, handleSubmit, formState: { isSubmitting }, reset } = useForm();
  const [success, setSuccess] = useState(false);

  const onSubmit = async (data: any) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log(data);
    setSuccess(true);
    reset();
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <section id="contact" className="py-24 bg-card border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Start Your <span className="text-primary">Project</span></h2>
            <p className="text-muted-foreground text-lg mb-12">
              Ready to build something extraordinary? Contact us today for a detailed consultation and precise quotation.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Head Office</h4>
                  <p className="text-muted-foreground">Level 4, BuildIQ Tower, Cyber City<br/>Bengaluru, Karnataka 500081</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center text-primary shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Phone</h4>
                  <p className="text-muted-foreground">+91 98765 43210<br/>+91 80 4567 8900</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Email</h4>
                  <p className="text-muted-foreground">projects@buildiq.in<br/>careers@buildiq.in</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-background border border-border rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-6">Send us a message</h3>
            
            {success ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-primary/10 border border-primary/30 text-primary p-6 rounded-lg text-center"
              >
                <CheckCircle2 className="w-12 h-12 mx-auto mb-4" />
                <h4 className="text-xl font-bold mb-2">Message Sent!</h4>
                <p>Our team will get back to you within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Name</label>
                    <input 
                      {...register("name", { required: true })}
                      className="w-full bg-secondary border border-border rounded-lg py-3 px-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Phone</label>
                    <input 
                      {...register("phone", { required: true })}
                      className="w-full bg-secondary border border-border rounded-lg py-3 px-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Email</label>
                  <input 
                    type="email"
                    {...register("email", { required: true })}
                    className="w-full bg-secondary border border-border rounded-lg py-3 px-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Project Type</label>
                  <select 
                    {...register("type", { required: true })}
                    className="w-full bg-secondary border border-border rounded-lg py-3 px-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none"
                  >
                    <option value="">Select a type...</option>
                    <option value="residential">Residential Construction</option>
                    <option value="commercial">Commercial Building</option>
                    <option value="interior">Interior Design</option>
                    <option value="renovation">Renovation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Message</label>
                  <textarea 
                    {...register("message", { required: true })}
                    rows={4}
                    className="w-full bg-secondary border border-border rounded-lg py-3 px-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-bold text-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-md">
                <Building2 className="text-primary-foreground w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">Build<span className="text-primary">IQ</span></span>
            </div>
            <p className="text-muted-foreground mb-6">
              India's premier smart construction planner. We build with precision, integrity, and innovation.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-white hover:bg-primary hover:text-primary-foreground transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-white hover:bg-primary hover:text-primary-foreground transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-white hover:bg-primary hover:text-primary-foreground transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><button onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })} className="text-muted-foreground hover:text-primary transition-colors">Home</button></li>
              <li><button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="text-muted-foreground hover:text-primary transition-colors">About Us</button></li>
              <li><button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="text-muted-foreground hover:text-primary transition-colors">Services</button></li>
              <li><button onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })} className="text-muted-foreground hover:text-primary transition-colors">Projects</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6">Services</h4>
            <ul className="space-y-4">
              <li className="text-muted-foreground">Residential Construction</li>
              <li className="text-muted-foreground">Commercial Construction</li>
              <li className="text-muted-foreground">Interior Design</li>
              <li className="text-muted-foreground">Smart Home Integration</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6">Newsletter</h4>
            <p className="text-muted-foreground mb-4">Subscribe for construction insights and company updates.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full bg-secondary border border-border rounded-lg py-2 px-4 text-white focus:outline-none focus:border-primary"
              />
              <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold hover:bg-primary/90 transition-colors">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} BuildIQ Smart Construction. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground dark">
      <Nav />
      <main>
        <Hero />
        <CalculatorSection />
        <About />
        <Services />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
