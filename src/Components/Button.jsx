export default function Button({ children, onClick, variant = "primary", disabled }) {
    const base = "px-4 py-2 rounded font-medium transition duration-200";

    const variants = {
        primary: "bg-blue-600 hover:bg-blue-700",
        danger: "bg-red-600 hover:bg-red-700",
        secondary: "bg-gray-700 hover:bg-gray-800",
    };

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`${base} ${variants[variant]} ${disabled ? "opacity-50 cursor-not-allowed" : ""
                }`}
        >
            {children}
        </button>
    );
}