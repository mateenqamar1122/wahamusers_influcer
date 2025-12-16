import { motion } from "framer-motion";
import { Check, Instagram, Youtube, Twitter, TrendingUp } from "lucide-react";

const ServicesSection = () => {
  const tabs = [
    "Social Media Stats",
    "Campaign Analytics",
    "Creator Network",
    "Brand Matching"
  ];

  const stats = [
    { platform: "Instagram", icon: Instagram, followers: "1M+", reach: "326+", topPost: "120+", engagement: "56%", total: "89%" },
    { platform: "TikTok", icon: TrendingUp, followers: "2.5M", reach: "890+", topPost: "450+", engagement: "72%", total: "94%" },
  ];

  return (
    <section id="services" className="section-padding bg-gradient-to-b from-gray-50/50 to-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Create your Digital Portfolio
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Showcase your personal & professional information to attract top brands
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {tabs.map((tab, index) => (
            <motion.button
              key={tab}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                index === 0
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-foreground hover:bg-secondary"
              }`}
            >
              {tab}
            </motion.button>
          ))}
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Social Media Integrations
            </h3>
            <p className="text-muted-foreground mb-8">
              The ability to link and display your social media accounts and 
              engagement metrics in real time so brands always see your current worth.
            </p>

            <div className="space-y-4 mb-8">
              {[
                "Accurate & Real-Time Data",
                "Say Goodbye to Screenshots and edits",
                "Discover your earning potential"
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <Check size={14} className="text-primary" />
                  </div>
                  <span className="text-foreground">{item}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Start for Free
            </motion.button>
          </motion.div>

          {/* Right Content - Stats Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="space-y-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.platform}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="floating-card p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">
                        {stat.platform === "Instagram" ? "📸" : "🎵"}
                      </span>
                      <h4 className="text-xl font-bold text-foreground">{stat.platform}</h4>
                    </div>
                    <stat.icon className="text-primary" size={24} />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground text-sm">Followers</span>
                      <span className="font-semibold text-foreground">{stat.followers}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground text-sm">Total Reach</span>
                      <span className="font-semibold text-foreground">{stat.reach}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground text-sm">Top Post</span>
                      <span className="font-semibold text-foreground">{stat.topPost}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground text-sm">Avg. Engagement</span>
                      <span className="font-semibold text-foreground">{stat.engagement}</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 flex items-center gap-2 text-success text-sm">
                    <TrendingUp size={16} />
                    <span>+22 Last 30 Days</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
