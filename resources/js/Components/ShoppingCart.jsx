import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ShoppingCart({ refresh, onCartUpdated }) {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [updatingItem, setUpdatingItem] = useState(null);
    const [removingItem, setRemovingItem] = useState(null);
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [successMessage, setSuccessMessage] = useState(null);

    useEffect(() => {
        fetchCart();
    }, [refresh]);

    // Also fetch cart when component mounts to ensure fresh data
    useEffect(() => {
        fetchCart();
    }, []);

    // Retry helper function with exponential backoff
    const retryRequest = async (requestFn, maxRetries = 3) => {
        for (let i = 0; i < maxRetries; i++) {
            try {
                return await requestFn();
            } catch (error) {
                if (i === maxRetries - 1) throw error;
                // Wait before retrying (100ms, 200ms, 400ms)
                await new Promise(resolve => setTimeout(resolve, 100 * Math.pow(2, i)));
            }
        }
    };

    const fetchCart = async () => {
        try {
            setLoading(true);
            const response = await retryRequest(() => axios.get('/api/cart'));
            console.log('Cart loaded successfully:', response.data);
            setCart(response.data);
            setError(null);
        } catch (err) {
            console.error('Cart fetch error:', err);
            if (err.response?.status === 401) {
                setError('Session expired. Please login again.');
                setTimeout(() => window.location.href = '/login', 2000);
            } else {
                setError('Failed to load cart. Please refresh the page.');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateQuantity = async (itemId, newQuantity) => {
        if (newQuantity < 1 || updatingItem === itemId) return;

        try {
            setUpdatingItem(itemId);
            const response = await retryRequest(() => 
                axios.put(`/api/cart/update/${itemId}`, {
                    quantity: newQuantity
                })
            );
            setCart(response.data);
            onCartUpdated();
        } catch (err) {
            if (err.response?.status === 422) {
                setError(err.response.data.message);
            } else {
                setError('Failed to update quantity. Please try again.');
            }
            setTimeout(() => setError(null), 3000);
        } finally {
            setUpdatingItem(null);
        }
    };

    const handleRemoveItem = async (itemId) => {
        if (removingItem === itemId) return;
        
        try {
            setRemovingItem(itemId);
            const response = await retryRequest(() => 
                axios.delete(`/api/cart/remove/${itemId}`)
            );
            setCart(response.data);
            onCartUpdated();
        } catch (err) {
            setError('Failed to remove item from cart');
            setTimeout(() => setError(null), 3000);
        } finally {
            setRemovingItem(null);
        }
    };

    const handleCheckout = async () => {
        try {
            setIsCheckingOut(true);
            const response = await axios.post('/api/cart/checkout');
            setSuccessMessage('Checkout successful! Thank you for your purchase.');
            setTimeout(() => {
                setSuccessMessage(null);
                fetchCart();
            }, 3000);
        } catch (err) {
            if (err.response?.status === 422) {
                setError(err.response.data.message);
            } else {
                setError('Checkout failed. Please try again.');
            }
            setTimeout(() => setError(null), 3000);
        } finally {
            setIsCheckingOut(false);
        }
    };

    if (loading) {
        return <div className="p-6 text-center">Loading cart...</div>;
    }

    return (
        <div className="p-6">
            {error && (
                <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
                    {error}
                </div>
            )}

            {successMessage && (
                <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
                    {successMessage}
                </div>
            )}

            <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>

            {cart && cart.items.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                    <p className="text-lg">Your cart is empty</p>
                    <p className="text-sm mt-2">Browse products to add items to your cart</p>
                </div>
            ) : (
                <>
                    <div className="overflow-x-auto mb-6">
                        <table className="w-full">
                            <thead className="bg-gray-100 border-b-2 border-gray-300">
                                <tr>
                                    <th className="px-4 py-2 text-left">Product</th>
                                    <th className="px-4 py-2 text-center">Price</th>
                                    <th className="px-4 py-2 text-center">Quantity</th>
                                    <th className="px-4 py-2 text-right">Total</th>
                                    <th className="px-4 py-2 text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cart && cart.items.map(item => (
                                    <tr key={item.id} className="border-b hover:bg-gray-50">
                                        <td className="px-4 py-3">
                                            <div>
                                                <p className="font-semibold text-gray-900">{item.product.name}</p>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            ${item.product.price.toFixed(2)}
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <button
                                                    onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                                    disabled={updatingItem === item.id}
                                                    className="px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded disabled:opacity-50"
                                                >
                                                    -
                                                </button>
                                                <input
                                                    type="number"
                                                    min="1"
                                                    max={item.product.stock_quantity}
                                                    value={item.quantity}
                                                    onChange={(e) => handleUpdateQuantity(item.id, parseInt(e.target.value))}
                                                    disabled={updatingItem === item.id}
                                                    className="w-16 px-2 py-1 border border-gray-300 rounded text-center disabled:opacity-50"
                                                />
                                                <button
                                                    onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                                    disabled={updatingItem === item.id || item.quantity >= item.product.stock_quantity}
                                                    className="px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded disabled:opacity-50"
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-right font-semibold">
                                            ${(item.product.price * item.quantity).toFixed(2)}
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            <button
                                                onClick={() => handleRemoveItem(item.id)}
                                                disabled={removingItem === item.id}
                                                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
                                            >
                                                {removingItem === item.id ? 'Removing...' : 'Remove'}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="border-t-2 pt-4">
                        <div className="flex justify-end mb-6">
                            <div className="w-full md:w-96">
                                <div className="flex justify-between text-lg font-bold mb-4">
                                    <span>Total:</span>
                                    <span className="text-blue-600">${cart && cart.total.toFixed(2)}</span>
                                </div>
                                <button
                                    onClick={handleCheckout}
                                    disabled={!cart || cart.items.length === 0 || isCheckingOut}
                                    className={`w-full px-6 py-3 rounded font-medium transition ${
                                        !cart || cart.items.length === 0
                                            ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                                            : 'bg-green-600 text-white hover:bg-green-700'
                                    } ${isCheckingOut ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
                                </button>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
