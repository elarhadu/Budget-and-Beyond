import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "./src/utils/index.js";
import {
  LayoutDashboard,
  CreditCard,
  PiggyBank,
  TrendingUp,
  Calculator,
  DollarSign,
  Target,
  LogIn,
  LogOut,
  ChevronsUpDown,
  Menu,
  X,
} from "lucide-react";
import User from "./src/entities/User.js";
import { Button } from "./src/components/ui/button.jsx";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./src/components/ui/dropdown-menu.jsx";
import { Skeleton } from "./src/components/ui/skeleton.jsx";
import LoginModal from "./src/components/auth/LoginModal.jsx";
import WelcomePage from "./src/components/auth/WelcomePage.jsx";

const navigationItems = [
  {
    title: "Dashboard",
    url: createPageUrl("Dashboard"),
    icon: LayoutDashboard,
    color: "text-blue-600",
  },
  {
    title: "Debt Manager",
    url: createPageUrl("DebtManager"),
    icon: CreditCard,
    color: "text-red-500",
  },
  {
    title: "Budget Planner",
    url: createPageUrl("BudgetPlanner"),
    icon: Calculator,
    color: "text-purple-600",
  },
  {
    title: "Savings Goals",
    url: createPageUrl("SavingsGoal"),
    icon: PiggyBank,
    color: "text-green-600",
  },
  {
    title: "Investments",
    url: createPageUrl("Investments"),
    icon: TrendingUp,
    color: "text-emerald-600",
  },
];

export default function Layout({ children }) {
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const currentUser = await User.me();
        setUser(currentUser);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  // Disable scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }

    // Cleanup function to remove class when component unmounts
    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, [isMobileMenuOpen]);

  const getInitials = (name) => {
    if (!name) return "?";
    const names = name.split(" ");
    if (names.length === 1) return names[0].charAt(0).toUpperCase();
    return (
      names[0].charAt(0).toUpperCase() +
      names[names.length - 1].charAt(0).toUpperCase()
    );
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setShowLoginModal(false);
  };

  const handleLogout = async () => {
    await User.logout();
    setUser(null);
  };

  if (!user) {
    return (
      <>
        <WelcomePage onLogin={() => setShowLoginModal(true)} />
        <LoginModal
          isOpen={showLoginModal}
          onClose={() => setShowLoginModal(false)}
          onLogin={handleLogin}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Top Navigation */}
      <header className="navbar-gradient w-full shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo / Brand */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg bg-gradient-to-r from-blue-500 to-purple-600">
                <span className="text-2xl font-bold text-white">B</span>
              </div>
              <div className="flex flex-col">
                <h2 className="font-bold text-lg text-white font-serif italic">
                  Budget & Beyond
                </h2>
                <p className="text-xs text-white/80 font-light">
                  Your Financial Journey
                </p>
              </div>
            </div>

            {/* Desktop navigation */}
            <nav className="desktop-nav">
              {navigationItems.map((item) => (
                <Link
                  key={item.title}
                  to={item.url}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    location.pathname === item.url
                      ? "bg-white bg-opacity-20 text-white border border-white border-opacity-30"
                      : "text-white hover:bg-white hover:bg-opacity-10 hover:text-white"
                  }`}
                >
                  {item.title}
                </Link>
              ))}
            </nav>

            {/* Desktop user dropdown / login button */}
            <div className="desktop-user-section">
              {loading ? (
                <Skeleton className="h-8 w-20" />
              ) : user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="flex items-center gap-2 px-3 py-2"
                    >
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {getInitials(user.full_name)}
                      </div>
                      <ChevronsUpDown className="w-4 h-4 text-slate-400" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <p className="text-sm font-medium">{user.full_name}</p>
                      <p className="text-xs text-muted-foreground">
                        {user.email}
                      </p>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  onClick={() => setShowLoginModal(true)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Login / Sign Up
                </Button>
              )}
            </div>

            {/* Mobile hamburger menu */}
            <div className="mobile-hamburger">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2"
              >
                <Menu className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay fixed inset-0 z-50">
          <div
            className="mobile-menu-gradient fixed inset-0"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="mobile-menu-panel fixed top-0 left-0 h-full w-80 bg-white shadow-xl">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg bg-gradient-to-r from-blue-500 to-purple-600">
                    <span className="text-2xl font-bold text-white">B</span>
                  </div>
                  <div>
                    <h2 className="font-bold text-white text-lg font-serif italic">
                      Budget & Beyond
                    </h2>
                    <p className="text-xs text-white/80 font-light">
                      Your Financial Journey
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <nav className="space-y-2">
                <div className="text-xs font-semibold text-white uppercase tracking-wider px-3 py-2">
                  Financial Tools
                </div>
                {navigationItems.map((item) => (
                  <Link
                    key={item.title}
                    to={item.url}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200 ${
                      location.pathname === item.url
                        ? "bg-white bg-opacity-20 text-white"
                        : "text-white hover:bg-white hover:bg-opacity-10"
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.title}</span>
                  </Link>
                ))}
              </nav>

              {user && (
                <div className="mt-8 pt-6 border-t border-white border-opacity-20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {getInitials(user.full_name)}
                    </div>
                    <div>
                      <p className="font-semibold text-white text-sm">
                        {user.full_name}
                      </p>
                      <p className="text-xs text-white">{user.email}</p>
                    </div>
                  </div>
                  <Button
                    onClick={handleLogout}
                    variant="outline"
                    className="w-full"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Log out
                  </Button>
                </div>
              )}

              {!user && (
                <div className="mt-8 pt-6 border-t border-white border-opacity-20">
                  <Button
                    onClick={() => {
                      setShowLoginModal(true);
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600"
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    Login / Sign Up
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 flex flex-col p-4 md:p-8">{children}</main>

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLogin={handleLogin}
      />
    </div>
  );
}
