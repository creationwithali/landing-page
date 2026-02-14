import { useEffect, useRef, useState } from 'react';
import { Check, TrendingUp, Cpu, Zap } from 'lucide-react';

const Benefits = () => {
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

  const benefits = [
    {
      icon: TrendingUp,
      title: 'Reducing Costs with Tech',
      description: 'Optimize operations and reduce overhead with intelligent automation.',
    },
    {
      icon: Zap,
      title: 'Optimization Production Process',
      description: 'Streamline workflows for maximum output and efficiency.',
    },
    {
      icon: Cpu,
      title: 'AI-Driven Production',
      description: 'Smart automation for precision manufacturing and quality control.',
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-white py-20 md:py-28 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto container-padding">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Chart Visualization */}
          <div 
            className={`relative transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-xl border border-gray-100">
              {/* Chart Header */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Total Production</p>
                  <p className="text-3xl font-bold text-primary">1951+</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-accent/10 rounded-full">
                  <TrendingUp className="w-4 h-4 text-accent" />
                  <span className="text-sm font-medium text-accent">+24.5%</span>
                </div>
              </div>

              {/* Bar Chart */}
              <div className="flex items-end justify-between gap-3 h-48 mb-4">
                {[40, 55, 45, 70, 60, 85, 75, 90, 80, 95].map((height, index) => (
                  <div
                    key={index}
                    className="flex-1 flex flex-col items-center gap-2"
                  >
                    <div 
                      className={`w-full bg-gradient-to-t from-primary to-primary-light rounded-t-lg transition-all duration-700 ${
                        isVisible ? 'opacity-100' : 'opacity-0'
                      }`}
                      style={{ 
                        height: isVisible ? `${height}%` : '0%',
                        transitionDelay: `${200 + index * 50}ms`
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* X-axis labels */}
              <div className="flex justify-between text-xs text-gray-400">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
                <span>Jun</span>
                <span>Jul</span>
                <span>Aug</span>
                <span>Sep</span>
                <span>Oct</span>
              </div>
            </div>

            {/* Floating badge */}
            <div 
              className={`absolute -bottom-4 -right-4 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 transition-all duration-700 delay-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Check className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-lg font-bold text-primary">99.9%</p>
                  <p className="text-xs text-gray-500">Success Rate</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-8">
            <div 
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Why Choose Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Key Benefits of Our System for{' '}
                <span className="text-primary">Your Business Efficiency</span>
              </h2>
              <p className="text-gray-600 text-lg">
                Discover how our manufacturing solutions can transform your operations 
                and drive sustainable growth.
              </p>
            </div>

            {/* Benefits List */}
            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div
                  key={benefit.title}
                  className={`flex gap-4 group transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                  }`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <benefit.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-primary transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
