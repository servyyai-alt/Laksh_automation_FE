import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, CheckCircle2, ShoppingCart, MessageSquare, Info, Shield } from 'lucide-react';
import api from '../services/api';
import BubbleEffect from '../components/BubbleEffect';
import EnquiryModal from '../components/EnquiryModal';

const ProductDetails = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await api.get(`/products/slug/${slug}`);
        setProduct(res.data);
      } catch (err) {
        console.error(err);
        setError('Product not found or failed to load.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-waterBg">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-waterBg p-4">
        <p className="text-slate-600 font-bold text-lg mb-4">{error || 'Product not found'}</p>
        <Link to="/" className="btn-aqua-glow flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    );
  }

  const { name, description, category, features, image, specifications } = product;

  // convert Map/Object to Array of entries for mapping
  const specList = specifications 
    ? (specifications instanceof Map 
       ? Array.from(specifications.entries()) 
       : Object.entries(specifications))
    : [];

  return (
    <>
      <Helmet>
        <title>{`${name} | Laksh Automations`}</title>
        <meta name="description" content={`${description.substring(0, 150)}...`} />
        <meta name="keywords" content={`Automatic Water Level Controller, ${name}, ${category}, Water Pump Controller Coimbatore`} />
        <link rel="canonical" href={`http://www.lakshautomations.com/product/${slug}`} />
        <meta property="og:title" content={`${name} | Laksh Automations`} />
        <meta property="og:description" content={description.substring(0, 150)} />
        <meta property="og:url" content={`http://www.lakshautomations.com/product/${slug}`} />
        {image && <meta property="og:image" content={image} />}
      </Helmet>

      <section className="relative pt-32 pb-20 bg-gradient-to-b from-blue-50 to-white overflow-hidden min-h-screen">
        <BubbleEffect />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb / Back button */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-slate-500 hover:text-primary font-bold text-sm mb-8 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Home
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Image and Specs Table */}
            <div className="lg:col-span-5 space-y-6">
              {/* Product Image */}
              <div className="glass-panel p-2 rounded-3xl border border-white/50 shadow-md aspect-square overflow-hidden flex items-center justify-center bg-white relative">
                {image ? (
                  <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/10 to-secondary/5 flex items-center justify-center rounded-2xl">
                    <svg className="w-32 h-32 text-primary/30" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Technical Specifications Table */}
              {specList.length > 0 && (
                <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm">
                  <h3 className="font-extrabold text-slate-800 text-sm mb-4 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-2">
                    <Info className="w-4 h-4 text-primary" />
                    Technical Specifications
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left text-slate-600">
                      <tbody>
                        {specList.map(([key, val]) => (
                          <tr key={key} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/55 transition-colors">
                            <td className="py-2.5 font-bold text-slate-700 w-1/2">{key}</td>
                            <td className="py-2.5 text-slate-600 w-1/2">{val}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Name, Description, Features, CTA */}
            <div className="lg:col-span-7 space-y-6">
              <span className="bg-primary/10 border border-primary/20 text-primary text-xs uppercase font-extrabold tracking-widest px-3.5 py-1.5 rounded-full">
                {category}
              </span>
              
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                {name}
              </h1>

              <div className="h-[1px] w-full bg-slate-200"></div>

              <div className="space-y-4">
                <h3 className="text-slate-800 font-extrabold text-sm uppercase tracking-wider">Product Overview</h3>
                <p className="text-slate-600 text-base leading-relaxed whitespace-pre-line">
                  {description}
                </p>
              </div>

              {/* Features List */}
              {features && features.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-slate-800 font-extrabold text-sm uppercase tracking-wider flex items-center gap-2">
                    <Shield className="w-4.5 h-4.5 text-primary" />
                    Key Features & Advantages
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-600 font-medium">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA Action Block */}
              <div className="pt-6">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-primary/10 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-center sm:text-left">
                    <h4 className="font-extrabold text-slate-800 text-base">Interested in this product?</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Get a customized pricing and installation quote.</p>
                  </div>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="btn-aqua-glow flex items-center gap-2 whitespace-nowrap !py-3 !px-6 shadow-md"
                  >
                    <MessageSquare className="w-4.5 h-4.5" />
                    Request Price Quote
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedProduct={name}
      />
    </>
  );
};

export default ProductDetails;
