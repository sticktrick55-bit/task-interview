import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth, invitation }) {
    return (
        <>
            <Head title="Welcome" />
            <div className="min-h-screen bg-slate-950 text-slate-100">
                <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center px-6 py-16 sm:px-10">
                    <header className="flex w-full items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex size-10 items-center justify-center rounded-full bg-indigo-500/20">
                                <span className="text-lg font-semibold text-indigo-300">
                                    EC
                                </span>
                            </div>
                            <div>
                                <p className="text-sm uppercase tracking-wide text-indigo-200/80">
                                    Job Task
                                </p>
                                <h1 className="text-lg font-semibold text-white">
                                    Simple E-commerce Cart
                                </h1>
                            </div>
                        </div>

                        <nav className="flex items-center gap-3 text-sm font-medium text-indigo-100">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                    className="rounded-md border border-indigo-400/40 px-3 py-1.5 transition hover:border-indigo-300 hover:text-white"
                                    >
                                    Go to app
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route('login')}
                                        className="rounded-md border border-transparent px-3 py-1.5 transition hover:text-white"
                                        >
                                            Log in
                                        </Link>
                                        <Link
                                            href={route('register')}
                                        className="rounded-md border border-indigo-400/40 px-3 py-1.5 transition hover:border-indigo-300 hover:text-white"
                                        >
                                            Register
                                        </Link>
                                    </>
                                )}
                            </nav>
                        </header>

                    <main className="mt-16 w-full">
                        <article className="space-y-6 rounded-2xl bg-slate-900/60 p-8 shadow-2xl ring-1 ring-slate-800/80 backdrop-blur">
                            <h2 className="text-2xl font-semibold text-indigo-200">
                                Hello Erik 👋
                                                </h2>
                            <p className="whitespace-pre-line leading-relaxed text-slate-200">
                                {invitation}
                            </p>
                        </article>

                        <section className="mt-10 grid gap-6 text-sm text-slate-200 md:grid-cols-3">
                            <div className="rounded-xl bg-slate-900/50 p-6 ring-1 ring-slate-800/60">
                                <h3 className="text-base font-semibold text-indigo-200">
                                    Step 1 — Watch
                                </h3>
                                <p className="mt-3">
                                    Learn about the team and culture via the
                                    Loom video. It sets the tone for the project
                                    you will build.
                                        </p>
                                    </div>
                            <div className="rounded-xl bg-slate-900/50 p-6 ring-1 ring-slate-800/60">
                                <h3 className="text-base font-semibold text-indigo-200">
                                    Step 2 — Build
                                </h3>
                                <p className="mt-3">
                                    Sign up and log in to access the shopping
                                    experience. You can browse products, manage
                                    a user-specific cart, and complete checkout.
                                        </p>
                                    </div>
                            <div className="rounded-xl bg-slate-900/50 p-6 ring-1 ring-slate-800/60">
                                <h3 className="text-base font-semibold text-indigo-200">
                                    Step 3 — Submit
                                </h3>
                                <p className="mt-3">
                                    Once everything works, record a short demo
                                    and share the GitHub repo link to complete
                                    the task.
                                </p>
                            </div>
                        </section>
                        </main>
                </div>
            </div>
        </>
    );
}

