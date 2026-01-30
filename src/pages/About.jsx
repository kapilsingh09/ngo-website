import React from 'react';

const About = () => {
    const values = [
        {
            title: 'Transparency',
            description: 'Every rupee donated is accounted for and used responsibly.',
            icon: '🔍',
        },
        {
            title: 'Compassion',
            description: 'We lead with empathy and understanding in everything we do.',
            icon: '❤️',
        },
        {
            title: 'Innovation',
            description: 'Finding creative solutions to complex social challenges.',
            icon: '💡',
        },
        {
            title: 'Sustainability',
            description: 'Building long-term solutions that create lasting change.',
            icon: '🌱',
        },
    ];

    return (
        <div>
            {/* Header Section */}
            <section className="bg-gradient-to-br from-primary-500 to-primary-700 text-white py-20">
                <div className="section-container text-center">
                    <h1 className="text-5xl font-bold mb-6 font-heading">About Us</h1>
                    <p className="text-xl max-w-3xl mx-auto opacity-90">
                        Building bridges of hope and creating opportunities for those who need it most
                    </p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="section-container">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-8 hover-lift">
                        <div className="text-5xl mb-4">🎯</div>
                        <h2 className="text-3xl font-bold text-gray-800 mb-4 font-heading">
                            Our Mission
                        </h2>
                        <p className="text-gray-700 leading-relaxed text-lg">
                            To empower underprivileged communities through sustainable education,
                            healthcare, and livelihood programs. We believe in creating opportunities
                            that enable people to transform their own lives and communities.
                        </p>
                    </div>

                    <div className="bg-gradient-to-br from-secondary-50 to-secondary-100 rounded-2xl p-8 hover-lift">
                        <div className="text-5xl mb-4">🌟</div>
                        <h2 className="text-3xl font-bold text-gray-800 mb-4 font-heading">
                            Our Vision
                        </h2>
                        <p className="text-gray-700 leading-relaxed text-lg">
                            A society where every individual has access to quality education,
                            healthcare, and opportunities to lead a dignified life. We envision
                            empowered communities driving their own development and progress.
                        </p>
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className="section-container bg-gray-50">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-4xl font-bold text-gray-800 mb-6 text-center font-heading">
                        Our Story
                    </h2>
                    <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
                        <p className="text-gray-700 leading-relaxed mb-4 text-lg">
                            Hope Foundation was born in 2020 from a simple belief: that everyone
                            deserves access to basic necessities like education and healthcare.
                            What started as a small group of volunteers has grown into a movement
                            touching thousands of lives across India.
                        </p>
                        <p className="text-gray-700 leading-relaxed mb-4 text-lg">
                            Our journey began in rural Maharashtra, where we witnessed firsthand
                            the challenges faced by underprivileged communities. Starting with a
                            single school in a remote village, we've expanded our programs to include
                            healthcare camps, women's empowerment initiatives, and sustainable
                            livelihood projects.
                        </p>
                        <p className="text-gray-700 leading-relaxed text-lg">
                            Today, we're proud to work with over 100 volunteers and have impacted
                            more than 10,000 lives. But our work is far from over. Every day brings
                            new challenges and new opportunities to make a difference.
                        </p>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="section-container">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-800 mb-4 font-heading">
                        Our Values
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        The principles that guide everything we do
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {values.map((value, index) => (
                        <div
                            key={index}
                            className="text-center p-6 hover-lift"
                        >
                            <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl">
                                {value.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-3 font-heading">
                                {value.title}
                            </h3>
                            <p className="text-gray-600">{value.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Impact Stats */}
            <section className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
                <div className="section-container">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-5xl font-bold mb-2">10K+</div>
                            <div className="text-white/80">Lives Impacted</div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold mb-2">50+</div>
                            <div className="text-white/80">Projects</div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold mb-2">100+</div>
                            <div className="text-white/80">Volunteers</div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold mb-2">25+</div>
                            <div className="text-white/80">Villages</div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
