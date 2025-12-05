import { useState } from 'react';
import { Grid, Filter } from 'lucide-react';
import Section from '../components/Section';
import PortfolioCard from '../components/PortfolioCard';
import { portfolioItems, categories } from '../data/portfolio';

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('Tous');

  const filteredItems = selectedCategory === 'Tous'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === selectedCategory);

  return (
    <div>
      <section className="bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block p-4 bg-blue-600/20 rounded-full mb-6">
            <Grid className="text-blue-400" size={48} />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Notre Portfolio
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Découvrez nos réalisations en signalétique, impression et branding
          </p>
        </div>
      </section>

      <Section>
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Filter className="text-blue-600" size={24} />
            <h3 className="text-xl font-semibold text-gray-900">Filtrer par catégorie</h3>
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg transform scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => (
            <PortfolioCard key={item.id} item={item} />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-gray-500">Aucun projet dans cette catégorie</p>
          </div>
        )}
      </Section>

      <Section dark>
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-6">
            Vous avez un projet en tête ?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Parlons-en ensemble et donnons vie à vos idées
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
          >
            Demander un devis
          </a>
        </div>
      </Section>
    </div>
  );
}
