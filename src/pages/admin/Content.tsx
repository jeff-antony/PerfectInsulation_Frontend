import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { 
  Save, 
  FileText, 
  Home, 
  Info, 
  Settings,
  RefreshCw,
  Plus,
  Trash2
} from "lucide-react";

interface ContentSection {
  id: string;
  title: string;
  content: string;
  lastUpdated: string;
}

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

const Content = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const [heroContent, setHeroContent] = useState({
    title: "Perfect Insulation",
    subtitle: "Professional Hot & Cold Insulation Solutions",
    description: "Delivering superior thermal insulation services with premium aluminum and stainless steel cladding for industrial, commercial, and residential applications."
  });

  const [aboutContent, setAboutContent] = useState({
    title: "Why Choose Perfect Insulation?",
    description: "We are a leading provider of thermal insulation solutions with over 20 years of experience in the industry. Our team of certified professionals delivers exceptional results for projects of all sizes.",
    features: [
      {
        title: "Expert Installation",
        description: "Certified professionals with years of industrial insulation experience."
      },
      {
        title: "Quality Materials",
        description: "Premium aluminum and stainless steel cladding with superior insulation materials."
      },
      {
        title: "Custom Solutions",
        description: "Tailored insulation systems designed for your specific requirements."
      },
      {
        title: "Reliable Service",
        description: "On-time delivery and professional installation with comprehensive warranties."
      }
    ]
  });

  const [services, setServices] = useState<Service[]>([
    {
      id: 1,
      title: "Hot Insulation",
      description: "High-temperature insulation solutions for pipes, vessels, and equipment operating at elevated temperatures.",
      icon: "Thermometer"
    },
    {
      id: 2,
      title: "Cold Insulation",
      description: "Low-temperature insulation systems for refrigeration, cryogenic applications, and chilled water lines.",
      icon: "Snowflake"
    },
    {
      id: 3,
      title: "Premium Cladding",
      description: "Durable aluminum and stainless steel cladding for weather protection and aesthetic finish.",
      icon: "Shield"
    }
  ]);

  const [contactInfo, setContactInfo] = useState({
    phone: "+1 (555) 123-4567",
    email: "info@perfectinsulation.com",
    address: "1234 Industrial Drive, Manufacturing District, Houston, TX 77001",
    hours: "Monday - Friday: 8:00 AM - 6:00 PM\nSaturday: 9:00 AM - 3:00 PM\nSunday: Closed"
  });

  const handleSave = async (section: string) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Content Saved",
        description: `${section} content has been successfully updated.`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save content. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleServiceChange = (id: number, field: keyof Service, value: string) => {
    setServices(prev => prev.map(service => 
      service.id === id ? { ...service, [field]: value } : service
    ));
  };

  const addService = () => {
    const newService: Service = {
      id: Date.now(),
      title: "",
      description: "",
      icon: ""
    };
    setServices(prev => [...prev, newService]);
  };

  const removeService = (id: number) => {
    setServices(prev => prev.filter(service => service.id !== id));
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Content Management</h1>
          <p className="text-gray-600 mt-1 text-sm sm:text-base">Edit website content and sections</p>
        </div>
        <Button variant="outline" size="sm" className="w-full sm:w-auto">
          <RefreshCw className="mr-2" size={16} />
          Refresh Content
        </Button>
      </div>

      <Tabs defaultValue="hero" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 lg:w-auto lg:grid-cols-4">
          <TabsTrigger value="hero" className="text-xs sm:text-sm">
            <Home className="mr-2" size={16} />
            <span className="hidden sm:inline">Hero</span>
          </TabsTrigger>
          <TabsTrigger value="about" className="text-xs sm:text-sm">
            <Info className="mr-2" size={16} />
            <span className="hidden sm:inline">About</span>
          </TabsTrigger>
          <TabsTrigger value="services" className="text-xs sm:text-sm">
            <Settings className="mr-2" size={16} />
            <span className="hidden sm:inline">Services</span>
          </TabsTrigger>
          <TabsTrigger value="contact" className="text-xs sm:text-sm">
            <FileText className="mr-2" size={16} />
            <span className="hidden sm:inline">Contact</span>
          </TabsTrigger>
        </TabsList>

        {/* Hero Section */}
        <TabsContent value="hero" className="space-y-4 sm:space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Hero Section</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Main Title</label>
                <Input
                  value={heroContent.title}
                  onChange={(e) => setHeroContent(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter main title"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Subtitle</label>
                <Input
                  value={heroContent.subtitle}
                  onChange={(e) => setHeroContent(prev => ({ ...prev, subtitle: e.target.value }))}
                  placeholder="Enter subtitle"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <Textarea
                  value={heroContent.description}
                  onChange={(e) => setHeroContent(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Enter description"
                  rows={3}
                />
              </div>
              
              <Button 
                onClick={() => handleSave("Hero")} 
                disabled={isLoading}
                className="w-full sm:w-auto"
              >
                <Save className="mr-2" size={16} />
                {isLoading ? "Saving..." : "Save Hero Content"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* About Section */}
        <TabsContent value="about" className="space-y-4 sm:space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>About Section</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Section Title</label>
                <Input
                  value={aboutContent.title}
                  onChange={(e) => setAboutContent(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter section title"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <Textarea
                  value={aboutContent.description}
                  onChange={(e) => setAboutContent(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Enter description"
                  rows={4}
                />
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium">Features</label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const newFeature = {
                        title: "",
                        description: ""
                      };
                      setAboutContent(prev => ({
                        ...prev,
                        features: [...prev.features, newFeature]
                      }));
                    }}
                    className="text-xs"
                  >
                    <Plus className="mr-1" size={14} />
                    Add Feature
                  </Button>
                </div>
                
                <div className="space-y-4">
                  {aboutContent.features.map((feature, index) => (
                    <div key={index} className="p-4 border rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Feature {index + 1}</span>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setAboutContent(prev => ({
                              ...prev,
                              features: prev.features.filter((_, i) => i !== index)
                            }));
                          }}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 text-xs"
                        >
                          <Trash2 size={14} />
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <Input
                          value={feature.title}
                          onChange={(e) => {
                            const newFeatures = [...aboutContent.features];
                            newFeatures[index].title = e.target.value;
                            setAboutContent(prev => ({ ...prev, features: newFeatures }));
                          }}
                          placeholder="Feature title"
                        />
                        <Textarea
                          value={feature.description}
                          onChange={(e) => {
                            const newFeatures = [...aboutContent.features];
                            newFeatures[index].description = e.target.value;
                            setAboutContent(prev => ({ ...prev, features: newFeatures }));
                          }}
                          placeholder="Feature description"
                          rows={2}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <Button 
                onClick={() => handleSave("About")} 
                disabled={isLoading}
                className="w-full sm:w-auto"
              >
                <Save className="mr-2" size={16} />
                {isLoading ? "Saving..." : "Save About Content"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Services Section */}
        <TabsContent value="services" className="space-y-4 sm:space-y-6">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <CardTitle>Services</CardTitle>
                <Button
                  onClick={addService}
                  variant="outline"
                  size="sm"
                  className="w-full sm:w-auto"
                >
                  <Plus className="mr-2" size={16} />
                  Add Service
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {services.map((service) => (
                <div key={service.id} className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Service {service.id}</span>
                    <Button
                      onClick={() => removeService(service.id)}
                      variant="outline"
                      size="sm"
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Title</label>
                      <Input
                        value={service.title}
                        onChange={(e) => handleServiceChange(service.id, "title", e.target.value)}
                        placeholder="Service title"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Icon</label>
                      <Input
                        value={service.icon}
                        onChange={(e) => handleServiceChange(service.id, "icon", e.target.value)}
                        placeholder="Icon name"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Description</label>
                    <Textarea
                      value={service.description}
                      onChange={(e) => handleServiceChange(service.id, "description", e.target.value)}
                      placeholder="Service description"
                      rows={3}
                    />
                  </div>
                </div>
              ))}
              
              <Button 
                onClick={() => handleSave("Services")} 
                disabled={isLoading}
                className="w-full sm:w-auto"
              >
                <Save className="mr-2" size={16} />
                {isLoading ? "Saving..." : "Save Services"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Contact Section */}
        <TabsContent value="contact" className="space-y-4 sm:space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Phone</label>
                  <Input
                    value={contactInfo.phone}
                    onChange={(e) => setContactInfo(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="Phone number"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input
                    value={contactInfo.email}
                    onChange={(e) => setContactInfo(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="Email address"
                    type="email"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Address</label>
                <Textarea
                  value={contactInfo.address}
                  onChange={(e) => setContactInfo(prev => ({ ...prev, address: e.target.value }))}
                  placeholder="Full address"
                  rows={3}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Business Hours</label>
                <Textarea
                  value={contactInfo.hours}
                  onChange={(e) => setContactInfo(prev => ({ ...prev, hours: e.target.value }))}
                  placeholder="Business hours"
                  rows={4}
                />
              </div>
              
              <Button 
                onClick={() => handleSave("Contact")} 
                disabled={isLoading}
                className="w-full sm:w-auto"
              >
                <Save className="mr-2" size={16} />
                {isLoading ? "Saving..." : "Save Contact Info"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Content; 