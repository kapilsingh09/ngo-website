import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { createDonationOrder, verifyPayment } from '../services/api';

const DonationForm = () => {
    const [isProcessing, setIsProcessing] = useState(false);
    const [selectedAmount, setSelectedAmount] = useState(null);
    const [showSuccess, setShowSuccess] = useState(false);
    const [donationDetails, setDonationDetails] = useState(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        watch,
    } = useForm();

    const customAmount = watch('amount');
    const presetAmounts = [500, 1000, 2000, 5000];

    const handleAmountSelect = (amount) => {
        setSelectedAmount(amount);
        setValue('amount', amount);
    };

    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handlePayment = async (formData) => {
        try {
            setIsProcessing(true);

            // Load Razorpay script
            const scriptLoaded = await loadRazorpayScript();
            if (!scriptLoaded) {
                alert('Failed to load payment gateway. Please try again.');
                setIsProcessing(false);
                return;
            }

            // Create order on backend
            const orderResponse = await createDonationOrder({
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                amount: Number(formData.amount),
            });

            if (!orderResponse.success) {
                throw new Error(orderResponse.message || 'Order creation failed');
            }

            const { orderId, amount, currency, keyId } = orderResponse.data;

            // Configure Razorpay Checkout
            const options = {
                key: keyId,
                amount: amount,
                currency: currency,
                name: 'Hope Foundation',
                description: 'Donation for Social Cause',
                order_id: orderId,
                prefill: {
                    name: formData.name,
                    email: formData.email,
                    contact: formData.phone,
                },
                theme: {
                    color: '#4A90E2',
                },
                handler: async function (response) {
                    // Payment successful - verify on backend
                    try {
                        const verifyResponse = await verifyPayment({
                            razorpayOrderId: response.razorpay_order_id,
                            razorpayPaymentId: response.razorpay_payment_id,
                            razorpaySignature: response.razorpay_signature,
                        });

                        if (verifyResponse.success) {
                            setDonationDetails({
                                name: formData.name,
                                amount: formData.amount,
                                ...verifyResponse.data,
                            });
                            setShowSuccess(true);
                        } else {
                            alert('Payment verification failed. Please contact support.');
                        }
                    } catch (error) {
                        console.error('Verification error:', error);
                        alert('Payment verification failed. Please contact support with your payment ID.');
                    } finally {
                        setIsProcessing(false);
                    }
                },
                modal: {
                    ondismiss: function () {
                        setIsProcessing(false);
                        console.log('Payment cancelled by user');
                    },
                },
            };

            // Open Razorpay Checkout
            const razorpay = new window.Razorpay(options);
            razorpay.open();
        } catch (error) {
            console.error('Payment error:', error);
            alert(error.message || 'Something went wrong. Please try again.');
            setIsProcessing(false);
        }
    };

    if (showSuccess && donationDetails) {
        return (
            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl mx-auto text-center animate-fade-in">
                <div className="w-20 h-20 bg-gradient-to-br from-accent-400 to-accent-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-4xl">✓</span>
                </div>
                <h2 className="text-3xl font-bold text-gray-800 mb-4 font-heading">
                    Thank You for Your Generosity!
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                    Your donation of <span className="font-bold text-primary-500">₹{donationDetails.amount}</span> has been received successfully.
                </p>
                <div className="bg-gray-50 rounded-lg p-6 mb-6 text-left">
                    <h3 className="font-semibold text-gray-700 mb-3">Donation Details:</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                        <p><span className="font-medium">Name:</span> {donationDetails.name}</p>
                        <p><span className="font-medium">Amount:</span> ₹{donationDetails.amount}</p>
                        <p><span className="font-medium">Donation ID:</span> {donationDetails.donationId}</p>
                    </div>
                </div>
                <p className="text-sm text-gray-500 mb-6">
                    A confirmation email has been sent to your registered email address.
                    Your contribution will help us create lasting change in communities.
                </p>
                <button
                    onClick={() => {
                        setShowSuccess(false);
                        setDonationDetails(null);
                        setSelectedAmount(null);
                        setValue('amount', '');
                    }}
                    className="btn-primary"
                >
                    Make Another Donation
                </button>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2 font-heading">
                    Make a Donation
                </h2>
                <p className="text-gray-600">
                    Your contribution helps us create positive change in communities
                </p>
            </div>

            <form onSubmit={handleSubmit(handlePayment)} className="space-y-6">
                {/* Amount Selection */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Select Amount *
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                        {presetAmounts.map((amount) => (
                            <button
                                key={amount}
                                type="button"
                                onClick={() => handleAmountSelect(amount)}
                                className={`py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${selectedAmount === amount
                                        ? 'bg-primary-500 text-white shadow-lg scale-105'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                ₹{amount}
                            </button>
                        ))}
                    </div>
                    <div>
                        <label className="block text-sm text-gray-600 mb-2">
                            Or enter custom amount
                        </label>
                        <input
                            type="number"
                            {...register('amount', {
                                required: 'Amount is required',
                                min: { value: 1, message: 'Minimum amount is ₹1' },
                            })}
                            className="input-field"
                            placeholder="Enter custom amount"
                            onChange={(e) => setSelectedAmount(null)}
                        />
                        {errors.amount && (
                            <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>
                        )}
                    </div>
                </div>

                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Full Name *
                        </label>
                        <input
                            type="text"
                            {...register('name', {
                                required: 'Name is required',
                                minLength: { value: 2, message: 'Name must be at least 2 characters' },
                            })}
                            className="input-field"
                            placeholder="John Doe"
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Email Address *
                        </label>
                        <input
                            type="email"
                            {...register('email', {
                                required: 'Email is required',
                                pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                    message: 'Invalid email address',
                                },
                            })}
                            className="input-field"
                            placeholder="john@example.com"
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                        )}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number *
                    </label>
                    <input
                        type="tel"
                        {...register('phone', {
                            required: 'Phone number is required',
                            pattern: {
                                value: /^[6-9]\d{9}$/,
                                message: 'Invalid Indian phone number',
                            },
                        })}
                        className="input-field"
                        placeholder="9876543210"
                    />
                    {errors.phone && (
                        <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                    )}
                </div>

                {/* Trust Indicators */}
                <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-lg p-4">
                    <div className="flex items-center justify-center space-x-6 text-sm text-gray-700">
                        <div className="flex items-center space-x-2">
                            <span className="text-xl">🔒</span>
                            <span>Secure Payment</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="text-xl">✓</span>
                            <span>80G Certified</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="text-xl">💳</span>
                            <span>Razorpay Gateway</span>
                        </div>
                    </div>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isProcessing}
                    className={`w-full btn-secondary text-lg py-4 flex items-center justify-center space-x-2 ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                >
                    {isProcessing ? (
                        <>
                            <span className="animate-spin">⏳</span>
                            <span>Processing...</span>
                        </>
                    ) : (
                        <>
                            <span>❤️</span>
                            <span>Donate {customAmount ? `₹${customAmount}` : 'Now'}</span>
                        </>
                    )}
                </button>

                <p className="text-xs text-gray-500 text-center">
                    By clicking "Donate Now", you agree to our terms and conditions.
                    All donations are tax-deductible under Section 80G.
                </p>
            </form>
        </div>
    );
};

export default DonationForm;
