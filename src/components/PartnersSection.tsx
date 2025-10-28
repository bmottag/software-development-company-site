import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function PartnersSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const partners = [
    { name: 'Partner 1', image: 'https://c.animaapp.com/mham998eyHl2n9/img/ai_2.png' },
    { name: 'Partner 2', image: 'https://c.animaapp.com/mham998eyHl2n9/img/ai_3.png' },
    { name: 'Partner 3', image: 'https://c.animaapp.com/mham998eyHl2n9/img/ai_4.png' },
  ];

  return (
    <section id="partners" className="py-20 md:py-32 px-4 md:px-8 lg:px-16 bg-background">
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-sans font-medium text-foreground mb-6">
            Our Partners
          </h2>
          <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
            We collaborate with industry leaders to deliver exceptional results
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 items-center">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group relative"
            >
              <div className="absolute -inset-2 bg-gradient-to-r from-primary to-accent rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              <div className="relative bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-primary/20">
                <img
                  src={partner.image}
                  alt={partner.name}
                  className="w-full h-auto rounded-lg"
                  loading="lazy"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
