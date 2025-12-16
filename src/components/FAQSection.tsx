import { motion } from "framer-motion";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How does InfluenceHub connect brands with influencers?",
    answer: "InfluenceHub uses advanced AI matching algorithms to connect brands with the most relevant influencers based on audience demographics, engagement rates, and content style. Our platform makes the collaboration process seamless from discovery to campaign execution."
  },
  {
    question: "What analytics do you provide?",
    answer: "We provide comprehensive analytics including real-time engagement metrics, audience demographics, growth trends, content performance, and ROI tracking. All data is automatically synced from connected social platforms."
  },
  {
    question: "How do you calculate engagement rate?",
    answer: "Engagement rate is calculated by dividing the total engagement (likes, comments, shares, saves) by the total number of followers, then multiplying by 100. We provide this metric across all connected platforms with daily updates."
  },
  {
    question: "Is my data secure on your platform?",
    answer: "Absolutely. We use industry-standard encryption and never store your social media passwords. All connections are made through official OAuth authentication provided by each platform, ensuring your data remains secure."
  },
  {
    question: "Can I create custom media kits?",
    answer: "Yes! Our media kit builder allows you to create professional, customizable portfolios that showcase your best content, stats, and brand collaboration history. You can share these with a single link or export as PDF."
  }
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="pricing" className="section-padding bg-gradient-to-bl from-gray-50 to-white">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/3"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary mt-4"
            >
              Get Started Today
            </motion.button>
          </motion.div>

          {/* FAQ Items */}
          <div className="lg:w-2/3 space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="border-b border-border pb-4"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between py-4 text-left"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-bold text-muted-foreground/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-lg font-semibold text-foreground">
                      {faq.question}
                    </span>
                  </div>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                    openIndex === index ? "bg-foreground" : "bg-card border border-border"
                  }`}>
                    {openIndex === index ? (
                      <Minus size={20} className="text-background" />
                    ) : (
                      <Plus size={20} className="text-foreground" />
                    )}
                  </div>
                </button>
                
                <motion.div
                  initial={false}
                  animate={{
                    height: openIndex === index ? "auto" : 0,
                    opacity: openIndex === index ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="text-muted-foreground pl-14 pb-4">
                    {faq.answer}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
