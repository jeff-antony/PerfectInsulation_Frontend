
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Award, Clock, Target } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Perfect Insulation</h1>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Your trusted partner for professional insulation solutions with over two decades of industry expertise.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-slate-900">Our Story</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Founded in 2002, Perfect Insulation has been at the forefront of thermal insulation solutions, 
                  serving industrial, commercial, and residential clients with unmatched expertise and dedication.
                </p>
                <p>
                  What started as a small team of passionate insulation specialists has grown into a comprehensive 
                  service provider, specializing in both hot and cold insulation applications with premium aluminum 
                  and stainless steel cladding systems.
                </p>
                <p>
                  Our commitment to quality, innovation, and customer satisfaction has made us the preferred choice 
                  for clients seeking reliable, energy-efficient insulation solutions that stand the test of time.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-slate-800 p-8 rounded-lg text-white">
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="mb-6">
                To provide superior insulation solutions that enhance energy efficiency, protect valuable equipment, 
                and deliver long-term value to our clients through expert craftsmanship and innovative materials.
              </p>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p>
                To be the leading insulation contractor recognized for excellence in quality, reliability, and 
                customer service across all industrial and commercial sectors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Clock className="mx-auto mb-4 text-blue-600" size={48} />
                <CardTitle>20+ Years</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Over two decades of proven experience in industrial insulation
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="mx-auto mb-4 text-green-600" size={48} />
                <CardTitle>Expert Team</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Certified professionals with specialized training and expertise
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Award className="mx-auto mb-4 text-yellow-600" size={48} />
                <CardTitle>Quality Assured</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Premium materials and workmanship with comprehensive warranties
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Target className="mx-auto mb-4 text-red-600" size={48} />
                <CardTitle>Custom Solutions</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Tailored insulation systems designed for your specific needs
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Expertise */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">Our Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4 text-slate-900">Industry Specializations</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Power Generation & Utilities</li>
                <li>• Oil & Gas Processing</li>
                <li>• Chemical & Petrochemical</li>
                <li>• Food & Beverage Processing</li>
                <li>• Pharmaceutical Manufacturing</li>
                <li>• Commercial HVAC Systems</li>
                <li>• Marine & Offshore Applications</li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4 text-slate-900">Technical Capabilities</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• High-Temperature Insulation (up to 2000°F)</li>
                <li>• Cryogenic Insulation Systems</li>
                <li>• Removable Insulation Covers</li>
                <li>• Fireproofing & Fire Protection</li>
                <li>• Acoustic Insulation Solutions</li>
                <li>• Energy Efficiency Audits</li>
                <li>• Custom Fabrication Services</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
