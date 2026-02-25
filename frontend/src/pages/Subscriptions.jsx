import { useEffect, useState } from "react"
import { 
    getSubscriptions, 
    createSubscription, 
    updateSubscription, 
    deleteSubscription,
    getCustomers,
    getProducts
} from "../services/api"

function Subscriptions() {
    const [subscriptions, setSubscriptions] = useState([])
    const [customers, setCustomers] = useState([])
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [showForm, setShowForm] = useState(false)
    const [editingSubscription, setEditingSubscription] = useState(null)
    const [formData, setFormData] = useState({
        customer: '',
        product: '',
        start_date: '',
        end_date: '',
        status: 'active',
        subscription_type: 'daily'
    })

    useEffect(() => {
        loadSubscriptions()
        loadCustomers()
        loadProducts()
    }, [])

    const loadSubscriptions = async () => {
        try {
            setLoading(true)
            const data = await getSubscriptions()
            setSubscriptions(data)
            setError(null)
        } catch (err) {
            setError('Failed to load subscriptions')
            console.error('Error loading subscriptions:', err)
        } finally {
            setLoading(false)
        }
    }

    const loadCustomers = async () => {
        try {
            const data = await getCustomers()
            setCustomers(data)
        } catch (err) {
            console.error('Error loading customers:', err)
        }
    }

    const loadProducts = async () => {
        try {
            const data = await getProducts()
            setProducts(data)
        } catch (err) {
            console.error('Error loading products:', err)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            if (editingSubscription) {
                await updateSubscription(editingSubscription.id, formData)
            } else {
                await createSubscription(formData)
            }
            
            setFormData({ 
                customer: '', 
                product: '', 
                start_date: '', 
                end_date: '', 
                status: 'active',
                subscription_type: 'daily'
            })
            setShowForm(false)
            setEditingSubscription(null)
            loadSubscriptions()
        } catch (err) {
            setError(`Failed to ${editingSubscription ? 'update' : 'create'} subscription`)
            console.error('Error:', err)
        }
    }

    const handleEdit = (subscription) => {
        setEditingSubscription(subscription)
        setFormData({
            customer: subscription.customer,
            product: subscription.product,
            start_date: subscription.start_date,
            end_date: subscription.end_date || '',
            status: subscription.status,
            subscription_type: subscription.subscription_type || 'daily'
        })
        setShowForm(true)
    }

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this subscription?')) {
            try {
                await deleteSubscription(id)
                loadSubscriptions()
            } catch (err) {
                setError('Failed to delete subscription')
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
        setFormData({ 
            customer: '', 
            product: '', 
            start_date: '', 
            end_date: '', 
            status: 'active',
            subscription_type: 'daily'
        })
        setShowForm(false)
        setEditingSubscription(null)
    }

    const getCustomerName = (customerId) => {
        const customer = customers.find(c => c.id === customerId)
        return customer ? customer.name : 'Unknown Customer'
    }

    const getProductName = (productId) => {
        const product = products.find(p => p.id === productId)
        return product ? product.name : 'Unknown Product'
    }

    const getStatusBadge = (status) => {
        const statusColors = {
            active: 'bg-green-100 text-green-800',
            inactive: 'bg-red-100 text-red-800',
            paused: 'bg-yellow-100 text-yellow-800'
        }
        return (
            <span className={`px-2 py-1 text-xs rounded-full ${statusColors[status] || 'bg-gray-100 text-gray-800'}`}>
                {status}
            </span>
        )
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-lg">Loading subscriptions...</div>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Subscriptions Management</h1>
                <button 
                    onClick={() => setShowForm(true)}
                    className="btn btn-primary"
                >
                    Add New Subscription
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
                        {editingSubscription ? 'Edit Subscription' : 'Create New Subscription'}
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="form-label">Customer</label>
                                <select
                                    name="customer"
                                    value={formData.customer}
                                    onChange={handleInputChange}
                                    className="form-input"
                                    required
                                >
                                    <option value="">Select a customer</option>
                                    {customers.map(customer => (
                                        <option key={customer.id} value={customer.id}>
                                            {customer.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="form-label">Product</label>
                                <select
                                    name="product"
                                    value={formData.product}
                                    onChange={handleInputChange}
                                    className="form-input"
                                    required
                                >
                                    <option value="">Select a product</option>
                                    {products.map(product => (
                                        <option key={product.id} value={product.id}>
                                            {product.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="form-label">Start Date</label>
                                <input
                                    type="date"
                                    name="start_date"
                                    value={formData.start_date}
                                    onChange={handleInputChange}
                                    className="form-input"
                                    required
                                />
                            </div>
                            <div>
                                <label className="form-label">End Date</label>
                                <input
                                    type="date"
                                    name="end_date"
                                    value={formData.end_date}
                                    onChange={handleInputChange}
                                    className="form-input"
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="form-label">Status</label>
                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleInputChange}
                                    className="form-input"
                                    required
                                >
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                    <option value="paused">Paused</option>
                                </select>
                            </div>
                            <div>
                                <label className="form-label">Subscription Type</label>
                                <select
                                    name="subscription_type"
                                    value={formData.subscription_type}
                                    onChange={handleInputChange}
                                    className="form-input"
                                    required
                                >
                                    <option value="daily">Daily</option>
                                    <option value="monthly">Monthly</option>
                                    <option value="quarterly">Quarterly</option>
                                    <option value="yearly">Yearly</option>
                                </select>
                            </div>
                        </div>
                        <div className="flex space-x-3">
                            <button type="submit" className="btn btn-primary">
                                {editingSubscription ? 'Update Subscription' : 'Create Subscription'}
                            </button>
                            <button type="button" onClick={resetForm} className="btn btn-secondary">
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="card">
                <h2 className="text-xl font-semibold mb-4">Subscriptions List</h2>
                {subscriptions.length === 0 ? (
                    <p className="text-gray-500">No subscriptions found.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Customer
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Product
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Start Date
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        End Date
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Subscription Type
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {subscriptions.map(subscription => (
                                    <tr key={subscription.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            {subscription.customer_name || getCustomerName(subscription.customer)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {subscription.product_name || getProductName(subscription.product)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {subscription.start_date}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {subscription.end_date || '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {getStatusBadge(subscription.status)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {subscription.subscription_type}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <button
                                                onClick={() => handleEdit(subscription)}
                                                className="text-blue-600 hover:text-blue-900 mr-4"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(subscription.id)}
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

export default Subscriptions
