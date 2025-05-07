import React, { useMemo } from 'react';
import AnimatedContent from './AnimatedContent';
import TiltedCard from './TiltedCard';

interface ImageData {
    src: string;
    alt?: string;
    caption?: string;
    top?: string;
    left?: string;
    bottom?: string;
    right?: string;
    className?: string;
    containerHeight?: string;
    containerWidth?: string;
    imageHeight?: string;
    imageWidth?: string;
    scaleOnHover?: number;
    rotateAmplitude?: number;
    showMobileWarning?: boolean;
    showTooltip?: boolean;
    overlayContent?: React.ReactNode;
    displayOverlayContent?: boolean;
}

interface AnimatedContentCollageProps {
    images: ImageData[];
}

const AnimatedContentCollage: React.FC<AnimatedContentCollageProps> = ({ images }) => {

    const renderImages = useMemo(() => {
        return images.map((image, index) => (
            <TiltedCard
                key={index}
                imageSrc={image.src}
                altText={image.alt}
                captionText={image.caption}
                top={image.top}
                left={image.left}
                bottom={image.bottom}
                right={image.right}
                className={image.className}
                containerHeight={image.containerHeight}
                containerWidth={image.containerWidth}
                imageHeight={image.imageHeight}
                imageWidth={image.imageWidth}
                scaleOnHover={image.scaleOnHover}
                rotateAmplitude={image.rotateAmplitude}
                showMobileWarning={image.showMobileWarning}
                showTooltip={image.showTooltip}
                overlayContent={image.overlayContent}
                displayOverlayContent={image.displayOverlayContent}
            />
        ))

    }, [images]);

    return (
        <AnimatedContent key={index}>
            {renderImages}
        </AnimatedContent>

    );
};

export default AnimatedContentCollage;
