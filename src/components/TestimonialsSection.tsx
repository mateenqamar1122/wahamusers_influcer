import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Emma Rodriguez",
    role: "Fashion Influencer",
    content: "InfluenceHub transformed how I connect with brands. The analytics dashboard gives me real insights into my audience, and I've landed 3x more partnerships since joining!",
    rating: 5,
  },
  {
    name: "Marcus Chen",
    role: "Tech Creator",
    content: "The platform is incredibly easy to use. I love how it automatically updates my stats across all platforms. Brands can see my real performance without me having to create manual reports.",
    rating: 5,
  },
  {
    name: "Sophia Williams",
    role: "Lifestyle Blogger",
    content: "Finally, a platform that understands creators! The media kit feature has been a game-changer for my business. Highly recommend to any serious content creator.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section-padding bg-card/30">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Creators Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join thousands of creators who trust InfluenceHub for their brand partnerships
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Buttons */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-secondary transition-colors z-10"
          >
            <ChevronLeft size={20} className="text-foreground" />
          </button>
          
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-secondary transition-colors z-10"
          >
            <ChevronRight size={20} className="text-foreground" />
          </button>

          {/* Testimonial Cards */}
          <div className="overflow-hidden">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="text-center px-8"
            >
              {/* Avatar Circles */}
              <div className="flex justify-center items-center gap-4 mb-8">
                {testimonials.map((_, index) => (
                  <div
                    key={index}
                    className={`transition-all duration-300 ${
                      index === currentIndex
                        ? "w-20 h-20 ring-4 ring-primary/30"
                        : "w-12 h-12 opacity-50"
                    } rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-bold`}
                  >
                    {testimonials[index].name.charAt(0)}
                  </div>
                ))}
              </div>

              {/* Name and Role */}
              <h4 className="text-xl font-bold text-accent mb-1">
                {testimonials[currentIndex].name}
              </h4>
              <p className="text-muted-foreground mb-4">
                {testimonials[currentIndex].role}
              </p>

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                  <Star key={i} size={20} className="text-accent fill-accent" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-lg md:text-xl text-foreground max-w-2xl mx-auto">
                "{testimonials[currentIndex].content}"
              </blockquote>
            </motion.div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex ? "bg-primary w-6" : "bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
