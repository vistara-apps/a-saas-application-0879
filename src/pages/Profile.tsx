import React, { useState } from 'react';
import { Camera, Save, Star, Calendar, DollarSign } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function Profile() {
  const { user, setUser, projects } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.profile.name || '',
    bio: user?.profile.bio || '',
    skills: user?.profile.skills?.join(', ') || '',
    portfolioLinks: user?.profile.portfolioLinks?.join(', ') || ''
  });

  if (!user) return null;

  const userProjects = projects.filter(p => 
    user.role === 'client' ? p.clientId === user.userId : p.creatorId === user.userId
  );

  const completedProjects = userProjects.filter(p => p.status === 'completed');
  const totalEarnings = completedProjects.reduce((sum, p) => sum + p.budget, 0);

  const handleSave = () => {
    if (user) {
      const updatedUser = {
        ...user,
        profile: {
          ...user.profile,
          name: formData.name,
          bio: formData.bio,
          ...(user.role === 'creator' && {
            skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean),
            portfolioLinks: formData.portfolioLinks.split(',').map(s => s.trim()).filter(Boolean)
          })
        }
      };
      setUser(updatedUser);
      setIsEditing(false);
    }
  };

  const stats = [
    {
      title: user.role === 'client' ? 'Projects Created' : 'Projects Completed',
      value: userProjects.length,
      icon: Calendar
    },
    {
      title: user.role === 'client' ? 'Total Spent' : 'Total Earned',
      value: `$${totalEarnings.toLocaleString()}`,
      icon: DollarSign
    },
    ...(user.role === 'creator' ? [{
      title: 'Rating',
      value: user.profile.rating || 'New',
      icon: Star
    }] : [])
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-dark-text">Profile</h1>
        <p className="text-dark-textSecondary mt-1">
          Manage your profile and account settings
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-dark-text">Personal Information</h2>
              {!isEditing ? (
                <Button onClick={() => setIsEditing(true)}>
                  Edit Profile
                </Button>
              ) : (
                <div className="space-x-2">
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSave}>
                    <Save className="w-4 h-4 mr-2" />
                    Save
                  </Button>
                </div>
              )}
            </div>

            <div className="space-y-6">
              {/* Avatar */}
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <img
                    src={user.profile.avatar}
                    alt={user.profile.name}
                    className="w-20 h-20 rounded-full"
                  />
                  {isEditing && (
                    <button className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full hover:bg-blue-600">
                      <Camera className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-dark-text">{user.profile.name}</h3>
                  <p className="text-dark-textSecondary capitalize">{user.role}</p>
                  {user.role === 'creator' && user.profile.isVetted && (
                    <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full border border-green-200 mt-1">
                      Vetted Creator
                    </span>
                  )}
                </div>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-dark-text mb-2">
                    Full Name
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({...prev, name: e.target.value}))}
                      className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  ) : (
                    <div className="text-dark-text">{user.profile.name}</div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark-text mb-2">
                    Email
                  </label>
                  <div className="text-dark-textSecondary">{user.email}</div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-dark-text mb-2">
                    Bio
                  </label>
                  {isEditing ? (
                    <textarea
                      value={formData.bio}
                      onChange={(e) => setFormData(prev => ({...prev, bio: e.target.value}))}
                      rows={3}
                      className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  ) : (
                    <div className="text-dark-text">{user.profile.bio}</div>
                  )}
                </div>

                {user.role === 'creator' && (
                  <>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-dark-text mb-2">
                        Skills (comma-separated)
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={formData.skills}
                          onChange={(e) => setFormData(prev => ({...prev, skills: e.target.value}))}
                          className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                      ) : (
                        <div className="flex flex-wrap gap-2">
                          {user.profile.skills?.map((skill, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-dark-bg text-dark-text text-sm rounded-md"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-dark-text mb-2">
                        Portfolio Links (comma-separated)
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={formData.portfolioLinks}
                          onChange={(e) => setFormData(prev => ({...prev, portfolioLinks: e.target.value}))}
                          className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                      ) : (
                        <div className="space-y-1">
                          {user.profile.portfolioLinks?.map((link, index) => (
                            <a
                              key={index}
                              href={link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block text-primary hover:text-blue-600"
                            >
                              {link}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </Card>
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-6">
          {/* Stats */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-dark-text mb-4">Statistics</h3>
            <div className="space-y-4">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <stat.icon className="w-5 h-5 text-dark-textSecondary" />
                    <span className="text-dark-textSecondary">{stat.title}</span>
                  </div>
                  <span className="font-semibold text-dark-text">{stat.value}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Projects */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-dark-text mb-4">Recent Projects</h3>
            <div className="space-y-3">
              {userProjects.slice(0, 3).map((project) => (
                <div key={project.projectId} className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-dark-text text-sm">{project.title}</div>
                    <div className="text-xs text-dark-textSecondary capitalize">
                      {project.status.replace('-', ' ')}
                    </div>
                  </div>
                  <div className="text-sm text-dark-textSecondary">
                    ${project.budget.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}