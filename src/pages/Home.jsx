import React from 'react';
import Hero from '../components/Hero';
import DonateButton from '../components/DonateButton';

const Home = () => {
    const causes = [
        {
            title: 'Education for All',
            description: 'Providing quality education and learning resources to underprivileged children.',
            icon: '📚',
            impact: '5,000+ students',
        },
        {
            title: 'Healthcare Support',
            description: 'Free medical camps and healthcare services for rural communities.',
            icon: '🏥',
            impact: '3,000+ patients',
        },
        {
            title: 'Women Empowerment',
            description: 'Skill development and employment opportunities for women.',
            icon: '👩‍💼',
            impact: '2,000+ women',
        },
    ];

    const testimonials = [
        {
            name: 'Priya Sharma',
            location: 'Mumbai',
            text: 'Hope Foundation changed my life. Through their skill development program, I learned tailoring and now run my own business.',
            avatar: '👩',
        },
        {
            name: 'Rajesh Kumar',
            location: 'Delhi',
            text: 'The free medical camp in our village helped my mother get treatment she needed. Forever grateful to this organization.',
            avatar: '👨',
        },
    ];

    return (
        <div>
            {/* Hero Section */}
            <Hero />

            {/* Impact Section */}
            <section className="section-container bg-gray-50">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-800 mb-4 font-heading">
                        Our Impact
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Creating meaningful change across communities in India
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {causes.map((cause, index) => (
                        <div
                            key={index}
                            className="card hover-lift p-8 text-center"
                        >
                            <div className="text-6xl mb-4">{cause.icon}</div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-3 font-heading">
                                {cause.title}
                            </h3>
                            <p className="text-gray-600 mb-4">{cause.description}</p>
                            <div className="inline-block bg-primary-100 text-primary-700 px-4 py-2 rounded-full font-semibold text-sm">
                                {cause.impact}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Testimonials */}
            <section className="section-container">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-800 mb-4 font-heading">
                        Stories of Change
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Real stories from people whose lives we've touched
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl shadow-lg p-8 hover-lift"
                        >
                            <div className="flex items-center mb-4">
                                <div className="text-5xl mr-4">{testimonial.avatar}</div>
                                <div>
                                    <h4 className="font-bold text-gray-800 text-lg">
                                        {testimonial.name}
                                    </h4>
                                    <p className="text-gray-500 text-sm">{testimonial.location}</p>
                                </div>
                            </div>
                            <p className="text-gray-600 italic leading-relaxed">
                                "{testimonial.text}"
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
                <div className="section-container text-center">
                    <h2 className="text-4xl font-bold mb-6 font-heading">
                        Your Contribution Matters
                    </h2>
                    <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                        Every donation, big or small, helps us reach more people and create lasting impact.
                        Join us in building a better tomorrow.
                    </p>
                    <DonateButton className="bg-white text-primary-600 hover:bg-gray-100 shadow-2xl" />
                </div>
            </section>
        </div>
    );
};

export default Home;
