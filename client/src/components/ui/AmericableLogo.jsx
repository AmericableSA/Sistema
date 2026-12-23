import React from 'react';

/**
 * Logo vectorial oficial de AMERI-CABLE
 * - variant: 'dark' (texto blanco, óvalo azul #3b82f6) | 'light' (texto negro, óvalo #0044cc)
 * - compact: true (versión compacta AC para sidebar colapsado) | false (logo completo)
 */
const AmericableLogo = ({ variant = 'dark', compact = false, height = 38, style = {} }) => {
    const isLight = variant === 'light';
    const ovalStroke = isLight ? '#0044cc' : '#3b82f6';
    const ovalAccent = isLight ? '#1d4ed8' : '#60a5fa';
    const textColor = isLight ? '#000000' : '#ffffff';

    if (compact) {
        return (
            <svg
                viewBox="0 0 48 48"
                height={height}
                width={height}
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ display: 'block', flexShrink: 0, ...style }}
                aria-label="Ameri-Cable"
            >
                <ellipse
                    cx="24"
                    cy="24"
                    rx="19"
                    ry="11"
                    transform="rotate(-24 24 24)"
                    stroke={ovalStroke}
                    strokeWidth="3.2"
                />
                <text
                    x="24"
                    y="28.5"
                    textAnchor="middle"
                    fill={textColor}
                    fontFamily="Georgia, 'Times New Roman', serif"
                    fontWeight="900"
                    fontStyle="italic"
                    fontSize="14"
                    letterSpacing="-0.5"
                >
                    AC
                </text>
            </svg>
        );
    }

    return (
        <svg
            viewBox="0 0 240 62"
            height={height}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ display: 'block', width: 'auto', flexShrink: 0, ...style }}
            aria-label="AMERI-CABLE"
        >
            {/* Óvalo azul inclinado */}
            <ellipse
                cx="120"
                cy="31"
                rx="102"
                ry="20"
                transform="rotate(-8 120 31)"
                stroke={ovalStroke}
                strokeWidth="4.2"
            />
            <ellipse
                cx="120"
                cy="31"
                rx="96"
                ry="16.5"
                transform="rotate(-8 120 31)"
                stroke={ovalAccent}
                strokeWidth="1.1"
                strokeOpacity="0.45"
            />
            {/* Texto AMERI-CABLE en serif negrita cursiva */}
            <text
                x="120"
                y="38.5"
                textAnchor="middle"
                fill={textColor}
                fontFamily="Georgia, 'Times New Roman', serif"
                fontWeight="900"
                fontStyle="italic"
                fontSize="24"
                letterSpacing="0.8"
            >
                AMERI-CABLE
            </text>
        </svg>
    );
};

export default AmericableLogo;
