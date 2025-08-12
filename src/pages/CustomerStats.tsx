import React from 'react';
import { Users, TrendingUp, Calendar, BarChart3, Sparkles, Target, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCustomers } from '@/contexts/CustomerContext';

export default function CustomerStats() {
  const { state, getTotalCustomers, getRecentCustomers } = useCustomers();
  const totalCustomers = getTotalCustomers();
  const recentCustomers = getRecentCustomers();

  // Calculate statistics
  const getCustomersByMonth = () => {
    const monthCounts: Record<string, number> = {};
    state.customers.forEach(customer => {
      const month = new Date(customer.createdAt).toISOString().substring(0, 7); // YYYY-MM
      monthCounts[month] = (monthCounts[month] || 0) + 1;
    });
    return monthCounts;
  };

  const getGrowthRate = () => {
    if (totalCustomers === 0) return 0;
    return Math.round((recentCustomers.length / totalCustomers) * 100);
  };

  const getAveragePerDay = () => {
    if (recentCustomers.length === 0) return 0;
    return Math.round((recentCustomers.length / 7) * 10) / 10; // One decimal place
  };

  const customersByMonth = getCustomersByMonth();
  const sortedMonths = Object.entries(customersByMonth).sort(([a], [b]) => a.localeCompare(b));

  const formatMonthYear = (monthStr: string) => {
    const date = new Date(monthStr + '-01');
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-warning p-8 shadow-warning">
        <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"></div>
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 animate-float" />
            </div>
            <h1 className="text-3xl font-bold">Customer Analytics</h1>
          </div>
          <p className="/90 text-lg">
            Comprehensive insights and detailed analytics about your customer database
          </p>
        </div>
      </div>

      {/* Main Stats Grid */}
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
            <Badge variant="secondary" className="text-xs">All registered</Badge>
          </CardContent>
        </Card>

        <Card className="hover-lift bg-gradient-card shadow-medium border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-semibold text-muted-foreground">Recent Additions</CardTitle>
            <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
              <Calendar className="h-5 w-5 text-success" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success mb-1">{recentCustomers.length}</div>
            <div className="flex items-center gap-2">
              <Badge className="bg-gradient-success text-success-foreground text-xs">Last 7 days</Badge>
              {recentCustomers.length > 0 && (
                <span className="text-xs text-muted-foreground">{getAveragePerDay()}/day</span>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="hover-lift bg-gradient-card shadow-medium border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-semibold text-muted-foreground">Growth Rate</CardTitle>
            <div className="w-10 h-10 bg-info/10 rounded-full flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-info" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-info mb-1">{getGrowthRate()}%</div>
            <Badge className="bg-gradient-info text-info-foreground text-xs">Weekly growth</Badge>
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
            <div className="text-2xl font-bold mb-1">
              {state.loading ? (
                <span className="text-warning">Loading</span>
              ) : state.error ? (
                <span className="text-destructive">Error</span>
              ) : (
                <span className="text-success">Live</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${state.loading ? 'bg-warning animate-pulse' : 'bg-success'}`} />
              <span className="text-xs text-muted-foreground">Real-time data</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Breakdown */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="bg-gradient-card shadow-medium border-0 hover-lift">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <div className="w-10 h-10 bg-info/10 rounded-xl flex items-center justify-center">
                <Calendar className="h-5 w-5 text-info" />
              </div>
              Monthly Registration Trends
            </CardTitle>
            <CardDescription>Customer registration breakdown by month</CardDescription>
          </CardHeader>
          <CardContent>
            {sortedMonths.length === 0 ? (
              <div className="text-center py-8">
                <BarChart3 className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <div className="text-lg font-medium mb-2">No data available</div>
                <div className="text-muted-foreground">Start adding customers to see trends</div>
              </div>
            ) : (
              <div className="space-y-4">
                {sortedMonths.slice(-6).map(([month, count], index) => (
                  <div key={month} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Calendar className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-medium">{formatMonthYear(month)}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-2xl font-bold text-primary">{count}</div>
                      <Badge className={count >= 2 ? "bg-gradient-success text-success-foreground" : "bg-secondary"}>
                        {count >= 2 ? "High" : "Low"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-gradient-card shadow-medium border-0 hover-lift">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <div className="w-10 h-10 bg-success/10 rounded-xl flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-success" />
              </div>
              Recent Activity Feed
            </CardTitle>
            <CardDescription>Latest customer additions and activity</CardDescription>
          </CardHeader>
          <CardContent>
            {recentCustomers.length === 0 ? (
              <div className="text-center py-8">
                <Users className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <div className="text-lg font-medium mb-2">No recent activity</div>
                <div className="text-muted-foreground">No new customers in the last 7 days</div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Recent additions:</span>
                  <Badge className="bg-gradient-success text-success-foreground">{recentCustomers.length} new</Badge>
                </div>
                <div className="space-y-3">
                  {recentCustomers.slice(0, 5).map((customer, index) => (
                    <div key={customer.id} className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-success/5 to-transparent border border-success/10 hover-lift animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center font-semibold">
                          {customer.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold">{customer.name}</div>
                          <div className="text-sm text-muted-foreground">{customer.email}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline" className="mb-1">
                          {Math.floor((Date.now() - new Date(customer.createdAt).getTime()) / (1000 * 60 * 60 * 24))} days ago
                        </Badge>
                        <div className="text-sm text-muted-foreground">
                          {new Date(customer.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Smart Insights */}
      <Card className="bg-gradient-card shadow-medium border-0">

        <CardContent>
          <div className="space-y-4">
            {totalCustomers === 0 ? (
              <div className="flex items-start gap-4 p-6 rounded-xl bg-gradient-to-r from-info/10 to-transparent border border-info/20">
                <div className="w-3 h-3 rounded-full bg-info mt-2 animate-pulse" />
                <div>
                  <div className="font-semibold text-lg mb-2">🚀 Ready to Launch</div>
                  <div className="text-muted-foreground">
                    Your customer management system is ready! Start adding customers to unlock powerful analytics and growth insights.
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {getGrowthRate() > 20 && (
                  <div className="flex items-start gap-4 p-6 rounded-xl bg-gradient-to-r from-success/10 to-transparent border border-success/20 animate-scale-in">
                    <Sparkles className="w-6 h-6 text-success mt-1 animate-float" />
                    <div>
                      <div className="font-semibold text-lg text-success mb-2">🎉 Exceptional Growth!</div>
                      <div className="text-muted-foreground">
                        Outstanding performance! You've achieved {getGrowthRate()}% growth this week with {recentCustomers.length} new customers.
                      </div>
                    </div>
                  </div>
                )}

                {totalCustomers >= 10 && (
                  <div className="flex items-start gap-4 p-6 rounded-xl bg-gradient-to-r from-primary/10 to-transparent border border-primary/20">
                    <Target className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <div className="font-semibold text-lg text-primary mb-2">🎯 Milestone Achievement</div>
                      <div className="text-muted-foreground">
                        Congratulations on reaching {totalCustomers} customers! Your database is establishing strong momentum.
                      </div>
                    </div>
                  </div>
                )}

                {recentCustomers.length === 0 && totalCustomers > 0 && (
                  <div className="flex items-start gap-4 p-6 rounded-xl bg-gradient-to-r from-warning/10 to-transparent border border-warning/20">
                    <TrendingUp className="w-6 h-6 text-warning mt-1" />
                    <div>
                      <div className="font-semibold text-lg text-warning mb-2">📈 Growth Opportunity</div>
                      <div className="text-muted-foreground">
                        Consider implementing new acquisition strategies - no customers added this week presents a growth opportunity.
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}