import { Award, Heart, Rocket, Users } from 'lucide-react';
import Section from '../components/Section';

export default function About() {
  return (
    <div>
      <section className="bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block p-4 bg-orange-600/20 rounded-full mb-6">
            <Users className="text-orange-400" size={48} />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            À propos d'Impact Visuel
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Votre partenaire de confiance pour des solutions visuelles professionnelles
          </p>
        </div>
      </section>

      <Section>
        <div className="max-w-4xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold mb-6 text-gray-900">Notre histoire</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              <strong className="text-blue-600">Impact Visuel</strong> est une agence créative spécialisée dans les solutions visuelles professionnelles : conception graphique, impression et installation.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mt-4">
              Nous accompagnons entreprises et professionnels dans la création d'une identité visuelle forte et impactante. De la conception à la réalisation, notre équipe met son expertise au service de vos projets pour garantir des résultats qui dépassent vos attentes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl">
              <div className="inline-block p-3 bg-blue-600 rounded-lg mb-4">
                <Rocket className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">Notre Mission</h3>
              <p className="text-gray-700">
                Donner vie à votre image de marque à travers des solutions visuelles innovantes et de qualité supérieure.
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-xl">
              <div className="inline-block p-3 bg-orange-600 rounded-lg mb-4">
                <Award className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">Notre Engagement</h3>
              <p className="text-gray-700">
                Excellence, innovation et satisfaction client sont au cœur de chacune de nos réalisations.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section dark>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">Nos valeurs</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-12">
            Les principes qui guident notre travail au quotidien
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center p-6">
            <div className="inline-block p-4 bg-blue-600/20 rounded-full mb-4 border-2 border-blue-500">
              <Rocket className="text-blue-400" size={40} />
            </div>
            <h3 className="text-2xl font-bold mb-3">Créativité</h3>
            <p className="text-gray-300">
              Des concepts originaux qui marquent les esprits
            </p>
          </div>

          <div className="text-center p-6">
            <div className="inline-block p-4 bg-orange-600/20 rounded-full mb-4 border-2 border-orange-500">
              <Award className="text-orange-400" size={40} />
            </div>
            <h3 className="text-2xl font-bold mb-3">Qualité</h3>
            <p className="text-gray-300">
              Excellence dans chaque détail et finition
            </p>
          </div>

          <div className="text-center p-6">
            <div className="inline-block p-4 bg-blue-600/20 rounded-full mb-4 border-2 border-blue-500">
              <Rocket className="text-blue-400" size={40} />
            </div>
            <h3 className="text-2xl font-bold mb-3">Rapidité</h3>
            <p className="text-gray-300">
              Respect des délais et réactivité garantie
            </p>
          </div>

          <div className="text-center p-6">
            <div className="inline-block p-4 bg-orange-600/20 rounded-full mb-4 border-2 border-orange-500">
              <Heart className="text-orange-400" size={40} />
            </div>
            <h3 className="text-2xl font-bold mb-3">Service Local</h3>
            <p className="text-gray-300">
              Proximité et accompagnement personnalisé
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="text-center bg-gradient-to-r from-blue-600 to-blue-700 text-white p-12 rounded-2xl shadow-2xl">
          <h2 className="text-4xl font-bold mb-4">
            Travaillons ensemble
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Prêt à transformer votre communication visuelle ?
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Contactez-nous
          </a>
        </div>
      </Section>
    </div>
  );
}
