export default function MaleCharacter(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 200 300" width="200" height="300" xmlns="http://www.w3.org/2000/svg" {...props}>
            {/* Skin tone */}
            <defs>
                <linearGradient id="skin-gradient-male" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#efcfa9" />
                <stop offset="100%" stopColor="#d2ae89" />
                </linearGradient>
            </defs>

            {/* Head */}
            <circle cx="100" cy="70" r="35" fill="url(#skin-gradient-male)" />
            
            {/* Hair */}
            <path d="M 65 40 Q 100 25 135 40 L 130 55 L 70 55 Z" fill="#3d2c1c" />

            {/* Eyes */}
            <circle cx="85" cy="70" r="4" fill="white" />
            <circle cx="115" cy="70" r="4" fill="white" />
            <circle cx="86" cy="70" r="2" fill="#3d2c1c" />
            <circle cx="114" cy="70" r="2" fill="#3d2c1c" />
            
            {/* Eyebrows */}
            <path d="M 80 60 Q 85 58 90 60" stroke="#3d2c1c" fill="none" strokeWidth="2.5" />
            <path d="M 110 60 Q 115 58 120 60" stroke="#3d2c1c" fill="none" strokeWidth="2.5" />

            {/* Mouth */}
            <path d="M 90 85 Q 100 92 110 85" stroke="#3d2c1c" fill="none" strokeWidth="2" strokeLinecap="round" />

            {/* Body */}
            <path d="M 75 110 L 125 110 L 130 220 L 70 220 Z" fill="#3b5998" />
            
            {/* Arms */}
            <path d="M 75 110 C 55 130, 45 170, 55 190 L 60 190 C 60 160, 70 130, 75 115 Z" fill="url(#skin-gradient-male)" />
            <path d="M 125 110 C 145 130, 155 170, 145 190 L 140 190 C 140 160, 130 130, 125 115 Z" fill="url(#skin-gradient-male)" />
            
            {/* Legs */}
            <rect x="75" y="220" width="20" height="70" fill="#222222" />
            <rect x="105" y="220" width="20" height="70" fill="#222222" />

            {/* Feet */}
            <ellipse cx="85" cy="290" rx="15" ry="7" fill="#444444" />
            <ellipse cx="115" cy="290" rx="15" ry="7" fill="#444444" />
        </svg>
    );
}
