import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Cpu } from 'lucide-react';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { name: 'Home', path: '/' },
        { name: 'Training', path: '/training' },
        { name: 'Repair', path: '/repair' },
        { name: 'Freelance', path: '/freelance' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <header className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <NavLink to="/" className="flex items-center gap-2 group">
                    <div className="bg-blue-600 p-1.5 rounded-lg group-hover:bg-blue-500 transition-colors">
                        <Cpu className="text-white" size={24} />
                    </div>
                    <span className="text-xl font-bold font-heading text-white tracking-tight">Ad<span className="text-blue-500">tech</span></span>
                </NavLink>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                `text-sm font-medium transition-colors hover:text-blue-400 ${isActive ? 'text-blue-500' : 'text-slate-300'
                                }`
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}
                    <NavLink to="/contact" className="btn btn-primary text-sm py-2 px-4 rounded-full">
                        Get Started
                    </NavLink>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-slate-300 hover:text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="md:hidden bg-slate-900 border-b border-slate-800 absolute w-full left-0 top-16 animate-in slide-in-from-top-5">
                    <nav className="flex flex-col p-4 gap-4">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) =>
                                    `text-base font-medium transition-colors hover:text-blue-400 py-2 ${isActive ? 'text-blue-500' : 'text-slate-300'
                                    }`
                                }
                            >
                                {item.name}
                            </NavLink>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;
