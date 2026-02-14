import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Boxes, Cloud, Database, Layers, Shield, Workflow } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Integrations = () => {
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

  const integrations = [
    { icon: Cloud, name: 'CloudSync', color: 'bg-blue-500' },
    { icon: Database, name: 'DataFlow', color: 'bg-purple-500' },
    { icon: Shield, name: 'SecureNet', color: 'bg-green-500' },
    { icon: Workflow, name: 'AutoFlow', color: 'bg-orange-500' },
    { icon: Layers, name: 'StackPro', color: 'bg-pink-500' },
    { icon: Boxes, name: 'BoxGrid', color: 'bg-cyan-500' },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative bg-white py-20 md:py-28 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto container-padding">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Content */}
          <div className="space-y-6">
            <div 
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Integrations
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Empowering Top Companies with{' '}
                <span className="text-primary">Seamless Integrations</span>
              </h2>
              <p className="text-gray-600 text-lg">
                Connect with your favorite tools and platforms. Our system integrates 
                seamlessly with industry-leading solutions to enhance your workflow.
              </p>
            </div>

            <div 
              className={`transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <Button 
                className="bg-primary text-white hover:bg-primary-dark rounded-full px-8 py-6 group transition-all duration-300"
              >
                View All Integrations
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>

          {/* Right - Integration Grid */}
          <div 
            className={`grid grid-cols-3 gap-4 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            {integrations.map((integration, index) => (
              <div
                key={integration.name}
                className={`group relative aspect-square bg-gray-50 rounded-2xl border border-gray-100 flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-accent/30 ${
                  isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}
                style={{ transitionDelay: `${400 + index * 50}ms` }}
              >
                <div className={`w-12 h-12 ${integration.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <integration.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-primary transition-colors">
                  {integration.name}
                </span>
                
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Integrations;
