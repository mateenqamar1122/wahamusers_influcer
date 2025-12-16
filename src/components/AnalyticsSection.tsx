import { motion } from "framer-motion";
import { Check, Smartphone, FileText, BarChart3, PieChart } from "lucide-react";

const AnalyticsSection = () => {
  const ageData = [
    { label: "Under 18", value: 15, color: "bg-primary" },
    { label: "25-34", value: 45, color: "bg-accent" },
    { label: "Over 35", value: 40, color: "bg-success" },
  ];

  const cityData = [
    { city: "New York", percentage: 35 },
    { city: "Los Angeles", percentage: 23 },
    { city: "Chicago", percentage: 15 },
    { city: "Miami", percentage: 27 },
  ];

  return (
    <section className="section-padding bg-gradient-to-r from-white via-blue-50/30 to-purple-50/30">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Data Analysis and Tracking
            </h2>
            <p className="text-muted-foreground mb-8">
              Measure the performance of your campaigns and track engagement 
              from potential brand partnerships in real-time.
            </p>

            <div className="border-l-4 border-accent pl-6 mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Effectively Track & Measure Campaign Performance
              </h3>
              <p className="text-muted-foreground mb-6">
                Easily share your media kit with brands and track every interaction.
              </p>

              <div className="space-y-3">
                {[
                  { icon: Smartphone, text: "Mobile Friendly Dashboard" },
                  { icon: FileText, text: "Export Reports as PDF" }
                ].map((item, index) => (
                  <motion.div
                    key={item.text}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                      <Check size={14} className="text-primary" />
                    </div>
                    <span className="text-foreground">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Content - Analytics Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Age Distribution Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="floating-card p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-foreground flex items-center gap-2">
                  <BarChart3 size={20} className="text-primary" />
                  Age Distribution
                </h4>
              </div>
              <div className="flex gap-4">
                {ageData.map((item, index) => (
                  <div key={item.label} className="flex-1">
                    <div className="h-24 bg-secondary rounded-lg relative overflow-hidden">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${item.value}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2, duration: 0.6 }}
                        className={`absolute bottom-0 left-0 right-0 ${item.color} rounded-lg`}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 text-center">{item.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Top Cities Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="floating-card p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-foreground flex items-center gap-2">
                  <PieChart size={20} className="text-primary" />
                  Top Cities
                </h4>
              </div>
              <div className="flex gap-6">
                <div className="w-24 h-24 rounded-full border-8 border-primary relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-bold text-foreground">100%</span>
                  </div>
                </div>
                <div className="flex-1 space-y-2">
                  {cityData.map((item, index) => (
                    <motion.div
                      key={item.city}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between"
                    >
                      <span className="text-sm text-foreground">{item.city}</span>
                      <span className="text-sm font-semibold text-foreground">{item.percentage}%</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Gender Split Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="floating-card p-6"
            >
              <h4 className="font-bold text-foreground mb-4">Gender Split</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Men</span>
                    <span className="text-foreground font-medium">44%</span>
                  </div>
                  <div className="h-3 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "44%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="h-full bg-primary rounded-full"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Women</span>
                    <span className="text-foreground font-medium">56%</span>
                  </div>
                  <div className="h-3 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "56%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="h-full bg-accent rounded-full"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AnalyticsSection;
