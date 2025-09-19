import React, { useState } from 'react';
import { mockGrants, mockCriteria, mockUser } from '../data/mockData';
import { Grant, Criteria } from '../types';
import { GrantCard } from './GrantCard';
import { AlertFilter } from './AlertFilter';
import { EligibilityChecker } from './EligibilityChecker';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { TrendingUp, Clock, Heart, Calendar } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const [grants] = useState<Grant[]>(mockGrants);
  const [criteria, setCriteria] = useState<Criteria>(mockCriteria);
  const [savedGrants, setSavedGrants] = useState<string[]>(mockUser.savedGrants);
  const [selectedGrant, setSelectedGrant] = useState<Grant | null>(null);
  const [showEligibilityChecker, setShowEligibilityChecker] = useState(false);

  const handleSaveGrant = (grantId: string) => {
    setSavedGrants(prev =>
      prev.includes(grantId)
        ? prev.filter(id => id !== grantId)
        : [...prev, grantId]
    );
  };

  const handleQuickCheck = (grant: Grant) => {
    setSelectedGrant(grant);
    setShowEligibilityChecker(true);
  };

  const filterGrants = (grants: Grant[], criteria: Criteria): Grant[] => {
    return grants.filter(grant => {
      // Industry match
      if (criteria.industry.length > 0) {
        const hasIndustryMatch = criteria.industry.some(industry =>
          grant.industry.includes(industry)
        );
        if (!hasIndustryMatch) return false;
      }

      // Demographics match
      if (criteria.demographics.length > 0) {
        const hasDemographicsMatch = criteria.demographics.some(demo =>
          grant.targetDemographics.includes(demo)
        );
        if (!hasDemographicsMatch) return false;
      }

      // Location match
      if (criteria.location.length > 0) {
        const hasLocationMatch = criteria.location.some(location =>
          grant.location.includes(location)
        );
        if (!hasLocationMatch) return false;
      }

      return true;
    });
  };

  const filteredGrants = filterGrants(grants, criteria);
  const upcomingDeadlines = grants
    .filter(grant => {
      const daysUntil = Math.ceil(
        (new Date(grant.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
      );
      return daysUntil <= 14 && daysUntil > 0;
    })
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());

  const stats = [
    {
      icon: TrendingUp,
      label: 'New Matches',
      value: filteredGrants.filter(g => g.isNew).length.toString(),
      color: 'text-accent'
    },
    {
      icon: Heart,
      label: 'Saved Grants',
      value: savedGrants.length.toString(),
      color: 'text-red-600'
    },
    {
      icon: Clock,
      label: 'Due Soon',
      value: upcomingDeadlines.length.toString(),
      color: 'text-orange-600'
    },
    {
      icon: Calendar,
      label: 'Total Active',
      value: grants.length.toString(),
      color: 'text-primary'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="text-center">
            <div className="space-y-2">
              <stat.icon className={`w-6 h-6 mx-auto ${stat.color}`} />
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-1">
              Welcome back! 👋
            </h2>
            <p className="text-sm text-gray-600">
              You have {filteredGrants.filter(g => g.isNew).length} new grant matches and {upcomingDeadlines.length} upcoming deadlines.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" size="sm">
              View Deadlines
            </Button>
            <Button variant="primary" size="sm">
              Update Criteria
            </Button>
          </div>
        </div>
      </Card>

      {/* Upcoming Deadlines */}
      {upcomingDeadlines.length > 0 && (
        <Card>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Upcoming Deadlines</h2>
              <Badge variant="warning">{upcomingDeadlines.length} urgent</Badge>
            </div>
            <div className="space-y-3">
              {upcomingDeadlines.slice(0, 3).map(grant => {
                const daysLeft = Math.ceil(
                  (new Date(grant.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                );
                return (
                  <div key={grant.grantId} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-200">
                    <div>
                      <h3 className="font-medium text-gray-900">{grant.title}</h3>
                      <p className="text-sm text-gray-600">
                        Due in {daysLeft} day{daysLeft !== 1 ? 's' : ''} • {grant.amount}
                      </p>
                    </div>
                    <Button variant="accent" size="sm">
                      Review
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      )}

      {/* Filters */}
      <AlertFilter
        criteria={criteria}
        onUpdate={setCriteria}
        variant="multiSelect"
      />

      {/* Grant Results */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            Grant Matches ({filteredGrants.length})
          </h2>
          {filteredGrants.length !== grants.length && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCriteria({...criteria, industry: [], demographics: [], location: []})}
            >
              Clear filters
            </Button>
          )}
        </div>

        {filteredGrants.length === 0 ? (
          <Card className="text-center py-8">
            <div className="space-y-3">
              <div className="text-gray-400">
                <TrendingUp className="w-12 h-12 mx-auto" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900">No matches found</h3>
                <p className="text-gray-600">
                  Try adjusting your filters or criteria to see more grants.
                </p>
              </div>
              <Button
                variant="primary"
                onClick={() => setCriteria({...criteria, industry: [], demographics: [], location: []})}
              >
                Reset Filters
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid gap-4">
            {filteredGrants.map(grant => (
              <GrantCard
                key={grant.grantId}
                grant={grant}
                onSave={handleSaveGrant}
                onQuickCheck={handleQuickCheck}
                isSaved={savedGrants.includes(grant.grantId)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Eligibility Checker Modal */}
      {showEligibilityChecker && selectedGrant && (
        <EligibilityChecker
          grant={selectedGrant}
          variant="modal"
          onClose={() => {
            setShowEligibilityChecker(false);
            setSelectedGrant(null);
          }}
        />
      )}
    </div>
  );
};