import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { 
  Mail, 
  Phone, 
  Calendar, 
  User, 
  Reply, 
  Trash2, 
  Search,
  Filter,
  Eye
} from "lucide-react";
import apiService from "@/services/api";

interface Message {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  date: string;
  status: "unread" | "read" | "replied";
  subject?: string;
}

const Messages = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [isReplyDialogOpen, setIsReplyDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "unread" | "read" | "replied">("all");
  const [replyForm, setReplyForm] = useState({
    subject: "",
    message: ""
  });
  const { toast } = useToast();

  // Fetch messages on component mount
  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      setIsLoading(true);
      const messagesData = await apiService.getMessages();
      setMessages(messagesData);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch messages. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleReply = (message: Message) => {
    setSelectedMessage(message);
    setReplyForm({
      subject: `Re: ${message.subject || "Your inquiry"}`,
      message: ""
    });
    setIsReplyDialogOpen(true);
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedMessage) return;
    
    try {
      // Simulate sending email
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update message status to replied
      await apiService.updateMessage(selectedMessage._id, { status: "replied" });
      
      toast({
        title: "Reply Sent",
        description: "Your reply has been sent successfully.",
      });
      
      setIsReplyDialogOpen(false);
      setSelectedMessage(null);
      setReplyForm({ subject: "", message: "" });
      fetchMessages(); // Refresh the messages list
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send reply. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await apiService.deleteMessage(id);
      toast({
        title: "Message Deleted",
        description: "Message has been successfully deleted.",
      });
      fetchMessages(); // Refresh the messages list
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete message. Please try again.",
        variant: "destructive",
      });
    }
  };

  const markAsRead = async (id: string) => {
    try {
      await apiService.updateMessage(id, { status: "read" });
      fetchMessages(); // Refresh the messages list
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to mark message as read. Please try again.",
        variant: "destructive",
      });
    }
  };

  const filteredMessages = messages.filter(message => {
    const matchesSearch = searchTerm === "" || 
      message.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (message.subject && message.subject.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === "all" || message.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "unread":
        return "bg-blue-100 text-blue-800";
      case "read":
        return "bg-gray-100 text-gray-800";
      case "replied":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 24) {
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
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Messages</h1>
          <p className="text-gray-600 mt-1 text-sm sm:text-base">Manage contact form submissions and inquiries</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>Total: {messages.length}</span>
          <span>•</span>
          <span>Unread: {messages.filter(m => m.status === "unread").length}</span>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <Input
            placeholder="Search messages..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={statusFilter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setStatusFilter("all")}
            className="text-xs sm:text-sm"
          >
            All
          </Button>
          <Button
            variant={statusFilter === "unread" ? "default" : "outline"}
            size="sm"
            onClick={() => setStatusFilter("unread")}
            className="text-xs sm:text-sm"
          >
            Unread
          </Button>
          <Button
            variant={statusFilter === "read" ? "default" : "outline"}
            size="sm"
            onClick={() => setStatusFilter("read")}
            className="text-xs sm:text-sm"
          >
            Read
          </Button>
          <Button
            variant={statusFilter === "replied" ? "default" : "outline"}
            size="sm"
            onClick={() => setStatusFilter("replied")}
            className="text-xs sm:text-sm"
          >
            Replied
          </Button>
        </div>
      </div>

      {/* Messages List */}
      <div className="space-y-3 sm:space-y-4">
        {filteredMessages.map((message) => (
          <Card key={message._id} className={`hover:shadow-md transition-shadow ${
            message.status === "unread" ? "border-l-4 border-l-blue-500" : ""
          }`}>
            <CardContent className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-gray-900 text-sm sm:text-base">{message.name}</h3>
                      <Badge className={`${getStatusColor(message.status)} text-xs`}>
                        {message.status}
                      </Badge>
                    </div>
                    <span className="text-xs text-gray-500">{formatDate(message.date)}</span>
                  </div>
                  
                  <div className="space-y-1 text-xs sm:text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-2">
                      <Mail size={14} className="flex-shrink-0" />
                      <span className="truncate">{message.email}</span>
                    </div>
                    {message.phone && (
                      <div className="flex items-center gap-2">
                        <Phone size={14} className="flex-shrink-0" />
                        <span>{message.phone}</span>
                      </div>
                    )}
                    {message.subject && (
                      <div className="flex items-center gap-2">
                        <User size={14} className="flex-shrink-0" />
                        <span className="truncate font-medium">{message.subject}</span>
                      </div>
                    )}
                  </div>
                  
                  <p className="text-gray-700 text-sm sm:text-base line-clamp-3">
                    {message.message}
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-2 flex-shrink-0">
                  {message.status === "unread" && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => markAsRead(message._id)}
                      className="text-xs"
                    >
                      <Eye className="mr-1" size={14} />
                      Mark Read
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleReply(message)}
                    className="text-xs"
                  >
                    <Reply className="mr-1" size={14} />
                    Reply
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(message._id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50 text-xs"
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredMessages.length === 0 && (
        <Card>
          <CardContent className="text-center py-8 sm:py-12">
            <Mail className="mx-auto text-gray-400 mb-4" size={48} />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Messages Found</h3>
            <p className="text-gray-600 text-sm sm:text-base">
              {searchTerm || statusFilter !== "all" 
                ? "Try adjusting your search or filter criteria."
                : "No contact form submissions yet."
              }
            </p>
          </CardContent>
        </Card>
      )}

      {/* Reply Dialog */}
      <Dialog open={isReplyDialogOpen} onOpenChange={setIsReplyDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto w-[95vw] md:w-[80vw]">
          <DialogHeader>
            <DialogTitle>Reply to Message</DialogTitle>
          </DialogHeader>
          {selectedMessage && (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Original Message</h4>
                <div className="space-y-2 text-sm">
                  <p><strong>From:</strong> {selectedMessage.name} ({selectedMessage.email})</p>
                  {selectedMessage.subject && <p><strong>Subject:</strong> {selectedMessage.subject}</p>}
                  <p><strong>Message:</strong></p>
                  <p className="text-gray-700">{selectedMessage.message}</p>
                </div>
              </div>
              
              <form onSubmit={handleSendReply} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Subject</label>
                  <Input
                    value={replyForm.subject}
                    onChange={(e) => setReplyForm(prev => ({ ...prev, subject: e.target.value }))}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Reply Message</label>
                  <Textarea
                    value={replyForm.message}
                    onChange={(e) => setReplyForm(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Type your reply..."
                    rows={6}
                    required
                  />
                </div>
                
                <div className="flex flex-col sm:flex-row justify-end gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsReplyDialogOpen(false)}
                    className="w-full sm:w-auto"
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="w-full sm:w-auto">
                    Send Reply
                  </Button>
                </div>
              </form>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Messages; 