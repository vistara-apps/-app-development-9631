import React, { useState } from 'react';
import { Grant } from '../types';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Calendar, ExternalLink, Heart, Clock, DollarSign } from 'lucide-react';

interface GrantCardProps {
  grant: Grant;
  variant?: 'default' | 'collapsed';
  onSave?: (grantId: string) => void;
  onQuickCheck?: (grant: Grant) => void;
  isSaved?: boolean;
}

export const GrantCard: React.FC<GrantCardProps> = ({
  grant,
  variant = 'default',
  onSave,
  onQuickCheck,
  isSaved = false
}) => {
  const [isExpanded, setIsExpanded] = useState(variant === 'default');
  
  const daysUntilDeadline = Math.ceil(
    (new Date(grant.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );
  
  const getDeadlineColor = () => {
    if (daysUntilDeadline <= 7) return 'warning';
    if (daysUntilDeadline <= 14) return 'accent';
    return 'default';
  };

  return (
    <Card className="animate-slide-up">
      <div className="space-y-3">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">{grant.title}</h3>
              {grant.isNew && <Badge variant="accent">New</Badge>}
            </div>
            <p className="text-sm text-gray-600 mb-2">{grant.source}</p>
          </div>
          
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onSave?.(grant.grantId)}
              className={`p-2 ${isSaved ? 'text-red-600' : 'text-gray-400'}`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </Button>
          </div>
        </div>

        {/* Amount and Deadline */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-sm">
          <div className="flex items-center gap-1 text-green-600">
            <DollarSign className="w-4 h-4" />
            <span className="font-medium">{grant.amount}</span>
          </div>
          
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">
              {daysUntilDeadline > 0 ? `${daysUntilDeadline} days left` : 'Deadline passed'}
            </span>
            <Badge variant={getDeadlineColor()} size="sm">
              {new Date(grant.deadline).toLocaleDateString()}
            </Badge>
          </div>
        </div>

        {/* Industry Tags */}
        <div className="flex flex-wrap gap-1">
          {grant.industry.slice(0, 3).map((industry) => (
            <Badge key={industry} variant="default" size="sm">
              {industry}
            </Badge>
          ))}
          {grant.industry.length > 3 && (
            <Badge variant="default" size="sm">
              +{grant.industry.length - 3} more
            </Badge>
          )}
        </div>

        {/* Description - Expandable */}
        {(isExpanded || variant === 'default') && (
          <div className="space-y-3">
            <p className="text-gray-700 text-sm leading-relaxed">{grant.description}</p>
            
            {/* Eligibility */}
            <div>
              <h4 className="font-medium text-gray-900 mb-2 text-sm">Key Eligibility:</h4>
              <ul className="space-y-1">
                {grant.eligibility.slice(0, 3).map((criteria, index) => (
                  <li key={index} className="text-sm text-gray-600 flex items-start">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                    {criteria}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-gray-100">
          <Button
            variant="primary"
            size="sm"
            className="flex-1"
            onClick={() => onQuickCheck?.(grant)}
          >
            Quick Eligibility Check
          </Button>
          
          <Button
            variant="secondary"
            size="sm"
            className="flex-1"
            onClick={() => window.open(grant.url, '_blank')}
          >
            <ExternalLink className="w-4 h-4 mr-1" />
            View Details
          </Button>
          
          {variant === 'collapsed' && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? 'Less' : 'More'}
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};