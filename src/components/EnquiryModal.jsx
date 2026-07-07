import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Send, Loader2 } from 'lucide-react';
import api from '../services/api';

const EnquiryModal = ({ isOpen, onClose, selectedProduct = '' }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: '',
      mobileNumber: '',
      city: '',
      productRequired: selectedProduct,
      message: ''
    }
  });

  // Keep product selection in sync with props
  useEffect(() => {
    if (selectedProduct) {
      setValue('productRequired', selectedProduct);
    }
  }, [selectedProduct, setValue]);

  // Reset form when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setIsSubmitted(false);
      setServerError('');
      if (!selectedProduct) {
        reset({
          name: '',
          mobileNumber: '',
          city: '',
          productRequired: '',
          message: ''
        });
      }
    }
  }, [isOpen, reset, selectedProduct]);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setServerError('');
    try {
      await api.post('/enquiries', data);
      setIsSubmitted(true);
      reset();
    } catch (error) {
      console.error(error);
      const msg = error.response?.data?.message || 'Something went wrong. Please try again.';
      setServerError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white border border-primary/10 shadow-2xl z-10"
          >
            {/* Top wave background */}
            <div className="bg-gradient-to-r from-primary to-secondary p-6 text-white relative">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 rounded-full p-1.5 bg-white/10 hover:bg-white/20 transition-colors text-white"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-2xl font-extrabold tracking-tight">Quick Product Enquiry</h3>
              <p className="text-white/80 text-xs mt-1">
                India's Trusted Smart Water Management Solutions
              </p>
            </div>

            {/* Form Body */}
            <div className="p-6 md:p-8">
              {isSubmitted ? (
                /* Success View */
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center text-center py-8"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-4 text-emerald-500 shadow-inner">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-800">Enquiry Submitted!</h4>
                  <p className="text-slate-500 text-sm mt-3 leading-relaxed max-w-sm">
                    Thank you for reaching out. Our expert technical team in Coimbatore will review your requirements and contact you within 24 hours.
                  </p>
                  <button
                    onClick={onClose}
                    className="btn-aqua-glow mt-8 font-semibold"
                  >
                    Got it, thanks!
                  </button>
                </motion.div>
              ) : (
                /* Form View */
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  {serverError && (
                    <div className="p-3 bg-rose-50 text-rose-600 rounded-xl text-xs font-semibold text-center border border-rose-100">
                      {serverError}
                    </div>
                  )}

                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Anand Kumar"
                      {...register('name', { required: 'Name is required' })}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all ${
                        errors.name ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200'
                      }`}
                    />
                    {errors.name && (
                      <span className="text-rose-500 text-xs mt-1 block font-medium">
                        {errors.name.message}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Mobile */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        Mobile Number
                      </label>
                      <input
                        type="tel"
                        placeholder="e.g. 9876543210"
                        {...register('mobileNumber', {
                          required: 'Mobile number is required',
                          pattern: {
                            value: /^[0-9]{10,15}$/,
                            message: 'Must be 10 to 15 digits'
                          }
                        })}
                        className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all ${
                          errors.mobileNumber ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200'
                        }`}
                      />
                      {errors.mobileNumber && (
                        <span className="text-rose-500 text-xs mt-1 block font-medium">
                          {errors.mobileNumber.message}
                        </span>
                      )}
                    </div>

                    {/* City */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        City / Town
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Coimbatore"
                        {...register('city', { required: 'City is required' })}
                        className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all ${
                          errors.city ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200'
                        }`}
                      />
                      {errors.city && (
                        <span className="text-rose-500 text-xs mt-1 block font-medium">
                          {errors.city.message}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Product required */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Product Required
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Wireless Water Level Controller"
                      {...register('productRequired', { required: 'Product required is specified' })}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all ${
                        errors.productRequired ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200'
                      }`}
                    />
                    {errors.productRequired && (
                      <span className="text-rose-500 text-xs mt-1 block font-medium">
                        {errors.productRequired.message}
                      </span>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Your Message (Optional)
                    </label>
                    <textarea
                      rows="3"
                      placeholder="Share details about your tank setup, motor HP, etc."
                      {...register('message')}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-aqua-glow w-full flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Sending Enquiry...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Submit Enquiry
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default EnquiryModal;
