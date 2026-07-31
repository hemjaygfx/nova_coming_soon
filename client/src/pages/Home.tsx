


import { Mail, Zap, Shield, Rocket, BarChart3, Users } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import CountdownTimer from '@/components/CountdownTimer';
import FeatureCard from '@/components/FeatureCard';
import TestimonialCard from '@/components/TestimonialCard';
import ParticleBackground from '@/components/ParticleBackground';

/**
 * NOVA Coming Soon Landing Page
 * Design: Futuristic Minimalism with Kinetic Energy
 * - Dark gradient hero with animated particles
 * - Countdown timer to launch
 * - Feature preview cards with hover effects
 * - Email waitlist signup
 * - Social proof testimonials
 * - Smooth scroll animations
 * - Mobile-responsive design
 */

export default function Home() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setSubscribed(true);
      setEmail('');
      setLoading(false);
      // Reset after 3 seconds
      setTimeout(() => setSubscribed(false), 3000);
    }, 500);
  };

  const features = [
    {
      icon: <Zap size={24} />,
      title: 'Lightning Fast',
      description: 'Experience unprecedented speed with our optimized infrastructure designed for modern workflows.',
    },
    {
      icon: <Shield size={24} />,
      title: 'Enterprise Security',
      description: 'Bank-grade encryption and compliance standards keep your data protected at all times.',
    },
    {
      icon: <Users size={24} />,
      title: 'Team Collaboration',
      description: 'Real-time collaboration features that bring teams together, no matter where they are.',
    },
    {
      icon: <BarChart3 size={24} />,
      title: 'Advanced Analytics',
      description: 'Deep insights into your workflow with comprehensive analytics and reporting tools.',
    },
    {
      icon: <Rocket size={24} />,
      title: 'Seamless Integration',
      description: 'Connect with your favorite tools and services with our extensive integration ecosystem.',
    },
    {
      icon: <Mail size={24} />,
      title: 'Smart Notifications',
      description: 'Stay informed with intelligent notifications that keep you updated without overwhelming you.',
    },
  ];

  const testimonials = [
    {
      quote: 'NOVA completely transformed how our team collaborates. The speed and intuitive interface are unmatched.',
      author: 'Sarah Chen',
      role: 'CEO, TechFlow Inc',
    },
    {
      quote: 'We saw a 40% increase in productivity after switching to NOVA. The investment paid for itself in weeks.',
      author: 'Marcus Rodriguez',
      role: 'Operations Lead, Scale Labs',
    },
    {
      quote: 'The security features give us peace of mind. NOVA is the enterprise solution we\'ve been waiting for.',
      author: 'Emily Watson',
      role: 'CTO, Secure Systems',
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Particle background */}
      <ParticleBackground />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-20 pb-10 md:pt-32">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Logo */}
          <div className="mb-8 flex justify-center">
            <Zap className="h-16 w-16 md:h-20 md:w-20 animate-float text-purple-400" aria-hidden="true" />
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-space-grotesk bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
            The Future of Work
            <br />
            <span className="text-transparent bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text">
              Is Arriving
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            NOVA is revolutionizing how teams collaborate. Be among the first to experience the shift that changes everything.
          </p>

          {/* Countdown */}
          <div className="mb-12 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <p className="text-sm uppercase tracking-widest text-slate-400 mb-6 font-semibold">
              Launching in
            </p>
            <CountdownTimer />
          </div>

          {/* Email signup */}
          <div className="max-w-md mx-auto mb-12 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-slate-800/50 border-purple-500/30 text-white placeholder:text-slate-500 focus:border-purple-500 focus:ring-purple-500/20"
                disabled={loading}
              />
              <Button
                type="submit"
                className="glow-accent bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white font-semibold px-6 whitespace-nowrap transition-all duration-300 hover:scale-105 active:scale-95"
                disabled={loading}
              >
                {loading ? 'Joining...' : 'Join Waitlist'}
              </Button>
            </form>
            {subscribed && (
              <p className="text-green-400 text-sm mt-3 animate-fade-in-up">
                ✓ Thanks for joining! Check your email for updates.
              </p>
            )}
          </div>

          {/* Social links */}
          <div className="flex justify-center gap-6 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <a
              href="https://x.com/hemjaygfx"
              target="_blank"
              rel="noreferrer noopener"
              className="text-slate-400 hover:text-purple-400 transition-colors duration-300"
              aria-label="X (Twitter)"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/hemjaygfx"
              target="_blank"
              rel="noreferrer noopener"
              className="text-slate-400 hover:text-purple-400 transition-colors duration-300"
              aria-label="LinkedIn"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
              </svg>
            </a>
            <a
              href="https://github.com/hemjaygfx"
              target="_blank"
              rel="noreferrer noopener"
              className="text-slate-400 hover:text-purple-400 transition-colors duration-300"
              aria-label="GitHub"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.603-3.369-1.343-3.369-1.343-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.544 2.914 1.19.092-.926.35-1.557.636-1.914-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.137 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 md:py-32 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-space-grotesk">
              Powerful Features
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Everything you need to transform your workflow and unlock new possibilities.
            </p>
          </div>

          {/* Feature grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-20 md:py-32 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-space-grotesk">
              Loved by Teams
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              See what industry leaders are saying about NOVA.
            </p>
          </div>

          {/* Testimonials grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-32 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-purple-900/30 to-cyan-900/30 border border-purple-500/30 rounded-3xl p-8 md:p-16 backdrop-blur-sm">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 font-space-grotesk">
              Don't Miss the Launch
            </h2>
            <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of early adopters and be part of the revolution. Limited spots available for founding members.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-slate-800/50 border-purple-500/30 text-white placeholder:text-slate-500 focus:border-purple-500 focus:ring-purple-500/20"
                disabled={loading}
              />
              <Button
                type="submit"
                className="glow-accent bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white font-semibold px-8 whitespace-nowrap transition-all duration-300 hover:scale-105 active:scale-95"
                disabled={loading}
              >
                {loading ? 'Joining...' : 'Get Early Access'}
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-purple-500/10 py-12 px-4">
        <div className="max-w-6xl mx-auto text-center text-slate-400 text-sm">
          <p>© 2026 NOVA. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}