import React from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/button.jsx";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card.jsx";
import {
  DollarSign,
  TrendingUp,
  Shield,
  Smartphone,
  Target,
  PiggyBank,
  CreditCard,
  Calculator,
} from "lucide-react";

export default function WelcomePage({ onLogin }) {
  const features = [
    {
      icon: Target,
      title: "Track Your Net Worth",
      description:
        "Monitor your financial health with real-time net worth calculations",
    },
    {
      icon: CreditCard,
      title: "Debt Management",
      description: "Organize and track all your debts with payment schedules",
    },
    {
      icon: PiggyBank,
      title: "Savings Goals",
      description:
        "Set and achieve your financial goals with progress tracking",
    },
    {
      icon: TrendingUp,
      title: "Investment Portfolio",
      description: "Monitor your investments and track portfolio performance",
    },
    {
      icon: Calculator,
      title: "Budget Planning",
      description: "Create monthly budgets and track your spending patterns",
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your financial data is stored locally and never shared",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-3xl font-bold text-white">B</span>
            </div>
          </div>
          <h1 className="text-5xl font-bold text-slate-900 mb-4 font-serif italic">
            Budget & Beyond
          </h1>
          <p className="text-lg text-slate-500 mb-2 font-light">
            Your Financial Journey
          </p>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Take control of your financial future with our comprehensive
            personal finance tracker. Manage debts, track savings, monitor
            investments, and plan budgets all in one place.
          </p>
          <Button
            onClick={onLogin}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 text-lg font-semibold shadow-lg"
          >
            Get Started
          </Button>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 * index }}
            >
              <Card className="h-full border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
                      <feature.icon className="w-5 h-5 text-white" />
                    </div>
                    <CardTitle className="text-lg font-semibold text-slate-900">
                      {feature.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-slate-900 mb-4">
                Why Choose Budget & Beyond?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Smartphone className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">
                    Mobile Responsive
                  </h3>
                  <p className="text-sm text-slate-600">
                    Access your financial data anywhere with our
                    mobile-optimized interface
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">
                    Privacy First
                  </h3>
                  <p className="text-sm text-slate-600">
                    Your data stays on your device. No cloud storage, no data
                    sharing
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">
                    Real-time Insights
                  </h3>
                  <p className="text-sm text-slate-600">
                    Get instant financial insights and track your progress
                    towards goals
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
