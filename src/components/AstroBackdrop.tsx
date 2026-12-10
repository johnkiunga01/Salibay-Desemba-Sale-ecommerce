export function SalibayLogo({
  dark = false,
  compact = false,
  showTagline = true,
}: {
  dark?: boolean;
  compact?: boolean;
  showTagline?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      {/* Official Salibay Rounded Magenta Square Icon with Interlocking White & Emerald S-Mark */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 shadow-xs rounded-[9px]"
        aria-hidden="true"
      >
        <rect x="0" y="0" width="48" height="48" rx="10" fill="#EC008C" />
        {/* Upper-left White S-ribbon */}
        <path
          d="M34 12.6H17.8C14.5 12.6 13 14.3 13 16.5C13 18.7 14.5 20.4 17.8 20.4H27.4"
          stroke="#FFFFFF"
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Lower-right Salibay Emerald S-ribbon (symmetric 180deg interlock) */}
        <path
          d="M14 35.4H30.2C33.5 35.4 35 33.7 35 31.5C35 29.3 33.5 27.6 30.2 27.6H20.6"
          stroke="#16B86C"
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {!compact && (
        <span className="flex flex-col leading-none text-left">
          <span className="inline-flex items-baseline text-[21px] sm:text-[23px] font-extrabold tracking-[0.02em] leading-none">
            <span className={dark ? 'text-[#FF2EA8]' : 'text-[#EC008C]'}>SALI</span>
            <span className={dark ? 'text-[#22D37D]' : 'text-[#16B86C]'}>B</span>
            {/* Stylized geometric Salibay 'A' without horizontal bar matching official brand logotype */}
            <svg
              viewBox="0 0 18 18"
              fill="none"
              className="w-[15px] h-[15px] sm:w-[16.5px] sm:h-[16.5px] -mx-[0.5px] self-baseline translate-y-[0.5px]"
              aria-hidden="true"
            >
              <path
                d="M7.2 1.8H10.8L16.4 17.2H12.7L9.0 6.1L6.7 13.0L4.1 14.8L7.2 1.8Z"
                fill={dark ? '#22D37D' : '#16B86C'}
              />
              <path
                d="M1.6 17.2L3.5 11.8L6.0 13.5L4.8 17.2H1.6Z"
                fill={dark ? '#22D37D' : '#16B86C'}
              />
            </svg>
            <span className={dark ? 'text-[#22D37D]' : 'text-[#16B86C]'}>Y</span>
          </span>
          {showTagline && (
            <span
              className={`text-[8.5px] sm:text-[9px] font-semibold tracking-[0.14em] uppercase mt-1 ${
                dark ? 'text-slate-300' : 'text-[#1E293B]'
              }`}
            >
              Your Gateway to Global Stores
            </span>
          )}
        </span>
      )}
    </span>
  );
}

export function AstroBackdrop() {
  return null;
}

export function BrandUnderscoreLogo({ dark = false }: { dark?: boolean }) {
  return <SalibayLogo dark={dark} />;
}
