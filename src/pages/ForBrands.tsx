import { motion } from "framer-motion";
import { Target, TrendingUp, Users, Shield, BarChart3, Zap, CheckCircle, Star, Award, Globe, Rocket } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const benefits = [
  {
    icon: Target,
    title: "Precise Targeting",
    description: "Find creators whose audience perfectly matches your target demographics and interests."
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description: "Track campaign performance with detailed metrics and ROI analysis in real-time."
  },
  {
    icon: Users,
    title: "Vetted Creator Network",
    description: "Access our curated network of authentic creators with verified engagement rates."
  },
  {
    icon: Shield,
    title: "Campaign Protection",
    description: "Secure payments and performance guarantees protect your marketing investment."
  },
  {
    icon: Zap,
    title: "Quick Deployment",
    description: "Launch campaigns in minutes with our streamlined collaboration platform."
  },
  {
    icon: TrendingUp,
    title: "Performance Optimization",
    description: "AI-powered insights help optimize your campaigns for maximum reach and engagement."
  }
];

const caseStudies = [
  {
    brand: "FashionForward",
    industry: "Fashion & Lifestyle",
    result: "300% ROI",
    metric: "2.5M Impressions",
    description: "Increased brand awareness by 250% through micro-influencer partnerships with fashion creators",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=200&fit=crop&crop=center"
  },
  {
    brand: "TechGear Pro",
    industry: "Technology",
    result: "150% Sales Boost",
    metric: "$500K Revenue",
    description: "Generated massive revenue through tech reviewers and unboxing creators on YouTube and TikTok",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=200&fit=crop&crop=center"
  },
  {
    brand: "HealthyEats",
    industry: "Food & Beverage",
    result: "200% Engagement",
    metric: "1M+ Followers",
    description: "Built a thriving community through food creators and cooking influencers across platforms",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=400&h=200&fit=crop&crop=center"
  }
];

const stats = [
  { value: "500+", label: "Brands Trust Us", icon: Award },
  { value: "50K+", label: "Verified Creators", icon: Users },
  { value: "95%", label: "Campaign Success Rate", icon: Target },
  { value: "4.9/5", label: "Client Satisfaction", icon: Star }
];

const features = [
  {
    title: "Smart Creator Discovery",
    description: "AI-powered matching finds creators who align with your brand values and target audience demographics."
  },
  {
    title: "Automated Campaign Tracking",
    description: "Monitor performance metrics and ROI in real-time with comprehensive analytics dashboards."
  },
  {
    title: "Secure Payment Processing",
    description: "Streamlined payments with milestone-based releases and performance guarantees for peace of mind."
  },
  {
    title: "Content Approval Workflow",
    description: "Review and approve creator content before publication to ensure brand consistency."
  },
  {
    title: "Multi-Platform Management",
    description: "Manage campaigns across Instagram, TikTok, YouTube, and Twitter from one dashboard."
  },
  {
    title: "Performance Analytics",
    description: "Detailed insights on reach, engagement, conversions, and ROI to optimize future campaigns."
  }
];

const ForBrands = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 bg-gradient-to-br from-blue-50 via-indigo-50 to-white overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Scale Your Brand With
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block mt-2">
                  Authentic Creators
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
                Connect with the right creators, launch impactful campaigns, and drive measurable results for your brand with WahmUsers' powerful platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full text-lg font-medium shadow-xl hover:shadow-2xl transition-all"
                >
                  Start Your Campaign
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-full text-lg font-medium hover:border-blue-500 hover:text-blue-600 transition-colors"
                >
                  Schedule Demo
                </motion.button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Shield size={16} className="text-green-500" />
                  <span>Secure & Protected</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star size={16} className="text-yellow-500" />
                  <span>4.9/5 Brand Rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe size={16} className="text-blue-500" />
                  <span>Global Reach</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              x: [0, 30, 0],
              y: [0, -20, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            className="absolute top-20 right-10 w-32 h-32 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full blur-xl"
          />
          <motion.div
            animate={{
              x: [0, -40, 0],
              y: [0, 30, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            className="absolute bottom-20 left-10 w-24 h-24 bg-gradient-to-br from-purple-200/30 to-blue-200/30 rounded-full blur-lg"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="flex justify-center mb-3">
                  <stat.icon className="text-white/80" size={32} />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-blue-100 text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              Why Brands Choose WahmUsers
            </motion.h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to run successful influencer marketing campaigns at scale with complete transparency and control.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:shadow-lg hover:border-blue-200 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-6">
                  <benefit.icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              Success Stories
            </motion.h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See how brands are achieving incredible results and ROI with our creator partnerships
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden"
              >
                <img
                  src={study.image}
                  alt={study.brand}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{study.brand}</h3>
                      <p className="text-sm text-gray-500 mb-2">{study.industry}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600">{study.result}</div>
                      <div className="text-sm text-gray-500">{study.metric}</div>
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{study.description}</p>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <span className="text-sm text-blue-600 font-medium">View Case Study →</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  Campaign Management Made Simple
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  Our platform streamlines every aspect of influencer marketing, from discovery to payment, giving you complete control and visibility.
                </p>
                <div className="space-y-6">
                  {features.slice(0, 3).map((feature, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <CheckCircle className="text-green-500 mt-1 flex-shrink-0" size={20} />
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                        <p className="text-gray-600">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 h-96 flex items-center justify-center relative overflow-hidden">
                  <div className="text-center z-10">
                    <BarChart3 size={80} className="text-blue-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Campaign Dashboard</h3>
                    <p className="text-gray-600">Real-time analytics and performance tracking</p>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-200/20 to-purple-200/20 rounded-2xl"></div>
                </div>
              </motion.div>
            </div>

            {/* Additional Features */}
            <div className="grid md:grid-cols-3 gap-8">
              {features.slice(3).map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Ready to Scale Your Brand?
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
              Join hundreds of brands using WahmUsers to drive authentic engagement, increase brand awareness, and achieve measurable ROI through creator partnerships.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-all"
              >
                Start Your Campaign Today
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 border-2 border-white/20 text-white rounded-full text-lg font-medium hover:border-white/40 hover:bg-white/5 transition-all"
              >
                Book a Strategy Call
              </motion.button>
            </div>
            <p className="text-sm text-gray-400">
              Free consultation • No setup fees • Cancel anytime • 30-day money-back guarantee
            </p>
          </motion.div>
        </div>

        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-20 h-20 border border-white rounded-full"></div>
          <div className="absolute top-32 right-20 w-16 h-16 border border-white rounded-full"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 border border-white rounded-full"></div>
          <div className="absolute bottom-40 right-1/3 w-8 h-8 border border-white rounded-full"></div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ForBrands;
