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
            name: 'Kavita Rawat',
            location: 'Dehradun',
            text: 'Vocational training program helped me start my own tailoring business.',
            avatar: '👩',
        },
        {
            name: 'Suresh Bisht',
            location: 'Haridwar',
            text: 'Medical camp provided free treatment for my family members.',
            avatar: '👨',
        },
        {
            name: 'Anita Negi',
            location: 'Haldwani, Nainital',
            text: 'Education support helped my children continue their studies.',
            avatar: '👩',
        },
        {
            name: 'Rakesh Arya',
            location: 'Almora',
            text: 'Clean water initiative brought safe drinking water to our village.',
            avatar: '👨',
        },
        {
            name: 'Meera Joshi',
            location: 'Pithoragarh',
            text: 'Women empowerment workshops gave me confidence and skills.',
            avatar: '👩',
        },
        {
            name: 'Vijay Singh',
            location: 'Pauri Garhwal',
            text: 'Community development project created sustainable jobs in our area.',
            avatar: '👨',
        },
        {
            name: 'Sunita Panwar',
            location: 'Udham Singh Nagar',
            text: 'Skill development program helped me become financially independent.',
            avatar: '👩',
        },
        {
            name: 'Deepak Rawat',
            location: 'Chamoli',
            text: 'Solar energy project brought electricity to our remote village.',
            avatar: '👨',
        },
        {
            name: 'Priya Bhatt',
            location: 'Tehri Garhwal',
            text: 'Healthcare camp provided essential medicines for elderly in our community.',
            avatar: '👩',
        },
        {
            name: 'Ramesh Kandari',
            location: 'Rudraprayag',
            text: 'Agricultural training improved our farming techniques and income.',
            avatar: '👨',
        },
        {
            name: 'Laxmi Devi',
            location: 'Champawat',
            text: 'Literacy program helped me learn to read and write at age 45.',
            avatar: '👩',
        },
        {
            name: 'Ashok Semwal',
            location: 'Bageshwar',
            text: 'Livelihood support helped me establish a small dairy business.',
            avatar: '👨',
        },
        {
            name: 'Geeta Joshi',
            location: 'Uttarkashi',
            text: 'Handicraft training enabled me to sell products and support my family.',
            avatar: '👩',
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

            {/* Testimonials - Infinite Scrolling Carousel */}
            <section className="section-container overflow-hidden">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-800 mb-4 font-heading">
                        Stories of Change
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Real stories from people whose lives we've touched
                    </p>
                </div>

                <div className="relative py-4">
                    {/* Scrolling Container */}
                    <div className="overflow-hidden">
                        <div className="flex h-60 gap-6 animate-scroll hover:pause-animation">
                            {/* First set of testimonials */}
                            {testimonials.map((testimonial, index) => (
                                <div
                                    key={`first-${index}`}
                                    className="group flex-shrink-0 h-48 w-80 bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-500 ease-in-out hover:-translate-y-2 cursor-pointer"
                                >
                                    <div className="flex items-center mb-4">
                                        <div className="w-14 h-14 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full flex items-center justify-center text-3xl mr-3 group-hover:scale-110 transition-transform duration-500 ease-in-out">
                                            {testimonial.avatar}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-800 text-base group-hover:text-primary-600 transition-colors duration-300">
                                                {testimonial.name}
                                            </h4>
                                            <p className="text-gray-500 text-sm flex items-center gap-1">
                                                📍 {testimonial.location}
                                            </p>
                                        </div>
                                    </div>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        "{testimonial.text}"
                                    </p>
                                </div>
                            ))}

                            {/* Duplicate set for infinite scroll effect */}
                            {testimonials.map((testimonial, index) => (
                                <div
                                    key={`second-${index}`}
                                    className="group flex-shrink-0 w-80 bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-500 ease-in-out hover:-translate-y-2 cursor-pointer"
                                >
                                    <div className="flex items-center mb-4">
                                        <div className="w-14 h-14 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full flex items-center justify-center text-3xl mr-3 group-hover:scale-110 transition-transform duration-500 ease-in-out">
                                            {testimonial.avatar}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-800 text-base group-hover:text-primary-600 transition-colors duration-300">
                                                {testimonial.name}
                                            </h4>
                                            <p className="text-gray-500 text-sm flex items-center gap-1">
                                                📍 {testimonial.location}
                                            </p>
                                        </div>
                                    </div>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        "{testimonial.text}"
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <p className="text-center text-sm text-gray-500 mt-6">
                    Hover over cards to pause scrolling
                </p>
            </section>
            {/* CTA Section */}
            <section className="bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center text-white">
                <div className="section-container text-center flex flex-col items-center">
                    <h2 className="text-4xl font-bold mb-6 font-heading">
                        Your Contribution Matters
                    </h2>
                    <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                        Every donation, big or small, helps us reach more people and create lasting impact.
                        Join us in building a better tomorrow.
                    </p>
                    <DonateButton className="bg-white  text-primary-600 hover:bg-gray-100 shadow-2xl" />
                </div>
            </section>
        </div>
    );
};

export default Home;
