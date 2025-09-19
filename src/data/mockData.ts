import { Grant, User, Criteria } from '../types';

export const mockGrants: Grant[] = [
  {
    grantId: '1',
    title: 'Small Business Innovation Research (SBIR) - Phase I',
    description: 'Federal funding for R&D projects that have potential for commercialization. Focus on technology innovation and development.',
    eligibility: ['Small business with <500 employees', 'US-based company', 'For-profit entity', 'Majority US ownership'],
    deadline: '2024-03-15',
    url: 'https://www.sbir.gov',
    source: 'Small Business Administration',
    amount: 'Up to $275,000',
    industry: ['Technology', 'Healthcare', 'Manufacturing', 'Energy'],
    location: ['United States'],
    targetDemographics: ['Small Business', 'Tech Startups'],
    isNew: true
  },
  {
    grantId: '2',
    title: 'Minority Business Enterprise Development Fund',
    description: 'Supporting minority-owned businesses with growth capital and operational funding.',
    eligibility: ['Minority-owned business (51%+)', 'Annual revenue under $5M', 'Operating for 2+ years'],
    deadline: '2024-02-28',
    url: 'https://www.mbda.gov',
    source: 'Minority Business Development Agency',
    amount: '$25,000 - $150,000',
    industry: ['Retail', 'Services', 'Manufacturing', 'Technology'],
    location: ['California', 'New York', 'Texas', 'Florida'],
    targetDemographics: ['Minority-Owned', 'Small Business'],
    isNew: false
  },
  {
    grantId: '3',
    title: 'Rural Business Development Grant',
    description: 'Funding for businesses in rural areas to support economic development and job creation.',
    eligibility: ['Located in rural area (<50k population)', 'Creates or retains jobs', 'Benefits rural community'],
    deadline: '2024-04-01',
    url: 'https://www.rd.usda.gov',
    source: 'USDA Rural Development',
    amount: '$10,000 - $500,000',
    industry: ['Agriculture', 'Manufacturing', 'Tourism', 'Healthcare'],
    location: ['Rural Areas'],
    targetDemographics: ['Rural Business', 'Job Creators'],
    isNew: true
  },
  {
    grantId: '4',
    title: 'Women-Owned Small Business Federal Contract Set-Aside',
    description: 'Contracting opportunities reserved for women-owned small businesses in eligible industries.',
    eligibility: ['51%+ owned by women', 'Small business size standards', 'WOSB certification'],
    deadline: '2024-03-30',
    url: 'https://www.sba.gov/wosb',
    source: 'Small Business Administration',
    amount: 'Contract value varies',
    industry: ['Professional Services', 'Technology', 'Construction'],
    location: ['United States'],
    targetDemographics: ['Women-Owned', 'Small Business'],
    isNew: false
  }
];

export const mockUser: User = {
  userId: '1',
  email: 'founder@example.com',
  notificationPreferences: {
    email: true,
    push: true,
    frequency: 'immediate'
  },
  savedGrants: ['1', '3'],
  subscriptionTier: 'free'
};

export const mockCriteria: Criteria = {
  criteriaId: '1',
  userId: '1',
  industry: ['Technology', 'Healthcare'],
  demographics: ['Small Business', 'Women-Owned'],
  location: ['California', 'United States'],
  minGrantSize: 25000,
  maxGrantSize: 500000
};