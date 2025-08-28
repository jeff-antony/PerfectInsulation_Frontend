
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Thermometer, Snowflake, Shield, Wrench, CheckCircle } from "lucide-react";

const Services = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Comprehensive insulation solutions for all your thermal management needs
          </p>
        </div>
      </section>

      {/* Hot Insulation Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Thermometer className="text-red-600" size={48} />
                <h2 className="text-3xl font-bold text-slate-900">Hot Insulation Services</h2>
              </div>
              <p className="text-gray-700 mb-6">
                Our hot insulation solutions are designed to handle high-temperature applications, 
                providing energy efficiency, personnel protection, and equipment longevity for systems 
                operating at elevated temperatures.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={20} />
                  <span>Steam pipes and boiler systems</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={20} />
                  <span>Industrial furnaces and ovens</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={20} />
                  <span>High-temperature process equipment</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={20} />
                  <span>Exhaust systems and ductwork</span>
                </div>
              </div>
            </div>
            <Card className="p-6">
              <CardHeader>
                <CardTitle>Hot Insulation Materials</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-700">
                  <li>• Mineral wool and ceramic fiber</li>
                  <li>• Calcium silicate boards</li>
                  <li>• Microporous insulation</li>
                  <li>• Refractory fiber blankets</li>
                  <li>• High-temperature jacketing</li>
                </ul>
                <p className="mt-4 text-sm text-gray-600">
                  Temperature range: Up to 2000°F (1093°C)
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Cold Insulation Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Card className="p-6 order-2 lg:order-1">
              <CardHeader>
                <CardTitle>Cold Insulation Materials</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-700">
                  <li>• Closed-cell foam insulation</li>
                  <li>• Polyurethane and polyisocyanurate</li>
                  <li>• Cellular glass insulation</li>
                  <li>• Aerogel insulation systems</li>
                  <li>• Vapor barrier jacketing</li>
                </ul>
                <p className="mt-4 text-sm text-gray-600">
                  Temperature range: Down to -320°F (-196°C)
                </p>
              </CardContent>
            </Card>
            <div className="order-1 lg:order-2">
              <div className="flex items-center gap-3 mb-6">
                <Snowflake className="text-blue-600" size={48} />
                <h2 className="text-3xl font-bold text-slate-900">Cold Insulation Services</h2>
              </div>
              <p className="text-gray-700 mb-6">
                Our cold insulation systems prevent condensation, maintain low temperatures, 
                and provide energy-efficient solutions for refrigeration and cryogenic applications.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={20} />
                  <span>Chilled water and refrigeration lines</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={20} />
                  <span>Cryogenic storage tanks</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={20} />
                  <span>Cold storage facilities</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={20} />
                  <span>LNG and liquid nitrogen systems</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cladding Services */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Shield className="text-green-600" size={48} />
              <h2 className="text-3xl font-bold text-slate-900">Premium Cladding Solutions</h2>
            </div>
            <p className="text-gray-700 max-w-3xl mx-auto">
              Protect your insulation investment with our high-quality aluminum and stainless steel cladding systems, 
              designed for durability, weather resistance, and aesthetic appeal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="text-gray-600" size={24} />
                  Aluminum Cladding
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Lightweight, corrosion-resistant aluminum cladding ideal for most industrial applications.
                </CardDescription>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Excellent weather resistance</li>
                  <li>• Cost-effective solution</li>
                  <li>• Easy maintenance and cleaning</li>
                  <li>• Available in various finishes</li>
                  <li>• Suitable for temperatures up to 600°F</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="text-blue-600" size={24} />
                  Stainless Steel Cladding
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Premium stainless steel cladding for harsh environments and high-temperature applications.
                </CardDescription>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Superior corrosion resistance</li>
                  <li>• High-temperature capability</li>
                  <li>• Chemical and UV resistance</li>
                  <li>• Long-lasting durability</li>
                  <li>• Suitable for marine environments</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">Additional Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Wrench className="mx-auto mb-4 text-blue-600" size={48} />
                <CardTitle>Installation & Maintenance</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Professional installation services with ongoing maintenance and repair support for all insulation systems.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <CheckCircle className="mx-auto mb-4 text-green-600" size={48} />
                <CardTitle>Energy Audits</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Comprehensive energy efficiency assessments to identify insulation improvement opportunities and cost savings.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Shield className="mx-auto mb-4 text-red-600" size={48} />
                <CardTitle>Custom Fabrication</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Custom-designed insulation covers and specialized solutions for unique equipment and piping configurations.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl text-blue-200 mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation and detailed quote for your insulation needs.
          </p>
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
            <Link to="/contact">Get Free Quote</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
