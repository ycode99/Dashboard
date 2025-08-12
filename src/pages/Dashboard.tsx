import React from 'react';
import { Link } from 'react-router-dom';
import { Users, BarChart3, Plus, TrendingUp, Sparkles, Zap, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCustomers } from '@/contexts/CustomerContext';

export default function Dashboard() {
  const { state, getTotalCustomers, getRecentCustomers } = useCustomers();
  const totalCustomers = getTotalCustomers();
  const recentCustomers = getRecentCustomers();

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-primary p-8 shadow-glow">
        <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"></div>
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 animate-float" />
            <h1 className="text-3xl font-bold">Welcome Back!</h1>
          </div>
          <p className="/90 text-lg mb-6 max-w-2xl">
            Your customer management dashboard is ready. Track growth, manage relationships,
            and drive success with powerful insights at your fingertips.
          </p>
          <div className="flex gap-3">
            <Button asChild size="lg" className="bg-white/20 hover:bg-white/30 border-white/30">
              <Link to="/customers">
                <Users className="mr-2 h-5 w-5" />
                View All Customers
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/30 hover:bg-white/10">
              <Link to="/stats">
                <BarChart3 className="mr-2 h-5 w-5" />
                View Analytics
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover-lift bg-gradient-card shadow-medium border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-semibold text-muted-foreground">Total Customers</CardTitle>
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <Users className="h-5 w-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary mb-1">{totalCustomers}</div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                All time
              </Badge>
              <p className="text-xs text-muted-foreground">
                Registered customers
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-lift bg-gradient-card shadow-medium border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-semibold text-muted-foreground">Recent Additions</CardTitle>
            <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-success" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success mb-1">{recentCustomers.length}</div>
            <div className="flex items-center gap-2">
              <Badge className="bg-gradient-success text-success-foreground text-xs">
                Last 7 days
              </Badge>
              <p className="text-xs text-muted-foreground">
                New customers
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-lift bg-gradient-card shadow-medium border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-semibold text-muted-foreground">Growth Rate</CardTitle>
            <div className="w-10 h-10 bg-info/10 rounded-full flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-info" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-info mb-1">
              {totalCustomers > 0 ? Math.round((recentCustomers.length / totalCustomers) * 100) : 0}%
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-gradient-info text-info-foreground text-xs">
                Weekly
              </Badge>
              <p className="text-xs text-muted-foreground">
                Growth this week
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-lift bg-gradient-card shadow-medium border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-semibold text-muted-foreground">System Status</CardTitle>
            <div className="w-10 h-10 bg-warning/10 rounded-full flex items-center justify-center">
              <Zap className="h-5 w-5 text-warning" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {state.loading ? 'Loading' : 'Active'}
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${state.loading ? 'bg-warning animate-pulse' : 'bg-success'}`} />
              <p className="text-xs text-muted-foreground">
                {state.loading ? 'Syncing data...' : 'All systems operational'}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="hover-lift bg-gradient-card shadow-medium border-0 group">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-xl">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Users className="h-6 w-6 text-primary" />
              </div>
              Customer Management
            </CardTitle>
            <CardDescription className="text-base">
              Comprehensive customer database management
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground">
              Streamline your customer relationships with powerful CRUD operations,
              smart filtering, and instant updates. Manage your entire customer database
              with enterprise-grade tools.
            </p>
            <div className="flex gap-3">
              <Button asChild className="bg-gradient-primary hover:shadow-glow">
                <Link to="/customers">
                  <Users className="mr-2 h-4 w-4" />
                  Manage Customers
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild className="hover-glow">
                <Link to="/customers">
                  <Plus className="mr-2 h-4 w-4" />
                  Add New
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-lift bg-gradient-card shadow-medium border-0 group">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-xl">
              <div className="w-12 h-12 bg-info/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <BarChart3 className="h-6 w-6 text-info" />
              </div>
              Analytics & Insights
            </CardTitle>
            <CardDescription className="text-base">
              Advanced reporting and business intelligence
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground">
              Transform your data into actionable insights with comprehensive analytics,
              growth tracking, and intelligent recommendations to boost your business performance.
            </p>
            <Button asChild className="bg-gradient-info hover:shadow-info">
              <Link to="/stats">
                <BarChart3 className="mr-2 h-4 w-4" />
                View Analytics
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      {recentCustomers.length > 0 && (
        <Card className="bg-gradient-card shadow-medium border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-xl">
              <div className="w-10 h-10 bg-success/10 rounded-xl flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-success" />
              </div>
              Recent Customer Activity
            </CardTitle>
            <CardDescription>
              Latest customer additions from the past week
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentCustomers.slice(0, 5).map((customer, index) => (
                <div key={customer.id} className="flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted/80 transition-colors animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center font-semibold">
                      {customer.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{customer.name}</p>
                      <p className="text-sm text-muted-foreground">{customer.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="mb-1">
                      New Customer
                    </Badge>
                    <div className="text-sm text-muted-foreground">
                      {new Date(customer.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {recentCustomers.length > 5 && (
              <div className="mt-6 pt-4 border-t border-border">
                <Button variant="outline" size="sm" asChild className="hover-glow">
                  <Link to="/customers">View All {recentCustomers.length} Recent Customers</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}