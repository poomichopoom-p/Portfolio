interface SkillBadgeProps {
  label: string;
}

export default function SkillBadge({ label }: SkillBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 hover:bg-purple-500/10 hover:border-purple-500/30 hover:text-purple-300 transition-all duration-300 cursor-default">
      <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
      {label}
    </span>
  );
}
