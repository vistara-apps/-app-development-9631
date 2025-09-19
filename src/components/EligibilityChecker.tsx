import React, { useState } from 'react';
import { Grant, EligibilityCheck } from '../types';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { CheckCircle, XCircle, AlertCircle, X } from 'lucide-react';

interface EligibilityCheckerProps {
  grant: Grant;
  variant?: 'modal' | 'inline';
  onClose?: () => void;
}

const ELIGIBILITY_QUESTIONS: EligibilityCheck[] = [
  {
    question: 'Is your business a for-profit entity?',
    type: 'boolean',
    required: true
  },
  {
    question: 'How many employees does your business have?',
    type: 'select',
    options: ['1-10', '11-50', '51-100', '101-500', '500+'],
    required: true
  },
  {
    question: 'What is your annual revenue?',
    type: 'select',
    options: ['Under $100K', '$100K-$500K', '$500K-$1M', '$1M-$5M', '$5M+'],
    required: true
  },
  {
    question: 'How long has your business been operating?',
    type: 'select',
    options: ['Less than 1 year', '1-2 years', '2-5 years', '5+ years'],
    required: true
  },
  {
    question: 'Is your business majority-owned by US citizens?',
    type: 'boolean',
    required: true
  }
];

export const EligibilityChecker: React.FC<EligibilityCheckerProps> = ({
  grant,
  variant = 'modal',
  onClose
}) => {
  const [answers, setAnswers] = useState<Record<number, string | boolean>>({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (questionIndex: number, answer: string | boolean) => {
    setAnswers(prev => ({ ...prev, [questionIndex]: answer }));
  };

  const calculateEligibility = () => {
    const employeeCount = answers[1] as string;
    const revenue = answers[2] as string;
    const businessAge = answers[3] as string;
    const isForProfit = answers[0] as boolean;
    const isUSOwned = answers[4] as boolean;

    let score = 0;
    let maxScore = 5;
    const feedback: { type: 'pass' | 'fail' | 'warning'; message: string }[] = [];

    // Check basic requirements
    if (isForProfit) {
      score++;
      feedback.push({ type: 'pass', message: 'For-profit status: ✓ Eligible' });
    } else {
      feedback.push({ type: 'fail', message: 'For-profit status: ✗ Not eligible' });
    }

    if (isUSOwned) {
      score++;
      feedback.push({ type: 'pass', message: 'US ownership: ✓ Eligible' });
    } else {
      feedback.push({ type: 'fail', message: 'US ownership: ✗ May not be eligible' });
    }

    // Employee count check
    if (employeeCount && !employeeCount.includes('500+')) {
      score++;
      feedback.push({ type: 'pass', message: 'Employee count: ✓ Meets small business criteria' });
    } else {
      feedback.push({ type: 'warning', message: 'Employee count: ⚠ May exceed small business limits' });
    }

    // Revenue check
    if (revenue && !revenue.includes('$5M+')) {
      score++;
      feedback.push({ type: 'pass', message: 'Revenue: ✓ Within typical grant ranges' });
    } else {
      feedback.push({ type: 'warning', message: 'Revenue: ⚠ May be high for some grant programs' });
    }

    // Business age
    if (businessAge && !businessAge.includes('Less than 1 year')) {
      score++;
      feedback.push({ type: 'pass', message: 'Business age: ✓ Established business' });
    } else {
      feedback.push({ type: 'warning', message: 'Business age: ⚠ Some grants prefer established businesses' });
    }

    return { score, maxScore, feedback };
  };

  const results = showResults ? calculateEligibility() : null;
  const eligibilityPercentage = results ? (results.score / results.maxScore) * 100 : 0;

  const getEligibilityStatus = () => {
    if (eligibilityPercentage >= 80) return { text: 'Highly Eligible', color: 'success' };
    if (eligibilityPercentage >= 60) return { text: 'Likely Eligible', color: 'accent' };
    if (eligibilityPercentage >= 40) return { text: 'Possibly Eligible', color: 'warning' };
    return { text: 'May Not Qualify', color: 'warning' };
  };

  const isComplete = ELIGIBILITY_QUESTIONS.every((_, index) => answers[index] !== undefined);

  const content = (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            Eligibility Quick Check
          </h3>
          <p className="text-sm text-gray-600">{grant.title}</p>
        </div>
        {variant === 'modal' && (
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {!showResults ? (
        <>
          {/* Questions */}
          <div className="space-y-4">
            {ELIGIBILITY_QUESTIONS.map((question, index) => (
              <div key={index} className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  {question.question}
                  {question.required && <span className="text-red-500 ml-1">*</span>}
                </label>
                
                {question.type === 'boolean' ? (
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleAnswer(index, true)}
                      className={`px-4 py-2 rounded-md text-sm border transition-colors ${
                        answers[index] === true
                          ? 'bg-accent text-white border-accent'
                          : 'bg-white text-gray-700 border-gray-300 hover:border-accent'
                      }`}
                    >
                      Yes
                    </button>
                    <button
                      onClick={() => handleAnswer(index, false)}
                      className={`px-4 py-2 rounded-md text-sm border transition-colors ${
                        answers[index] === false
                          ? 'bg-accent text-white border-accent'
                          : 'bg-white text-gray-700 border-gray-300 hover:border-accent'
                      }`}
                    >
                      No
                    </button>
                  </div>
                ) : (
                  <select
                    value={answers[index] as string || ''}
                    onChange={(e) => handleAnswer(index, e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">Select an option</option>
                    {question.options?.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                )}
              </div>
            ))}
          </div>

          {/* Check Button */}
          <Button
            variant="primary"
            onClick={() => setShowResults(true)}
            disabled={!isComplete}
            className="w-full"
          >
            Check Eligibility
          </Button>
        </>
      ) : (
        <>
          {/* Results */}
          <div className="space-y-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {eligibilityPercentage.toFixed(0)}%
              </div>
              <Badge variant={getEligibilityStatus().color as any} size="md">
                {getEligibilityStatus().text}
              </Badge>
            </div>

            <div className="space-y-3">
              {results?.feedback.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  {item.type === 'pass' && <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />}
                  {item.type === 'fail' && <XCircle className="w-5 h-5 text-red-600 mt-0.5" />}
                  {item.type === 'warning' && <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />}
                  <span className="text-sm text-gray-700 flex-1">{item.message}</span>
                </div>
              ))}
            </div>

            <div className="p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Next Step:</strong> This is a preliminary check. Review the full eligibility criteria 
                and application requirements before applying.
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                variant="secondary"
                onClick={() => setShowResults(false)}
                className="flex-1"
              >
                Check Again
              </Button>
              <Button
                variant="primary"
                onClick={() => window.open(grant.url, '_blank')}
                className="flex-1"
              >
                Apply Now
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );

  if (variant === 'modal') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            {content}
          </div>
        </div>
      </div>
    );
  }

  return <Card>{content}</Card>;
};