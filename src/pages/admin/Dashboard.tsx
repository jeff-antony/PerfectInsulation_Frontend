import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  FolderOpen, 
  MessageSquare, 
  TrendingUp, 
  Users, 
  Plus,
  Eye,
  Mail
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import apiService from "@/services/api";

interface DashboardStats {
  totalProjects: number;
  totalMessages: number;
  unreadMessages: number;
  totalContactSubmissions: number;
}

interface RecentMessage {
  _id: string;
  name: string;
  email: string;
  message: string;
  date: string;
  status: "unread" | "read" | "replied";
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats>({
    totalProjects: 0,
    totalMessages: 0,
    unreadMessages: 0,
    totalContactSubmissions: 0
  });
  const [recentMessages, setRecentMessages] = useState<RecentMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch dashboard data on component mount
  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      
      // Fetch dashboard stats
      const statsData = await apiService.getStats();
      setStats(statsData);
      
      // Fetch recent messages (last 5)
      const messagesData = await apiService.getMessages();
      const recentMessagesData = messagesData
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5);
      setRecentMessages(recentMessagesData);
      
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const statsCards = [
    {
      title: "Total Projects",
      value: (stats?.totalProjects || 0).toString(),
      icon: FolderOpen,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      change: "+12%",
      changeType: "positive"
    },
    {
      title: "New Messages",
      value: (stats?.unreadMessages || 0).toString(),
      icon: MessageSquare,
      color: "text-green-600",
      bgColor: "bg-green-100",
      change: "+3",
      changeType: "positive"
    },
    {
      title: "Total Messages",
      value: (stats?.totalMessages || 0).toString(),
      icon: Eye,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      change: "+8%",
      changeType: "positive"
    },
    {
      title: "Contact Submissions",
      value: (stats?.totalContactSubmissions || 0).toString(),
      icon: Mail,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
      change: "+5",
      changeType: "positive"
    }
  ];

  const quickActions = [
    {
      title: "Add New Project",
      description: "Create a new project showcase",
      icon: Plus,
      action: () => navigate("/admin/projects"),
      color: "bg-blue-600 hover:bg-blue-700"
    },
    {
      title: "View Messages",
      description: "Check contact form submissions",
      icon: MessageSquare,
      action: () => navigate("/admin/messages"),
      color: "bg-green-600 hover:bg-green-700"
    },
    {
      title: "Edit Content",
      description: "Update website content",
      icon: FolderOpen,
      action: () => navigate("/admin/content"),
      color: "bg-purple-600 hover:bg-purple-700"
    }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return "Just now";
    } else if (diffInHours < 24) {
      return `${diffInHours} hours ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays} days ago`;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1 text-sm sm:text-base">Welcome back! Here's what's happening with your website.</p>
        </div>
        <Button onClick={() => navigate("/")} variant="outline" className="w-full sm:w-auto">
          View Website
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-600 truncate">{stat.title}</p>
                    <p className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                    <div className="flex items-center mt-2 flex-wrap gap-1">
                      <Badge 
                        variant="secondary" 
                        className={`text-xs ${
                          stat.changeType === "positive" 
                            ? "bg-green-100 text-green-800" 
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {stat.change}
                      </Badge>
                      <span className="text-xs text-gray-500">from last month</span>
                    </div>
                  </div>
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg ${stat.bgColor} flex items-center justify-center flex-shrink-0 ml-3`}>
                    <Icon className={stat.color} size={20} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions and Recent Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 sm:space-y-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Button
                  key={index}
                  onClick={action.action}
                  className={`w-full justify-start gap-3 ${action.color} text-white`}
                  size="lg"
                >
                  <Icon size={20} />
                  <div className="text-left">
                    <div className="font-medium text-sm sm:text-base">{action.title}</div>
                    <div className="text-xs sm:text-sm opacity-90">{action.description}</div>
                  </div>
                </Button>
              );
            })}
          </CardContent>
        </Card>

        {/* Recent Messages */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Messages</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 sm:space-y-4">
              {recentMessages.length > 0 ? (
                recentMessages.map((message) => (
                  <div key={message._id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                      message.status === "unread" ? "bg-blue-600" : "bg-gray-300"
                    }`}></div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                        <h4 className="font-medium text-gray-900 truncate text-sm sm:text-base">{message.name}</h4>
                        <span className="text-xs text-gray-500">{formatDate(message.date)}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-600 truncate">{message.email}</p>
                      <p className="text-xs sm:text-sm text-gray-700 mt-1 line-clamp-2">{message.message}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <MessageSquare className="mx-auto text-gray-400 mb-4" size={48} />
                  <p className="text-gray-600 text-sm">No messages yet</p>
                </div>
              )}
            </div>
            <Button 
              variant="outline" 
              className="w-full mt-4"
              onClick={() => navigate("/admin/messages")}
            >
              View All Messages
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 sm:space-y-4">
            {recentMessages.length > 0 ? (
              recentMessages.slice(0, 3).map((message) => (
                <div key={message._id} className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                    message.status === "unread" ? "bg-blue-600" : "bg-green-600"
                  }`}></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">
                      Contact form submission from {message.name}
                    </p>
                    <p className="text-xs text-gray-500">{formatDate(message.date)}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-4">
                <p className="text-gray-600 text-sm">No recent activity</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard; 