import { ReactNode } from 'react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  index?: number;
}

export default function FeatureCard({ icon, title, description, index = 0 }: FeatureCardProps) {
  return (
    <div
      className="group relative animate-fade-in-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Gradient background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />

      {/* Card container */}
      <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-purple-500/20 rounded-2xl p-6 md:p-8 backdrop-blur-sm transition-all duration-300 group-hover:border-purple-500/50 group-hover:shadow-lg group-hover:shadow-purple-500/10 group-hover:-translate-y-1">
        {/* Icon container */}
        <div className="mb-4 inline-flex p-3 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-xl group-hover:from-purple-500/30 group-hover:to-cyan-500/30 transition-colors duration-300">
          <div className="text-2xl md:text-3xl text-purple-400">{icon}</div>
        </div>

        {/* Title */}
        <h3 className="text-lg md:text-xl font-bold text-white mb-2 font-space-grotesk">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm md:text-base text-slate-300 leading-relaxed">
          {description}
        </p>

        {/* Accent line */}
        <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full w-0 group-hover:w-full transition-all duration-300" />
      </div>
    </div>
  );
}
