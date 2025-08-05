"use client"

import { useEffect } from 'react';
import { NextSeo } from 'next-seo';
import AOS from 'aos'
import 'aos/dist/aos.css';
import { BarChart3, Package, Clock, Shield, ArrowRight, Box, Users, Zap, Menu } from 'lucide-react';
import pic from '@/app/assets/woman.jpg'
import { useState } from 'react';

function App() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    return(
        <>
            <NextSeo
                title="TrackVentory - Smarter Inventory Management Solution"
                description="Transform your inventory management with AI-powered insights, real-time tracking, and seamless team collaboration. Designed for businesses that demand excellence."
                canonical="https://inventory-management.gizo.com.ng/"
                openGraph={{
                    type: 'website',
                    url: 'https://inventory-management.gizo.com.ng/',
                    title: 'TrackVentory - Smarter Inventory Management Solution',
                    description: 'AI-powered inventory management system with real-time tracking and team collaboration features',
                    images: [
                        {
                            url: 'https://inventory-management.gizo.com.ng/og-image.jpg',
                            width: 1200,
                            height: 630,
                            alt: 'TrackVentory Dashboard',
                        },
                    ],
                    siteName: 'TrackVentory',
                }}
                twitter={{
                    handle: '@trackventory',
                    site: '@trackventory',
                    cardType: 'summary_large_image',
                }}
            />

            <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900">
                <nav className="container mx-auto px-4 sm:px-6 py-6 relative">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 hover:scale-105 transition-transform">
                            <Box className="h-6 sm:h-8 w-6 sm:w-8 text-purple-400" />
                            <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                                TrackVentory
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8">
                            <a href="#features" className="text-gray-300 hover:text-white transition hover:scale-105">
                                Features
                            </a>
                            <a href="#benefits" className="text-gray-300 hover:text-white transition hover:scale-105">
                                Benefits
                            </a>
                            <a href="#contact" className="text-gray-300 hover:text-white transition hover:scale-105">
                                Contact
                            </a>
                        </div>
                        <div className="flex items-center space-x-4">
                            <button className="hidden sm:block bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-lg
                            hover:from-purple-600 hover:to-blue-600 transition-all shadow-lg hover:shadow-purple-500/20">
                                <a href="https://inventory-management.gizo.com.ng/">Get Started</a>
                            </button>
                            <button
                                className="md:hidden text-white"
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                            >
                                <Menu className="h-6 w-6" />
                            </button>
                        </div>
                    </div>

                    {/* Mobile Menu */}
                    {isMenuOpen && (
                        <div className="md:hidden absolute top-full left-0 right-0 bg-gray-900/95 backdrop-blur-lg mt-2 py-4 px-4 rounded-lg border border-white/10">
                            <div className="flex flex-col space-y-4">
                                <a href="#features" className="text-gray-300 hover:text-white transition" onClick={() => setIsMenuOpen(false)}>
                                    Features
                                </a>
                                <a href="#benefits" className="text-gray-300 hover:text-white transition" onClick={() => setIsMenuOpen(false)}>
                                    Benefits
                                </a>
                                <a href="#contact" className="text-gray-300 hover:text-white transition" onClick={() => setIsMenuOpen(false)}>
                                    Contact
                                </a>
                                <a
                                    href="https://inventory-management.gizo.com.ng/"
                                    className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-lg text-center"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Get Started
                                </a>
                            </div>
                        </div>
                    )}
                </nav>

                <div className="container mx-auto px-4 sm:px-6 py-16 sm:py-24 md:py-32">
                    <div className="text-center" data-aos="fade-up">
                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 sm:mb-8 leading-tight">
                            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                                Smarter Inventory
                            </span><br />
                            Management Solution
                        </h1>
                        <p className="text-lg sm:text-xl text-gray-300 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed px-4">
                            Transform your inventory management with AI-powered insights, real-time tracking,
                            and seamless team collaboration. Designed for businesses that demand excellence.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 px-4">
                            <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl
                            hover:from-purple-600 hover:to-blue-600 transition-all flex items-center justify-center gap-2
                            shadow-xl hover:shadow-purple-500/30 w-full sm:w-auto">
                                <a href="https://inventory-management.gizo.com.ng/">Start Your Free Trial</a>
                                <ArrowRight className="h-5 w-5 animate-pulse" />
                            </button>
                            <button className="border-2 border-purple-500/50 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl
                            hover:border-purple-500 hover:bg-purple-500/10 transition-all
                            shadow-xl hover:shadow-purple-500/20 w-full sm:w-auto">
                                Watch Demo
                            </button>
                        </div>
                    </div>
                </div>

                <div className="container mx-auto px-4 sm:px-6 py-16 sm:py-20" id="features">
                    <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-12 sm:mb-20" data-aos="fade-up">
                        Enterprise-Grade Features
                    </h2>
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                        {[
                            { icon: BarChart3, title: "Real-time Analytics", desc: "AI-powered insights and predictive analytics" },
                            { icon: Package, title: "Smart Automation", desc: "Automated reordering & stock optimization" },
                            { icon: Clock, title: "Live Updates", desc: "Instant inventory sync across all devices" }
                        ].map((feature, i) => (
                            <div
                                key={i}
                                className="bg-gradient-to-b from-white/5 to-transparent p-6 sm:p-8 rounded-2xl backdrop-blur-lg
                                border border-white/10 hover:border-purple-500/30 transition-all group"
                                data-aos="fade-up"
                                data-aos-delay={i * 100}
                            >
                                <feature.icon className="h-12 sm:h-14 w-12 sm:w-14 text-purple-400 mb-6 group-hover:scale-110 transition-transform" />
                                <h3 className="text-xl sm:text-2xl font-semibold text-white mb-4">{feature.title}</h3>
                                <p className="text-base sm:text-lg text-gray-300 leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Stats Section */}
                <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 py-16 sm:py-24 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-stripes.png')] opacity-10" />
                    <div className="container mx-auto px-4 sm:px-6 relative">
                        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12 text-center">
                            {[
                                { number: "10,000+", label: "Active Users" },
                                { number: "1M+", label: "Items Tracked" },
                                { number: "99.9%", label: "Uptime" }
                            ].map((stat, i) => (
                                <div
                                    key={i}
                                    className="bg-white/5 p-6 sm:p-8 rounded-2xl backdrop-blur-sm border border-white/10 hover:border-purple-500/30 transition-all"
                                    data-aos="fade-up"
                                    data-aos-delay={i * 100}
                                >
                                    <div className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 mb-2">
                                        {stat.number}
                                    </div>
                                    <div className="text-base sm:text-lg text-purple-300">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Benefits Section */}
                <div className="container mx-auto px-4 sm:px-6 py-20 sm:py-28" id="benefits">
                    <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 items-center">
                        <div data-aos="fade-right">
                            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 leading-tight">
                                Why Industry Leaders Choose Us
                            </h2>
                            <div className="space-y-6 sm:space-y-8">
                                {[
                                    { icon: Shield, title: "Military-Grade Security", desc: "256-bit encryption & regular audits" },
                                    { icon: Users, title: "Team Synergy", desc: "Role-based access & collaboration tools" },
                                    { icon: Zap, title: "Blazing Speed", desc: "Sub-100ms response times guaranteed" }
                                ].map((benefit, i) => (
                                    <div
                                        key={i}
                                        className="flex items-start space-x-4 sm:space-x-6 p-4 sm:p-6 rounded-xl bg-white/5 hover:bg-white/10 transition-all"
                                    >
                                        <benefit.icon className="h-6 sm:h-8 w-6 sm:w-8 text-purple-400 mt-1 flex-shrink-0" />
                                        <div>
                                            <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">{benefit.title}</h3>
                                            <p className="text-sm sm:text-base text-gray-300">{benefit.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div
                            className="relative rounded-2xl overflow-hidden group mt-8 lg:mt-0"
                            data-aos="fade-left"
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent" />
                            <img
                                src={pic}
                                alt="Dashboard Preview"
                                className="w-full h-[400px] sm:h-[600px] object-cover group-hover:scale-105 transition-transform duration-1000"
                            />
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="bg-gradient-to-r from-purple-900 to-blue-900 py-20 sm:py-28" id="contact">
                    <div className="container mx-auto px-4 sm:px-6 text-center" data-aos="fade-up">
                        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 sm:mb-8 leading-tight">
                            Ready for Inventory Excellence?
                        </h2>
                        <p className="text-lg sm:text-xl text-gray-300 mb-8 sm:mb-12 max-w-2xl mx-auto px-4">
                            Join thousands of industry leaders who trust TrackVentory for mission-critical operations
                        </p>
                        <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 sm:px-12 py-4 sm:py-5 rounded-xl
                        hover:from-purple-600 hover:to-blue-600 transition-all text-base sm:text-lg font-semibold
                        shadow-2xl hover:shadow-purple-500/30 w-full sm:w-auto mx-4">
                            <a href="https://inventory-management.gizo.com.ng/">Start Your Free Trial</a>
                        </button>
                    </div>
                </div>

                {/* Footer */}
                <footer className="bg-gray-900/80 py-8 sm:py-12 backdrop-blur-lg">
                    <div className="container mx-auto px-4 sm:px-6">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
                            <div className="flex items-center space-x-2 hover:scale-105 transition-transform">
                                <Box className="h-5 sm:h-6 w-5 sm:w-6 text-purple-400" />
                                <span className="text-lg sm:text-xl font-bold text-white">TrackVentory</span>
                            </div>
                            <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
                                <a href="#" className="text-gray-400 hover:text-white transition">Privacy</a>
                                <a href="#" className="text-gray-400 hover:text-white transition">Terms</a>
                                <a href="#" className="text-gray-400 hover:text-white transition">Contact</a>
                            </div>
                            <div className="text-sm sm:text-base text-gray-400">
                                © 2024 TrackVentory. All rights reserved.
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    )
}

export default App;