import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Monitor, Code, Shield } from 'lucide-react';

const Home = () => {
    const highlights = [
        {
            icon: <Monitor size={32} className="text-blue-500" />,
            title: "Career transition into tech and training",
            description: "Master Cloud, AI, ML,DevOps and Modern Web Development with our curated courses.",
            link: "/training"
        },
        {
            icon: <Shield size={32} className="text-emerald-500" />,
            title: "Career transition into computer repair",
            description: "Expert diagnostics, virus removal, and performance tuning for your devices.",
            link: "/repair"
        },
        {
            icon: <Code size={32} className="text-purple-500" />,
            title: "Freelance services",
            description: "Hire us for custom web development, cloud architecture, and automation projects.",
            link: "/freelance"
        }
    ];

    return (
        <div className="flex flex-col">
            <Helmet>
                <title>Adtech | Training & Repair Services</title>
                <meta name="description" content="Your one-stop destination for DevOps training, web development, and computer repair services." />
            </Helmet>
            {/* Hero Section */}
            <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
                {/* Background Gradient & Pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 z-0">
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 Mix-blend-overlay"></div>
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
                </div>

                <div className="container mx-auto px-4 z-10 text-center">
                    <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-sm font-medium text-blue-400 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        🚀 Elevate to tech game today
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
                        Future-Proof Your <br className="hidden md:block" /> Digital Life
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                        Your one-stop destination for top-tier AI, ML, DevOps training, professional web development, reliable computer repair services, realtor and handyman services.
                    </p>
                    <div className="flex flex-col md:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
                        <Link to="/training" className="btn btn-primary text-lg">
                            Start Learning <ArrowRight size={20} className="ml-2" />
                        </Link>
                        <Link to="/repair" className="btn btn-outline text-lg backdrop-blur-sm">
                            Book a Repair
                        </Link>
                    </div>
                </div>
            </section>

            {/* Highlights Section */}
            <section className="py-24 bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {highlights.map((item, index) => (
                            <Link
                                key={index}
                                to={item.link}
                                className="group p-8 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-blue-500/50 hover:bg-slate-800 transition-all duration-300 hover:-translate-y-1"
                            >
                                <div className="mb-6 p-4 rounded-xl bg-slate-900 w-fit group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-black/20">
                                    {item.icon}
                                </div>
                                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                                <p className="text-slate-400 leading-relaxed">
                                    {item.description}
                                </p>
                                <div className="mt-6 flex items-center text-blue-400 font-medium group-hover:gap-2 transition-all">
                                    Learn more <ArrowRight size={16} className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
