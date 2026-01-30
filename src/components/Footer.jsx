import React from 'react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { name: 'Facebook', icon: '📘', url: '#' },
        { name: 'Twitter', icon: '🐦', url: '#' },
        { name: 'Instagram', icon: '📷', url: '#' },
        { name: 'LinkedIn', icon: '💼', url: '#' },
    ];

    const quickLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Our Causes', path: '/causes' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* About Section */}
                    <div>
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-xl">❤️</span>
                            </div>
                            <h3 className="text-xl font-bold font-heading">Hope Foundation</h3>
                        </div>
                        <p className="text-gray-400 mb-4">
                            Creating positive change through education, healthcare, and community development.
                            Together, we can make a difference.
                        </p>
                        <div className="space-y-2 text-sm text-gray-400">
                            <p>📧 contact@hopefoundation.org</p>
                            <p>📞 +91 98765 43210</p>
                            <p>📍 Mumbai, Maharashtra, India</p>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 font-heading">Quick Links</h3>
                        <ul className="space-y-2">
                            {quickLinks.map((link) => (
                                <li key={link.path}>
                                    <a
                                        href={link.path}
                                        className="text-gray-400 hover:text-primary-400 transition-colors duration-200"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* NGO Information & Social Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 font-heading">Connect With Us</h3>
                        <div className="flex space-x-4 mb-6">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.url}
                                    className="text-2xl hover:scale-110 transition-transform duration-200"
                                    aria-label={social.name}
                                    title={social.name}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>

                        <div className="bg-gray-800 p-4 rounded-lg">
                            <h4 className="text-sm font-semibold mb-2">NGO Registration</h4>
                            <p className="text-xs text-gray-400">Reg. No: NGO/2020/12345</p>
                            <p className="text-xs text-gray-400">80G & 12A Certified</p>
                            <p className="text-xs text-gray-400 mt-2">
                                All donations are tax-deductible under Section 80G of Income Tax Act.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-gray-800 mt-8 pt-8 text-center">
                    <p className="text-gray-400 text-sm">
                        © {currentYear} Hope Foundation. All rights reserved. Made with ❤️ for a better tomorrow.
                    </p>
                    <p className="text-gray-500 text-xs mt-2">
                        Together, we can create lasting change in communities across India.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
