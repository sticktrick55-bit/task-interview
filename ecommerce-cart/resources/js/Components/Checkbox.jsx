export default function Checkbox({ className = '', ...props }) {
    return (
        <input
            {...props}
            type="checkbox"
            className={
                'rounded border-slate-600 text-indigo-500 shadow-sm focus:ring-indigo-400 ' +
                className
            }
        />
    );
}
