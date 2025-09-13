import React, { useState } from 'react';
import { Star, Filter, Search, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function Marketplace() {
  const { creators } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [skillFilter, setSkillFilter] = useState('all');
  const [ratingFilter, setRatingFilter] = useState('all');

  const allSkills = Array.from(
    new Set(creators.flatMap(creator => creator.profile.skills || []))
  );

  const filteredCreators = creators.filter(creator => {
    const matchesSearch = creator.profile.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         creator.profile.bio?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         creator.profile.skills?.some(skill => 
                           skill.toLowerCase().includes(searchTerm.toLowerCase())
                         );
    
    const matchesSkill = skillFilter === 'all' || 
                        creator.profile.skills?.includes(skillFilter);
    
    const matchesRating = ratingFilter === 'all' || 
                         (creator.profile.rating || 0) >= parseFloat(ratingFilter);

    return matchesSearch && matchesSkill && matchesRating;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-dark-text">Marketplace</h1>
        <p className="text-dark-textSecondary mt-1">
          Discover and hire talented creators for your projects
        </p>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-textSecondary" size={20} />
              <input
                type="text"
                placeholder="Search creators, skills, or expertise..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text placeholder-dark-textSecondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
          
          <div>
            <select
              value={skillFilter}
              onChange={(e) => setSkillFilter(e.target.value)}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="all">All Skills</option>
              {allSkills.map(skill => (
                <option key={skill} value={skill}>{skill}</option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="all">All Ratings</option>
              <option value="4.5">4.5+ Stars</option>
              <option value="4.0">4.0+ Stars</option>
              <option value="3.5">3.5+ Stars</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Creators Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCreators.map((creator) => (
          <Card key={creator.userId} className="p-6 hover:shadow-lg transition-shadow">
            <div className="space-y-4">
              {/* Profile Header */}
              <div className="flex items-start space-x-4">
                <img
                  src={creator.profile.avatar}
                  alt={creator.profile.name}
                  className="w-16 h-16 rounded-full"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-dark-text">
                      {creator.profile.name}
                    </h3>
                    {creator.profile.isVetted && (
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full border border-green-200">
                        Vetted
                      </span>
                    )}
                  </div>
                  <div className="flex items-center mt-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-dark-textSecondary ml-1">
                      {creator.profile.rating || 'New'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bio */}
              <p className="text-dark-textSecondary text-sm">
                {creator.profile.bio}
              </p>

              {/* Skills */}
              <div>
                <div className="text-sm font-medium text-dark-text mb-2">Skills</div>
                <div className="flex flex-wrap gap-2">
                  {creator.profile.skills?.slice(0, 3).map((skill, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-dark-bg text-dark-text text-xs rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                  {(creator.profile.skills?.length || 0) > 3 && (
                    <span className="px-2 py-1 bg-dark-bg text-dark-textSecondary text-xs rounded-md">
                      +{(creator.profile.skills?.length || 0) - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Portfolio Links */}
              {creator.profile.portfolioLinks && creator.profile.portfolioLinks.length > 0 && (
                <div className="flex space-x-2">
                  {creator.profile.portfolioLinks.slice(0, 2).map((link, index) => (
                    <a
                      key={index}
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-blue-600 text-sm"
                    >
                      Portfolio {index + 1}
                    </a>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div className="flex space-x-2 pt-2">
                <Button size="sm" className="flex-1">
                  Hire Creator
                </Button>
                <Button variant="outline" size="sm">
                  View Profile
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredCreators.length === 0 && (
        <Card className="p-12 text-center">
          <div className="text-dark-textSecondary">
            <h3 className="text-lg font-medium mb-2">No creators found</h3>
            <p>Try adjusting your search criteria</p>
          </div>
        </Card>
      )}
    </div>
  );
}