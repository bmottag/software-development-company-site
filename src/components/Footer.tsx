import { MailIcon, LinkedinIcon, TwitterIcon, GithubIcon } from 'lucide-react';

export default function Footer() {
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

  const quickLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'About Us', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Partners', id: 'partners' },
    { label: 'Contact', id: 'contact' },
  ];

  const socialLinks = [
    { icon: LinkedinIcon, href: '#', label: 'LinkedIn' },
    { icon: TwitterIcon, href: '#', label: 'Twitter' },
    { icon: GithubIcon, href: '#', label: 'GitHub' },
  ];

  return (
    <footer className="bg-gray-900 text-gray-100 py-12 md:py-16 px-4 md:px-8 lg:px-16">
      <div className="container mx-auto">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 mb-8 md:mb-12">
          <div className="sm:col-span-2 md:col-span-1">
            <h3 className="text-xl md:text-2xl font-sans font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
              DevCorp
            </h3>
            <p className="text-sm md:text-base text-gray-300 leading-relaxed">
              Construyendo soluciones de software innovadoras que transforman negocios y entregan resultados excepcionales.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-sans font-medium text-gray-100 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-300 hover:text-accent transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-gray-900 rounded"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-base md:text-lg font-sans font-semibold text-gray-100 mb-4">
              Contacto
            </h4>
            <div className="space-y-3">
              <a
                href="mailto:info@devcorp.com"
                className="flex items-center gap-3 text-gray-300 hover:text-accent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-gray-900 rounded"
              >
                <MailIcon size={20} strokeWidth={1.5} />
                <span>info@devcorp.com</span>
              </a>
              <div className="flex gap-4 mt-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="text-gray-300 hover:text-accent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-gray-900 rounded p-2"
                  >
                    <social.icon size={24} strokeWidth={1.5} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 md:pt-8 text-center">
          <p className="text-sm md:text-base text-gray-400">
            © {new Date().getFullYear()} DevCorp. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
