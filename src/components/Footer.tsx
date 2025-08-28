
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-blue-400 mb-4">Perfect Insulation</h3>
            <p className="text-gray-300">
              Professional hot and cold insulation services with premium aluminum and stainless steel cladding solutions.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Hot Insulation</li>
              <li>Cold Insulation</li>
              <li>Aluminum Cladding</li>
              <li>Stainless Steel Cladding</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>+91 9539276055</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>baiju74josy@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Ernakulam, Kerala - 682511</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Perfect Insulation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
