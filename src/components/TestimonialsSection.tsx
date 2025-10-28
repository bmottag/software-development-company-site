import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

export default function TestimonialsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const testimonials = [
    {
      quote: 'DevCorp transformed our business with their innovative software solutions. Their team is professional, responsive, and truly understands our needs.',
      author: 'Sarah Johnson',
      company: 'TechStart Inc.',
      avatar: 'https://c.animaapp.com/mham998eyHl2n9/img/ai_1.png',
      initials: 'SJ',
    },
    {
      quote: 'Working with DevCorp has been an absolute pleasure. They delivered our project on time and exceeded our expectations in every way.',
      author: 'Michael Chen',
      company: 'Global Solutions Ltd.',
      avatar: 'https://c.animaapp.com/mham998eyHl2n9/img/ai_2.png',
      initials: 'MC',
    },
    {
      quote: 'The quality of work and attention to detail from DevCorp is outstanding. They are our go-to partner for all software development needs.',
      author: 'Emily Rodriguez',
      company: 'Innovation Labs',
      avatar: 'https://c.animaapp.com/mham998eyHl2n9/img/ai_3.png',
      initials: 'ER',
    },
  ];

  return (
    <section className="py-32 px-8 lg:px-16 bg-background">
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16 px-4"
        >
          <span className="text-accent font-semibold text-xs md:text-sm uppercase tracking-wider">Testimonios</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-sans font-bold text-foreground mb-4 md:mb-6 mt-2">
            Lo Que Dicen{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Nuestros Clientes
            </span>
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-foreground/80 max-w-3xl mx-auto">
            No solo confíes en nuestra palabra - escucha a nuestros clientes satisfechos
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
            >
              <Card className="h-full bg-white border-gray-100 hover:border-primary/20 hover:shadow-2xl transition-all duration-300">
                <CardContent className="p-6 md:p-8">
                  <p className="text-sm md:text-base text-foreground/80 mb-6 md:mb-8 leading-relaxed italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={testimonial.avatar} alt={testimonial.author} />
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-sans font-medium text-foreground">
                        {testimonial.author}
                      </p>
                      <p className="text-sm text-foreground/60">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
