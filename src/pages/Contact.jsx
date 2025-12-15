import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { companyInfo } from '../data/company';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        console.log('Form submitted:', formData);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="section-padding container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">

                {/* Contact Info */}
                <div className="space-y-8">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6 tracking-tight">
                        Let's Start a <br /><span className="text-blue-500">Conversation</span>
                    </h1>
                    <p className="text-slate-400 text-lg">
                        Whether you need a quick repair, detailed training, or a custom project, we're here to help.
                    </p>

                    <div className="space-y-6 mt-8">
                        <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/50 border border-slate-700">
                            <div className="bg-blue-600/20 p-3 rounded-lg text-blue-500">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white mb-1">Our Location</h3>
                                <p className="text-slate-400 text-sm">{companyInfo.location.fullAddress[0]}<br />{companyInfo.location.fullAddress[1]}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/50 border border-slate-700">
                            <div className="bg-blue-600/20 p-3 rounded-lg text-blue-500">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white mb-1">Email Us</h3>
                                <p className="text-slate-400 text-sm">{companyInfo.contact.email}<br />{companyInfo.contact.secondaryEmail}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/50 border border-slate-700">
                            <div className="bg-blue-600/20 p-3 rounded-lg text-blue-500">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white mb-1">Call Us</h3>
                                <p className="text-slate-400 text-sm">{companyInfo.contact.phone}<br />{companyInfo.contact.hours}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-xl">
                    <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium text-slate-300">Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium text-slate-300">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                                    placeholder="john@example.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="subject" className="text-sm font-medium text-slate-300">Subject</label>
                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                required
                                value={formData.subject}
                                onChange={handleChange}
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                                placeholder="How can we help?"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-medium text-slate-300">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                required
                                rows="4"
                                value={formData.message}
                                onChange={handleChange}
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
                                placeholder="Tell us more about your inquiry..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full btn btn-primary flex items-center justify-center gap-2 group"
                            disabled={submitted}
                        >
                            {submitted ? 'Message Sent!' : 'Send Message'}
                            {!submitted && <Send size={18} className="group-hover:translate-x-1 transition-transform" />}
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
};

export default Contact;
