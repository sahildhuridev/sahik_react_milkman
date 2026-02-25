import { useEffect, useState } from "react"
import { getCustomers, createCustomer, updateCustomer, deleteCustomer } from "../services/api"

function Customers() {
    const [customers, setCustomers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [showForm, setShowForm] = useState(false)
    const [editingCustomer, setEditingCustomer] = useState(null)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: ''
    })

    useEffect(() => {
        loadCustomers()
    }, [])

    const loadCustomers = async () => {
        try {
            setLoading(true)
            const data = await getCustomers()
            setCustomers(data)
            setError(null)
        } catch (err) {
            setError('Failed to load customers')
            console.error('Error loading customers:', err)
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            if (editingCustomer) {
                await updateCustomer(editingCustomer.id, formData)
            } else {
                await createCustomer(formData)
            }
            
            setFormData({ name: '', email: '', phone: '', address: '' })
            setShowForm(false)
            setEditingCustomer(null)
            loadCustomers()
        } catch (err) {
            setError(`Failed to ${editingCustomer ? 'update' : 'create'} customer`)
            console.error('Error:', err)
        }
    }

    const handleEdit = (customer) => {
        setEditingCustomer(customer)
        setFormData({
            name: customer.name,
            email: customer.email,
            phone: customer.phone || '',
            address: customer.address || ''
        })
        setShowForm(true)
    }

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this customer?')) {
            try {
                await deleteCustomer(id)
                loadCustomers()
            } catch (err) {
                setError('Failed to delete customer')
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
        setFormData({ name: '', email: '', phone: '', address: '' })
        setShowForm(false)
        setEditingCustomer(null)
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-lg">Loading customers...</div>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Customers Management</h1>
                <button 
                    onClick={() => setShowForm(true)}
                    className="btn btn-primary"
                >
                    Add New Customer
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
                        {editingCustomer ? 'Edit Customer' : 'Create New Customer'}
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
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="form-input"
                                    required
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="form-label">Phone</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    className="form-input"
                                />
                            </div>
                            <div>
                                <label className="form-label">Address</label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    className="form-input"
                                />
                            </div>
                        </div>
                        <div className="flex space-x-3">
                            <button type="submit" className="btn btn-primary">
                                {editingCustomer ? 'Update Customer' : 'Create Customer'}
                            </button>
                            <button type="button" onClick={resetForm} className="btn btn-secondary">
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="card">
                <h2 className="text-xl font-semibold mb-4">Customers List</h2>
                {customers.length === 0 ? (
                    <p className="text-gray-500">No customers found.</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {customers.map(customer => (
                            <div key={customer.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                                <h3 className="font-semibold text-lg mb-2">{customer.name}</h3>
                                <div className="space-y-1 text-sm text-gray-600">
                                    <p>📧 {customer.email}</p>
                                    {customer.phone && <p>📞 {customer.phone}</p>}
                                    {customer.address && <p>📍 {customer.address}</p>}
                                </div>
                                <div className="flex space-x-2 mt-3">
                                    <button
                                        onClick={() => handleEdit(customer)}
                                        className="text-blue-600 hover:text-blue-900 text-sm"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(customer.id)}
                                        className="text-red-600 hover:text-red-900 text-sm"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Customers
