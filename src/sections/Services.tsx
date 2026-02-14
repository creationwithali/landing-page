import { useEffect, useRef, useState } from 'react';
import { 
  Settings, 
  Wrench, 
  ShieldCheck, 
  Lightbulb, 
  PackageOpen, 
  BarChart3,
  ArrowUpRight
} from 'lucide-react';

const Services = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: Settings,
      title: 'Production and Assembly',
      description: 'End-to-end assembly solutions with precision engineering for optimal output.',
    },
    {
      icon: Wrench,
      title: 'Custom Manufacturing',
      description: 'Bespoke manufacturing tailored to your unique specifications and requirements.',
    },
    {
      icon: ShieldCheck,
      title: 'Quality Control',
      description: 'Rigorous testing protocols ensuring the highest quality standards.',
    },
    {
      icon: Lightbulb,
      title: 'Technology and Innovation',
      description: 'Cutting-edge tech integration for smart manufacturing processes.',
    },
    {
      icon: PackageOpen,
      title: 'Packaging and Logistics',
      description: 'Complete packaging and distribution solutions for your products.',
    },
    {
      icon: BarChart3,
      title: 'Consulting Market Research',
      description: 'Strategic insights to optimize your market position and growth.',
    },
  ];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative bg-primary py-20 md:py-28 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto container-padding">
        {/* Section Header */}
        <div 
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Efficient and Integrated{' '}
            <span className="text-gradient">Manufacturing Services</span>
          </h2>
          <p className="text-white/60 text-lg">
            Comprehensive solutions tailored to optimize your manufacturing workflow
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group relative bg-card-dark rounded-2xl p-6 border border-white/10 transition-all duration-500 hover:border-accent/30 hover:-translate-y-1 hover:shadow-glow ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${100 + index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors duration-300">
                <service.icon className="w-6 h-6 text-accent" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-accent transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                {service.description}
              </p>

              {/* Arrow link */}
              <div className="flex items-center text-accent text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span>Learn more</span>
                <ArrowUpRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
