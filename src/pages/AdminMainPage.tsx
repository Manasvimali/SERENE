import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useAuth } from '@/contexts/AuthContext';
import { 
  BarChart3, 
  Users, 
  AlertTriangle, 
  TrendingUp, 
  Calendar,
  Clock,
  Heart,
  Brain,
  Moon,
  BookOpen,
  Download,
  Filter,
  Search,
  Eye,
  Shield,
  Settings,
  MessageSquare,
  FileText,
  UserCheck,
  Activity,
  Target,
  Bell,
  Database,
  PieChart,
  LineChart,
  ChevronDown,
  ChevronUp,
  MoreHorizontal,
  Edit,
  Send,
  User,
  GraduationCap,
  LogIn,
  HelpCircle
} from 'lucide-react';

export const AdminMainPage = () => {
  const [activeTab, setActiveTab] = useState('faculty-dashboard');
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const { user } = useAuth();

  // Load saved state from localStorage
  useEffect(() => {
    const savedTab = localStorage.getItem('admin-active-tab');
    if (savedTab) {
      setActiveTab(savedTab);
    }
  }, []);

  // Save state to localStorage
  useEffect(() => {
    localStorage.setItem('admin-active-tab', activeTab);
  }, [activeTab]);

  // Faculty Dashboard Data
  const facultyStats = [
    {
      title: 'Total Students',
      value: '10',
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'At Risk Students',
      value: '3',
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      title: 'Average Marks',
      value: '74%',
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Average Attendance',
      value: '76%',
      icon: Calendar,
      color: 'text-yellow-600',
      bgColor: 'bg-gray-50'
    }
  ];

  const studentData = [
    {
      rollNo: 'CS001',
      name: 'Alex Chen',
      marks: 45,
      attendance: 45,
      status: 'At Risk',
      gradeLevel: 'Sophomore',
      lastLogin: '2 days ago',
      supportRequests: 'Yes'
    },
    {
      rollNo: 'CS002',
      name: 'Sarah Wilson',
      marks: 85,
      attendance: 92,
      status: 'Good',
      gradeLevel: 'Junior',
      lastLogin: '1 day ago',
      supportRequests: 'No'
    },
    {
      rollNo: 'CS003',
      name: 'Marcus Johnson',
      marks: 38,
      attendance: 35,
      status: 'At Risk',
      gradeLevel: 'Freshman',
      lastLogin: '3 days ago',
      supportRequests: 'Yes'
    },
    {
      rollNo: 'CS004',
      name: 'Emily Davis',
      marks: 92,
      attendance: 88,
      status: 'Good',
      gradeLevel: 'Senior',
      lastLogin: '1 day ago',
      supportRequests: 'No'
    },
    {
      rollNo: 'CS005',
      name: 'David Kim',
      marks: 78,
      attendance: 85,
      status: 'Good',
      gradeLevel: 'Junior',
      lastLogin: '2 days ago',
      supportRequests: 'No'
    },
    {
      rollNo: 'CS006',
      name: 'Lisa Rodriguez',
      marks: 42,
      attendance: 50,
      status: 'At Risk',
      gradeLevel: 'Sophomore',
      lastLogin: '4 days ago',
      supportRequests: 'Yes'
    },
    {
      rollNo: 'CS007',
      name: 'Ryan Thompson',
      marks: 88,
      attendance: 90,
      status: 'Good',
      gradeLevel: 'Senior',
      lastLogin: '1 day ago',
      supportRequests: 'No'
    },
    {
      rollNo: 'CS008',
      name: 'Maya Patel',
      marks: 95,
      attendance: 96,
      status: 'Good',
      gradeLevel: 'Junior',
      lastLogin: '1 day ago',
      supportRequests: 'No'
    },
    {
      rollNo: 'CS009',
      name: 'Jordan Brown',
      marks: 82,
      attendance: 87,
      status: 'Good',
      gradeLevel: 'Sophomore',
      lastLogin: '2 days ago',
      supportRequests: 'No'
    }
  ];

  const adminAnalytics = [
    {
      title: 'Total Support Requests',
      value: '5',
      icon: HelpCircle,
      color: 'text-orange-600'
    },
    {
      title: 'Pending Reviews',
      value: '2',
      icon: FileText,
      color: 'text-yellow-600'
    },
    {
      title: 'Active Admins',
      value: '3',
      icon: UserCheck,
      color: 'text-green-600'
    }
  ];

  const notifications = [
    {
      id: 1,
      message: 'Marcus Johnson marked at-risk',
      time: '2 hours ago',
      priority: 'high'
    },
    {
      id: 2,
      message: 'Lisa Rodriguez attendance low',
      time: '4 hours ago',
      priority: 'high'
    },
    {
      id: 3,
      message: 'Alex Chen support request pending',
      time: '6 hours ago',
      priority: 'medium'
    },
    {
      id: 4,
      message: 'Weekly report generated',
      time: '1 day ago',
      priority: 'low'
    }
  ];

  const handleExportCSV = () => {
    const csvContent = [
      ['Roll No', 'Student Name', 'Marks (%)', 'Attendance (%)', 'Status', 'Grade Level', 'Last Login', 'Support Requests'],
      ...studentData.map(student => [
        student.rollNo,
        student.name,
        student.marks,
        student.attendance,
        student.status,
        student.gradeLevel,
        student.lastLogin,
        student.supportRequests
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'student-performance-data.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const renderFacultyDashboard = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Faculty Dashboard</h2>
          <p className="text-gray-600 dark:text-gray-300">Monitor student performance and well-being</p>
        </div>
        <Button 
          onClick={handleExportCSV}
          className="text-white hover:opacity-90 transition-opacity bg-[#2B7542] hover:bg-[#236034]"
        >
          <Download className="h-4 w-4 mr-2" />
          Export to CSV
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {facultyStats.map((stat, index) => (
          <Card key={index} className="shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-300">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Student Performance Table */}
        <div className="lg:col-span-3">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="dark:text-white">Student Performance Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Roll No</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Student Name</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Marks (%)</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Attendance (%)</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Grade Level</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Last Login</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Support Requests</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {studentData.map((student, index) => (
                      <tr 
                        key={student.rollNo} 
                        className={`border-b hover:bg-gray-50 ${
                          student.status === 'At Risk' ? 'bg-red-50' : ''
                        }`}
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center">
                            <div className="w-1 h-6 bg-amber-500 dark:bg-amber-400 mr-2"></div>
                            <span className="dark:text-white">{student.rollNo}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 font-medium dark:text-white">{student.name}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center">
                            <span className="dark:text-white">{student.marks}%</span>
                            {student.status === 'At Risk' && (
                              <AlertTriangle className="h-4 w-4 text-red-500 dark:text-red-400 ml-1" />
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center">
                            <span className="dark:text-white">{student.attendance}%</span>
                            {student.status === 'At Risk' && (
                              <AlertTriangle className="h-4 w-4 text-red-500 dark:text-red-400 ml-1" />
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <Badge 
                            variant={student.status === 'At Risk' ? 'destructive' : 'default'}
                            className={student.status === 'At Risk' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}
                          >
                            {student.status}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 dark:text-white">{student.gradeLevel}</td>
                        <td className="py-3 px-4 dark:text-white">{student.lastLogin}</td>
                        <td className="py-3 px-4">
                          <Badge 
                            variant={student.supportRequests === 'Yes' ? 'destructive' : 'outline'}
                            className={student.supportRequests === 'Yes' ? 'bg-orange-100 text-orange-800' : ''}
                          >
                            {student.supportRequests}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                              <DropdownMenuItem>
                                <Eye className="h-4 w-4 mr-2" />
                                View Full Profile
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit Record
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Send className="h-4 w-4 mr-2" />
                                Send Notification
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Students Requiring Attention */}
          <Card className="mt-6 shadow-sm bg-pink-100 border-pink-200 dark:bg-pink-900/20 dark:border-pink-700">
            <CardHeader>
              <CardTitle className="flex items-center text-red-600 dark:text-red-400">
                <AlertTriangle className="h-5 w-5 mr-2" />
                Students Requiring Attention
              </CardTitle>
              <CardDescription className="dark:text-gray-300">
                3 students are showing signs of poor academic performance or low attendance. Consider reaching out for support.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                {studentData.filter(s => s.status === 'At Risk').map((student) => (
                  <Card key={student.rollNo} className="bg-white dark:bg-gray-800">
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div>
                          <h4 className="font-medium dark:text-white">{student.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-300">{student.rollNo}</p>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="dark:text-gray-300">Marks:</span>
                            <span className="font-medium dark:text-white">{student.marks}%</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="dark:text-gray-300">Attendance:</span>
                            <span className="font-medium dark:text-white">{student.attendance}%</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="dark:text-gray-300">Status:</span>
                            <Badge variant="destructive" className="text-xs">
                              At Risk
                            </Badge>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            View Profile
                          </Button>
                          <Button size="sm" className="flex-1 text-white bg-[#2B7542] hover:bg-[#236034]">
                            Send Support
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Admin Analytics */}
          <Card className="mt-6 shadow-sm">
            <CardHeader>
              <CardTitle className="dark:text-white">Admin Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                {adminAnalytics.map((analytic, index) => (
                  <div key={index} className="text-center p-4 border rounded-lg">
                    <div className={`inline-flex p-3 rounded-lg ${analytic.color.replace('text-', 'bg-').replace('-600', '-50')} mb-2`}>
                      <analytic.icon className={`h-6 w-6 ${analytic.color}`} />
                    </div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{analytic.value}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{analytic.title}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Admin Notifications Panel */}
        <div className="lg:col-span-1">
          <Card className="shadow-sm">
            <Collapsible open={isNotificationsOpen} onOpenChange={setIsNotificationsOpen}>
              <CollapsibleTrigger asChild>
                <CardHeader className="cursor-pointer hover:bg-gray-50">
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Bell className="h-5 w-5 mr-2 text-[#2B7542]" />
                      <span className="dark:text-white">Admin Notifications</span>
                    </div>
                    {isNotificationsOpen ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </CardTitle>
                </CardHeader>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <CardContent>
                  <div className="space-y-3">
                    {notifications.map((notification) => (
                      <div 
                        key={notification.id} 
                        className={`p-3 rounded-lg border-l-4 ${
                          notification.priority === 'high' ? 'border-red-500 bg-red-50' :
                          notification.priority === 'medium' ? 'border-yellow-500 bg-gray-50' :
                          'border-green-500 bg-green-50'
                        }`}
                      >
                        <p className="text-sm font-medium dark:text-white">{notification.message}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">{notification.time}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>
        </div>
      </div>
    </div>
  );

  const renderUserManagement = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">User Management</h2>
        <p className="text-gray-600 dark:text-gray-300">Manage user accounts and permissions</p>
      </div>
      <Card className="shadow-sm">
        <CardContent className="p-6">
          <div className="text-center py-12">
            <Users className="h-12 w-12 mx-auto mb-4 text-[#2B7542]" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">User Management</h3>
            <p className="text-gray-600 dark:text-gray-300">User management features coming soon...</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderReports = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Reports</h2>
        <p className="text-gray-600 dark:text-gray-300">Generate and view system reports</p>
      </div>
      <Card className="shadow-sm">
        <CardContent className="p-6">
          <div className="text-center py-12">
            <FileText className="h-12 w-12 mx-auto mb-4 text-[#2B7542]" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Reports</h3>
            <p className="text-gray-600 dark:text-gray-300">Reporting features coming soon...</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h2>
        <p className="text-gray-600 dark:text-gray-300">Configure system settings</p>
      </div>
      <Card className="shadow-sm">
        <CardContent className="p-6">
          <div className="text-center py-12">
            <Settings className="h-12 w-12 mx-auto mb-4 text-[#2B7542]" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Settings</h3>
            <p className="text-gray-600 dark:text-gray-300">Settings panel coming soon...</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="flex h-full bg-background">
      {/* Left Sidebar - Admin Navigation (Fixed) */}
      <div className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col h-full">
        {/* Header */}
        <div className="p-6 border-b border-sidebar-border flex-shrink-0">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            Admin Panel
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
            Welcome back, {user?.name}
          </p>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <button
            onClick={() => setActiveTab('faculty-dashboard')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
              activeTab === 'faculty-dashboard'
                ? 'text-white shadow-sm bg-[#2B7542]'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white'
            }`}
          >
            <GraduationCap className="h-5 w-5" />
            <span className="font-medium">Faculty Dashboard</span>
          </button>

          <button
            onClick={() => setActiveTab('user-management')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
              activeTab === 'user-management'
                ? 'text-white shadow-sm bg-[#2B7542]'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white'
            }`}
          >
            <Users className="h-5 w-5" />
            <span className="font-medium">User Management</span>
          </button>

          <button
            onClick={() => setActiveTab('reports')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
              activeTab === 'reports'
                ? 'text-white shadow-sm bg-[#2B7542]'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white'
            }`}
          >
            <FileText className="h-5 w-5" />
            <span className="font-medium">Reports</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
              activeTab === 'settings'
                ? 'text-white shadow-sm bg-[#2B7542]'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white'
            }`}
          >
            <Settings className="h-5 w-5" />
            <span className="font-medium">Settings</span>
          </button>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-sidebar-border flex-shrink-0">
          <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
            Admin Panel v1.0
          </div>
        </div>
      </div>

      {/* Main Content Area (Scrollable) */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-6 space-y-6">
          {activeTab === 'faculty-dashboard' && renderFacultyDashboard()}
          {activeTab === 'user-management' && renderUserManagement()}
          {activeTab === 'reports' && renderReports()}
          {activeTab === 'settings' && renderSettings()}
        </div>
      </div>
    </div>
  );
};

export default AdminMainPage;