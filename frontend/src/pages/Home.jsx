
import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router";

export default function Home() {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [loading, setLoading] = useState(true);

    // Load Products
    const loadProducts = async () => {
        try {
            setLoading(true);

            const res = await api.get(
                `/products?search=${encodeURIComponent(search)}&category=${encodeURIComponent(category)}`
            );

            setProducts(res.data);

        } catch (error) {
            console.log("Products Error:", error);
        } finally {
            setLoading(false);
        }
    };

    // Search and Category Filter
    useEffect(() => {
        loadProducts();
    }, [search, category]);

    // Add To Cart
    const addToCart = async (productId) => {
        const userId = localStorage.getItem("userId");

        if (!userId) {
            return;
        }

        try {
            const res = await api.post("/cart/add", {
                userId,
                productId
            });

            const total = res.data.cart.items.reduce(
                (sum, item) => sum + item.quantity,
                0
            );

            localStorage.setItem("cartCount", total);

            window.dispatchEvent(new Event("cartUpdated"));

        } catch (error) {
            console.log("Add Cart Error:", error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">

            {/* Search and Category */}
            <div className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row gap-4">

                <input
                    type="text"
                    placeholder="Search Products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="flex-1 border border-gray-300 px-4 py-3 rounded-lg outline-none focus:border-blue-500"
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="border border-gray-300 px-4 py-3 rounded-lg bg-white outline-none focus:border-blue-500"
                >
                    <option value="">All Categories</option>
                    <option value="Laptops">Laptops</option>
                    <option value="Mobiles">Mobiles</option>
                    <option value="Tablets">Tablets</option>
                </select>

            </div>

            {/* Heading */}
            <div className="max-w-7xl mx-auto mb-6">

                <h1 className="text-2xl font-bold text-gray-800">
                    Our Products
                </h1>

                <p className="text-gray-500 mt-1">
                    Explore our latest collection
                </p>

            </div>

            {/* Loading */}
            {loading && (
                <p className="text-center py-10 text-gray-500">
                    Loading products...
                </p>
            )}

            {/* Products Grid */}
            {!loading && products.length > 0 && (

                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                    {products.map((product) => (

                        <div
                            key={product._id}
                            className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition"
                        >

                            {/* Product Details */}
                            <Link to={`/product/${product._id}`}>

                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="w-full h-44 object-contain mb-4"
                                />

                                <h2 className="text-lg font-semibold text-gray-800">
                                    {product.title}
                                </h2>

                                <p className="text-blue-600 font-bold mt-2">
                                    ${product.price}
                                </p>

                            </Link>

                            {/* Add to Cart */}
                            <button
                                onClick={() => addToCart(product._id)}
                                className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                            >
                                Add to Cart
                            </button>

                        </div>

                    ))}

                </div>

            )}

            {/* No Products Found */}
            {!loading && products.length === 0 && (

                <div className="text-center py-16">

                    <h2 className="text-xl font-semibold text-gray-700">
                        No Products Found
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Try another search or category.
                    </p>

                </div>

            )}

        </div>
    );
}
