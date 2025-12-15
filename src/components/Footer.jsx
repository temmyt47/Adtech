import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Youtube } from 'lucide-react';
import { companyInfo } from '../data/company';

const Footer = () => {
    return (
        <footer className="bg-slate-900 border-t border-slate-800 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    <div className="col-span-1 md:col-span-1">
                        <h3 className="text-xl font-bold font-heading text-white mb-4">Ad<span className="text-blue-500">tech</span></h3>
                        <p className="text-slate-400 text-sm leading-relaxed mb-6">
                            {companyInfo.description}
                        </p>
                        <div className="flex gap-4">
                            <a href={companyInfo.socials.github} className="text-slate-400 hover:text-blue-500 transition-colors"><Github size={20} /></a>
                            <a href={companyInfo.socials.linkedin} className="text-slate-400 hover:text-blue-500 transition-colors"><Linkedin size={20} /></a>
                            <a href={companyInfo.socials.youtube} className="text-slate-400 hover:text-red-500 transition-colors"><Youtube size={20} /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-4">Services</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><a href="/repair" className="hover:text-blue-400 transition-colors">Virus Removal</a></li>
                            <li><a href="/repair" className="hover:text-blue-400 transition-colors">Hardware Repair</a></li>
                            <li><a href="/repair" className="hover:text-blue-400 transition-colors">Performance Tuning</a></li>
                            <li><a href="/training" className="hover:text-blue-400 transition-colors">Cloud Training</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><a href="/about" className="hover:text-blue-400 transition-colors">About Us</a></li>
                            <li><a href="/freelance" className="hover:text-blue-400 transition-colors">Freelance</a></li>
                            <li><a href="/contact" className="hover:text-blue-400 transition-colors">Contact</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-4">Contact</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-blue-500 shrink-0" />
                                <span>{companyInfo.location.address}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-blue-500 shrink-0" />
                                <span>{companyInfo.contact.phone}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-blue-500 shrink-0" />
                                <span>{companyInfo.contact.email}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500 text-sm">
                        © {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
                    </p>
                    <p className="text-slate-600 text-xs">


                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
