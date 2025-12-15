import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import contentData from '../data/content.json';
import { Briefcase } from 'lucide-react';

const Freelance = () => {
    const [projects, setProjects] = useState([]);

    useEffect(() => {
        setProjects(contentData.freelance);
    }, []);

    return (
        <div className="section-padding container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-16">
                <div className="inline-flex items-center justify-center p-4 bg-blue-600/20 rounded-full mb-6 text-blue-400">
                    <Briefcase size={32} />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6 tracking-tight">
                    Hire Us for Your Next Big Project
                </h1>
                <p className="text-slate-400 text-lg leading-relaxed">
                    From full-stack web applications to complex cloud infrastructure, our freelance team delivers high-quality solutions tailored to your business needs.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {projects.map(project => (
                    <Card key={project.id} item={project} type="freelance" />
                ))}
            </div>

            <div className="mt-20 bg-gradient-to-r from-blue-900/40 to-purple-900/40 border border-slate-700 rounded-2xl p-8 md:p-12 text-center">
                <h3 className="text-2xl font-bold mb-4">Have a custom requirement?</h3>
                <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
                    We specialize in solving unique technical challenges. Reach out for a consultation.
                </p>
                <a href="/contact" className="btn btn-primary">
                    Get in Touch
                </a>
            </div>
        </div>
    );
};

export default Freelance;
