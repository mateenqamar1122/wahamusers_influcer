import { motion } from "framer-motion";

const TrustLogos = () => {
  const logos = [
    "Forbes",
    "TechCrunch",
    "Bloomberg",
    "Business Insider",
    "Mashable"
  ];

  return (
    <section className="py-16 border-t border-b border-border/50 bg-card/50">
      <div className="container-custom">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-muted-foreground mb-10"
        >
          Trusted by leading brands and featured in
        </motion.p>
        
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {logos.map((logo, index) => (
            <motion.div
              key={logo}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-2xl md:text-3xl font-bold text-muted-foreground/50 hover:text-muted-foreground transition-colors"
            >
              {logo}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustLogos;
