import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from '@/contexts/AuthContext';
import { 
  Heart,
  Brain,
  Target,
  Clock,
  TrendingUp,
  Coffee,
  Square,
  CheckCircle,
  Moon
} from 'lucide-react';

export const StudentDashboard = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState('This Week');
  const [activeTrendTab, setActiveTrendTab] = useState('Wellness');
  const { user } = useAuth();

  // Wellness Analytics Data
  const wellnessMetrics = [
    {
      title: 'Average Wellness Score',
      value: '8.1/10',
      change: '+5.2% improvement this week',
      icon: Heart,
      color: 'text-green-500',
      bgColor: 'bg-green-500'
    },
    {
      title: 'Stress Management',
      value: 'Good',
      change: '-15% stress reduction',
      icon: Brain,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500'
    },
    {
      title: 'Goals Achievement',
      value: '85%',
      change: '+12% completion rate',
      icon: Target,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500'
    },
    {
      title: 'Daily Active Hours',
      value: '6.2hrs',
      change: '+8% productive time',
      icon: Clock,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500'
    }
  ];

  // Wellness Trends Data
  const wellnessTrends = {
    Wellness: [7.2, 8.1, 8.5, 7.8, 8.3, 8.7, 8.9],
    Stress: [6.5, 5.2, 4.8, 5.1, 4.9, 4.5, 4.2],
    Focus: [6.8, 7.2, 7.8, 7.1, 7.5, 8.0, 8.3],
    Sleep: [7.5, 7.8, 8.0, 7.6, 7.9, 8.2, 8.5]
  };

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  // Today's Activities Data
  const todaysActivities = [
    { name: 'Mood Check-in', status: 'Completed', color: 'text-green-500', icon: CheckCircle },
    { name: 'Sleep Logged', status: '7.5 hours', color: 'text-blue-500', icon: Moon },
    { name: 'Energy Level', status: 'High', color: 'text-orange-500', icon: Coffee },
    { name: 'Study Session', status: '2.5 hours', color: 'text-purple-500', icon: Square }
  ];

  return (
    <div className="h-screen bg-background text-foreground flex flex-col">
      <div className="flex-1 flex overflow-hidden">
        {/* Left Side - Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">

        {/* Wellness Analytics Section */}
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Wellness Analytics</h2>
            <p className="text-sm text-muted-foreground">
              Track your progress and identify patterns in your wellness journey
            </p>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {wellnessMetrics.map((metric, index) => (
              <div key={index} className="bg-card rounded-lg p-6 border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
                    <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                    <p className={`text-sm ${metric.color}`}>{metric.change}</p>
                  </div>
                  <div className={`p-3 rounded-full ${metric.bgColor}`}>
                    <metric.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

          {/* Wellness Trends Chart */}
          <div className="bg-card rounded-lg p-6 border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">Wellness Trends</h3>
            <Tabs value={activeTrendTab} onValueChange={setActiveTrendTab}>
              <TabsList className="grid w-full grid-cols-4 bg-muted">
                <TabsTrigger 
                  value="Wellness" 
                  className={`${activeTrendTab === 'Wellness' ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'}`}
                >
                  Wellness
                </TabsTrigger>
                <TabsTrigger 
                  value="Stress" 
                  className={`${activeTrendTab === 'Stress' ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'}`}
                >
                  Stress
                </TabsTrigger>
                <TabsTrigger 
                  value="Focus" 
                  className={`${activeTrendTab === 'Focus' ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'}`}
                >
                  Focus
                </TabsTrigger>
                <TabsTrigger 
                  value="Sleep" 
                  className={`${activeTrendTab === 'Sleep' ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'}`}
                >
                  Sleep
                </TabsTrigger>
              </TabsList>
              <TabsContent value={activeTrendTab} className="mt-6">
                <div className="h-64 flex items-end justify-between space-x-2">
                  {wellnessTrends[activeTrendTab as keyof typeof wellnessTrends].map((value, index) => (
                    <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                      <div 
                        className="bg-primary rounded-t-lg w-full transition-all duration-500"
                        style={{ height: `${(value / 10) * 200}px` }}
                      />
                      <span className="text-xs text-muted-foreground">{days[index]}</span>
                      <span className="text-xs font-medium text-foreground">{value}</span>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Bottom Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Resource Usage */}
            <div className="bg-card rounded-lg p-6 border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Resource Usage</h3>
              <div className="space-y-3">
                <div className="text-sm text-muted-foreground">AI Chat Sessions: <span className="text-muted-foreground">12 this week</span></div>
                <div className="text-sm text-muted-foreground">Peer Forum Posts: <span className="text-muted-foreground">3 this week</span></div>
              </div>
            </div>

            {/* Goals Progress */}
            <div className="bg-card rounded-lg p-6 border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Goals Progress</h3>
              <div className="space-y-3">
                <div className="text-sm text-muted-foreground">Daily Meditation: <span className="text-muted-foreground">8/10 min</span></div>
                <div className="text-sm text-muted-foreground">Weekly Exercise: <span className="text-muted-foreground">120/150 min</span></div>
              </div>
            </div>

            {/* Weekly Insights */}
            <div className="bg-card rounded-lg p-6 border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Weekly Insights</h3>
              <div className="flex items-start space-x-2">
                <TrendingUp className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-success uppercase tracking-wide mb-1">
                    IMPROVEMENT
                  </p>
                  <p className="text-sm text-muted-foreground">Your wellness score improved by 5.2% this week.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card rounded-lg p-4 border border-border">
              <div className="flex items-center space-x-3">
                <Coffee className="h-8 w-8 text-warning" />
                <div>
                  <p className="text-sm text-muted-foreground">Energy Level</p>
                  <p className="text-lg font-semibold text-warning">High</p>
                </div>
              </div>
            </div>
            <div className="bg-card rounded-lg p-4 border border-border">
              <div className="flex items-center space-x-3">
                <Square className="h-8 w-8 text-info" />
                <div>
                  <p className="text-sm text-muted-foreground">Study Session</p>
                  <p className="text-lg font-semibold text-info">2.5 hours</p>
                </div>
              </div>
            </div>
          </div>

          {/* Today's Activities */}
          <div className="bg-card rounded-lg p-6 border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">Today's Activities</h3>
            <div className="space-y-3">
              {todaysActivities.map((activity, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <activity.icon className={`h-5 w-5 ${activity.color}`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{activity.name}</p>
                  </div>
                  <span className={`text-sm font-medium ${activity.color}`}>
                    {activity.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
