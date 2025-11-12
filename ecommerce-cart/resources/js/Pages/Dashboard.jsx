import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, router, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';

export default function Dashboard({ products, cart, lowStockThreshold }) {
    const {
        props: { flash, errors },
    } = usePage();

    const [formQuantities, setFormQuantities] = useState(() =>
        Object.fromEntries(products.map((product) => [product.id, 1])),
    );

    const cartTotal = useMemo(() => cart.total?.toFixed(2) ?? '0.00', [cart]);

    const setQuantity = (productId, quantity) => {
        setFormQuantities((previous) => ({
            ...previous,
            [productId]: Math.max(1, Number(quantity) || 1),
        }));
    };

    const addToCart = (productId) => {
        router.post(
            route('cart.store'),
            {
                product_id: productId,
                quantity: formQuantities[productId] ?? 1,
            },
            {
                preserveScroll: true,
                onSuccess: () =>
                    setFormQuantities((previous) => ({
                        ...previous,
                        [productId]: 1,
                    })),
            },
        );
    };

    const updateCartItem = (itemId, quantity) => {
        router.put(
            route('cart.update', itemId),
            { quantity },
            {
                preserveScroll: true,
            },
        );
    };

    const removeCartItem = (itemId) => {
        router.delete(route('cart.destroy', itemId), {
            preserveScroll: true,
        });
    };

    const checkout = () => {
        router.post(
            route('cart.checkout'),
            {},
            {
                preserveScroll: true,
            },
        );
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-semibold leading-tight text-slate-100">
                            Shopping Cart Demo
                        </h2>
                        <p className="text-sm text-slate-400">
                            Browse products, manage your cart, and perform a
                            checkout backed by Laravel queues and scheduled
                            jobs.
                        </p>
                    </div>
                    <div className="rounded-lg bg-slate-800 px-4 py-2 text-sm text-slate-300">
                        Low stock threshold: {lowStockThreshold} units
                    </div>
                </div>
            }
        >
            <Head title="Shopping Cart" />

            <div className="bg-slate-950">
                <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
                    {flash.status && (
                        <div className="rounded-lg bg-emerald-500/10 p-4 text-emerald-200 ring-1 ring-emerald-500/40">
                            {flash.status}
                        </div>
                    )}
                    {errors.cart && (
                        <div className="rounded-lg bg-rose-500/10 p-4 text-rose-200 ring-1 ring-rose-500/40">
                            {errors.cart}
                        </div>
                    )}

                    <div className="grid gap-6 lg:grid-cols-12">
                        <section className="space-y-4 rounded-2xl bg-slate-900/60 p-6 ring-1 ring-slate-800/70 lg:col-span-7">
                            <header className="flex items-baseline justify-between">
                                <h3 className="text-lg font-semibold text-indigo-100">
                                    Products
                                </h3>
                                <span className="text-sm text-slate-400">
                                    {products.length} items available
                                </span>
                            </header>

                            <div className="space-y-4">
                                {products.map((product) => {
                                    const quantity = formQuantities[product.id] ?? 1;
                                    const outOfStock = product.stock_quantity === 0;
                                    const lowStock =
                                        product.is_low_stock && !outOfStock;

                                    return (
                                        <article
                                            key={product.id}
                                            className="flex flex-col gap-4 rounded-xl bg-slate-900/90 p-4 ring-1 ring-slate-800/60 sm:flex-row sm:items-center sm:justify-between"
                                        >
                                            <div className="space-y-2">
                                                <h4 className="text-base font-semibold text-white">
                                                    {product.name}
                                                </h4>
                                                <p className="text-sm text-slate-400">
                                                    {product.description}
                                                </p>
                                                <div className="flex flex-wrap items-center gap-3 text-sm">
                                                    <span className="font-semibold text-indigo-200">
                                                        ${product.price.toFixed(2)}
                                                    </span>
                                                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                                                        {product.stock_quantity} in stock
                                                    </span>
                                                    {outOfStock && (
                                                        <span className="rounded-full bg-rose-500/20 px-3 py-1 text-xs font-semibold text-rose-200">
                                                            Out of stock
                                                        </span>
                                                    )}
                                                    {lowStock && (
                                                        <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-200">
                                                            Low stock
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <input
                                                    type="number"
                                                    min="1"
                                                    value={quantity}
                                                    onChange={(event) =>
                                                        setQuantity(
                                                            product.id,
                                                            event.target.value,
                                                        )
                                                    }
                                                    className="w-20 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm text-slate-100 shadow-inner focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                                                />
                                                <PrimaryButton
                                                    type="button"
                                                    disabled={outOfStock}
                                                    className="whitespace-nowrap"
                                                    onClick={() =>
                                                        addToCart(product.id)
                                                    }
                                                >
                                                    Add to cart
                                                </PrimaryButton>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        </section>

                        <section className="space-y-4 rounded-2xl bg-slate-900/60 p-6 ring-1 ring-slate-800/70 lg:col-span-5">
                            <header className="flex items-baseline justify-between">
                                <h3 className="text-lg font-semibold text-indigo-100">
                                    Your Cart
                                </h3>
                                <span className="text-sm text-slate-400">
                                    Total: ${cartTotal}
                                </span>
                            </header>

                            {cart.is_empty ? (
                                <div className="rounded-xl border border-dashed border-slate-700 p-6 text-center text-slate-400">
                                    Add products to see them here.
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {cart.items.map((item) => (
                                        <article
                                            key={item.id}
                                            className="flex flex-col gap-4 rounded-xl bg-slate-900/90 p-4 ring-1 ring-slate-800/60"
                                        >
                                            <div className="flex items-start justify-between gap-4">
                                                <div>
                                                    <h4 className="text-base font-semibold text-white">
                                                        {item.name}
                                                    </h4>
                                                    <p className="text-sm text-slate-400">
                                                        ${item.price.toFixed(2)} each
                                                    </p>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => removeCartItem(item.id)}
                                                    className="text-xs font-semibold uppercase tracking-wide text-rose-300 transition hover:text-rose-200"
                                                >
                                                    Remove
                                                </button>
                                            </div>

                                            <div className="flex items-center justify-between gap-4">
                                                <div className="flex items-center gap-2 text-sm text-slate-300">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            updateCartItem(
                                                                item.id,
                                                                Math.max(item.quantity - 1, 0),
                                                            )
                                                        }
                                                        className="flex size-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-950 transition hover:border-indigo-400 hover:text-indigo-200"
                                                    >
                                                        –
                                                    </button>
                                                    <span className="min-w-[2rem] text-center font-semibold text-white">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            updateCartItem(
                                                                item.id,
                                                                item.quantity + 1,
                                                            )
                                                        }
                                                        className="flex size-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-950 transition hover:border-indigo-400 hover:text-indigo-200"
                                                    >
                                                        +
                                                    </button>
                                                </div>

                                                <div className="text-sm font-semibold text-indigo-200">
                                                    ${(item.subtotal ?? 0).toFixed(2)}
                                                </div>
                                            </div>
                                        </article>
                                    ))}

                                    <PrimaryButton
                                        className="w-full justify-center text-base font-semibold"
                                        onClick={checkout}
                                    >
                                        Complete Checkout
                                    </PrimaryButton>
                                </div>
                            )}

                            {errors.quantity && (
                                <div className="rounded-lg bg-rose-500/10 p-3 text-xs text-rose-200 ring-1 ring-rose-500/40">
                                    {errors.quantity}
                                </div>
                            )}
                        </section>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
