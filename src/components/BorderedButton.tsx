import React, { ReactNode } from 'react';

interface SvgButtonProps {
    children?: ReactNode;
    className?: string;
    onClick?: () => void;
}

const SvgButton: React.FC<SvgButtonProps> = ({ children, className, onClick }) => {
    return (
        <svg
            id="Layer_1"
            xmlns="http://www.w3.org/2000/svg"
            version="1.1"
            viewBox="0 0 780.1 90.64"
            className={className}
            onClick={onClick}
        >
            <style>
                {
                    `.st0 {
                        fill: none;
                        stroke: #c9b083;
                        stroke-miterlimit: 10;
                        stroke-width: 4px;
                    }`
                }
            </style>
            <path
                className="st0"
                d="M358,81.8H22.11c0-5.52-4.48-10-10-10V18.84c5.52,0,10-4.48,10-10h335.89c0,5.52,4.48,10,10,10v52.96c-5.52,0-10,4.48-10,10Z"
            />
             <foreignObject x="0" y="0" width="100%" className="text-container">
                <div className="flex items-center justify-center h-full">
                    {children}
                </div>
            </foreignObject>
        </svg>
    );
};

export default SvgButton;
