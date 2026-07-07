import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  MessageSquare,
  FileSpreadsheet,
  Plus,
  Trash2,
  CheckCircle,
  Clock,
  HelpCircle,
  FileImage,
  ArrowUpRight,
  Upload,
  Edit,
  Loader2,
  ChevronsUpDown
} from 'lucide-react';
import api from '../services/api';

const AdminDashboard = () => {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  // Navigation states
  const [activeTab, setActiveTab] = useState('overview'); // overview, enquiries, products

  // Dashboard stats state
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);

  // Enquiries list state
  const [enquiries, setEnquiries] = useState([]);
  const [enquiriesLoading, setEnquiriesLoading] = useState(true);

  // Products list state
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);

  // Form states (Add/Edit Product)
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formType, setFormType] = useState('add'); // add, edit
  const [selectedProductId, setSelectedProductId] = useState('');
  
  // Product Form Fields
  const [prodName, setProdName] = useState('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodCat, setProdCat] = useState('Water Level Controllers');
  const [prodFeatures, setProdFeatures] = useState(''); // comma-separated strings
  const [prodSpecsKey, setProdSpecsKey] = useState(['', '', '']);
  const [prodSpecsVal, setProdSpecsVal] = useState(['', '', '']);
  const [prodImageFile, setProdImageFile] = useState(null);
  const [prodImageUrl, setProdImageUrl] = useState(''); // for editing display
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/admin/login', { replace: true });
    }
  }, [isAuthenticated, authLoading, navigate]);

  // Fetch Dashboard Stats & Lists
  const fetchDashboardStats = async () => {
    setStatsLoading(true);
    try {
      const res = await api.get('/enquiries/dashboard/stats');
      setStats(res.data);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    } finally {
      setStatsLoading(false);
    }
  };

  const fetchEnquiries = async () => {
    setEnquiriesLoading(true);
    try {
      const res = await api.get('/enquiries');
      setEnquiries(res.data);
    } catch (error) {
      console.error('Error fetching enquiries:', error);
    } finally {
      setEnquiriesLoading(false);
    }
  };

  const fetchProducts = async () => {
    setProductsLoading(true);
    try {
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setProductsLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchDashboardStats();
      fetchEnquiries();
      fetchProducts();
    }
  }, [isAuthenticated]);

  // Enquiry Handlers
  const handleEnquiryStatusChange = async (id, status) => {
    try {
      await api.put(`/enquiries/${id}/status`, { status });
      // Update locally
      setEnquiries(enquiries.map(enq => enq._id === id ? { ...enq, status } : enq));
      fetchDashboardStats(); // refresh counts
    } catch (error) {
      console.error('Error updating enquiry status:', error);
    }
  };

  const handleEnquiryDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this enquiry?')) return;
    try {
      await api.delete(`/enquiries/${id}`);
      setEnquiries(enquiries.filter(enq => enq._id !== id));
      fetchDashboardStats(); // refresh counts
    } catch (error) {
      console.error('Error deleting enquiry:', error);
    }
  };

  // Product CRUD Handlers
  const handleOpenAddForm = () => {
    setFormType('add');
    setSelectedProductId('');
    setProdName('');
    setProdDesc('');
    setProdCat('Water Level Controllers');
    setProdFeatures('');
    setProdSpecsKey(['', '', '']);
    setProdSpecsVal(['', '', '']);
    setProdImageFile(null);
    setProdImageUrl('');
    setFormError('');
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (product) => {
    setFormType('edit');
    setSelectedProductId(product._id);
    setProdName(product.name);
    setProdDesc(product.description);
    setProdCat(product.category);
    
    // convert features array to comma-separated
    setProdFeatures(product.features?.join(', ') || '');

    // convert specifications Map to separate arrays
    const specs = product.specifications || {};
    const keys = Object.keys(specs);
    const vals = Object.values(specs);
    
    // pad to at least 3 fields
    while (keys.length < 3) {
      keys.push('');
      vals.push('');
    }
    
    setProdSpecsKey(keys);
    setProdSpecsVal(vals);
    setProdImageFile(null);
    setProdImageUrl(product.image || '');
    setFormError('');
    setIsFormOpen(true);
  };

  const handleProductDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts(products.filter(prod => prod._id !== id));
      fetchDashboardStats();
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormError('');

    if (!prodName || !prodDesc) {
      setFormError('Product Name and Description are required.');
      setFormSubmitting(false);
      return;
    }

    // Format features array
    const featuresArray = prodFeatures
      .split(',')
      .map(f => f.trim())
      .filter(f => f !== '');

    // Format specifications Map
    const specsObj = {};
    prodSpecsKey.forEach((key, idx) => {
      const val = prodSpecsVal[idx];
      if (key.trim() && val.trim()) {
        specsObj[key.trim()] = val.trim();
      }
    });

    // Create Multi-part FormData
    const formData = new FormData();
    formData.append('name', prodName);
    formData.append('description', prodDesc);
    formData.append('category', prodCat);
    formData.append('features', JSON.stringify(featuresArray));
    formData.append('specifications', JSON.stringify(specsObj));
    if (prodImageFile) {
      formData.append('image', prodImageFile);
    }

    try {
      if (formType === 'add') {
        await api.post('/products', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await api.put(`/products/${selectedProductId}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }
      
      setIsFormOpen(false);
      fetchProducts();
      fetchDashboardStats();
    } catch (err) {
      console.error(err);
      setFormError(err.response?.data?.message || 'Error saving product.');
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleAddSpecRow = () => {
    setProdSpecsKey([...prodSpecsKey, '']);
    setProdSpecsVal([...prodSpecsVal, '']);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <section className="relative min-h-screen bg-slate-50 pt-28 pb-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-6">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-800">Admin Dashboard</h1>
            <p className="text-slate-500 text-sm mt-1">Control products and manage customer queries.</p>
          </div>
          
          {/* Main Tabs Navigation */}
          <div className="flex gap-1.5 bg-slate-200/60 p-1.5 rounded-xl border border-slate-200 shrink-0">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                activeTab === 'overview' ? 'bg-white text-primary shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Overview
            </button>
            <button
              onClick={() => setActiveTab('enquiries')}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                activeTab === 'enquiries' ? 'bg-white text-primary shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              Enquiries ({enquiries.length})
            </button>
            <button
              onClick={() => setActiveTab('products')}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                activeTab === 'products' ? 'bg-white text-primary shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileSpreadsheet className="w-4 h-4" />
              Products ({products.length})
            </button>
          </div>
        </div>

        {/* OVERVIEW TAB CONTENT */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fade-in">
            {statsLoading ? (
              <div className="flex justify-center items-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : (
              stats && (
                <>
                  {/* Status Cards Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {/* Total Products */}
                    <div className="bg-white border border-slate-200 p-6 rounded-2xl flex items-center justify-between shadow-sm">
                      <div className="space-y-1">
                        <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Total Products</p>
                        <p className="text-3xl font-black text-slate-800">{stats.totalProducts}</p>
                      </div>
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                        <FileSpreadsheet className="w-6 h-6" />
                      </div>
                    </div>

                    {/* Total Enquiries */}
                    <div className="bg-white border border-slate-200 p-6 rounded-2xl flex items-center justify-between shadow-sm">
                      <div className="space-y-1">
                        <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Total Enquiries</p>
                        <p className="text-3xl font-black text-slate-800">{stats.totalEnquiries}</p>
                      </div>
                      <div className="w-12 h-12 bg-indigo-50/70 rounded-xl flex items-center justify-center text-indigo-500">
                        <MessageSquare className="w-6 h-6" />
                      </div>
                    </div>

                    {/* Pending */}
                    <div className="bg-white border border-slate-200 p-6 rounded-2xl flex items-center justify-between shadow-sm">
                      <div className="space-y-1">
                        <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Pending Enquiries</p>
                        <p className="text-3xl font-black text-amber-500">{stats.statusBreakdown?.pending}</p>
                      </div>
                      <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-500">
                        <Clock className="w-6 h-6" />
                      </div>
                    </div>

                    {/* Resolved */}
                    <div className="bg-white border border-slate-200 p-6 rounded-2xl flex items-center justify-between shadow-sm">
                      <div className="space-y-1">
                        <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Resolved Queries</p>
                        <p className="text-3xl font-black text-emerald-500">{stats.statusBreakdown?.resolved}</p>
                      </div>
                      <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-500">
                        <CheckCircle className="w-6 h-6" />
                      </div>
                    </div>
                  </div>

                  {/* Recent Activity Table */}
                  <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                    <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                      <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider">
                        Recent Enquiries
                      </h3>
                      <button
                        onClick={() => setActiveTab('enquiries')}
                        className="text-primary hover:underline text-xs font-bold flex items-center gap-1"
                      >
                        View All
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm text-left text-slate-500">
                        <thead className="text-xs uppercase bg-slate-50/40 text-slate-500 font-bold border-b border-slate-100">
                          <tr>
                            <th className="px-6 py-4">Customer Name</th>
                            <th className="px-6 py-4">Mobile</th>
                            <th className="px-6 py-4">City</th>
                            <th className="px-6 py-4">Product Needed</th>
                            <th className="px-6 py-4">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {stats.recentEnquiries?.map((enq) => (
                            <tr key={enq._id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/45 transition-colors">
                              <td className="px-6 py-4 font-bold text-slate-800">{enq.name}</td>
                              <td className="px-6 py-4">{enq.mobileNumber}</td>
                              <td className="px-6 py-4">{enq.city}</td>
                              <td className="px-6 py-4 font-medium text-slate-700">{enq.productRequired}</td>
                              <td className="px-6 py-4">
                                <span className={`px-2.5 py-1 text-[10px] uppercase font-bold tracking-widest rounded-full ${
                                  enq.status === 'Pending' ? 'bg-amber-50 text-amber-600 border border-amber-200' :
                                  enq.status === 'Contacted' ? 'bg-blue-50 text-blue-600 border border-blue-200' :
                                  'bg-emerald-50 text-emerald-600 border border-emerald-200'
                                }`}>
                                  {enq.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                          
                          {stats.recentEnquiries?.length === 0 && (
                            <tr>
                              <td colSpan="5" className="text-center py-8 text-slate-400">
                                No recent enquiries received.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )
            )}
          </div>
        )}

        {/* ENQUIRIES TAB CONTENT */}
        {activeTab === 'enquiries' && (
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden animate-fade-in">
            {enquiriesLoading ? (
              <div className="flex justify-center items-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-slate-500">
                  <thead className="text-xs uppercase bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-4">Customer</th>
                      <th className="px-6 py-4">Contact Info</th>
                      <th className="px-6 py-4">Product Required</th>
                      <th className="px-6 py-4">Message</th>
                      <th className="px-6 py-4">Status Action</th>
                      <th className="px-6 py-4 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enquiries.map((enq) => (
                      <tr key={enq._id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/30 transition-colors">
                        <td className="px-6 py-4">
                          <p className="font-bold text-slate-800">{enq.name}</p>
                          <p className="text-xs text-slate-400 mt-0.5">City: {enq.city}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-semibold text-slate-700">{enq.mobileNumber}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5">
                            {new Date(enq.createdAt).toLocaleString()}
                          </p>
                        </td>
                        <td className="px-6 py-4 font-semibold text-slate-800">
                          {enq.productRequired}
                        </td>
                        <td className="px-6 py-4 max-w-xs">
                          <p className="text-xs text-slate-600 line-clamp-2 italic">
                            {enq.message || 'No message provided.'}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <select
                            value={enq.status}
                            onChange={(e) => handleEnquiryStatusChange(enq._id, e.target.value)}
                            className={`text-xs font-bold rounded-lg border p-1.5 focus:outline-none cursor-pointer ${
                              enq.status === 'Pending' ? 'bg-amber-50 text-amber-600 border-amber-200' :
                              enq.status === 'Contacted' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                              'bg-emerald-50 text-emerald-600 border-emerald-200'
                            }`}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Resolved">Resolved</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => handleEnquiryDelete(enq._id)}
                            className="p-1.5 text-rose-500 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors cursor-pointer"
                            title="Delete Enquiry"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    
                    {enquiries.length === 0 && (
                      <tr>
                        <td colSpan="6" className="text-center py-12 text-slate-400">
                          No enquiries found in the database.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* PRODUCTS TAB CONTENT */}
        {activeTab === 'products' && (
          <div className="space-y-6 animate-fade-in">
            {/* Action Bar */}
            <div className="flex justify-end">
              <button
                onClick={handleOpenAddForm}
                className="btn-aqua-glow flex items-center gap-1.5 text-xs font-bold !py-2.5 !px-4 shadow-sm"
              >
                <Plus className="w-4.5 h-4.5" />
                Add Product
              </button>
            </div>

            {/* Form Drawer / Box (if open) */}
            {isFormOpen && (
              <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-md space-y-6">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-800">
                    {formType === 'add' ? 'Add New Product' : 'Edit Product'}
                  </h3>
                  <p className="text-slate-500 text-xs">Specify product characteristics, specifications, and upload its photo.</p>
                </div>

                <form onSubmit={handleProductSubmit} className="space-y-6">
                  {formError && (
                    <div className="p-3 bg-rose-50 text-rose-600 rounded-xl text-xs font-semibold border border-rose-100">
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    {/* Basic details left */}
                    <div className="md:col-span-8 space-y-4">
                      {/* Name */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                          Product Name
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Smart IoT Water Level Controller"
                          value={prodName}
                          onChange={(e) => setProdName(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        />
                      </div>

                      {/* Description */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                          Overview Description
                        </label>
                        <textarea
                          rows="4"
                          placeholder="Explain what the product does, what pumps it is suitable for..."
                          value={prodDesc}
                          onChange={(e) => setProdDesc(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                        />
                      </div>
                    </div>

                    {/* Category & Image right */}
                    <div className="md:col-span-4 space-y-4">
                      {/* Category */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                          Category
                        </label>
                        <select
                          value={prodCat}
                          onChange={(e) => setProdCat(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all cursor-pointer"
                        >
                          <option value="Water Level Controllers">Water Level Controllers</option>
                          <option value="Wireless Automation">Wireless Automation</option>
                          <option value="Motor Protection">Motor Protection</option>
                          <option value="Water Level Indicators">Water Level Indicators</option>
                          <option value="Smart IoT Controllers">Smart IoT Controllers</option>
                          <option value="Customized Solutions">Customized Solutions</option>
                        </select>
                      </div>

                      {/* Image Upload */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                          Product Image
                        </label>
                        
                        <div className="flex items-center gap-3">
                          <label className="flex flex-col items-center justify-center p-4 border border-dashed border-slate-300 hover:border-primary rounded-xl cursor-pointer bg-slate-50 text-slate-500 transition-colors w-1/2">
                            <Upload className="w-5 h-5 text-slate-400 mb-1" />
                            <span className="text-[10px] font-semibold text-center">Choose File</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => setProdImageFile(e.target.files[0])}
                              className="hidden"
                            />
                          </label>

                          <div className="w-1/2 flex items-center justify-center border border-slate-200 rounded-xl overflow-hidden bg-slate-100 aspect-square">
                            {prodImageFile ? (
                              <div className="p-1 flex flex-col items-center text-center text-xs">
                                <FileImage className="w-5 h-5 text-primary mb-1" />
                                <span className="text-[9px] line-clamp-1 max-w-[80px]">{prodImageFile.name}</span>
                              </div>
                            ) : prodImageUrl ? (
                              <img src={prodImageUrl} alt="Product preview" className="w-full h-full object-cover" />
                            ) : (
                              <span className="text-[9px] text-slate-400">No Image</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="h-[1px] bg-slate-100"></div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Features list */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        Key Features (Comma Separated)
                      </label>
                      <textarea
                        rows="3"
                        placeholder="e.g. Dry Run cutoff, Auto ON/OFF, LED display, 1-Year Warranty"
                        value={prodFeatures}
                        onChange={(e) => setProdFeatures(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                      />
                    </div>

                    {/* Specifications key-values */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                          Technical Specifications
                        </label>
                        <button
                          type="button"
                          onClick={handleAddSpecRow}
                          className="text-primary hover:underline text-xs font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add Row
                        </button>
                      </div>

                      <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                        {prodSpecsKey.map((key, idx) => (
                          <div key={idx} className="flex gap-2">
                            <input
                              type="text"
                              placeholder="Key (e.g. Phase)"
                              value={key}
                              onChange={(e) => {
                                const newKeys = [...prodSpecsKey];
                                newKeys[idx] = e.target.value;
                                setProdSpecsKey(newKeys);
                              }}
                              className="w-1/2 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 text-xs focus:outline-none"
                            />
                            <input
                              type="text"
                              placeholder="Value (e.g. Single)"
                              value={prodSpecsVal[idx] || ''}
                              onChange={(e) => {
                                const newVals = [...prodSpecsVal];
                                newVals[idx] = e.target.value;
                                setProdSpecsVal(newVals);
                              }}
                              className="w-1/2 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 text-xs focus:outline-none"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setIsFormOpen(false)}
                      className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-xs cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={formSubmitting}
                      className="btn-aqua-glow flex items-center gap-1.5 text-xs font-bold !py-2.5 !px-5"
                    >
                      {formSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        'Save Product'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Products Table */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
              {productsLoading ? (
                <div className="flex justify-center items-center py-20">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left text-slate-500">
                    <thead className="text-xs uppercase bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-4">Image</th>
                        <th className="px-6 py-4">Product Name</th>
                        <th className="px-6 py-4">Category</th>
                        <th className="px-6 py-4">Key Specifications</th>
                        <th className="px-6 py-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((prod) => {
                        const specs = prod.specifications || {};
                        const specSummary = Object.entries(specs)
                          .slice(0, 2)
                          .map(([k, v]) => `${k}: ${v}`)
                          .join(', ');

                        return (
                          <tr key={prod._id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/30 transition-colors">
                            <td className="px-6 py-4 w-20">
                              <div className="w-12 h-12 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center">
                                {prod.image ? (
                                  <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" />
                                ) : (
                                  <FileImage className="w-5 h-5 text-slate-400" />
                                )}
                              </div>
                            </td>
                            <td className="px-6 py-4 max-w-sm">
                              <p className="font-bold text-slate-800 leading-tight">{prod.name}</p>
                              <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider">Slug: {prod.slug}</p>
                            </td>
                            <td className="px-6 py-4">
                              <span className="px-2.5 py-1 text-[10px] font-bold rounded-full bg-slate-100 text-slate-600 border border-slate-200 uppercase tracking-widest">
                                {prod.category}
                              </span>
                            </td>
                            <td className="px-6 py-4 max-w-xs text-xs text-slate-500">
                              <span className="line-clamp-1 italic">{specSummary || 'No specs declared'}</span>
                            </td>
                            <td className="px-6 py-4 text-center">
                              <div className="flex justify-center gap-2">
                                <button
                                  onClick={() => handleOpenEditForm(prod)}
                                  className="p-1.5 text-blue-500 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
                                  title="Edit Product"
                                >
                                  <Edit className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleProductDelete(prod._id)}
                                  className="p-1.5 text-rose-500 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors cursor-pointer"
                                  title="Delete Product"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                      
                      {products.length === 0 && (
                        <tr>
                          <td colSpan="5" className="text-center py-12 text-slate-400">
                            No products found in the database.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminDashboard;
