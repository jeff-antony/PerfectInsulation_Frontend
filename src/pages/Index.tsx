
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Shield, Thermometer, Snowflake, CheckCircle } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Perfect Insulation</h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-200">
            Professional Hot & Cold Insulation Solutions
          </p>
          <p className="text-lg mb-8 max-w-3xl mx-auto text-gray-300">
            Delivering superior thermal insulation services with premium aluminum and stainless steel cladding 
            for industrial, commercial, and residential applications.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link to="/services">Our Services</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-black border-white hover:bg-white hover:text-slate-900">
              <Link to="/contact">Get Quote</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">Our Core Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <Thermometer className="mx-auto mb-4 text-red-600" size={48} />
                <CardTitle>Hot Insulation</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  High-temperature insulation solutions for pipes, vessels, and equipment operating at elevated temperatures.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <Snowflake className="mx-auto mb-4 text-blue-600" size={48} />
                <CardTitle>Cold Insulation</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Low-temperature insulation systems for refrigeration, cryogenic applications, and chilled water lines.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <Shield className="mx-auto mb-4 text-green-600" size={48} />
                <CardTitle>Premium Cladding</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Durable aluminum and stainless steel cladding for weather protection and aesthetic finish.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-slate-900">Why Choose Perfect Insulation?</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-green-600 mt-1" size={20} />
                  <div>
                    <h3 className="font-semibold">Expert Installation</h3>
                    <p className="text-gray-600">Certified professionals with years of industrial insulation experience.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-green-600 mt-1" size={20} />
                  <div>
                    <h3 className="font-semibold">Quality Materials</h3>
                    <p className="text-gray-600">Premium aluminum and stainless steel cladding with superior insulation materials.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-green-600 mt-1" size={20} />
                  <div>
                    <h3 className="font-semibold">Custom Solutions</h3>
                    <p className="text-gray-600">Tailored insulation systems designed for your specific requirements.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-green-600 mt-1" size={20} />
                  <div>
                    <h3 className="font-semibold">Reliable Service</h3>
                    <p className="text-gray-600">On-time delivery and professional installation with comprehensive warranties.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-slate-100 p-8 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Ready to Get Started?</h3>
              <p className="text-gray-600 mb-6">
                Contact us today for a free consultation and quote for your insulation project.
              </p>
              <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                <Link to="/contact">Get Free Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
