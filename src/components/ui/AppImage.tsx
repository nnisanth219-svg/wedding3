'use client';

import React from 'react';

interface AppImageProps {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    className?: string;
    fill?: boolean;
    sizes?: string;
    onClick?: () => void;
    style?: React.CSSProperties;
    [key: string]: any;
}

function AppImage({
    src,
    alt,
    width,
    height,
    className = '',
    fill = false,
    onClick,
    style = {},
    ...props
}: AppImageProps) {
    // For fill mode (images that fill their container)
    if (fill) {
        return (
            <img
                src={src}
                alt={alt}
                className={`absolute inset-0 w-full h-full object-cover block ${className}`}
                onClick={onClick}
                style={style}
                {...props}
            />
        );
    }

    // For standard images
    return (
        <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            className={`block ${className}`}
            onClick={onClick}
            style={style}
            {...props}
        />
    );
}

export default AppImage;