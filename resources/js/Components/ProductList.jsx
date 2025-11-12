import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ProductList({ onProductAdded }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [quantities, setQuantities] = useState({});
    const [addingToCart, setAddingToCart] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);

    useEffect(() => {
        fetchProducts();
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

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await retryRequest(() => axios.get('/api/products'));
            setProducts(response.data);
            // Initialize quantities
            const initialQuantities = {};
            response.data.forEach(product => {
                initialQuantities[product.id] = 1;
            });
            setQuantities(initialQuantities);
            setError(null);
        } catch (err) {
            setError('Failed to load products. Please refresh the page.');
            console.error('Fetch products error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleQuantityChange = (productId, value) => {
        const quantity = Math.max(1, Math.min(parseInt(value) || 1, 99));
        setQuantities(prev => ({
            ...prev,
            [productId]: quantity
        }));
    };

    const handleAddToCart = async (product) => {
        // Prevent double-clicking
        if (addingToCart === product.id) return;
        
        try {
            setAddingToCart(product.id);
            setError(null);
            const quantity = quantities[product.id];

            const response = await retryRequest(() => 
                axios.post('/api/cart/add', {
                    product_id: product.id,
                    quantity: quantity
                })
            );

            setSuccessMessage(`${product.name} added to cart!`);
            setTimeout(() => setSuccessMessage(null), 3000);
            onProductAdded();
            setQuantities(prev => ({
                ...prev,
                [product.id]: 1
            }));
        } catch (err) {
            console.error('Add to cart error:', err);
            if (err.response?.status === 422) {
                setError(err.response.data.message);
            } else if (err.response?.status === 401) {
                setError('Session expired. Please login again.');
                setTimeout(() => window.location.href = '/login', 2000);
            } else {
                setError('Failed to add product. Retrying...');
            }
            setTimeout(() => setError(null), 5000);
        } finally {
            setAddingToCart(null);
        }
    };

    if (loading) {
        return <div className="p-6 text-center">Loading products...</div>;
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

            <h2 className="text-2xl font-bold mb-6">Available Products</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map(product => (
                    <div key={product.id} className="border rounded-lg overflow-hidden hover:shadow-lg transition">
                        <div className="p-4">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                                {product.is_low_stock && (
                                    <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2 py-1 rounded">
                                        Low Stock
                                    </span>
                                )}
                            </div>

                            {product.description && (
                                <p className="text-gray-600 text-sm mb-3">{product.description}</p>
                            )}

                            <div className="mb-4">
                                <p className="text-2xl font-bold text-blue-600 mb-2">${product.price.toFixed(2)}</p>
                                <p className={`text-sm ${product.stock_quantity > 5 ? 'text-green-600' : 'text-red-600'}`}>
                                    Stock: {product.stock_quantity} units
                                </p>
                            </div>

                            <div className="flex gap-2">
                                <input
                                    type="number"
                                    min="1"
                                    max={product.stock_quantity}
                                    value={quantities[product.id] || 1}
                                    onChange={(e) => handleQuantityChange(product.id, e.target.value)}
                                    className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                                    disabled={product.stock_quantity === 0}
                                />
                                <button
                                    onClick={() => handleAddToCart(product)}
                                    disabled={product.stock_quantity === 0 || addingToCart === product.id}
                                    className={`flex-1 px-4 py-2 rounded font-medium transition ${
                                        product.stock_quantity === 0
                                            ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                                            : 'bg-blue-600 text-white hover:bg-blue-700'
                                    } ${addingToCart === product.id ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    {addingToCart === product.id ? 'Adding...' : 'Add to Cart'}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {products.length === 0 && (
                <div className="text-center text-gray-500 py-8">
                    No products available at the moment.
                </div>
            )}
        </div>
    );
}
