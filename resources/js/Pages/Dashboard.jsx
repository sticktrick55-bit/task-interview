import React, { useEffect, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import ProductList from '@/Components/ProductList';
import ShoppingCart from '@/Components/ShoppingCart';

export default function Dashboard({ auth }) {
    const [activeTab, setActiveTab] = useState('products');
    const [cartRefresh, setCartRefresh] = useState(0);

    const handleCartUpdated = () => {
        // Force cart refresh by incrementing the counter
        setCartRefresh(prev => prev + 1);
    };

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        // If switching to cart, force a refresh to load latest items
        if (tab === 'cart') {
            setCartRefresh(prev => prev + 1);
        }
    };

    return (
        <>
            <Head title="E-Commerce Store" />
            <div className="min-h-screen bg-gray-100">
                <nav className="bg-white shadow">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16">
                            <div className="flex items-center">
                                <h1 className="text-2xl font-bold text-gray-900">E-Commerce Store</h1>
                            </div>
                            <div className="flex items-center space-x-4">
                                <span className="text-gray-700">Welcome, {auth.user.name}!</span>
                                <Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                    className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 font-medium cursor-pointer"
                                >
                                    Logout
                                </Link>
                            </div>
                        </div>
                    </div>
                </nav>

                <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                    <div className="flex space-x-4 mb-6">
                        <button
                            onClick={() => handleTabChange('products')}
                            className={`px-4 py-2 rounded font-medium ${
                                activeTab === 'products'
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-50'
                            }`}
                        >
                            Browse Products
                        </button>
                        <button
                            onClick={() => handleTabChange('cart')}
                            className={`px-4 py-2 rounded font-medium ${
                                activeTab === 'cart'
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-50'
                            }`}
                        >
                            Shopping Cart
                        </button>
                    </div>

                    <div className="bg-white rounded-lg shadow">
                        {activeTab === 'products' ? (
                            <ProductList onProductAdded={handleCartUpdated} />
                        ) : (
                            <ShoppingCart refresh={cartRefresh} onCartUpdated={handleCartUpdated} />
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
