import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

const Contact = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm();

    const onSubmit = async (data) => {
        // Simulate form submission
        console.log('Contact form submitted:', data);
        setIsSubmitted(true);
        reset();

        // Reset success message after 5 seconds
        setTimeout(() => {
            setIsSubmitted(false);
        }, 5000);
    };

    return (
        <div>
            {/* Header */}
            <section className="bg-gradient-to-br from-primary-500 to-primary-700 text-white py-20">
                <div className="section-container text-center">
                    <h1 className="text-5xl font-bold mb-6 font-heading">Contact Us</h1>
                    <p className="text-xl max-w-3xl mx-auto opacity-90">
                        Have questions? We'd love to hear from you.
                    </p>
                </div>
            </section>

            <section className="section-container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Information */}
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800 mb-6 font-heading">
                            Get in Touch
                        </h2>
                        <p className="text-gray-600 mb-8 text-lg">
                            Whether you want to volunteer, partner with us, or simply learn more about our work,
                            we're here to help. Reach out and let's create change together.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <span className="text-2xl">📧</span>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-1">Email</h3>
                                    <p className="text-gray-600">contact@hopefoundation.org</p>
                                    <p className="text-gray-600">info@hopefoundation.org</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <span className="text-2xl">📞</span>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-1">Phone</h3>
                                    <p className="text-gray-600">+91 98765 43210</p>
                                    <p className="text-gray-600">+91 98765 43211</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <span className="text-2xl">📍</span>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-1">Address</h3>
                                    <p className="text-gray-600">
                                        123 Hope Street, Andheri West<br />
                                        Mumbai, Maharashtra 400058<br />
                                        India
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <span className="text-2xl">⏰</span>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-1">Office Hours</h3>
                                    <p className="text-gray-600">Monday - Friday: 9:00 AM - 6:00 PM</p>
                                    <p className="text-gray-600">Saturday: 10:00 AM - 4:00 PM</p>
                                </div>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="mt-8">
                            <h3 className="font-semibold text-gray-800 mb-4">Follow Us</h3>
                            <div className="flex space-x-4">
                                {['📘', '🐦', '📷', '💼'].map((icon, index) => (
                                    <a
                                        key={index}
                                        href="#"
                                        className="w-12 h-12 bg-primary-100 hover:bg-primary-500 rounded-lg flex items-center justify-center text-2xl transition-all duration-300 hover:scale-110"
                                    >
                                        {icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white rounded-2xl shadow-xl p-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 font-heading">
                            Send us a Message
                        </h2>

                        {isSubmitted && (
                            <div className="bg-accent-100 border-l-4 border-accent-500 text-accent-700 p-4 mb-6 rounded">
                                <p className="font-semibold">Thank you for reaching out!</p>
                                <p className="text-sm">We'll get back to you within 24 hours.</p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Subject *
                                </label>
                                <input
                                    type="text"
                                    {...register('subject', {
                                        required: 'Subject is required',
                                    })}
                                    className="input-field"
                                    placeholder="How can we help?"
                                />
                                {errors.subject && (
                                    <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Message *
                                </label>
                                <textarea
                                    {...register('message', {
                                        required: 'Message is required',
                                        minLength: { value: 10, message: 'Message must be at least 10 characters' },
                                    })}
                                    className="input-field"
                                    rows="5"
                                    placeholder="Tell us more about your inquiry..."
                                ></textarea>
                                {errors.message && (
                                    <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                                )}
                            </div>

                            <button type="submit" className="w-full btn-primary">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
