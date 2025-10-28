import { motion } from 'framer-motion';
import { ChevronDownIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-tertiary opacity-90" />
        <motion.video
          alt="innovation coding video"
          src="https://c.animaapp.com/mham998eyHl2n9/img/ai_5.mp4"
          poster="https://c.animaapp.com/mham998eyHl2n9/img/ai_5-poster.png"
          className="w-full h-full object-cover mix-blend-overlay"
          autoPlay
          loop
          muted
          playsInline
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.3, scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 h-full flex flex-col items-center justify-center px-8 lg:px-16 text-center">
        <motion.div
          className="inline-block mb-6"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white text-sm font-medium">
            ✨ Innovación en Desarrollo de Software
          </span>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-6xl lg:text-7xl font-sans font-bold text-white mb-6 max-w-5xl leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Transformamos Ideas en{' '}
          <span className="bg-gradient-to-r from-accent to-tertiary bg-clip-text text-transparent">
            Soluciones Digitales
          </span>
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl font-light"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Creamos aplicaciones de vanguardia que impulsan el crecimiento empresarial y ofrecen experiencias excepcionales
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full sm:w-auto px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <Button
            onClick={() => scrollToSection('contact')}
            size="lg"
            className="bg-white text-primary hover:bg-white/90 transition-all duration-200 text-sm md:text-base px-6 md:px-10 py-5 md:py-7 rounded-full shadow-2xl hover:shadow-accent/50 hover:scale-105 w-full sm:w-auto"
          >
            Comenzar Proyecto
          </Button>
          <Button
            onClick={() => scrollToSection('services')}
            size="lg"
            variant="outline"
            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary transition-all duration-200 text-sm md:text-base px-6 md:px-10 py-5 md:py-7 rounded-full backdrop-blur-sm w-full sm:w-auto"
          >
            Ver Servicios
          </Button>
        </motion.div>

        <motion.button
          onClick={() => scrollToSection('about')}
          className="absolute bottom-12 text-white hover:text-accent transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-transparent rounded-full p-2 hover:scale-110"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          aria-label="Scroll to About Us section"
        >
          <ChevronDownIcon size={48} strokeWidth={1.5} className="animate-bounce" />
        </motion.button>
      </div>
    </section>
  );
}
