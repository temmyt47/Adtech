import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import FilterBar from '../components/FilterBar';
import contentData from '../data/content.json';

const Training = () => {
    const [items, setItems] = useState([]);
    const [filteredItems, setFilteredItems] = useState([]);
    const [activeCategory, setActiveCategory] = useState('All');
    const [categories, setCategories] = useState(['All']);

    useEffect(() => {
        // Simulate fetching data
        const data = contentData.training;
        setItems(data);
        setFilteredItems(data);

        // Extract unique categories
        const uniqueCats = ['All', ...new Set(data.map(item => item.category))];
        setCategories(uniqueCats);
    }, []);

    const handleFilterChange = (category) => {
        setActiveCategory(category);
        if (category === 'All') {
            setFilteredItems(items);
        } else {
            setFilteredItems(items.filter(item => item.category === category));
        }
    };

    return (
        <div className="section-padding container mx-auto px-4">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6 tracking-tight">
                    Master Modern Integration
                </h1>
                <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                    Curated courses covering the entire spectrum of DevOps, Cloud Computing, and Software Engineering.
                </p>
            </div>

            <FilterBar
                categories={categories}
                activeCategory={activeCategory}
                onFilterChange={handleFilterChange}
            />

            <div className="grid-auto">
                {filteredItems.map(item => (
                    <Card key={item.id} item={item} type="training" />
                ))}
            </div>

            {filteredItems.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-slate-500 text-xl">No courses found for this category.</p>
                </div>
            )}
        </div>
    );
};

export default Training;
