import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import {
  Plus,
  Edit,
  Trash2,
  Image as ImageIcon,
  MapPin,
  Calendar,
  Building,
  Upload,
} from "lucide-react";
import apiService from "@/services/api";

interface Project {
  _id: string;
  title: string;
  location: string;
  description: string;
  images: string[];
  client?: string;
  date: string;
  type: string;
}

const BACKEND_URL = "http://localhost:5000";

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    description: "",
    client: "",
    date: "",
    type: "",
    images: [""],
  });
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [imagePreviewUrls, setImagePreviewUrls] = useState<string[]>([]);
  const { toast } = useToast();

  // Fetch projects on component mount
  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setIsLoading(true);
      const projectsData = await apiService.getProjects();
      setProjects(projectsData);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch projects. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageSelect = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        toast({
          title: "Invalid File Type",
          description: "Please select an image file (JPEG, PNG, GIF, etc.)",
          variant: "destructive",
        });
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File Too Large",
          description: "Please select an image smaller than 5MB",
          variant: "destructive",
        });
        return;
      }

      // Create preview URL
      const previewUrl = URL.createObjectURL(file);

      // Update selected images and preview URLs
      const newSelectedImages = [...selectedImages];
      const newImagePreviewUrls = [...imagePreviewUrls];

      newSelectedImages[index] = file;
      newImagePreviewUrls[index] = previewUrl;

      setSelectedImages(newSelectedImages);
      setImagePreviewUrls(newImagePreviewUrls);
    }
  };

  const addImageField = () => {
    setSelectedImages((prev) => [...prev, null as any]);
    setImagePreviewUrls((prev) => [...prev, ""]);
  };

  const removeImageField = (index: number) => {
    const newSelectedImages = selectedImages.filter((_, i) => i !== index);
    const newImagePreviewUrls = imagePreviewUrls.filter((_, i) => i !== index);

    // Revoke object URL to prevent memory leaks
    if (imagePreviewUrls[index]) {
      URL.revokeObjectURL(imagePreviewUrls[index]);
    }

    setSelectedImages(newSelectedImages);
    setImagePreviewUrls(newImagePreviewUrls);
  };

  const resetForm = () => {
    setFormData({
      title: "",
      location: "",
      description: "",
      client: "",
      date: "",
      type: "",
      images: [""],
    });
    // Clean up preview URLs
    imagePreviewUrls.forEach((url) => {
      if (url) URL.revokeObjectURL(url);
    });
    setSelectedImages([]);
    setImagePreviewUrls([]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Upload only new images (files that are not null)
      const uploadedImageUrls = await Promise.all(
        selectedImages.map(async (file, index) => {
          if (file) {
            try {
              const result = await apiService.uploadImages([file]);
              return result.files[0].path; // Return the uploaded file path
            } catch (error) {
              console.error("Failed to upload image:", error);
              throw new Error("Failed to upload image");
            }
          }
          return null; // Mark as null if no new file
        })
      );

      // For editing: keep existing images where no new file is selected
      let finalImages: string[] = [];
      if (editingProject) {
        // imagePreviewUrls: array of preview URLs (existing or new)
        // selectedImages: array of File | null (new file or null)
        finalImages = imagePreviewUrls.map((url, idx) => {
          // If a new file was uploaded for this index, use the new uploaded image
          if (selectedImages[idx]) {
            return uploadedImageUrls[idx]!;
          }
          // Otherwise, keep the existing image URL
          return url;
        }).filter(Boolean);
      } else {
        // For new project, only use uploaded images
        finalImages = uploadedImageUrls.filter((url): url is string => !!url);
      }

      const projectData = { ...formData, images: finalImages };

      if (editingProject) {
        // Update existing project
        await apiService.updateProject(editingProject._id, projectData);
        toast({
          title: "Project Updated",
          description: "Project has been successfully updated.",
        });
      } else {
        // Add new project
        await apiService.createProject(projectData);
        toast({
          title: "Project Added",
          description: "New project has been successfully added.",
        });
      }

      setIsAddDialogOpen(false);
      setEditingProject(null);
      resetForm();
      fetchProjects(); // Refresh the projects list
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to save project. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      location: project.location,
      description: project.description,
      client: project.client || "",
      date: project.date,
      type: project.type,
      images: project.images.length > 0 ? project.images : [""],
    });
    // Set existing images as preview URLs
    setImagePreviewUrls(project.images);
    setSelectedImages(new Array(project.images.length).fill(null));
    setIsAddDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await apiService.deleteProject(id);
      toast({
        title: "Project Deleted",
        description: "Project has been successfully deleted.",
      });
      fetchProjects(); // Refresh the projects list
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete project. Please try again.",
        variant: "destructive",
      });
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Medical Facility":
        return "bg-blue-100 text-blue-800";
      case "Power Generation":
        return "bg-red-100 text-red-800";
      case "Oil & Gas":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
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
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Project Management
          </h1>
          <p className="text-gray-600 mt-1 text-sm sm:text-base">
            Manage your project showcase and portfolio
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                setEditingProject(null);
                resetForm();
              }}
              className="w-full sm:w-auto"
            >
              <Plus className="mr-2" size={20} />
              Add Project
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto w-[95vw] sm:w-auto">
            <DialogHeader>
              <DialogTitle>
                {editingProject ? "Edit Project" : "Add New Project"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Project Title *</label>
                  <Input
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g., MRI Room – Kochi"
                    
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Location *</label>
                  <Input
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g., Kochi, Kerala"
                    
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Client</label>
                  <Input
                    name="client"
                    value={formData.client}
                    onChange={handleInputChange}
                    placeholder="e.g., Kochi Medical Center"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Date *</label>
                  <Input
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    placeholder="e.g., 2024"
                    
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Project Type *</label>
                <Input
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  placeholder="e.g., Medical Facility, Power Generation"
                  
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Description *</label>
                <Textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Detailed description of the project..."
                  rows={4}
                  
                />
              </div>

              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <label className="text-sm font-medium">Project Images</label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addImageField}
                    className="w-full sm:w-auto"
                  >
                    <Plus className="mr-2" size={16} />
                    Add Image
                  </Button>
                </div>

                <div className="space-y-4">
                  {imagePreviewUrls.map((previewUrl, index) => (
                    <div key={index} className="space-y-3">
                      <div className="flex flex-col sm:flex-row gap-2">
                        <div className="flex-1">
                          <label className="block text-sm font-medium mb-2">
                            Image {index + 1}
                          </label>
                          <div className="relative">
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleImageSelect(e, index)}
                              className="hidden"
                              id={`image-${index}`}
                            />
                            <label
                              htmlFor={`image-${index}`}
                              className="flex items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-gray-400 transition-colors"
                            >
                              {previewUrl ? (
                                <div className="relative w-full h-full">
                                  <img
                                    src={
                                      previewUrl?.startsWith("/uploads/")
                                        ? `${BACKEND_URL}${previewUrl}`
                                        : previewUrl
                                    }
                                    alt={`Preview ${index + 1}`}
                                    className="w-full h-full object-cover rounded-lg"
                                  />
                                  <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all rounded-lg flex items-center justify-center">
                                    <span className="text-white opacity-0 hover:opacity-100 transition-opacity text-sm">
                                      Click to change
                                    </span>
                                  </div>
                                </div>
                              ) : (
                                <div className="text-center">
                                  <Upload
                                    className="mx-auto text-gray-400 mb-2"
                                    size={24}
                                  />
                                  <span className="text-sm text-gray-500">
                                    Click to select image
                                  </span>
                                </div>
                              )}
                            </label>
                          </div>
                        </div>
                        {imagePreviewUrls.length > 1 && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeImageField(index)}
                            className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 size={16} />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-end gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsAddDialogOpen(false);
                    setEditingProject(null);
                    resetForm();
                  }}
                  className="w-full sm:w-auto"
                >
                  Cancel
                </Button>
                <Button type="submit" className="w-full sm:w-auto">
                  {editingProject ? "Update Project" : "Add Project"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {projects.map((project) => (
          <Card key={project._id} className="hover:shadow-lg transition-shadow">
            <div className="aspect-video bg-gray-100 rounded-t-lg flex items-center justify-center">
              {project.images.length > 0 && project.images[0] ? (
                <img
                  src={
                    project.images[0]?.startsWith("/uploads/")
                      ? `${BACKEND_URL}${project.images[0]}`
                      : project.images[0]
                  }
                  alt={project.title}
                  className="w-full h-full object-cover rounded-t-lg"
                />
              ) : (
                <div className="flex items-center justify-center text-gray-400">
                  <ImageIcon size={48} />
                </div>
              )}
            </div>

            <CardHeader className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                <CardTitle className="text-lg sm:text-xl">
                  {project.title}
                </CardTitle>
                <Badge
                  className={`${getTypeColor(project.type)} text-xs sm:text-sm`}
                >
                  {project.type}
                </Badge>
              </div>
              <div className="space-y-1 text-xs sm:text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="flex-shrink-0" />
                  <span className="truncate">{project.location}</span>
                </div>
                {project.client && (
                  <div className="flex items-center gap-2">
                    <Building size={14} className="flex-shrink-0" />
                    <span className="truncate">{project.client}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="flex-shrink-0" />
                  <span>{project.date}</span>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-4 sm:p-6 pt-0">
              <p className="text-gray-700 mb-4 line-clamp-3 text-sm sm:text-base">
                {project.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(project)}
                  className="flex-1"
                >
                  <Edit className="mr-2" size={16} />
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(project._id)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 size={16} />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {projects.length === 0 && (
        <Card>
          <CardContent className="text-center py-8 sm:py-12">
            <ImageIcon className="mx-auto text-gray-400 mb-4" size={48} />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No Projects Yet
            </h3>
            <p className="text-gray-600 mb-4 text-sm sm:text-base">
              Get started by adding your first project showcase.
            </p>
            <Button
              onClick={() => setIsAddDialogOpen(true)}
              className="w-full sm:w-auto"
            >
              <Plus className="mr-2" size={20} />
              Add Your First Project
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Projects;
