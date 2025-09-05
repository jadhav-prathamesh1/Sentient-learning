import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useAuth } from '@/hooks/useAuth';
import { 
  Menu, 
  Brain,
  Home, 
  MessageSquare, 
  Users, 
  FileText, 
  Contact,
  BarChart3,
  LogOut,
  Settings,
  BookOpen
} from 'lucide-react';

export const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getNavigationItems = () => {
    const baseItems = [
      { path: '/home', label: 'Home', icon: Home },
      { path: '/features', label: 'Features', icon: BookOpen },
      { path: '/contact', label: 'Contact', icon: Contact },
    ];

    if (!user) return baseItems;

    const userItems = [
      { path: '/chat', label: 'AI Chat', icon: MessageSquare },
      { path: '/community', label: 'Community', icon: Users },
      { path: '/newsletters', label: 'Newsletters', icon: FileText },
    ];

    const dashboardItems = user.role === 'student' ? [] : [
      { path: '/dashboard', label: 'Dashboard', icon: BarChart3 }
    ];

    return [...baseItems, ...userItems, ...dashboardItems];
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navigationItems = getNavigationItems();

  const NavItems = ({ mobile = false, onItemClick = () => {} }) => (
    <>
      {navigationItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        
        return (
          <Link
            key={item.path}
            to={item.path}
            onClick={onItemClick}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 text-sm font-medium ${
              mobile ? 'w-full justify-start' : ''
            } ${
              isActive 
                ? 'text-blue-600 bg-blue-50' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            {mobile && <Icon size={18} />}
            <span className={mobile ? '' : 'hidden sm:inline'}>{item.label}</span>
          </Link>
        );
      })}
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to={user ? "/home" : "/"} className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <span className="font-bold text-xl text-gray-900">
            Sahayak
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-2">
          <NavItems />
        </nav>

        {/* User Actions */}
        <div className="flex items-center gap-4">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <div className="flex items-center justify-start gap-2 p-2">
                  <div className="flex flex-col space-y-1 leading-none">
                    <p className="font-medium">{user.name}</p>
                    <p className="w-[200px] truncate text-sm text-muted-foreground">
                      {user.email}
                    </p>
                    <p className="text-xs text-primary capitalize">{user.role.replace('_', ' ')}</p>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/settings" className="flex items-center w-full">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Button variant="ghost" asChild className="text-gray-600 hover:text-gray-900">
                <Link to="/">Login</Link>
              </Button>
              <Button asChild className="bg-black text-white hover:bg-gray-800 rounded-lg px-6">
                <Link to="/">Get Started</Link>
              </Button>
            </div>
          )}

          {/* Mobile Menu */}
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <nav className="flex flex-col gap-4 mt-8">
                <NavItems mobile={true} onItemClick={() => setIsMenuOpen(false)} />
                {!user && (
                  <div className="flex flex-col gap-2 mt-4 pt-4 border-t">
                    <Button variant="ghost" asChild>
                      <Link to="/" onClick={() => setIsMenuOpen(false)}>Login</Link>
                    </Button>
                    <Button asChild>
                      <Link to="/" onClick={() => setIsMenuOpen(false)}>Get Started</Link>
                    </Button>
                  </div>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};