import React, { ReactNode, useMemo } from 'react';

interface SvgButtonProps {
    children?: ReactNode;
    className?: string;
    onClick?: () => void;
    borderColor?: string;
}

const SvgButton: React.FC<SvgButtonProps> = ({ children, className, onClick, borderColor }) => {
    const style = useMemo(() => (`.st0 {
        fill: none;
        stroke: ${borderColor};
        stroke-miterlimit: 10;
        stroke-width: 4px;
    }`), [borderColor])
    return (
        <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: "12%", top: "24%" }}>
                {children}
            </div>
            <svg
                id="Layer_1"
                xmlns="http://www.w3.org/2000/svg"
                version="1.1"
                viewBox="0 0 670 90.64"
                className={className}
                onClick={onClick}
            >
                <style>
                    {style
                    }
                </style>
                <path
                    className="st0"
                    d="M358,81.8H22.11c0-5.52-4.48-10-10-10V18.84c5.52,0,10-4.48,10-10h335.89c0,5.52,4.48,10,10,10v52.96c-5.52,0-10,4.48-10,10Z"
                />
                {/* <foreignObject x="0" y="0" width="100%" height="100%" >
                <div
                    style={{
                        fontSize: '2rem',
                        background: 'transparent',
                        pointerEvents: 'none'
                    }}
                    xmlns="http://www.w3.org/1999/xhtml"
                >
                    {children}
                </div>
            </foreignObject> */}
            </svg>
        </div>
    );
};

export default SvgButton;
