export default function FemaleCharacter(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 200 300" width="200" height="300" xmlns="http://www.w3.org/2000/svg" {...props}>
            {/* Skin tone */}
            <defs>
                <linearGradient id="skin-gradient-female" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fde3c8" />
                <stop offset="100%" stopColor="#e5c3a3" />
                </linearGradient>
            </defs>

            {/* Head */}
            <circle cx="100" cy="70" r="35" fill="url(#skin-gradient-female)" />

            {/* Hair */}
            <path d="M 60 40 Q 100 10 140 40 L 145 90 C 140 100, 60 100, 55 90 Z" fill="#4a3b2b" />
            <path d="M 60 40 C 40 60, 45 100, 65 110 L 100 100 L 70 70 Z" fill="#3d2c1c" />
            <path d="M 140 40 C 160 60, 155 100, 135 110 L 100 100 L 130 70 Z" fill="#3d2c1c" />
            <circle cx="100" cy="35" r="15" fill="#4a3b2b" />

            {/* Eyes */}
            <circle cx="85" cy="70" r="5" fill="white" />
            <circle cx="115" cy="70" r="5" fill="white" />
            <circle cx="87" cy="70" r="2.5" fill="#4a3b2b" />
            <circle cx="113" cy="70" r="2.5" fill="#4a3b2b" />

            {/* Eyebrows */}
            <path d="M 80 60 Q 85 57 90 60" stroke="#4a3b2b" fill="none" strokeWidth="2" />
            <path d="M 110 60 Q 115 57 120 60" stroke="#4a3b2b" fill="none" strokeWidth="2" />
            
            {/* Mouth */}
            <path d="M 95 85 Q 100 90 105 85" stroke="#c27e7e" fill="none" strokeWidth="2" strokeLinecap="round" />

            {/* Body */}
            <path d="M 80 110 L 120 110 L 130 220 L 70 220 Z" fill="#5a9bd5" />
            
            {/* Arms */}
            <path d="M 80 110 C 60 130, 50 170, 60 190 L 65 190 C 65 160, 75 130, 80 115 Z" fill="url(#skin-gradient-female)" />
            <path d="M 120 110 C 140 130, 150 170, 140 190 L 135 190 C 135 160, 125 130, 120 115 Z" fill="url(#skin-gradient-female)" />

            {/* Legs */}
            <rect x="75" y="220" width="20" height="70" fill="#3c3c3c" />
            <rect x="105" y="220" width="20" height="70" fill="#3c3c3c" />

            {/* Feet */}
            <ellipse cx="85" cy="290" rx="15" ry="7" fill="#333333" />
            <ellipse cx="115" cy="290" rx="15" ry="7" fill="#333333" />
        </svg>
    );
}
