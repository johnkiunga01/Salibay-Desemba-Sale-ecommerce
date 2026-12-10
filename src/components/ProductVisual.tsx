import { useState } from 'react';
import { Package } from 'lucide-react';
import type { ProductVisualKind } from '../types/marketplace';

interface ProductVisualProps {
  imageUrl?: string;
  visualKind: ProductVisualKind;
  title: string;
  className?: string;
}

export function ProductVisual({ imageUrl, visualKind, title, className = '' }: ProductVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (imageUrl && !imgError) {
    return (
      <img
        src={imageUrl}
        alt={title}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`w-full h-full flex items-center justify-center bg-[#F0F2F5] p-6 ${className}`}
      role="img"
      aria-label={title}
    >
      <StudioVectorIllustration kind={visualKind} />
    </div>
  );
}

function StudioVectorIllustration({ kind }: { kind: ProductVisualKind }) {
  switch (kind) {
    case 'drill':
      return (
        <svg viewBox="0 0 180 135" className="w-full h-full max-w-[160px]" fill="none" aria-hidden="true">
          <ellipse cx="90" cy="116" rx="54" ry="8" fill="#CBD5E1" opacity="0.45" />
          <rect x="46" y="42" width="76" height="32" rx="8" fill="#0F172A" />
          <rect x="52" y="47" width="38" height="22" rx="4" fill="#16B86C" />
          <rect x="122" y="48" width="22" height="20" rx="3" fill="#475569" />
          <rect x="144" y="55" width="24" height="6" rx="2" fill="#94A3B8" />
          <path d="M68 74 L78 106 L96 106 L88 74 Z" fill="#1E293B" />
          <rect x="64" y="102" width="44" height="14" rx="4" fill="#EC008C" />
          <circle cx="84" cy="58" r="4" fill="#F8FAFC" opacity="0.85" />
        </svg>
      );
    case 'stroller':
      return (
        <svg viewBox="0 0 180 135" className="w-full h-full max-w-[160px]" fill="none" aria-hidden="true">
          <ellipse cx="90" cy="118" rx="58" ry="7" fill="#CBD5E1" opacity="0.45" />
          <path d="M46 34 L62 84 L124 84 L132 54" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M64 56 C64 36, 98 30, 120 52 L114 78 L66 78 Z" fill="#047857" />
          <path d="M84 36 C100 32, 114 40, 120 52 L84 52 Z" fill="#064E3B" />
          <circle cx="62" cy="106" r="11" stroke="#0F172A" strokeWidth="4" fill="#F8FAFC" />
          <circle cx="122" cy="106" r="11" stroke="#0F172A" strokeWidth="4" fill="#F8FAFC" />
          <circle cx="62" cy="106" r="3" fill="#EC008C" />
          <circle cx="122" cy="106" r="3" fill="#EC008C" />
        </svg>
      );
    case 'airfryer':
      return (
        <svg viewBox="0 0 180 135" className="w-full h-full max-w-[160px]" fill="none" aria-hidden="true">
          <ellipse cx="90" cy="116" rx="52" ry="8" fill="#CBD5E1" opacity="0.45" />
          <rect x="52" y="24" width="76" height="88" rx="16" fill="#0F172A" />
          <rect x="64" y="34" width="52" height="16" rx="5" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
          <text x="90" y="45" textAnchor="middle" fill="#34D399" fontSize="9" fontFamily="monospace" fontWeight="600">200°C</text>
          <rect x="58" y="64" width="64" height="42" rx="8" fill="#1E293B" />
          <rect x="84" y="76" width="12" height="22" rx="4" fill="#94A3B8" />
          <rect x="76" y="72" width="28" height="7" rx="3" fill="#E2E8F0" />
        </svg>
      );
    case 'watch':
      return (
        <svg viewBox="0 0 180 135" className="w-full h-full max-w-[160px]" fill="none" aria-hidden="true">
          <ellipse cx="90" cy="118" rx="42" ry="7" fill="#CBD5E1" opacity="0.45" />
          <rect x="74" y="14" width="32" height="24" rx="5" fill="#334155" />
          <rect x="74" y="96" width="32" height="24" rx="5" fill="#334155" />
          <rect x="62" y="34" width="56" height="66" rx="14" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
          <rect x="67" y="39" width="46" height="56" rx="10" fill="#0F172A" />
          <circle cx="90" cy="67" r="16" stroke="#16B86C" strokeWidth="3.5" />
          <path d="M90 56 V67 L97 72" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="118" y="52" width="5" height="12" rx="2" fill="#EC008C" />
        </svg>
      );
    case 'tote':
      return (
        <svg viewBox="0 0 180 135" className="w-full h-full max-w-[160px]" fill="none" aria-hidden="true">
          <ellipse cx="90" cy="116" rx="54" ry="8" fill="#CBD5E1" opacity="0.45" />
          <path d="M70 46 C70 24, 110 24, 110 46" stroke="#7C2D12" strokeWidth="5" strokeLinecap="round" />
          <path d="M48 46 L132 46 L124 110 C123 113, 120 115, 117 115 L63 115 C60 115, 57 113, 56 110 Z" fill="#9A3412" />
          <path d="M53 56 L127 56" stroke="#FDBA74" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.65" />
          <rect x="82" y="70" width="16" height="10" rx="2" fill="#FDE68A" />
        </svg>
      );
    default:
      return <Package className="w-12 h-12 text-slate-400" />;
  }
}
