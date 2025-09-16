import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { 
  Heart, 
  Menu, 
  Stethoscope, 
  FileText, 
  Users, 
  Play, 
  Pill, 
  Activity, 
  BarChart3,
  LogIn,
  UserPlus,
  Search,
  Shield,
  ChevronDown,
  Sparkles
} from 'lucide-react';

const mainFeatures = [
  { name: 'AI Disease Predictor', href: '/symptom-checker', icon: Stethoscope, description: 'AI-powered symptom analysis' },
  { name: 'Report Analyzer', href: '/report-analyzer', icon: FileText, description: 'Medical report insights' },
  { name: 'Cancer Detection', href: '/cancer-detection', icon: Shield, description: 'Early detection screening' },
];

const navigationItems = [
  { name: 'Find Doctors', href: '/find-doctors', icon: Users },
  { name: 'Emergency Practice', href: '/emergency-practice', icon: Play },
  { name: 'Medicine Comparison', href: '/medicine-comparison', icon: Pill },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isActive = (path: string) => location.pathname === path;
  const isMainFeatureActive = () => mainFeatures.some(feature => isActive(feature.href));

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-2xl shadow-lg/20">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 lg:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3 hover:opacity-90 transition-opacity">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-primary to-secondary shadow-lg">
            <Heart className="h-7 w-7 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-gradient leading-none">CureSight</span>
            <span className="text-xs text-muted-foreground font-medium">AI Health Companion</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {/* Main Features Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              onMouseEnter={() => setIsDropdownOpen(true)}
              className={`group flex items-center space-x-2 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                isMainFeatureActive()
                  ? 'bg-primary/10 text-primary shadow-sm'
                  : 'text-muted-foreground hover:bg-muted/80 hover:text-foreground hover:shadow-sm'
              }`}
            >
              <Sparkles className="h-4 w-4 transition-transform group-hover:scale-110" />
              <span className="whitespace-nowrap">Main Features</span>
              <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            <div
              className={`absolute top-full left-0 mt-2 w-80 bg-background/95 backdrop-blur-md border border-border/50 rounded-xl shadow-xl z-50 ${
                isDropdownOpen 
                  ? 'opacity-100 visible translate-y-0 scale-100 animate-slideDown' 
                  : 'opacity-0 invisible -translate-y-2 scale-95'
              }`}
              style={{ 
                transition: 'all 200ms cubic-bezier(0.16, 1, 0.3, 1)',
                transformOrigin: 'top'
              }}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <div className="p-2">
                {mainFeatures.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <Link
                      key={feature.name}
                      to={feature.href}
                      onClick={() => setIsDropdownOpen(false)}
                      className={`group flex items-start space-x-3 rounded-lg px-4 py-3 transition-all duration-200 ${
                        isActive(feature.href)
                          ? 'bg-primary/10 text-primary shadow-sm'
                          : 'text-muted-foreground hover:bg-muted/80 hover:text-foreground hover:shadow-sm'
                      }`}
                    >
                      <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Icon className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-foreground group-hover:text-primary transition-colors">
                          {feature.name}
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          {feature.description}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Regular Navigation Items */}
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`group flex items-center space-x-2 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive(item.href)
                    ? 'bg-primary/10 text-primary shadow-sm'
                    : 'text-muted-foreground hover:bg-muted/80 hover:text-foreground hover:shadow-sm'
                }`}
              >
                <Icon className="h-4 w-4 transition-transform group-hover:scale-110" />
                <span className="whitespace-nowrap">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Section - Auth & Actions */}
        <div className="flex items-center space-x-3">
          {/* Dashboard - Hidden on mobile */}
          <Button variant="ghost" size="sm" className="hidden md:flex" asChild>
            <Link to="/dashboard" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden lg:inline">Dashboard</span>
            </Link>
          </Button>
          
          {/* Auth Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            <Button variant="outline" size="sm" className="border-border/60 hover:border-primary/30 nav-item transition-all duration-200" asChild>
              <Link to="/signin" className="flex items-center space-x-2">
                <LogIn className="h-4 w-4" />
                <span>Sign In</span>
              </Link>
            </Button>
            <Button size="sm" className="btn-primary medical-button shadow-md hover:shadow-lg" asChild>
              <Link to="/signup" className="flex items-center space-x-2">
                <UserPlus className="h-4 w-4" />
                <span>Sign Up</span>
              </Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="lg:hidden ml-2">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 sm:w-96">
              <div className="flex items-center space-x-3 mb-8 pb-4 border-b border-border/50">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-primary to-secondary shadow-lg">
                  <Heart className="h-5 w-5 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-gradient">CureSight</span>
                  <span className="text-xs text-muted-foreground">AI Health Companion</span>
                </div>
              </div>
              
              <nav className="space-y-1">
                {/* Main Features Section */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 px-4 py-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    <span className="text-sm font-semibold text-foreground">Main Features</span>
                  </div>
                  {mainFeatures.map((feature) => {
                    const Icon = feature.icon;
                    return (
                      <Link
                        key={feature.name}
                        to={feature.href}
                        onClick={() => setIsOpen(false)}
                        className={`group flex items-center space-x-3 rounded-xl px-6 py-3 text-sm font-medium transition-all duration-200 ${
                          isActive(feature.href)
                            ? 'bg-primary/10 text-primary shadow-sm'
                            : 'text-muted-foreground hover:bg-muted/80 hover:text-foreground hover:shadow-sm'
                        }`}
                      >
                        <Icon className="h-4 w-4 transition-transform group-hover:scale-110" />
                        <div className="flex-1">
                          <div className="font-medium">{feature.name}</div>
                          <div className="text-xs text-muted-foreground">{feature.description}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                {/* Divider */}
                <div className="border-t border-border/50 my-4"></div>

                {/* Other Navigation Items */}
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`group flex items-center space-x-3 rounded-xl px-4 py-4 text-sm font-medium transition-all duration-200 ${
                        isActive(item.href)
                          ? 'bg-primary/10 text-primary shadow-sm'
                          : 'text-muted-foreground hover:bg-muted/80 hover:text-foreground hover:shadow-sm'
                      }`}
                    >
                      <Icon className="h-5 w-5 transition-transform group-hover:scale-110" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
                
                <div className="pt-6 mt-6 border-t border-border/50 space-y-1">
                  <Link
                    to="/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center space-x-3 rounded-xl px-4 py-4 text-sm font-medium text-muted-foreground hover:bg-muted/80 hover:text-foreground transition-all duration-200"
                  >
                    <BarChart3 className="h-5 w-5" />
                    <span>Dashboard</span>
                  </Link>
                  <Link
                    to="/signin"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center space-x-3 rounded-xl px-4 py-4 text-sm font-medium text-muted-foreground hover:bg-muted/80 hover:text-foreground transition-all duration-200"
                  >
                    <LogIn className="h-5 w-5" />
                    <span>Sign In</span>
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center space-x-3 rounded-xl px-4 py-4 text-sm font-medium bg-gradient-to-r from-primary/10 to-secondary/10 text-primary hover:from-primary/20 hover:to-secondary/20 transition-all duration-200"
                  >
                    <UserPlus className="h-5 w-5" />
                    <span>Sign Up</span>
                  </Link>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};