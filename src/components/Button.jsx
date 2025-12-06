import React from 'react';

const Button = ({ children, onClick, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "px-4 py-2 rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";

    const variants = {
        primary: "bg-[#1a3c6c] text-white hover:bg-[#132c4e] focus:ring-[#1a3c6c]",
        secondary: "bg-[#4a90e2] text-white hover:bg-[#357abd] focus:ring-[#4a90e2]",
        outline: "border-2 border-[#1a3c6c] text-[#1a3c6c] hover:bg-blue-50 focus:ring-[#1a3c6c]",
        danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-600"
    };

    // Note: Since we are not using Tailwind by default (unless Vite added it, but I set up plain CSS in index.css),
    // I should probably use inline styles or distinct class names if Tailwind isn't installed.
    // The prompt asked for "HTML/CSS/JS or React... vanilla CSS for maximum flexibility... Avoid using TailwindCSS unless requested".
    // Ah, I missed that in the "web_application_development" section.
    // "Avoid using TailwindCSS unless the USER explicitly requests it".
    // The user didn't request Tailwind.
    // So I should stick to CSS Modules or plain CSS.
    // I'll use CSS Modules for components.

    // Wait, I will rewrite this to use 'button.module.css' or similar, or just inline styles for simplicity since it's a prototype.
    // Or just standard classes defined in index.css or a separate css file.

    // Actually, I'll use a `Button.css` file for this.
    return (
        <button
            className={`btn btn-${variant} ${className}`}
            onClick={onClick}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
