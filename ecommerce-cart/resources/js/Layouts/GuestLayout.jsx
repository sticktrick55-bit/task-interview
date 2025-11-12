import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-slate-950 pt-6 text-slate-100 sm:justify-center sm:pt-0">
            <div>
                <Link href="/">
                    <ApplicationLogo className="h-20 w-20 fill-current text-indigo-300" />
                </Link>
            </div>

            <div className="mt-6 w-full overflow-hidden rounded-2xl bg-slate-900/80 px-6 py-6 shadow-2xl ring-1 ring-slate-800 sm:max-w-md">
                {children}
            </div>
        </div>
    );
}
