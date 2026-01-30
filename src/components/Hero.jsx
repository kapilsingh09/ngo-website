import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
    const navigate = useNavigate();
    const [currentVideo, setCurrentVideo] = useState(0);

    // Array of video sources
    const videos = ['/vid1.mp4', '/vid2.mp4'];

    // Switch to next video when current one ends
    const handleVideoEnd = () => {
        setCurrentVideo((prev) => (prev + 1) % videos.length);
    };

    return (
        <section className="relative bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-500 text-white overflow-hidden">
            {/* Video Background */}
            <div className="absolute inset-0 w-full h-full overflow-hidden">
                <video
                    key={currentVideo}
                    className="absolute top-0 left-0 w-full h-full object-cover"
                    src={videos[currentVideo]}
                    autoPlay
                    muted
                    playsInline
                    onEnded={handleVideoEnd}
                />
                {/* Dark overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-900/70 via-primary-800/60 to-secondary-900/70"></div>
            </div>

            <div className="relative section-container">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Badge */}
                    <div className="inline-block mb-6 animate-bounce-slow">
                        <span className="bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full text-sm font-semibold">
                            ✨ Creating Change Since 2020
                        </span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight animate-fade-in font-heading">
                        Together, We Can
                        <br />
                        <span className="text-yellow-300">Make a Difference</span>
                    </h1>

                    {/* Subheading */}
                    <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto animate-slide-up">
                        Empowering communities through education, healthcare, and sustainable development.
                        Every contribution counts towards building a better tomorrow.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
                        <button
                            onClick={() => navigate('/donate')}
                            className="bg-white text-primary-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center space-x-2"
                        >
                            <span>❤️</span>
                            <span>Donate Now</span>
                        </button>
                        <button
                            onClick={() => navigate('/about')}
                            className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-primary-600 transition-all duration-300"
                        >
                            Learn More
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto">
                        <div className="text-center">
                            <div className="text-4xl md:text-5xl font-bold mb-2">10K+</div>
                            <div className="text-white/80 text-sm md:text-base">Lives Impacted</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl md:text-5xl font-bold mb-2">50+</div>
                            <div className="text-white/80 text-sm md:text-base">Active Projects</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl md:text-5xl font-bold mb-2">100+</div>
                            <div className="text-white/80 text-sm md:text-base">Volunteers</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Wave Divider */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
                        fill="white"
                    />
                </svg>
            </div>
        </section>
    );
};

export default Hero;
