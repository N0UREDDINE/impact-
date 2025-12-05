import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/573502915_18154838839408750_4372262645817979424_n.jpg"
                alt="Impact Visuel"
                className="h-12 w-auto"
              />
              <span className="text-2xl font-bold">Impact Visuel</span>
            </div>
            <p className="text-gray-400 mb-4">
              Votre partenaire créatif pour des solutions visuelles professionnelles.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="p-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="p-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Nos services</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Signalétique & Enseignes</li>
              <li>Impression professionnelle</li>
              <li>Branding & Identité visuelle</li>
              <li>Covering véhicules & façades</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center gap-3">
                <Phone size={18} />
                <a href="tel:+212600000000" className="hover:text-white transition-colors">
                  +212 6XX XXX XXX
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} />
                <a href="mailto:contact@impactvisuel.ma" className="hover:text-white transition-colors">
                  contact@impactvisuel.ma
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} />
                <span>Casablanca, Maroc</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} Impact Visuel. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
