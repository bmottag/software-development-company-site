import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { CodeIcon, CloudIcon, PaletteIcon, SmartphoneIcon } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function ServicesSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const services = [
    {
      icon: CodeIcon,
      title: 'Web Development',
      description: 'Custom web applications built with modern frameworks and best practices for optimal performance and user experience.',
    },
    {
      icon: SmartphoneIcon,
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile apps that deliver seamless experiences across iOS and Android devices.',
    },
    {
      icon: CloudIcon,
      title: 'CloudIcon Solutions',
      description: 'Scalable cloud infrastructure and migration services to ensure your applications are reliable and cost-effective.',
    },
    {
      icon: PaletteIcon,
      title: 'UX/UI Design',
      description: 'User-centered design that combines aesthetics with functionality to create intuitive and engaging interfaces.',
    },
  ];

  return (
    <section id="services" className="py-20 md:py-32 px-4 md:px-8 lg:px-16 bg-neutral relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
      
      <div className="container mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16 lg:mb-20 px-4"
        >
          <span className="text-accent font-semibold text-xs md:text-sm uppercase tracking-wider">Nuestros Servicios</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-sans font-bold text-foreground mb-4 md:mb-6 mt-2">
            Soluciones{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Integrales
            </span>
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-foreground/80 max-w-3xl mx-auto">
            Ofrecemos servicios completos de desarrollo de software adaptados a las necesidades de tu negocio
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group"
            >
              <Card className="h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer bg-white border-gray-100 hover:border-primary/30 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <CardHeader className="text-center p-8 relative z-10">
                  <div className="relative inline-block mx-auto mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-2xl blur-lg opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <service.icon size={36} strokeWidth={2} className="text-white" />
                    </div>
                  </div>
                  <CardTitle className="text-xl font-sans font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-foreground/70 leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
