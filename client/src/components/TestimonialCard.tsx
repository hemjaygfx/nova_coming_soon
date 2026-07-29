
import { Star } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  index?: number;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function TestimonialCard({
  quote,
  author,
  role,
  index = 0,
}: TestimonialCardProps) {
  return (
    <div
      className="animate-fade-in-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-purple-500/20 rounded-2xl p-6 md:p-8 backdrop-blur-sm hover:border-purple-500/40 transition-all duration-300 h-full">
        {/* Star rating */}
        <div className="flex gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={16}
              className="fill-purple-400 text-purple-400"
            />
          ))}
        </div>

        {/* Quote */}
        <p className="text-slate-200 mb-6 leading-relaxed text-sm md:text-base">
          "{quote}"
        </p>

        {/* Author info */}
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full border border-purple-500/30 bg-purple-500/20 flex items-center justify-center text-xs font-semibold text-purple-200"
            aria-hidden="true"
          >
            {getInitials(author)}
          </div>
          <div>
            <p className="font-semibold text-white text-sm">{author}</p>
            <p className="text-xs text-slate-400">{role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}