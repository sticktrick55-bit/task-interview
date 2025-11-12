export default function Checkbox({ name, value, checked, onChange }) {
    return (
        <input
            {...(value ? { value } : {})}
            type="checkbox"
            name={name}
            checked={checked}
            onChange={onChange}
            className="rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500"
        />
    );
}
