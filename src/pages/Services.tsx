import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Users, TrendingUp, Target, Megaphone, BarChart3, Zap, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const services = [
  {
    icon: Users,
    title: "Influencer Discovery",
    description: "Find the perfect creators for your brand with our AI-powered matching algorithm that analyzes engagement, audience demographics, and content quality.",
    features: ["AI-powered matching", "Verified audience data", "Niche filtering", "Performance history"],
  },
  {
    icon: TrendingUp,
    title: "Campaign Management",
    description: "End-to-end campaign execution from briefing to reporting. We handle negotiations, contracts, content approval, and performance tracking.",
    features: ["Project management", "Content approval workflow", "Real-time tracking", "Automated payments"],
  },
  {
    icon: Target,
    title: "Audience Analytics",
    description: "Deep dive into influencer audiences with comprehensive demographics, interests, and authenticity scores to ensure maximum ROI.",
    features: ["Demographic breakdown", "Fake follower detection", "Interest mapping", "Lookalike audiences"],
  },
  {
    icon: Megaphone,
    title: "Content Strategy",
    description: "Our creative team works with influencers to develop content that resonates with their audience while achieving your marketing objectives.",
    features: ["Creative briefs", "Content templates", "Brand guidelines", "A/B testing"],
  },
  {
    icon: BarChart3,
    title: "Performance Reporting",
    description: "Comprehensive analytics dashboards showing reach, engagement, conversions, and ROI with actionable insights for optimization.",
    features: ["Real-time dashboards", "Attribution tracking", "Competitive benchmarks", "Custom reports"],
  },
  {
    icon: Zap,
    title: "Micro-Influencer Networks",
    description: "Access our curated network of 50,000+ micro-influencers across all niches for authentic, high-engagement campaigns at scale.",
    features: ["Pre-vetted creators", "Quick activation", "Bulk campaigns", "Community building"],
  },
];

const ServiceCard = ({ service, index }: { service: typeof services[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const Icon = service.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-border/50 group"
    >
      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
        <Icon className="w-7 h-7 text-primary" />
      </div>
      <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
      <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
      <ul className="space-y-2">
        {service.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
            <CheckCircle className="w-4 h-4 text-accent" />
            {feature}
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
              Our Services
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Everything You Need for{" "}
              <span className="text-primary">Influencer Success</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From discovery to reporting, we provide end-to-end influencer marketing solutions 
              that drive real results for brands of all sizes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-20 px-4">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.title} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary/5">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-muted-foreground mb-8">
              Book a free consultation with our team to discuss your influencer marketing goals.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-lg px-8 py-4"
            >
              Schedule a Demo
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
