export default function FemaleCharacter(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 200 300" width="200" height="300" xmlns="http://www.w3.org/2000/svg" {...props}>
            <defs>
                <linearGradient id="skin-gradient-female-light" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fdece2" />
                    <stop offset="100%" stopColor="#fadbc5" />
                </linearGradient>
                <linearGradient id="dress-gradient-female" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="hsl(var(--primary))" />
                    <stop offset="100%" stopColor="hsl(var(--accent))" />
                </linearGradient>
                <filter id="shadow-female" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
                    <feOffset dx="2" dy="4" />
                    <feMerge>
                        <feMergeNode />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            
            <g style={{ filter: 'url(#shadow-female)' }}>
                {/* Legs */}
                <rect x="80" y="230" width="18" height="60" fill="url(#skin-gradient-female-light)" />
                <rect x="102" y="230" width="18" height="60" fill="url(#skin-gradient-female-light)" />

                {/* Feet */}
                <ellipse cx="89" cy="290" rx="12" ry="6" fill="#6A4480" />
                <ellipse cx="111" cy="290" rx="12" ry="6" fill="#6A4480" />

                {/* Body (Dress) */}
                <path d="M 80 105 L 120 105 L 135 230 L 65 230 Z" fill="url(#dress-gradient-female)" />
                
                {/* Arms */}
                <path d="M 80 115 C 65 130, 60 160, 70 180 L 75 178 C 70 155, 75 130, 82 118 Z" fill="url(#skin-gradient-female-light)" />
                <path d="M 120 115 C 135 130, 140 160, 130 180 L 125 178 C 130 155, 125 130, 118 118 Z" fill="url(#skin-gradient-female-light)" />

                {/* Neck */}
                <rect x="94" y="100" width="12" height="10" fill="url(#skin-gradient-female-light)" />

                {/* Head */}
                <circle cx="100" cy="70" r="35" fill="url(#skin-gradient-female-light)" />

                {/* Hair */}
                <path d="M 65,85 C 60,30 140,30 135,85 C 135,95 125,105 100,105 C 75,105 65,95 65,85 Z" fill="#4A2E20" />
                <path d="M 100,25 A 35 35 0 0 0 65 60 A 10 10 0 0 1 63 58 A 40 40 0 0 1 100 20 A 40 40 0 0 1 137 58 A 10 10 0 0 1 135 60 A 35 35 0 0 0 100 25 Z" fill="#4A2E20" />
                
                {/* Eyes */}
                <circle cx="88" cy="73" r="4" fill="white" />
                <circle cx="112" cy="73" r="4" fill="white" />
                <circle cx="89" cy="73" r="2" fill="#5C3D30" />
                <circle cx="111" cy="73" r="2" fill="#5C3D30" />

                {/* Eyebrows */}
                <path d="M 84 65 Q 88 63 92 65" stroke="#5C3D30" fill="none" strokeWidth="1.5" />
                <path d="M 108 65 Q 112 63 116 65" stroke="#5C3D30" fill="none" strokeWidth="1.5" />
                
                {/* Mouth */}
                <path d="M 98 86 Q 100 89 102 86" stroke="#C47E6A" fill="none" strokeWidth="2" strokeLinecap="round" />
            </g>
        </svg>
    );
}