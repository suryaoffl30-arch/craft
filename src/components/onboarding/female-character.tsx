export default function FemaleCharacter(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 200 300" width="200" height="300" xmlns="http://www.w3.org/2000/svg" {...props}>
            <defs>
                <linearGradient id="skin-gradient-female" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F4D3C2" />
                    <stop offset="100%" stopColor="#E6B4A3" />
                </linearGradient>
                <linearGradient id="dress-gradient-female" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#8856a2" />
                    <stop offset="100%" stopColor="#6A4480" />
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
                {/* Body (Dress) */}
                <path d="M 80 105 L 120 105 L 135 230 L 65 230 Z" fill="url(#dress-gradient-female)" />

                {/* Head */}
                <circle cx="100" cy="70" r="35" fill="url(#skin-gradient-female)" />
                
                {/* Hair */}
                <path d="M 62 45 Q 100 25 138 45 L 140 80 C 120 95, 80 95, 60 80 Z" fill="#4A2E20" />
                <circle cx="100" cy="40" r="28" fill="#4A2E20"/>
                
                {/* Eyes */}
                <circle cx="88" cy="73" r="4" fill="white" />
                <circle cx="112" cy="73" r="4" fill="white" />
                <circle cx="89" cy="73" r="2" fill="#5C3D30" />
                <circle cx="111" cy="73" r="2" fill="#5C3D30" />
                <path d="M 84 65 Q 88 63 92 65" stroke="#5C3D30" fill="none" strokeWidth="1.5" />
                <path d="M 108 65 Q 112 63 116 65" stroke="#5C3D30" fill="none" strokeWidth="1.5" />

                {/* Mouth */}
                <path d="M 98 86 Q 100 89 102 86" stroke="#C47E6A" fill="none" strokeWidth="2" strokeLinecap="round" />
                
                {/* Neck */}
                <rect x="94" y="100" width="12" height="10" fill="url(#skin-gradient-female)" />
                
                {/* Arms */}
                <path d="M 80 115 C 65 130, 60 160, 70 180 L 75 178 C 70 155, 75 130, 82 118 Z" fill="url(#skin-gradient-female)" />
                <path d="M 120 115 C 135 130, 140 160, 130 180 L 125 178 C 130 155, 125 130, 118 118 Z" fill="url(#skin-gradient-female)" />

                {/* Legs */}
                <rect x="80" y="230" width="18" height="60" fill="url(#skin-gradient-female)" />
                <rect x="102" y="230" width="18" height="60" fill="url(#skin-gradient-female)" />

                {/* Feet */}
                <ellipse cx="89" cy="290" rx="12" ry="6" fill="#78448C" />
                <ellipse cx="111" cy="290" rx="12" ry="6" fill="#78448C" />
            </g>
        </svg>
    );
}