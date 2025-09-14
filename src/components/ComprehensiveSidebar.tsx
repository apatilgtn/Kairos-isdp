import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSimpleAuthStore } from '@/store/simple-auth-store';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { 
  Sparkles,
  Home,
  Users,
  TrendingUp,
  TestTube,
  Database,
  Settings,
  LogOut,
  X,
  Activity,
  FileText,
  Zap,
  Presentation,
  Building2,
  BarChart3,
  Folder,
  MessageSquare,
  Shield,
  Globe,
  BookOpen,
  Target,
  Briefcase,
  PlusCircle
} from 'lucide-react';

interface ComprehensiveSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ComprehensiveSidebar: React.FC<ComprehensiveSidebarProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useSimpleAuthStore();

  const mainNavigation = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: Home,
      path: '/',
      description: 'Project overview and analytics',
      badge: null
    },
    {
      id: 'projects',
      label: 'Projects',
      icon: Folder,
      path: '/projects',
      description: 'Manage all projects',
      badge: null
    },
    {
      id: 'teams',
      label: 'Teams',
      icon: Users,
      path: '/teams',
      description: 'Team collaboration',
      badge: 'Pro'
    },
    {
      id: 'analytics',
      label: 'Analytics Hub',
      icon: TrendingUp,
      path: '/analytics-hub',
      description: 'AI generation insights',
      badge: null
    }
  ];

  const businessFeatures = [
    {
      id: 'documents',
      label: 'Documents',
      icon: FileText,
      path: '/documents',
      description: 'Strategic documents',
      badge: null
    },
    {
      id: 'enterprise',
      label: 'Enterprise',
      icon: Building2,
      path: '/enterprise',
      description: 'Enterprise features',
      badge: 'Enterprise'
    },
    {
      id: 'reports',
      label: 'Reports',
      icon: BarChart3,
      path: '/reports',
      description: 'Generate reports',
      badge: null
    }
  ];

  const aiFeatures = [
    {
      id: 'test-ai',
      label: 'Test AI',
      icon: TestTube,
      path: '/test',
      description: 'Test AI generation',
      badge: null
    },
    {
      id: 'ai-chat',
      label: 'AI Chat',
      icon: MessageSquare,
      path: '/chat',
      description: 'AI assistance',
      badge: 'New'
    }
  ];

  const quickActions = [
    {
      id: 'new-project',
      label: 'New Project',
      icon: PlusCircle,
      onClick: () => {
        navigate('/');
        onClose();
        // Trigger create project dialog
        setTimeout(() => {
          const createButton = document.querySelector('[data-create-project]');
          if (createButton) {
            (createButton as HTMLElement).click();
          }
        }, 100);
      },
      description: 'Create new strategic project'
    },
    {
      id: 'presentations',
      label: 'Presentations',
      icon: Presentation,
      onClick: () => {
        console.log('Navigate to presentations');
      },
      description: 'Interactive stakeholder presentations'
    },
    {
      id: 'integrations',
      label: 'Integrations',
      icon: Database,
      onClick: () => {
        navigate('/enterprise');
        onClose();
      },
      description: 'SharePoint & Confluence integration'
    }
  ];

  const handleNavigation = (path: string) => {
    navigate(path);
    onClose();
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <div className={`fixed inset-y-0 left-0 z-40 w-64 bg-card text-card-foreground shadow-xl transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0 lg:static lg:inset-0`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-lg font-bold text-foreground">KAIROS</h1>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="lg:hidden"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* User Info */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-secondary-foreground">
                {user?.name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || 'U'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {user?.name || user?.email?.split('@')[0] || 'User'}
              </p>
              <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto">
          <nav className="p-4 space-y-6">
            {/* Main Navigation */}
            <div className="space-y-1">
              <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Main
              </h3>
              {mainNavigation.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <Button
                    key={item.id}
                    variant={active ? "secondary" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => handleNavigation(item.path)}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {item.label}
                  </Button>
                );
              })}
            </div>

            <Separator className="my-4" />

            {/* Business Features */}
            <div className="space-y-1">
              <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Business
              </h3>
              {businessFeatures.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <Button
                    key={item.id}
                    variant={active ? "secondary" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => handleNavigation(item.path)}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {item.label}
                  </Button>
                );
              })}
            </div>

            <Separator className="my-4" />

            {/* AI Features */}
            <div className="space-y-1">
              <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                AI
              </h3>
              {aiFeatures.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <Button
                    key={item.id}
                    variant={active ? "secondary" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => handleNavigation(item.path)}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {item.label}
                  </Button>
                );
              })}
            </div>

          </nav>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border mt-auto">
          <div className="space-y-1">
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start"
              onClick={() => handleNavigation('/settings')}
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};