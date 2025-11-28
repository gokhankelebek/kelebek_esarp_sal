import { getProducts } from '@/lib/db';

export default async function AdminDashboard() {
    const products = await getProducts();
    const totalStock = products.reduce((acc, product) => acc + product.stock, 0);
    const totalValue = products.reduce((acc, product) => acc + (product.price * product.stock), 0);

    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Dashboard Overview</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Stat Card 1 */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-medium uppercase">Total Products</h3>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{products.length}</p>
                </div>

                {/* Stat Card 2 */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-medium uppercase">Total Inventory</h3>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{totalStock}</p>
                </div>

                {/* Stat Card 3 */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-medium uppercase">Inventory Value</h3>
                    <p className="text-3xl font-bold text-gray-900 mt-2">${totalValue.toFixed(2)}</p>
                </div>
            </div>
        </div>
    );
}
