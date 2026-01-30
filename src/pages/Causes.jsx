import React from 'react';
import DonateButton from '../components/DonateButton';

const Causes = () => {
    const programs = [
        {
            title: 'Education for All',
            description: 'We provide free education, books, and learning materials to underprivileged children in rural areas.',
            icon: '📚',
            impact: {
                students: '5,000+',
                schools: '15',
                scholarships: '500+',
            },
            image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600',
        },
        {
            title: 'Healthcare Initiatives',
            description: 'Free medical camps, health checkups, and medicine distribution in remote villages.',
            icon: '🏥',
            impact: {
                patients: '3,000+',
                camps: '50+',
                villages: '25',
            },
            image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600',
        },
        {
            title: 'Women Empowerment',
            description: 'Skill development, vocational training, and entrepreneurship support for women.',
            icon: '👩‍💼',
            impact: {
                women: '2,000+',
                businesses: '150+',
                workshops: '100+',
            },
            image: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=600',
        },
        {
            title: 'Community Development',
            description: 'Building sustainable infrastructure and creating livelihood opportunities.',
            icon: '🏘️',
            impact: {
                projects: '30+',
                families: '1,500+',
                jobs: '500+',
            },
            image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600',
        },
        {
            title: 'Clean Water Access',
            description: 'Installing water purification systems and wells in water-scarce regions.',
            icon: '💧',
            impact: {
                wells: '40+',
                filters: '200+',
                beneficiaries: '8,000+',
            },
            image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600',
        },
        {
            title: 'Environmental Conservation',
            description: 'Tree plantation drives, waste management, and environmental awareness programs.',
            icon: '🌳',
            impact: {
                trees: '10,000+',
                cleanups: '25+',
                volunteers: '500+',
            },
            image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600',
        },
    ];

    return (
        <div>
            {/* Header */}
            <section className="bg-gradient-to-br from-accent-500 to-accent-700 text-white py-20">
                <div className="section-container text-center">
                    <h1 className="text-5xl font-bold mb-6 font-heading">Our Causes</h1>
                    <p className="text-xl max-w-3xl mx-auto opacity-90">
                        Driving positive change through targeted programs that address critical social needs
                    </p>
                </div>
            </section>

            {/* Programs Grid */}
            <section className="section-container">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {programs.map((program, index) => (
                        <div key={index} className="card hover-lift group">
                            <div className="relative h-48 bg-gradient-to-br from-primary-100 to-secondary-100 overflow-hidden">
                                <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-20 group-hover:scale-110 transition-transform duration-300">
                                    {program.icon}
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-2xl font-bold text-gray-800 font-heading">
                                        {program.title}
                                    </h3>
                                    <span className="text-3xl">{program.icon}</span>
                                </div>

                                <p className="text-gray-600 mb-4 leading-relaxed">
                                    {program.description}
                                </p>

                                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Impact So Far:</h4>
                                    <div className="grid grid-cols-3 gap-2 text-center">
                                        {Object.entries(program.impact).map(([key, value]) => (
                                            <div key={key}>
                                                <div className="text-lg font-bold text-primary-600">{value}</div>
                                                <div className="text-xs text-gray-500 capitalize">{key}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <button className="w-full btn-primary text-sm">
                                    Support This Cause
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gray-50">
                <div className="section-container text-center">
                    <h2 className="text-4xl font-bold text-gray-800 mb-6 font-heading">
                        Choose Where Your Donation Goes
                    </h2>
                    <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                        Your contribution will directly support the programs you care about most
                    </p>
                    <DonateButton />
                </div>
            </section>
        </div>
    );
};

export default Causes;
