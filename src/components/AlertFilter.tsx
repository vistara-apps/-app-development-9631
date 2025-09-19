import React, { useState } from 'react';
import { Criteria } from '../types';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { Filter, X } from 'lucide-react';

interface AlertFilterProps {
  criteria: Criteria;
  onUpdate: (criteria: Criteria) => void;
  variant?: 'multiSelect' | 'rangeSlider';
}

const INDUSTRIES = [
  'Technology', 'Healthcare', 'Manufacturing', 'Energy', 'Agriculture',
  'Retail', 'Services', 'Construction', 'Education', 'Finance',
  'Transportation', 'Tourism', 'Real Estate'
];

const DEMOGRAPHICS = [
  'Small Business', 'Women-Owned', 'Minority-Owned', 'Veteran-Owned',
  'Rural Business', 'Tech Startups', 'Job Creators', 'Exporters'
];

const LOCATIONS = [
  'United States', 'California', 'New York', 'Texas', 'Florida',
  'Illinois', 'Pennsylvania', 'Ohio', 'Georgia', 'Rural Areas'
];

export const AlertFilter: React.FC<AlertFilterProps> = ({
  criteria,
  onUpdate,
  variant = 'multiSelect'
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleSelection = (
    field: 'industry' | 'demographics' | 'location',
    value: string
  ) => {
    const currentValues = criteria[field] as string[];
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];
    
    onUpdate({ ...criteria, [field]: newValues });
  };

  const updateGrantSize = (field: 'minGrantSize' | 'maxGrantSize', value: number) => {
    onUpdate({ ...criteria, [field]: value });
  };

  const clearAll = () => {
    onUpdate({
      ...criteria,
      industry: [],
      demographics: [],
      location: [],
      minGrantSize: 0,
      maxGrantSize: undefined
    });
  };

  const hasActiveFilters = 
    criteria.industry.length > 0 ||
    criteria.demographics.length > 0 ||
    criteria.location.length > 0 ||
    criteria.minGrantSize > 0;

  return (
    <Card className="mb-6">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-600" />
            <h3 className="font-semibold text-gray-900">Grant Filters</h3>
            {hasActiveFilters && (
              <Badge variant="accent" size="sm">
                {criteria.industry.length + criteria.demographics.length + criteria.location.length} active
              </Badge>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={clearAll}>
                <X className="w-4 h-4 mr-1" />
                Clear
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="sm:hidden"
            >
              {isExpanded ? 'Less' : 'More'}
            </Button>
          </div>
        </div>

        {/* Quick Filters - Always Visible */}
        <div className="flex flex-wrap gap-2">
          {criteria.industry.slice(0, 2).map(industry => (
            <Badge key={industry} variant="accent">
              {industry}
              <button
                onClick={() => toggleSelection('industry', industry)}
                className="ml-1 hover:bg-white/20 rounded"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
          {criteria.demographics.slice(0, 2).map(demo => (
            <Badge key={demo} variant="accent">
              {demo}
              <button
                onClick={() => toggleSelection('demographics', demo)}
                className="ml-1 hover:bg-white/20 rounded"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
        </div>

        {/* Expanded Filters */}
        {(isExpanded || window.innerWidth >= 640) && (
          <div className="space-y-4 animate-fade-in">
            {/* Industries */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Industries
              </label>
              <div className="flex flex-wrap gap-2">
                {INDUSTRIES.map(industry => (
                  <button
                    key={industry}
                    onClick={() => toggleSelection('industry', industry)}
                    className={`px-3 py-1.5 rounded-md text-sm border transition-colors ${
                      criteria.industry.includes(industry)
                        ? 'bg-accent text-white border-accent'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-accent'
                    }`}
                  >
                    {industry}
                  </button>
                ))}
              </div>
            </div>

            {/* Demographics */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Business Type
              </label>
              <div className="flex flex-wrap gap-2">
                {DEMOGRAPHICS.map(demo => (
                  <button
                    key={demo}
                    onClick={() => toggleSelection('demographics', demo)}
                    className={`px-3 py-1.5 rounded-md text-sm border transition-colors ${
                      criteria.demographics.includes(demo)
                        ? 'bg-accent text-white border-accent'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-accent'
                    }`}
                  >
                    {demo}
                  </button>
                ))}
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <div className="flex flex-wrap gap-2">
                {LOCATIONS.map(location => (
                  <button
                    key={location}
                    onClick={() => toggleSelection('location', location)}
                    className={`px-3 py-1.5 rounded-md text-sm border transition-colors ${
                      criteria.location.includes(location)
                        ? 'bg-accent text-white border-accent'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-accent'
                    }`}
                  >
                    {location}
                  </button>
                ))}
              </div>
            </div>

            {/* Grant Size Range */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Grant Size
                </label>
                <select
                  value={criteria.minGrantSize}
                  onChange={(e) => updateGrantSize('minGrantSize', Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value={0}>Any amount</option>
                  <option value={5000}>$5,000+</option>
                  <option value={10000}>$10,000+</option>
                  <option value={25000}>$25,000+</option>
                  <option value={50000}>$50,000+</option>
                  <option value={100000}>$100,000+</option>
                  <option value={250000}>$250,000+</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Maximum Grant Size
                </label>
                <select
                  value={criteria.maxGrantSize || ''}
                  onChange={(e) => updateGrantSize('maxGrantSize', e.target.value ? Number(e.target.value) : 0)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="">Any amount</option>
                  <option value={50000}>Up to $50,000</option>
                  <option value={100000}>Up to $100,000</option>
                  <option value={250000}>Up to $250,000</option>
                  <option value={500000}>Up to $500,000</option>
                  <option value={1000000}>Up to $1,000,000</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};