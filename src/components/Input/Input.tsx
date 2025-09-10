import React from 'react';
import './Input.css';

export interface InputProps {
    type?: 'text' | 'number' | 'email' | 'password';
    placeholder?: string;
    value?: string | number;
    onChange?: (value: string) => void;
    disabled?: boolean;
    error?: string;
    label?: string;
    className?: string;
    min?: number;
    max?: number;
    step?: number;
}

export const Input: React.FC<InputProps> = ({
    type = 'text',
    placeholder,
    value,
    onChange,
    disabled = false,
    error,
    label,
    className = '',
    min,
    max,
    step,
}) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (onChange) {
            onChange(e.target.value);
        }
    };

    return (
        <div className={`input-container ${className}`}>
            {label && <label className="input-label">{label}</label>}
            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={handleChange}
                disabled={disabled}
                className={`input-field ${error ? 'input-error' : ''}`}
                min={min}
                max={max}
                step={step}
            />
            {error && <span className="input-error-message">{error}</span>}
        </div>
    );
};
