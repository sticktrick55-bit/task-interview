export default function InputLabel({ value, className = '', htmlFor, children }) {
    return (
        <label
            htmlFor={htmlFor}
            className={`block font-medium text-sm text-gray-700 ${className}`}
        >
            {value ? value : children}
        </label>
    );
}
