import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Bell, MessageSquare, Menu, X } from 'lucide-react';
import { ModeToggle } from '@/components/mode-toggle';
import { api } from '@/lib/axios';
import { useTranslation } from 'react-i18next';

export const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      api.get('/notifications').then(res => {
        setNotifications(res.data.data.notifications);
      }).catch(err => console.error(err));
    }
  }, [isAuthenticated]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markNotificationsRead = async () => {
    try {
      await api.patch('/notifications/all/read');
      setNotifications(notifications.map(n => ({ ...n, isRead: true })));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 shadow-sm py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white flex items-center gap-1 transition-transform hover:scale-[1.02]">
            WorkHub<span className="w-2 h-2 rounded-full bg-green-500 mb-2"></span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link to="/jobs" className="text-slate-600 dark:text-slate-300 hover:text-green-600 dark:hover:text-green-500 transition-colors">
              {t('nav.findJobs')}
            </Link>
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <select 
            onChange={(e) => changeLanguage(e.target.value)}
            value={i18n.language}
            className="bg-transparent border border-slate-200 dark:border-slate-800 rounded-md text-sm px-2 py-1 text-slate-700 dark:text-slate-300 outline-none"
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="mr">मराठी</option>
          </select>
          <ModeToggle />
          
          {isAuthenticated ? (
            <>
              <div className="relative cursor-pointer" onClick={() => {
                setShowNotifications(!showNotifications);
                if (!showNotifications && unreadCount > 0) markNotificationsRead();
              }}>
                <Bell className="w-5 h-5 text-slate-600 dark:text-slate-300 hover:text-green-600 dark:hover:text-green-500 transition-colors" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full text-[10px] text-white flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
                
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-950/90 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-xl shadow-lg overflow-hidden z-50">
                    <div className="p-3 border-b border-slate-100 dark:border-slate-800 font-semibold text-slate-900 dark:text-slate-200 bg-slate-50 dark:bg-slate-900/50">Notifications</div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="p-4 text-center text-sm text-slate-500">No notifications</div>
                      ) : (
                        notifications.map((n, i) => (
                          <div key={i} className={`p-3 border-b border-slate-100 dark:border-slate-800/50 text-sm ${n.isRead ? 'opacity-70 text-slate-500' : 'font-medium bg-green-50 dark:bg-green-900/10 text-slate-900 dark:text-slate-200'}`}>
                            <p className="mb-1">{n.message}</p>
                            <span className="text-[10px] text-green-600 dark:text-green-500">{new Date(n.createdAt).toLocaleDateString()}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              <Link to="/chat" className="text-slate-600 dark:text-slate-300 hover:text-green-600 dark:hover:text-green-500 transition-colors">
                <MessageSquare className="w-5 h-5" />
              </Link>

              <Link 
                to={user?.role === 'admin' ? '/admin' : user?.role === 'employer' ? '/employer/dashboard' : '/worker/dashboard'}
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-green-600 dark:hover:text-green-500 transition-colors ml-4 border-l border-slate-200 dark:border-slate-700 pl-4"
              >
                {t('nav.dashboard')}
              </Link>
              <Link 
                to="/profile"
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-green-600 dark:hover:text-green-500 transition-colors ml-2"
              >
                {t('nav.profile')}
              </Link>
              <Button variant="outline" onClick={logout} className="ml-2 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors">
                {t('nav.logout')}
              </Button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-green-600 dark:hover:text-green-500 transition-colors">
                {t('nav.login')}
              </Link>
              <Button asChild className="bg-green-600 hover:bg-green-700 hover:scale-105 text-white transition-all shadow-sm hover:shadow">
                <Link to="/register">{t('nav.signup')}</Link>
              </Button>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button 
          className="md:hidden text-slate-700 dark:text-slate-200"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white dark:bg-slate-900 shadow-xl border-t border-slate-100 dark:border-slate-800 p-4 flex flex-col gap-4">
          <Link to="/jobs" className="p-2 text-slate-700 dark:text-slate-200 font-medium">Find Work</Link>
          
          <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex flex-col gap-3">
            {isAuthenticated ? (
              <>
                <Button asChild variant="outline" className="w-full justify-center">
                  <Link to={user?.role === 'admin' ? '/admin' : user?.role === 'employer' ? '/employer/dashboard' : '/worker/dashboard'}>
                    Dashboard
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full justify-center">
                  <Link to="/profile">Profile</Link>
                </Button>
                <Button onClick={logout} className="w-full justify-center" variant="destructive">
                  Log out
                </Button>
              </>
            ) : (
              <>
                <Button asChild variant="outline" className="w-full justify-center">
                  <Link to="/login">Log in</Link>
                </Button>
                <Button asChild className="w-full justify-center bg-green-600 hover:bg-green-700 text-white">
                  <Link to="/register">Sign up</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
