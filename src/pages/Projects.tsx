
import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Building, Loader2 } from "lucide-react";
import apiService from "@/services/api";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface Project {
  _id: string;
  title: string;
  location: string;
  description: string;
  images: string[];
  createdAt: string;
  updatedAt: string;
}

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const projectsData = await apiService.getProjects();
      setProjects(projectsData);
    } catch (error) {
      console.error("Failed to fetch projects:", error);
      setError("Failed to load projects. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long' 
    });
  };

  const BACKEND_URL = "http://localhost:5000";

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Projects</h1>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Discover our portfolio of successful insulation projects across various industries and applications
          </p>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {/* {projects.length}+ */}
                50+
                </div>
              <div className="text-gray-700">Projects Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">20+</div>
              <div className="text-gray-700">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">15</div>
              <div className="text-gray-700">Industries Served</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">99%</div>
              <div className="text-gray-700">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">Featured Projects</h2>
          
          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <div className="flex items-center gap-3">
                <Loader2 className="animate-spin h-8 w-8 text-blue-600" />
                <span className="text-lg text-gray-600">Loading projects...</span>
              </div>
            </div>
          ) : error ? (
            <div className="text-center py-16">
              <p className="text-red-600 text-lg mb-4">{error}</p>
              <button 
                onClick={fetchProjects}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Try Again
              </button>
            </div>
          ) : projects.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-600 text-lg">No projects available yet.</p>
              <p className="text-gray-500 text-sm mt-2">Check back soon for our latest work!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <Card key={project._id} className="hover:shadow-2xl hover:scale-[1.03] transition-transform transition-shadow duration-300 mx-auto max-w-md w-full">
                  {/* Image Carousel at the top */}
                  {project.images && project.images.length > 0 && (
                    <div className="relative">
                      <Carousel opts={{ loop: true }} plugins={[Autoplay({ delay: 3000, stopOnInteraction: false }) as any]}>
                        <CarouselContent>
                          {project.images.map((image, index) => (
                            <CarouselItem key={index}>
                              <img
                                src={image.startsWith("/uploads/") ? `${BACKEND_URL}${image}` : image}
                                alt={`${project.title} - Image ${index + 1}`}
                                className="w-full h-64 object-cover rounded-t-lg cursor-pointer"
                                style={{ objectFit: 'cover', width: '100%', height: '256px' }}
                                onClick={() => {
                                  setSelectedImage(image.startsWith("/uploads/") ? `${BACKEND_URL}${image}` : image);
                                  setModalOpen(true);
                                }}
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none';
                                }}
                              />
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                      </Carousel>
                    </div>
                  )}
                  {/* Project Details below image */}
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <CardTitle className="text-xl">{project.title}</CardTitle>
                      <Badge className="bg-blue-100 text-blue-800">Project</Badge>
                    </div>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        <span>{project.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{formatDate(project.createdAt)}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="mb-4">{project.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">Industries We Serve</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
            <div className="p-4">
              <div className="text-2xl mb-2">⚡</div>
              <div className="font-medium">Power Generation</div>
            </div>
            <div className="p-4">
              <div className="text-2xl mb-2">🛢️</div>
              <div className="font-medium">Oil & Gas</div>
            </div>
            <div className="p-4">
              <div className="text-2xl mb-2">🧪</div>
              <div className="font-medium">Chemical Processing</div>
            </div>
            <div className="p-4">
              <div className="text-2xl mb-2">🍕</div>
              <div className="font-medium">Food & Beverage</div>
            </div>
            <div className="p-4">
              <div className="text-2xl mb-2">💊</div>
              <div className="font-medium">Pharmaceutical</div>
            </div>
            <div className="p-4">
              <div className="text-2xl mb-2">🏭</div>
              <div className="font-medium">Manufacturing</div>
            </div>
            <div className="p-4">
              <div className="text-2xl mb-2">🚢</div>
              <div className="font-medium">Marine & Offshore</div>
            </div>
            <div className="p-4">
              <div className="text-2xl mb-2">🏢</div>
              <div className="font-medium">Commercial HVAC</div>
            </div>
            <div className="p-4">
              <div className="text-2xl mb-2">❄️</div>
              <div className="font-medium">Refrigeration</div>
            </div>
            <div className="p-4">
              <div className="text-2xl mb-2">🔬</div>
              <div className="font-medium">Research Labs</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-4xl w-full p-0 bg-transparent border-none shadow-none flex items-center justify-center">
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Full Size Project"
              className="w-full h-auto max-h-[90vh] object-contain rounded-lg"
              style={{ background: '#f3f4f6' }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Projects;
