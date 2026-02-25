import { useEffect, useState } from "react"
import { getProducts, createProduct, updateProduct, deleteProduct, getCategories } from "../services/api"

function Products() {
    const [products, setProducts] = useState([])
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [showForm, setShowForm] = useState(false)
    const [editingProduct, setEditingProduct] = useState(null)
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        category: '',
        packet_size: '1L',
        stock_quantity: ''
    })

    useEffect(() => {
        loadProducts()
        loadCategories()
    }, [])

    const loadProducts = async () => {
        try {
            setLoading(true)
            const data = await getProducts()
            setProducts(data)
            setError(null)
        } catch (err) {
            setError('Failed to load products')
            console.error('Error loading products:', err)
        } finally {
            setLoading(false)
        }
    }

    const loadCategories = async () => {
        try {
            const data = await getCategories()
            setCategories(data)
        } catch (err) {
            console.error('Error loading categories:', err)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const productData = {
                ...formData,
                price: parseFloat(formData.price),
                stock_quantity: parseInt(formData.stock_quantity)
            }
            
            if (editingProduct) {
                await updateProduct(editingProduct.id, productData)
            } else {
                await createProduct(productData)
            }
            
            setFormData({ name: '', description: '', price: '', category: '', packet_size: '1L', stock_quantity: '' })
            setShowForm(false)
            setEditingProduct(null)
            loadProducts()
        } catch (err) {
            setError(`Failed to ${editingProduct ? 'update' : 'create'} product`)
            console.error('Error:', err)
        }
    }

    const handleEdit = (product) => {
        setEditingProduct(product)
        setFormData({
            name: product.name,
            description: product.description || '',
            price: product.price,
            category: product.category,
            packet_size: product.packet_size,
            stock_quantity: product.stock_quantity
        })
        setShowForm(true)
    }

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await deleteProduct(id)
                loadProducts()
            } catch (err) {
                setError('Failed to delete product')
                console.error('Error:', err)
            }
        }
    }

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const resetForm = () => {
        setFormData({ name: '', description: '', price: '', category: '', packet_size: '1L', stock_quantity: '' })
        setShowForm(false)
        setEditingProduct(null)
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-lg">Loading products...</div>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Products Management</h1>
                <button 
                    onClick={() => setShowForm(true)}
                    className="btn btn-primary"
                >
                    Add New Product
                </button>
            </div>

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}

            {showForm && (
                <div className="card mb-6">
                    <h2 className="text-xl font-semibold mb-4">
                        {editingProduct ? 'Edit Product' : 'Create New Product'}
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="form-label">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="form-input"
                                    required
                                />
                            </div>
                            <div>
                                <label className="form-label">Price</label>
                                <input
                                    type="number"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleInputChange}
                                    className="form-input"
                                    step="0.01"
                                    min="0"
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label className="form-label">Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                className="form-input"
                                rows="3"
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="form-label">Category</label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleInputChange}
                                    className="form-input"
                                    required
                                >
                                    <option value="">Select a category</option>
                                    {categories.map(category => (
                                        <option key={category.id} value={category.id}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="form-label">Packet Size</label>
                                <select
                                    name="packet_size"
                                    value={formData.packet_size}
                                    onChange={handleInputChange}
                                    className="form-input"
                                    required
                                >
                                    <option value="500ml">Half Litre (500ml)</option>
                                    <option value="1L">One Litre (1L)</option>
                                    <option value="2L">Two Litre (2L)</option>
                                </select>
                            </div>
                            <div>
                                <label className="form-label">Stock Quantity</label>
                                <input
                                    type="number"
                                    name="stock_quantity"
                                    value={formData.stock_quantity}
                                    onChange={handleInputChange}
                                    className="form-input"
                                    min="0"
                                    required
                                />
                            </div>
                        </div>
                        <div className="flex space-x-3">
                            <button type="submit" className="btn btn-primary">
                                {editingProduct ? 'Update Product' : 'Create Product'}
                            </button>
                            <button type="button" onClick={resetForm} className="btn btn-secondary">
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="card">
                <h2 className="text-xl font-semibold mb-4">Products List</h2>
                {products.length === 0 ? (
                    <p className="text-gray-500">No products found.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Name
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Description
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Category
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Price
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Stock
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {products.map(product => (
                                    <tr key={product.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            {product.name}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            {product.description ? (
                                                <span className="truncate max-w-xs block">
                                                    {product.description}
                                                </span>
                                            ) : (
                                                '-'
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {product.category_name || product.category || '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            ${product.price}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {product.stock_quantity}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <button
                                                onClick={() => handleEdit(product)}
                                                className="text-blue-600 hover:text-blue-900 mr-4"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                className="text-red-600 hover:text-red-900"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Products
