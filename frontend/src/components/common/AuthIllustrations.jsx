/**
 * Custom vector educational illustrations matching the soft-blue reference aesthetic
 * for Screen 1 (Login) and Screen 2 (Registration).
 */

export function LoginIllustration() {
  return (
    <svg
      viewBox="0 0 360 270"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full max-w-[330px] drop-shadow-sm"
      role="img"
      aria-label="Student planning future with laptop and academic icons"
    >
      {/* Soft pastel circular backdrop */}
      <circle cx="180" cy="142" r="108" fill="#DCEAFE" />
      <circle cx="180" cy="142" r="84" fill="#EFF6FF" />

      {/* Floating graduation cap (top-left) */}
      <g transform="translate(56 42)">
        <rect x="0" y="0" width="44" height="44" rx="12" fill="#FFFFFF" stroke="#BFDBFE" />
        <path d="M22 13L10 19L22 25L34 19L22 13Z" fill="#1D63ED" />
        <path d="M15 22V28C15 29.8 18.1 31.5 22 31.5C25.9 31.5 29 29.8 29 28V22" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" />
        <path d="M32 20.5V28" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Floating book badge (top-right) */}
      <g transform="translate(262 50)">
        <rect x="0" y="0" width="42" height="42" rx="12" fill="#FFFFFF" stroke="#BFDBFE" />
        <path d="M12 14C15 12.5 19 13 21 15V29C19 27.5 15 27 12 28V14Z" fill="#60A5FA" />
        <path d="M30 14C27 12.5 23 13 21 15V29C23 27.5 27 27 30 28V14Z" fill="#2563EB" />
      </g>

      {/* Floating target / goal badge (bottom-right) */}
      <g transform="translate(274 168)">
        <circle cx="20" cy="20" r="19" fill="#FFFFFF" stroke="#BFDBFE" />
        <circle cx="20" cy="20" r="12" fill="#DBEAFE" />
        <circle cx="20" cy="20" r="6" fill="#2563EB" />
        <circle cx="20" cy="20" r="2.2" fill="#FFFFFF" />
      </g>

      {/* Student torso in blue hoodie */}
      <path
        d="M122 228C122 192 146 172 180 172C214 172 238 192 238 228H122Z"
        fill="#2563EB"
      />
      {/* Hoodie collar */}
      <path
        d="M156 175C163 188 197 188 204 175"
        stroke="#1E40AF"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Neck & head */}
      <rect x="171" y="148" width="18" height="26" rx="8" fill="#F6C39E" />
      <circle cx="180" cy="126" r="30" fill="#F8CCB0" />
      {/* Hair */}
      <path
        d="M150 124C150 103 164 90 182 90C201 90 211 105 210 124C202 114 190 112 178 113C166 114 157 118 150 124Z"
        fill="#1E293B"
      />
      {/* Eyes & smile */}
      <circle cx="170" cy="126" r="2.5" fill="#1E293B" />
      <circle cx="190" cy="126" r="2.5" fill="#1E293B" />
      <path
        d="M174 137C177.5 140.5 182.5 140.5 186 137"
        stroke="#9A3412"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Laptop in front */}
      <rect x="128" y="186" width="104" height="60" rx="8" fill="#0F1F40" />
      <rect x="134" y="192" width="92" height="48" rx="5" fill="#EFF6FF" />
      <circle cx="180" cy="216" r="6" fill="#93C5FD" />
      <rect x="114" y="246" width="132" height="8" rx="4" fill="#CBD5E1" />
    </svg>
  )
}

export function RegisterIllustration() {
  return (
    <svg
      viewBox="0 0 360 270"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full max-w-[330px] drop-shadow-sm"
      role="img"
      aria-label="Student with backpack and notebook joining Study Career Guide"
    >
      {/* Soft pastel backdrop */}
      <circle cx="180" cy="142" r="108" fill="#DCEAFE" />
      <circle cx="180" cy="142" r="84" fill="#EFF6FF" />

      {/* Floating diploma / badge */}
      <g transform="translate(64 46)">
        <rect x="0" y="0" width="42" height="42" rx="12" fill="#FFFFFF" stroke="#BFDBFE" />
        <path d="M13 15H29M13 21H25M13 27H21" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Floating star / lightbulb */}
      <g transform="translate(262 56)">
        <circle cx="20" cy="20" r="19" fill="#FFFFFF" stroke="#BFDBFE" />
        <path
          d="M20 10L22.8 16.2L29.5 17L24.5 21.6L25.9 28.2L20 24.8L14.1 28.2L15.5 21.6L10.5 17L17.2 16.2L20 10Z"
          fill="#F59E0B"
        />
      </g>

      {/* Backpack behind shoulders */}
      <rect x="134" y="160" width="92" height="72" rx="22" fill="#1E3A8A" />

      {/* Student torso */}
      <path
        d="M126 242C126 200 148 178 180 178C212 178 234 200 234 242H126Z"
        fill="#3B82F6"
      />
      {/* Backpack straps */}
      <rect x="148" y="180" width="10" height="58" rx="5" fill="#1D4ED8" />
      <rect x="202" y="180" width="10" height="58" rx="5" fill="#1D4ED8" />

      {/* Hair back */}
      <path
        d="M142 126C142 96 160 80 180 80C200 80 218 96 218 126V164C218 170 212 174 206 174H154C148 174 142 170 142 164V126Z"
        fill="#1E293B"
      />

      {/* Neck & Face */}
      <rect x="171" y="148" width="18" height="28" rx="8" fill="#F6C39E" />
      <circle cx="180" cy="124" r="28" fill="#F8CCB0" />
      {/* Front hair */}
      <path
        d="M152 120C156 102 168 95 182 95C196 95 205 104 208 118C196 112 172 110 152 120Z"
        fill="#1E293B"
      />
      {/* Eyes & smile */}
      <circle cx="170" cy="125" r="2.4" fill="#1E293B" />
      <circle cx="190" cy="125" r="2.4" fill="#1E293B" />
      <path
        d="M174 136C177.5 139.5 182.5 139.5 186 136"
        stroke="#9A3412"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Notebook held in hands */}
      <rect x="148" y="198" width="64" height="46" rx="6" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="2" />
      <rect x="158" y="210" width="44" height="5" rx="2.5" fill="#93C5FD" />
      <rect x="158" y="221" width="32" height="5" rx="2.5" fill="#BFDBFE" />
    </svg>
  )
}
