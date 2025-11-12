import { Link } from '@inertiajs/react';

export default function ResponsiveNavLink({
    active = false,
    className = '',
    children,
    ...props
}) {
    return (
        <Link
            {...props}
            className={`flex w-full items-start border-l-4 py-2 pe-4 ps-3 ${
                active
                    ? 'border-indigo-400 bg-slate-800 text-indigo-200 focus:border-indigo-300 focus:bg-slate-800 focus:text-indigo-200'
                    : 'border-transparent text-slate-400 hover:border-slate-600 hover:bg-slate-800 hover:text-indigo-200 focus:border-slate-600 focus:bg-slate-800 focus:text-indigo-200'
            } text-base font-medium transition duration-150 ease-in-out focus:outline-none ${className}`}
        >
            {children}
        </Link>
    );
}
