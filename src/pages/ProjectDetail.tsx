import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Calendar, 
  DollarSign, 
  MessageSquare, 
  CheckSquare,
  User,
  Send
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getProjectById, addComment, user, creators } = useApp();
  const { createSession } = usePaymentContext();
  const [newComment, setNewComment] = useState('');
  const [paid, setPaid] = useState(false);

  const project = getProjectById(id || '');
  
  if (!project) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-dark-text">Project not found</h2>
        <Button onClick={() => navigate('/projects')} className="mt-4">
          Back to Projects
        </Button>
      </div>
    );
  }

  const creator = creators.find(c => c.userId === project.creatorId);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      addComment(project.projectId, newComment);
      setNewComment('');
    }
  };

  const handlePayment = async () => {
    try {
      await createSession(`$${(project.budget * 0.001).toFixed(3)}`);
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'in-review': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'completed': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'draft': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={() => navigate('/projects')}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Projects
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Project Info */}
          <Card className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-dark-text mb-2">
                  {project.title}
                </h1>
                <p className="text-dark-textSecondary">
                  {project.description}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize border ${getStatusColor(project.status)}`}>
                {project.status.replace('-', ' ')}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-dark-textSecondary" />
                <div>
                  <div className="text-sm text-dark-textSecondary">Due Date</div>
                  <div className="font-medium text-dark-text">
                    {new Date(project.dueDate).toLocaleDateString()}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <DollarSign className="w-5 h-5 text-dark-textSecondary" />
                <div>
                  <div className="text-sm text-dark-textSecondary">Budget</div>
                  <div className="font-medium text-dark-text">
                    ${project.budget.toLocaleString()}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <CheckSquare className="w-5 h-5 text-dark-textSecondary" />
                <div>
                  <div className="text-sm text-dark-textSecondary">Tasks</div>
                  <div className="font-medium text-dark-text">
                    {project.tasks.filter(t => t.status === 'completed').length} / {project.tasks.length}
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Brief */}
          {project.brief && (
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-dark-text mb-4">Project Brief</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-dark-text mb-2">Client Input</h3>
                  <p className="text-dark-textSecondary">{project.brief.clientInput}</p>
                </div>
                {Object.keys(project.brief.templateFields).length > 0 && (
                  <div>
                    <h3 className="font-medium text-dark-text mb-2">Additional Details</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {Object.entries(project.brief.templateFields).map(([key, value]) => (
                        <div key={key}>
                          <div className="text-sm font-medium text-dark-textSecondary capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </div>
                          <div className="text-dark-text">{value as string}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Card>
          )}

          {/* Tasks */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-dark-text mb-4">Tasks</h2>
            {project.tasks.length > 0 ? (
              <div className="space-y-3">
                {project.tasks.map((task) => (
                  <div key={task.taskId} className="flex items-center space-x-3 p-3 bg-dark-bg rounded-lg">
                    <div className={`w-3 h-3 rounded-full ${
                      task.status === 'completed' ? 'bg-green-500' :
                      task.status === 'in-progress' ? 'bg-yellow-500' : 'bg-gray-400'
                    }`} />
                    <div className="flex-1">
                      <div className="font-medium text-dark-text">{task.title}</div>
                      <div className="text-sm text-dark-textSecondary">{task.description}</div>
                    </div>
                    <div className="text-sm text-dark-textSecondary">
                      Due {new Date(task.dueDate).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-dark-textSecondary">No tasks yet</p>
            )}
          </Card>

          {/* Payment Section */}
          {project.status === 'completed' && user?.role === 'client' && (
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-dark-text mb-4">Payment</h2>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg font-medium text-dark-text">
                    Project Total: ${project.budget.toLocaleString()}
                  </div>
                  <div className="text-dark-textSecondary">
                    Release payment to complete the project
                  </div>
                </div>
                {!paid ? (
                  <Button onClick={handlePayment}>
                    Release Payment
                  </Button>
                ) : (
                  <div className="text-green-600 font-medium">
                    ✓ Payment Released
                  </div>
                )}
              </div>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Creator Info */}
          {creator && (
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-dark-text mb-4">Creator</h3>
              <div className="flex items-center space-x-3 mb-4">
                <img
                  src={creator.profile.avatar}
                  alt={creator.profile.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <div className="font-medium text-dark-text">{creator.profile.name}</div>
                  <div className="text-sm text-dark-textSecondary">
                    ⭐ {creator.profile.rating} • {creator.profile.isVetted ? 'Vetted' : 'New'}
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-sm text-dark-textSecondary">Skills</div>
                <div className="flex flex-wrap gap-2">
                  {creator.profile.skills?.map((skill, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-dark-bg text-dark-text text-xs rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          )}

          {/* Comments */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-dark-text mb-4">
              <MessageSquare className="w-5 h-5 inline mr-2" />
              Comments
            </h3>
            
            <div className="space-y-4 mb-4 max-h-64 overflow-y-auto">
              {project.comments.map((comment) => (
                <div key={comment.commentId} className="flex space-x-3">
                  <img
                    src={comment.userAvatar}
                    alt={comment.userName}
                    className="w-8 h-8 rounded-full"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-dark-text">
                        {comment.userName}
                      </span>
                      <span className="text-xs text-dark-textSecondary">
                        {new Date(comment.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-dark-textSecondary">{comment.content}</p>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddComment} className="space-y-3">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                rows={3}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text placeholder-dark-textSecondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <Button type="submit" size="sm" className="w-full">
                <Send className="w-4 h-4 mr-2" />
                Post Comment
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}