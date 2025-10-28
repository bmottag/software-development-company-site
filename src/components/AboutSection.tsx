import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { TargetIcon, UsersIcon, LightbulbIcon } from 'lucide-react';

export default function AboutSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const values = [
    {
      icon: TargetIcon,
      title: 'Excellence',
      description: 'We deliver high-quality solutions that exceed expectations',
    },
    {
      icon: UsersIcon,
      title: 'Collaboration',
      description: 'We work closely with clients to achieve shared success',
    },
    {
      icon: LightbulbIcon,
      title: 'Innovation',
      description: 'We embrace new technologies and creative problem-solving',
    },
  ];

  return (
    <section id="about" className="py-32 px-8 lg:px-16 bg-gradient-to-b from-background to-neutral relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-accent/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-primary/5 to-transparent rounded-full blur-3xl" />
      
      <div className="container mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center"
        >
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-primary to-accent rounded-2xl blur-2xl opacity-20" />
            <img
              src="https://c.animaapp.com/mham998eyHl2n9/img/ai_1.png"
              alt="team collaboration"
              className="w-full h-auto rounded-2xl shadow-2xl relative z-10 border border-white/10"
              loading="lazy"
            />
          </motion.div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">Sobre Nosotros</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-bold text-foreground mb-6 mt-2">
                Expertos en{' '}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Innovación Digital
                </span>
              </h2>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base md:text-lg text-foreground/80 mb-4 md:mb-6 leading-relaxed"
            >
              Somos un equipo de desarrolladores apasionados dedicados a crear soluciones innovadoras que empoderan negocios. Con años de experiencia y un compromiso con la excelencia, transformamos desafíos complejos en aplicaciones elegantes y escalables.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base md:text-lg text-foreground/80 mb-8 md:mb-12 leading-relaxed"
            >
              Nuestra misión es cerrar la brecha entre la tecnología y las necesidades empresariales, entregando software que no solo funciona perfectamente sino que también genera resultados medibles.
            </motion.p>

            <div className="grid md:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="group"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
                    <div className="relative bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-primary/20">
                      <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-lg mb-4 shadow-lg">
                        <value.icon size={28} strokeWidth={2} className="text-white" />
                      </div>
                      <h3 className="text-lg font-sans font-semibold text-foreground mb-2">
                        {value.title}
                      </h3>
                      <p className="text-sm text-foreground/70 leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
