import { ShieldCheck, Code2, Sparkles } from 'lucide-react';
import type { WorldId } from '../../types';

interface RoleIconProps {
  worldId: WorldId;
  size?: number;
  className?: string;
}

export function RoleIcon({ worldId, size = 20, className = '' }: RoleIconProps) {
  switch (worldId) {
    case 'software-tester':
      return <ShieldCheck size={size} className={className} />;
    case 'laravel-developer':
      return <Code2 size={size} className={className} />;
    case 'data-scientist':
      return <Sparkles size={size} className={className} />;
  }
}
