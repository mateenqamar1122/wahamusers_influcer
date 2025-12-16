import { motion } from "framer-motion";
import { CheckCircle, TrendingUp, DollarSign, Users, BarChart3, Calendar, Shield, Star, Award, Zap, Camera, Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const benefits = [
  {
    icon: DollarSign,
    title: "Maximize Your Earnings",
    description: "Connect with premium brands and negotiate fair rates with our transparent pricing tools and market insights."
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Track your performance across all platforms with detailed insights, growth metrics, and audience analytics."
  },
  {
    icon: Calendar,
    title: "Campaign Management",
    description: "Streamline your workflow with built-in project management, scheduling tools, and collaboration features."
  },
  {
    icon: Shield,
    title: "Secure Payments",
    description: "Get paid on time with our secure escrow system, automated invoicing, and milestone-based releases."
  },
  {
    icon: Users,
    title: "Brand Matching",
    description: "Our AI matches you with brands that align perfectly with your content style and audience demographics."
  },
  {
    icon: Star,
    title: "Professional Growth",
    description: "Access exclusive resources, courses, mentorship programs, and networking opportunities to elevate your career."
  }
];

const testimonials = [
  {
    name: "Emma Rodriguez",
    handle: "@emma_lifestyle",
    followers: "250K",
    platform: "Instagram",
    quote: "WahmUsers helped me increase my collaboration income by 300% in just 6 months! The brand matching is incredible.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces",
    verified: true
  },
  {
    name: "Alex Chen",
    handle: "@alexfitness",
    followers: "180K",
    platform: "TikTok",
    quote: "The analytics dashboard is a game-changer. I finally understand my audience and can create better content.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces",
    verified: true
  },
  {
    name: "Maya Patel",
    handle: "@mayacooks",
    followers: "95K",
    platform: "YouTube",
    quote: "Found my dream brand partnerships through WahmUsers. The platform makes collaboration so easy and professional!",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=faces",
    verified: true
  }
];

const stats = [
  { value: "85%", label: "Average Income Increase", icon: TrendingUp },
  { value: "50K+", label: "Active Creators", icon: Users },
  { value: "$5M+", label: "Paid to Creators", icon: DollarSign },
  { value: "4.8/5", label: "Creator Rating", icon: Star }
];

const features = [
  {
    title: "Smart Brand Discovery",
    description: "Get matched with brands that truly align with your values, audience, and content style using our advanced AI."
  },
  {
    title: "Real-Time Performance Tracking",
    description: "Monitor your content performance, engagement rates, and earnings across all platforms in one dashboard."
  },
  {
    title: "Automated Media Kit Generation",
    description: "Create professional media kits automatically with your latest stats, best content, and brand collaboration history."
  },
  {
    title: "Collaboration Workspace",
    description: "Manage all your brand partnerships, content approvals, and communications in one organized workspace."
  },
  {
    title: "Learning & Development",
    description: "Access exclusive courses, webinars, and resources to improve your content creation and business skills."
  },
  {
    title: "Community & Networking",
    description: "Connect with other creators, share experiences, and collaborate on projects within our creator community."
  }
];

const creatorJourney = [
  {
    step: "1",
    title: "Create Your Profile",
    description: "Set up your creator profile with your best content, audience insights, and collaboration preferences."
  },
  {
    step: "2",
    title: "Get Matched",
    description: "Our AI finds brand partnerships that perfectly align with your niche, values, and audience demographics."
  },
  {
    step: "3",
    title: "Collaborate & Create",
    description: "Work with brands on exciting campaigns, create authentic content, and build lasting partnerships."
  },
  {
    step: "4",
    title: "Get Paid & Grow",
    description: "Receive secure payments on time and use our analytics to grow your audience and earnings consistently."
  }
];

const ForCreators = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 bg-gradient-to-br from-purple-50 via-pink-50 to-white overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Turn Your Passion Into
                <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent block mt-2">
                  Profitable Partnerships
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
                Join thousands of creators who've transformed their social media presence into a thriving business with authentic brand partnerships on WahmUsers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full text-lg font-medium shadow-xl hover:shadow-2xl transition-all"
                >
                  Start Creating Today
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-full text-lg font-medium hover:border-pink-500 hover:text-pink-600 transition-colors"
                >
                  Watch Success Stories
                </motion.button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Shield size={16} className="text-green-500" />
                  <span>100% Free to Join</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star size={16} className="text-yellow-500" />
                  <span>4.8/5 Creator Rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart size={16} className="text-pink-500" />
                  <span>50K+ Happy Creators</span>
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
            className="absolute top-20 right-10 w-32 h-32 bg-gradient-to-br from-pink-200/30 to-purple-200/30 rounded-full blur-xl"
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
            className="absolute bottom-20 left-10 w-24 h-24 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full blur-lg"
          />
          <motion.div
            animate={{
              x: [0, 20, 0],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-br from-pink-200/20 to-yellow-200/20 rounded-full blur-lg"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-pink-500 to-purple-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-white mb-4"
            >
              Creator Success by the Numbers
            </motion.h2>
          </div>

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
                <div className="text-pink-100 text-lg">{stat.label}</div>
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
              Why Creators Choose WahmUsers
            </motion.h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to build, grow, and monetize your creator business with authentic brand partnerships and professional tools.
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
                className="p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:shadow-lg hover:border-pink-200 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center mb-6">
                  <benefit.icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Creator Journey */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              Your Creator Journey
            </motion.h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From setting up your profile to earning consistent income - here's how WahmUsers transforms your creator career
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {creatorJourney.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-6 mx-auto">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              What Our Creators Say
            </motion.h2>
            <p className="text-xl text-gray-600">
              Real success stories from creators who've transformed their passion into profit
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full mr-4"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                      {testimonial.verified && <CheckCircle className="text-blue-500" size={16} />}
                    </div>
                    <div className="text-sm text-gray-500">
                      {testimonial.handle} • {testimonial.followers} • {testimonial.platform}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex text-yellow-400 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  Everything You Need to Succeed
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  Our comprehensive platform provides all the tools, insights, and connections you need to build a sustainable creator business.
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
                <div className="bg-gradient-to-br from-white to-purple-50 rounded-2xl p-8 h-96 flex items-center justify-center relative overflow-hidden shadow-lg">
                  <div className="text-center z-10">
                    <Camera size={80} className="text-purple-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Creator Dashboard</h3>
                    <p className="text-gray-600">Manage your content, partnerships, and earnings</p>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-200/20 to-purple-200/20 rounded-2xl"></div>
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
                  className="p-6 rounded-xl bg-white/80 backdrop-blur-sm hover:bg-white transition-colors shadow-sm"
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
              Ready to Start Your Creator Journey?
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
              Join WahmUsers today and turn your content into a sustainable income stream. Connect with premium brands, grow your audience, and build the creator business you've always dreamed of.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-all"
              >
                Get Started for Free
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 border-2 border-white/20 text-white rounded-full text-lg font-medium hover:border-white/40 hover:bg-white/5 transition-all"
              >
                Learn More
              </motion.button>
            </div>
            <p className="text-sm text-gray-400">
              No credit card required • Free forever plan available • Join 50,000+ creators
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

export default ForCreators;
