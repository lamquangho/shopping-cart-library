import React from 'react';
import './Card.css';

export interface CardProps {
    children: React.ReactNode;
    title?: string;
    subtitle?: string;
    className?: string;
    hover?: boolean;
    padding?: 'none' | 'small' | 'medium' | 'large';
    shadow?: 'none' | 'small' | 'medium' | 'large';
}

export const Card: React.FC<CardProps> = ({
    children,
    title,
    subtitle,
    className = '',
    hover = false,
    padding = 'medium',
    shadow = 'medium',
}) => {
    return (
        <div className={`card card-${padding} card-shadow-${shadow} ${hover ? 'card-hover' : ''} ${className}`}>
            {(title || subtitle) && (
                <div className="card-header">
                    {title && <h3 className="card-title">{title}</h3>}
                    {subtitle && <p className="card-subtitle">{subtitle}</p>}
                </div>
            )}
            <div className="card-content">
                {children}
            </div>
        </div>
    );
};
