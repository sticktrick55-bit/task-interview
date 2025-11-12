export default function InputError({ message, className = '' }) {
    return message ? (
        <div className={`${className} text-sm text-red-600 space-y-1`}>
            {message}
        </div>
    ) : null;
}
