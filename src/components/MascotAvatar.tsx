import React from 'react';
import type { AccessoryId, MascotId } from '../types/curriculum';

interface MascotAvatarProps {
  mascotId: MascotId;
  equippedAccessories: AccessoryId[];
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const MascotAvatar: React.FC<MascotAvatarProps> = ({
  mascotId,
  equippedAccessories,
  size = 'md',
  className = '',
}) => {
  const has = (id: AccessoryId) => equippedAccessories.includes(id);

  const dims =
    size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-28 w-28' : 'h-16 w-16';

  const bgFill =
    mascotId === 'astro-owl'
      ? '#E0E7FF'
      : mascotId === 'robo-pup'
      ? '#E0F2FE'
      : mascotId === 'rocket-dino'
      ? '#D1FAE5'
      : '#FEF3C7';

  return (
    <svg
      viewBox="0 0 120 120"
      className={`${dims} shrink-0 select-none ${className}`}
      role="img"
      aria-label={`${mascotId} avatar`}
    >
      <circle cx="60" cy="60" r="56" fill={bgFill} stroke="#CBD5E1" strokeWidth="3" />

      {/* Gold Cape (behind body) */}
      {has('gold-cape') && (
        <path
          d="M28 74 Q60 112 92 74 L98 106 Q60 116 22 106 Z"
          fill="#F59E0B"
          stroke="#B45309"
          strokeWidth="2.5"
        />
      )}

      {/* Companion Body & Head */}
      {mascotId === 'astro-owl' && (
        <g>
          {/* Ears */}
          <polygon points="34,34 44,44 30,48" fill="#78350F" />
          <polygon points="86,34 76,44 90,48" fill="#78350F" />
          {/* Body */}
          <ellipse cx="60" cy="70" rx="28" ry="30" fill="#92400E" />
          <ellipse cx="60" cy="76" rx="18" ry="20" fill="#FEF3C7" />
          {/* Face Mask */}
          <circle cx="48" cy="54" r="12" fill="#FFFBEB" />
          <circle cx="72" cy="54" r="12" fill="#FFFBEB" />
          {/* Eyes */}
          <circle cx="48" cy="54" r="5" fill="#0F172A" />
          <circle cx="72" cy="54" r="5" fill="#0F172A" />
          <circle cx="49.5" cy="52" r="1.8" fill="#FFFFFF" />
          <circle cx="73.5" cy="52" r="1.8" fill="#FFFFFF" />
          {/* Beak */}
          <polygon points="56,60 64,60 60,68" fill="#F59E0B" />
        </g>
      )}

      {mascotId === 'robo-pup' && (
        <g>
          {/* Antenna */}
          <line x1="60" y1="22" x2="60" y2="33" stroke="#475569" strokeWidth="3.5" />
          <circle cx="60" cy="20" r="4.5" fill="#38BDF8" />
          {/* Floppy Robo Ears */}
          <rect x="24" y="46" width="12" height="28" rx="6" fill="#0284C7" />
          <rect x="84" y="46" width="12" height="28" rx="6" fill="#0284C7" />
          {/* Head & Body */}
          <rect x="34" y="34" width="52" height="44" rx="14" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
          <rect x="40" y="76" width="40" height="24" rx="10" fill="#64748B" />
          {/* Screen Face */}
          <rect x="41" y="43" width="38" height="22" rx="7" fill="#0F172A" />
          <circle cx="51" cy="54" r="4" fill="#38BDF8" />
          <circle cx="69" cy="54" r="4" fill="#38BDF8" />
          <path d="M55 69 Q60 73 65 69" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {mascotId === 'rocket-dino' && (
        <g>
          {/* Spikes */}
          <polygon points="55,22 62,32 48,32" fill="#F97316" />
          <polygon points="36,34 45,42 33,44" fill="#F97316" />
          {/* Dino Body & Head */}
          <ellipse cx="60" cy="76" rx="26" ry="24" fill="#10B981" />
          <ellipse cx="60" cy="80" rx="15" ry="15" fill="#A7F3D0" />
          <circle cx="60" cy="52" r="24" fill="#059669" />
          {/* Eyes */}
          <circle cx="50" cy="49" r="5" fill="#FFFFFF" />
          <circle cx="70" cy="49" r="5" fill="#FFFFFF" />
          <circle cx="51" cy="49" r="2.7" fill="#0F172A" />
          <circle cx="71" cy="49" r="2.7" fill="#0F172A" />
          {/* Smile */}
          <path d="M50 61 Q60 68 70 61" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {mascotId === 'space-fox' && (
        <g>
          {/* Fox Ears */}
          <polygon points="32,26 48,40 30,50" fill="#EA580C" />
          <polygon points="88,26 72,40 90,50" fill="#EA580C" />
          <polygon points="35,32 44,41 34,46" fill="#FED7AA" />
          <polygon points="85,32 76,41 86,46" fill="#FED7AA" />
          {/* Body */}
          <ellipse cx="60" cy="79" rx="24" ry="21" fill="#EA580C" />
          <ellipse cx="60" cy="83" rx="13" ry="14" fill="#FFF7ED" />
          {/* Head */}
          <ellipse cx="60" cy="54" rx="26" ry="21" fill="#F97316" />
          <path d="M35 56 Q60 72 85 56 Q72 74 60 74 Q48 74 35 56 Z" fill="#FFF7ED" />
          {/* Eyes & Nose */}
          <circle cx="49" cy="52" r="4.2" fill="#0F172A" />
          <circle cx="71" cy="52" r="4.2" fill="#0F172A" />
          <circle cx="60" cy="61" r="3.5" fill="#0F172A" />
        </g>
      )}

      {/* Cool Sunglasses */}
      {has('cool-shades') && (
        <g>
          <rect x="38" y="47" width="19" height="12" rx="4" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1.5" />
          <rect x="63" y="47" width="19" height="12" rx="4" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1.5" />
          <line x1="57" y1="52" x2="63" y2="52" stroke="#0F172A" strokeWidth="2.5" />
        </g>
      )}

      {/* Head Accessories */}
      {has('wizard-hat') && (
        <g>
          <polygon points="60,8 40,36 80,36" fill="#4338CA" stroke="#312E81" strokeWidth="2" />
          <ellipse cx="60" cy="36" rx="28" ry="5.5" fill="#4F46E5" stroke="#312E81" strokeWidth="2" />
          <polygon points="60,18 62,23 67,23 63,26 64,31 60,28 56,31 57,26 53,23 58,23" fill="#FBBF24" />
        </g>
      )}

      {has('royal-crown') && (
        <g>
          <polygon
            points="40,36 42,19 52,27 60,15 68,27 78,19 80,36"
            fill="#FBBF24"
            stroke="#B45309"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="27" r="2.8" fill="#E11D48" />
        </g>
      )}

      {has('space-helmet') && (
        <g>
          <circle
            cx="60"
            cy="54"
            r="35"
            fill="rgba(186, 230, 253, 0.25)"
            stroke="#0284C7"
            strokeWidth="3.5"
          />
          <path
            d="M36 40 Q46 28 62 28"
            fill="none"
            stroke="rgba(255,255,255,0.8)"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Star Badge on chest */}
      {has('star-badge') && (
        <g>
          <circle cx="60" cy="86" r="9" fill="#1E293B" stroke="#FBBF24" strokeWidth="2" />
          <polygon
            points="60,80 62,84.5 67,85 63.3,88.2 64.3,93 60,90.5 55.7,93 56.7,88.2 53,85 58,84.5"
            fill="#FBBF24"
          />
        </g>
      )}
    </svg>
  );
};
