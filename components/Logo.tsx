export default function Logo({
    size = 120,
  }: {
    size?: number;
  }) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient
            id="arGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
  
        {/* Hexagon */}
        <path
          d="M60 8
             L98 30
             L98 90
             L60 112
             L22 90
             L22 30
             Z"
          stroke="url(#arGradient)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
  
        {/* AI circuit lines */}
        <line
          x1="2"
          y1="42"
          x2="22"
          y2="42"
          stroke="url(#arGradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
  
        <line
          x1="6"
          y1="60"
          x2="22"
          y2="60"
          stroke="url(#arGradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
  
        <line
          x1="2"
          y1="78"
          x2="22"
          y2="78"
          stroke="url(#arGradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
  
        <circle cx="2" cy="42" r="2.5" fill="#22d3ee" />
        <circle cx="6" cy="60" r="2.5" fill="#6366f1" />
        <circle cx="2" cy="78" r="2.5" fill="#a855f7" />
  
        {/* Letter A */}
        <path
          d="M38 82
             L52 40
             L66 82"
          stroke="url(#arGradient)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
  
        <line
          x1="45"
          y1="66"
          x2="59"
          y2="66"
          stroke="url(#arGradient)"
          strokeWidth="6"
          strokeLinecap="round"
        />
  
        {/* Letter R */}
        <path
          d="M72 40
             V82"
          stroke="url(#arGradient)"
          strokeWidth="6"
          strokeLinecap="round"
        />
  
        <path
          d="M72 40
             H86
             C94 40 96 46 96 52
             C96 58 94 64 86 64
             H72"
          stroke="url(#arGradient)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
  
        <path
          d="M82 64
             L98 82"
          stroke="url(#arGradient)"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
    );
  }