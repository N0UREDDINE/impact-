import { ArrowRight, Sparkles, Target, Zap } from 'lucide-react';
import Button from '../components/Button';
import Section from '../components/Section';
import { PageType } from '../types';

interface HomeProps {
  onNavigate: (page: PageType) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div>
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <div className="mb-8 inline-block">
            <img
              src="/573502915_18154838839408750_4372262645817979424_n.jpg"
              alt="Impact Visuel Logo"
              className="h-32 w-auto mx-auto drop-shadow-2xl"
            />
          </div>

          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            Impact Visuel
          </h1>

          <p className="text-3xl md:text-4xl mb-4 font-light text-blue-200">
            Votre image, notre force.
          </p>

          <p className="text-xl md:text-2xl mb-12 text-gray-300 max-w-3xl mx-auto">
            Création, impression et installation de solutions publicitaires modernes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button onClick={() => onNavigate('portfolio')} variant="primary">
              Voir Portfolio <ArrowRight className="inline ml-2" size={20} />
            </Button>
            <Button onClick={() => onNavigate('contact')} variant="secondary">
              Contactez-nous
            </Button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      <Section>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">
            Nos expertises
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Des solutions visuelles complètes pour donner vie à votre image de marque
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-8 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 hover:shadow-xl transition-shadow duration-300">
            <div className="inline-block p-4 bg-blue-600 rounded-full mb-6">
              <Sparkles className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-gray-900">Créativité</h3>
            <p className="text-gray-700">
              Des designs uniques et percutants qui captivent votre audience
            </p>
          </div>

          <div className="text-center p-8 rounded-xl bg-gradient-to-br from-orange-50 to-orange-100 hover:shadow-xl transition-shadow duration-300">
            <div className="inline-block p-4 bg-orange-600 rounded-full mb-6">
              <Target className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-gray-900">Qualité</h3>
            <p className="text-gray-700">
              Excellence dans chaque détail, matériaux premium et finitions soignées
            </p>
          </div>

          <div className="text-center p-8 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 hover:shadow-xl transition-shadow duration-300">
            <div className="inline-block p-4 bg-blue-600 rounded-full mb-6">
              <Zap className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-gray-900">Rapidité</h3>
            <p className="text-gray-700">
              Délais respectés et service réactif pour répondre à vos urgences
            </p>
          </div>
        </div>
      </Section>

      <Section dark>
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-6">
            Prêt à donner de l'impact à votre image ?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Découvrez nos réalisations et discutons de votre projet
          </p>
          <Button onClick={() => onNavigate('portfolio')} variant="secondary">
            Découvrir nos réalisations
          </Button>
        </div>
      </Section>
    </div>
  );
}
