import { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Section from '../components/Section';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div>
      <section className="bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block p-4 bg-blue-600/20 rounded-full mb-6">
            <Mail className="text-blue-400" size={48} />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Contactez-nous
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Une question ? Un projet ? Nous sommes à votre écoute
          </p>
        </div>
      </section>

      <Section>
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Envoyez-nous un message</h2>
            <p className="text-gray-600 mb-8">
              Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Nom complet *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none transition-colors"
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none transition-colors"
                  placeholder="votre@email.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                  Téléphone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none transition-colors"
                  placeholder="+212 6XX XXX XXX"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none transition-colors resize-none"
                  placeholder="Décrivez votre projet..."
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className={`w-full py-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                  submitted
                    ? 'bg-green-600 text-white'
                    : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-xl transform hover:scale-105'
                }`}
              >
                {submitted ? (
                  <>Message envoyé avec succès !</>
                ) : (
                  <>
                    Envoyer <Send size={20} />
                  </>
                )}
              </button>
            </form>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Informations de contact</h2>
            <p className="text-gray-600 mb-8">
              Vous préférez nous contacter directement ? Voici nos coordonnées.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                <div className="p-3 bg-blue-600 rounded-lg">
                  <Phone className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Téléphone</h3>
                  <a href="tel:+212600000000" className="text-blue-600 hover:text-blue-700 font-medium">
                    +212 672 441 095
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl">
                <div className="p-3 bg-orange-600 rounded-lg">
                  <Mail className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                  <a href="mailto:contact@impactvisuel.ma" className="text-orange-600 hover:text-orange-700 font-medium">
                    impactvisule25@gmail.com 
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                <div className="p-3 bg-blue-600 rounded-lg">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Adresse</h3>
                  <p className="text-gray-700">
                    AGADIR, Maroc
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-8 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl">
              <h3 className="text-2xl font-bold mb-3">Horaires d'ouverture</h3>
              <div className="space-y-2 text-blue-100">
                <p>Lundi - Vendredi : 9h00 - 18h00</p>
                <p>Samedi : 9h00 - 13h00</p>
                <p>Dimanche : Fermé</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section dark>
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-6">
            Besoin d'une réponse rapide ?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Contactez-nous directement sur WhatsApp
          </p>
          <a
            href="https://wa.me/212672441095"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
          >
            Ouvrir WhatsApp
          </a>
        </div>
      </Section>
    </div>
  );
}
