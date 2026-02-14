import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play, TrendingUp, Users, Package } from 'lucide-react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats = [
    { icon: Users, value: '100+', label: 'Industries Served' },
    { icon: TrendingUp, value: '5+', label: 'Years Experience' },
    { icon: Package, value: '1951+', label: 'Products Delivered' },
  ];

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen bg-primary overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-dark" />
        
        {/* Animated circles */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse animation-delay-500" />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto container-padding pt-28 md:pt-32 lg:pt-36">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100vh-8rem)]">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div 
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm text-white/90">Manufacturing Solutions</span>
            </div>

            {/* Headline */}
            <h1 
              className={`text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              The Future of{' '}
              <span className="text-gradient">Manufacturing</span>{' '}
              with Latest Technology
            </h1>

            {/* Subheadline */}
            <p 
              className={`text-lg md:text-xl text-white/70 max-w-xl leading-relaxed transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Streamline your production process with our cutting-edge manufacturing 
              solutions designed for modern industries.
            </p>

            {/* CTA Buttons */}
            <div 
              className={`flex flex-wrap gap-4 transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <Button 
                size="lg"
                className="bg-accent text-primary-dark hover:bg-accent-light rounded-full px-8 py-6 text-base font-semibold group transition-all duration-300 hover:shadow-glow"
              >
                Get Started
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 rounded-full px-8 py-6 text-base font-semibold group"
              >
                <Play className="mr-2 w-5 h-5" />
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div 
              className={`grid grid-cols-3 gap-4 pt-8 transition-all duration-700 delay-400 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              {stats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className="text-center md:text-left"
                  style={{ animationDelay: `${500 + index * 100}ms` }}
                >
                  <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                    <stat.icon className="w-5 h-5 text-accent" />
                    <span className="text-2xl md:text-3xl font-bold text-white">{stat.value}</span>
                  </div>
                  <p className="text-sm text-white/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - 3D Image */}
          <div 
            className={`relative flex items-center justify-center transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            {/* Floating stat cards */}
            <div className="absolute -left-4 md:left-0 top-1/4 z-20 animate-float">
              <div className="glass rounded-2xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">100+</p>
                    <p className="text-xs text-white/60">Industries</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -right-4 md:right-0 top-1/3 z-20 animate-float animation-delay-300">
              <div className="glass rounded-2xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <Package className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">1951+</p>
                    <p className="text-xs text-white/60">Products</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Main 3D Image */}
            <div className="relative w-full max-w-lg animate-float-slow">
              <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-accent-light/20 rounded-full blur-3xl" />
              <img
                src="/hero-3d.jpg"
                alt="Manufacturing 3D Visualization"
                className="relative z-10 w-full h-auto rounded-3xl shadow-2xl"
              />
              
              {/* Decorative ring */}
              <div className="absolute -inset-4 border-2 border-accent/20 rounded-full animate-spin-slow" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary to-transparent" />
    </section>
  );
};

export default Hero;
