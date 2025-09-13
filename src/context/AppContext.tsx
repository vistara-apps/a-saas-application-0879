import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  userId: string;
  email: string;
  role: 'creator' | 'client';
  profile: {
    name: string;
    avatar: string;
    skills?: string[];
    bio?: string;
    rating?: number;
    isVetted?: boolean;
    portfolioLinks?: string[];
  };
}

interface Project {
  projectId: string;
  clientId: string;
  creatorId?: string;
  title: string;
  description: string;
  status: 'draft' | 'active' | 'in-review' | 'completed' | 'cancelled';
  dueDate: string;
  budget: number;
  brief?: {
    briefId: string;
    clientInput: string;
    templateFields: Record<string, any>;
  };
  tasks: Task[];
  comments: Comment[];
}

interface Task {
  taskId: string;
  projectId: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  dueDate: string;
}

interface Comment {
  commentId: string;
  projectId: string;
  userId: string;
  content: string;
  timestamp: string;
  userName: string;
  userAvatar: string;
}

interface AppContextType {
  user: User | null;
  projects: Project[];
  creators: User[];
  setUser: (user: User | null) => void;
  addProject: (project: Omit<Project, 'projectId'>) => void;
  updateProject: (projectId: string, updates: Partial<Project>) => void;
  addComment: (projectId: string, content: string) => void;
  getProjectById: (id: string) => Project | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Mock data
const mockCreators: User[] = [
  {
    userId: 'creator1',
    email: 'sarah@example.com',
    role: 'creator',
    profile: {
      name: 'Sarah Wilson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b4e44c24?w=150&h=150&fit=crop&crop=face',
      skills: ['UI/UX Design', 'Figma', 'Prototyping'],
      bio: 'Senior UI/UX designer with 8 years of experience creating beautiful, user-centered designs.',
      rating: 4.9,
      isVetted: true,
      portfolioLinks: ['https://dribbble.com/sarah', 'https://behance.net/sarah']
    }
  },
  {
    userId: 'creator2',
    email: 'mike@example.com',
    role: 'creator',
    profile: {
      name: 'Mike Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      skills: ['React', 'TypeScript', 'Node.js'],
      bio: 'Full-stack developer specializing in React and modern web technologies.',
      rating: 4.8,
      isVetted: true,
      portfolioLinks: ['https://github.com/mike', 'https://portfolio.mike.dev']
    }
  },
  {
    userId: 'creator3',
    email: 'alex@example.com',
    role: 'creator',
    profile: {
      name: 'Alex Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      skills: ['Video Editing', 'Motion Graphics', 'After Effects'],
      bio: 'Creative video editor and motion designer with expertise in brand storytelling.',
      rating: 4.7,
      isVetted: true,
      portfolioLinks: ['https://vimeo.com/alex', 'https://youtube.com/alex']
    }
  }
];

const mockProjects: Project[] = [
  {
    projectId: 'proj1',
    clientId: 'client1',
    creatorId: 'creator1',
    title: 'E-commerce Mobile App Design',
    description: 'Design a modern mobile app for an e-commerce platform with focus on UX and conversion optimization.',
    status: 'active',
    dueDate: '2024-02-15',
    budget: 5000,
    brief: {
      briefId: 'brief1',
      clientInput: 'Need a mobile app design for our fashion e-commerce platform',
      templateFields: {
        targetAudience: 'Women 25-45',
        style: 'Modern, minimalist',
        features: ['Product catalog', 'Shopping cart', 'User profiles']
      }
    },
    tasks: [
      {
        taskId: 'task1',
        projectId: 'proj1',
        title: 'User Research & Wireframes',
        description: 'Create user personas and wireframes',
        status: 'completed',
        dueDate: '2024-01-20'
      },
      {
        taskId: 'task2',
        projectId: 'proj1',
        title: 'High-fidelity Mockups',
        description: 'Design detailed mockups for all screens',
        status: 'in-progress',
        dueDate: '2024-02-05'
      }
    ],
    comments: [
      {
        commentId: 'comment1',
        projectId: 'proj1',
        userId: 'client1',
        content: 'Great work on the wireframes! The user flow looks intuitive.',
        timestamp: '2024-01-21T10:30:00Z',
        userName: 'John Smith',
        userAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face'
      }
    ]
  },
  {
    projectId: 'proj2',
    clientId: 'client1',
    title: 'Brand Video Campaign',
    description: 'Create a 60-second brand video for social media marketing campaign.',
    status: 'draft',
    dueDate: '2024-03-01',
    budget: 3000,
    tasks: [],
    comments: []
  }
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [creators] = useState<User[]>(mockCreators);

  useEffect(() => {
    // Simulate logged in client user
    const mockClient: User = {
      userId: 'client1',
      email: 'john@company.com',
      role: 'client',
      profile: {
        name: 'John Smith',
        avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
        bio: 'Product Manager at TechCorp'
      }
    };
    setUser(mockClient);
  }, []);

  const addProject = (project: Omit<Project, 'projectId'>) => {
    const newProject: Project = {
      ...project,
      projectId: `proj${Date.now()}`,
      tasks: [],
      comments: []
    };
    setProjects(prev => [...prev, newProject]);
  };

  const updateProject = (projectId: string, updates: Partial<Project>) => {
    setProjects(prev => prev.map(p => 
      p.projectId === projectId ? { ...p, ...updates } : p
    ));
  };

  const addComment = (projectId: string, content: string) => {
    if (!user) return;
    
    const newComment: Comment = {
      commentId: `comment${Date.now()}`,
      projectId,
      userId: user.userId,
      content,
      timestamp: new Date().toISOString(),
      userName: user.profile.name,
      userAvatar: user.profile.avatar
    };

    setProjects(prev => prev.map(p => 
      p.projectId === projectId 
        ? { ...p, comments: [...p.comments, newComment] }
        : p
    ));
  };

  const getProjectById = (id: string) => {
    return projects.find(p => p.projectId === id);
  };

  return (
    <AppContext.Provider value={{
      user,
      projects,
      creators,
      setUser,
      addProject,
      updateProject,
      addComment,
      getProjectById
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}