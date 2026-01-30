import React from 'react';
import DonationForm from '../components/DonationForm';

const Donate = () => {
    const whyDonate = [
        {
            title: '100% Transparency',
            description: 'Track exactly where your donation goes',
            icon: '🔍',
        },
        {
            title: 'Tax Benefits',
            description: '80G certification for tax deductions',
            icon: '💰',
        },
        {
            title: 'Direct Impact',
            description: 'Your money directly helps communities',
            icon: '🎯',
        },
        {
            title: 'Secure Payments',
            description: 'Protected by Razorpay gateway',
            icon: '🔒',
        },
    ];

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Header */}
            <section className="bg-gradient-to-br from-secondary-500 to-secondary-700 text-white py-16">
                <div className="section-container text-center">
                    <h1 className="text-5xl font-bold mb-4 font-heading">Make a Donation</h1>
                    <p className="text-xl max-w-2xl mx-auto opacity-90">
                        Your generosity creates opportunities and transforms lives
                    </p>
                </div>
            </section>

            {/* Why Donate */}
            <section className="section-container">
                <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center font-heading">
                    Why Donate to Hope Foundation?
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {whyDonate.map((reason, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl p-6 text-center shadow-md hover-lift"
                        >
                            <div className="text-5xl mb-3">{reason.icon}</div>
                            <h3 className="text-lg font-bold text-gray-800 mb-2">
                                {reason.title}
                            </h3>
                            <p className="text-gray-600 text-sm">{reason.description}</p>
                        </div>
                    ))}
                </div>

                {/* Donation Form */}
                <DonationForm />

                {/* Additional Info */}
                <div className="mt-12 max-w-2xl mx-auto">
                    <div className="bg-white rounded-xl shadow-lg p-8">
                        <h3 className="text-2xl font-bold text-gray-800 mb-4 font-heading">
                            Your Impact
                        </h3>
                        <div className="space-y-3 text-gray-700">
                            <p className="flex items-start">
                                <span className="text-primary-500 mr-2 text-xl">•</span>
                                <span>₹500 can provide school supplies for 2 children</span>
                            </p>
                            <p className="flex items-start">
                                <span className="text-primary-500 mr-2 text-xl">•</span>
                                <span>₹1,000 can sponsor a health checkup for 5 people</span>
                            </p>
                            <p className="flex items-start">
                                <span className="text-primary-500 mr-2 text-xl">•</span>
                                <span>₹2,000 can support vocational training for 1 woman</span>
                            </p>
                            <p className="flex items-start">
                                <span className="text-primary-500 mr-2 text-xl">•</span>
                                <span>₹5,000 can help build a community water well</span>
                            </p>
                        </div>
                    </div>

                    <div className="mt-6 bg-accent-50 rounded-xl p-6 border-l-4 border-accent-500">
                        <h4 className="font-bold text-gray-800 mb-2">Tax Deduction Information</h4>
                        <p className="text-sm text-gray-700">
                            Hope Foundation is registered under Section 80G and 12A of the Income Tax Act.
                            You can claim 50% of your donation as a tax deduction. We'll email you a receipt
                            immediately after your donation for tax filing purposes.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Donate;
