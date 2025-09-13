import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, DollarSign, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const briefTemplates = [
  {
    id: 'design',
    name: 'Design Project',
    fields: {
      targetAudience: '',
      designStyle: '',
      colorPreferences: '',
      deliverables: '',
      inspirationLinks: ''
    }
  },
  {
    id: 'development',
    name: 'Development Project',
    fields: {
      techStack: '',
      features: '',
      platformTargets: '',
      integrations: '',
      documentation: ''
    }
  },
  {
    id: 'content',
    name: 'Content Creation',
    fields: {
      contentType: '',
      targetAudience: '',
      tone: '',
      keywords: '',
      length: ''
    }
  },
  {
    id: 'custom',
    name: 'Custom Brief',
    fields: {}
  }
];

export default function CreateProject() {
  const navigate = useNavigate();
  const { user, addProject } = useApp();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    budget: '',
    dueDate: '',
    selectedTemplate: 'design',
    templateFields: briefTemplates[0].fields
  });

  const handleTemplateChange = (templateId: string) => {
    const template = briefTemplates.find(t => t.id === templateId);
    setFormData(prev => ({
      ...prev,
      selectedTemplate: templateId,
      templateFields: template?.fields || {}
    }));
  };

  const handleTemplateFieldChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      templateFields: {
        ...prev.templateFields,
        [field]: value
      }
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;

    const newProject = {
      clientId: user.userId,
      title: formData.title,
      description: formData.description,
      status: 'draft' as const,
      dueDate: formData.dueDate,
      budget: parseInt(formData.budget),
      brief: {
        briefId: `brief${Date.now()}`,
        clientInput: formData.description,
        templateFields: formData.templateFields
      }
    };

    addProject(newProject);
    navigate('/projects');
  };

  const selectedTemplate = briefTemplates.find(t => t.id === formData.selectedTemplate);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-dark-text">Create New Project</h1>
        <p className="text-dark-textSecondary mt-1">
          Define your project requirements and find the perfect creator
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-dark-text mb-6">Project Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-dark-text mb-2">
                Project Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({...prev, title: e.target.value}))}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text placeholder-dark-textSecondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter project title"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-dark-text mb-2">
                Project Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({...prev, description: e.target.value}))}
                rows={4}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text placeholder-dark-textSecondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Describe your project requirements..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">
                <DollarSign className="w-4 h-4 inline mr-1" />
                Budget
              </label>
              <input
                type="number"
                value={formData.budget}
                onChange={(e) => setFormData(prev => ({...prev, budget: e.target.value}))}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text placeholder-dark-textSecondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="0"
                min="0"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">
                <Calendar className="w-4 h-4 inline mr-1" />
                Due Date
              </label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData(prev => ({...prev, dueDate: e.target.value}))}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>
          </div>
        </Card>

        {/* Brief Template */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-dark-text mb-6">
            <FileText className="w-5 h-5 inline mr-2" />
            Project Brief
          </h2>
          
          <div className="mb-6">
            <label className="block text-sm font-medium text-dark-text mb-3">
              Choose a template
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {briefTemplates.map((template) => (
                <button
                  key={template.id}
                  type="button"
                  onClick={() => handleTemplateChange(template.id)}
                  className={`p-4 rounded-lg border text-center transition-colors ${
                    formData.selectedTemplate === template.id
                      ? 'bg-primary text-white border-primary'
                      : 'bg-dark-bg border-dark-border text-dark-textSecondary hover:border-primary'
                  }`}
                >
                  {template.name}
                </button>
              ))}
            </div>
          </div>

          {selectedTemplate && Object.keys(selectedTemplate.fields).length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-dark-text">Template Fields</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.keys(selectedTemplate.fields).map((field) => (
                  <div key={field}>
                    <label className="block text-sm font-medium text-dark-text mb-2 capitalize">
                      {field.replace(/([A-Z])/g, ' $1').trim()}
                    </label>
                    <input
                      type="text"
                      value={formData.templateFields[field] || ''}
                      onChange={(e) => handleTemplateFieldChange(field, e.target.value)}
                      className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text placeholder-dark-textSecondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder={`Enter ${field.replace(/([A-Z])/g, ' $1').trim().toLowerCase()}`}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate('/projects')}
          >
            Cancel
          </Button>
          <div className="space-x-3">
            <Button type="submit" variant="outline">
              Save as Draft
            </Button>
            <Button type="submit">
              Create Project
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}