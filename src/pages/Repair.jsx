import React, { useEffect, useState } from 'react';
import Card from '../components/Card';
import contentData from '../data/content.json';
import { Wrench } from 'lucide-react';

const Repair = () => {
    const [services, setServices] = useState([]);

    useEffect(() => {
        setServices(contentData.repairServices);
    }, []);

    return (
        <div className="section-padding container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
                <div className="md:w-1/2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-medium mb-4">
                        <Wrench size={16} /> Professional Diagnostics
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6 tracking-tight">
                        Revive Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Machine</span>
                    </h1>
                    <p className="text-slate-400 text-lg leading-relaxed mb-8">
                        Is your computer running slow? Struggling with viruses or malware? Our expert technicians provide fast, reliable, and secure repair services to get you back on track.
                    </p>
                    <button className="btn btn-primary">
                        Schedule a Diagnostic
                    </button>
                </div>
                <div className="md:w-1/2">
                    <div className="relative">
                        <div className="absolute inset-0 bg-blue-500 blur-[100px] opacity-20"></div>
                        <img
                            src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                            alt="Computer Repair"
                            className="relative rounded-2xl shadow-2xl border border-slate-800"
                        />
                    </div>
                </div>
            </div>

            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold font-heading">Our Services</h2>
            </div>

            <div className="grid-auto">
                {services.map(service => (
                    <Card key={service.id} item={service} type="service" />
                ))}
            </div>
        </div>
    );
};

export default Repair;
