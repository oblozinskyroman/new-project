import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Edit3, 
  BarChart3, 
  CheckCircle, 
  Shield, 
  Clock, 
  Star, 
  CreditCard,
  Building2,
  MessageSquare,
  ArrowRight,
  Verified,
  Timer,
  DollarSign,
  Users,
  Menu,
  X,
  User
} from 'lucide-react';

interface HowItWorksPageProps {
  onNavigateBack: () => void;
  onNavigateToAddCompany: () => void;
  onNavigateToPage: (action: string) => void;
}

function HowItWorksPage({ onNavigateBack, onNavigateToAddCompany, onNavigateToPage }: HowItWorksPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { label: 'Ako fungujeme?', action: 'howItWorks' },
    { label: 'Referencie', action: 'references' },
    { label: 'Novinky', action: 'news' },
    { label: 'Centrum pomoci', action: 'helpCenter' },
    { label: 'Kontakt', action: 'contact' },
    { label: 'Môj účet', action: 'myAccount' }
  ];

  const handleMenuClick = (action: string) => {
    onNavigateToPage(action);
    setMobileMenuOpen(false);
  };

  const steps = [
    {
      number: 1,
      icon: Edit3,
      title: 'Opíšte, čo potrebujete',
      description: 'Do nášho formulára alebo AI asistenta napíšete, akú prácu potrebujete.',
      example: 'Príklad: „Potrebujem opraviť vodovodné potrubie v kúpeľni"',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      number: 2,
      icon: BarChart3,
      title: 'Porovnajte ponuky od overených firiem',
      description: 'Získate ponuky od remeselníkov vo vašom okolí. Porovnajte cenu, hodnotenia a dostupnosť.',
      example: '',
      color: 'from-green-500 to-emerald-600'
    },
    {
      number: 3,
      icon: CheckCircle,
      title: 'Vyberte a objednajte',
      description: 'Vyberiete si toho, kto vám najviac vyhovuje. Dohodnete termín priamo v aplikácii.',
      example: '',
      color: 'from-purple-500 to-indigo-600'
    },
    {
      number: 4,
      icon: Shield,
      title: 'Zaplatíte bezpečne až po dokončení práce (Escrow)',
      description: 'Peniaze držíme v úschove a uvoľníme ich firme až keď potvrdíte, že je práca hotová.',
      example: '',
      color: 'from-orange-500 to-red-600'
    }
  ];

  const benefits = [
    {
      icon: Verified,
      title: 'Overené firmy',
      description: 'Kontrolujeme IČO a recenzie.',
      color: 'text-blue-600'
    },
    {
      icon: Timer,
      title: 'Rýchle reakcie',
      description: 'Priemerná odpoveď do 20 minút.',
      color: 'text-green-600'
    },
    {
      icon: DollarSign,
      title: 'Bezpečná platba',
      description: 'Peniaze idú firme až po odvedení práce.',
      color: 'text-purple-600'
    },
    {
      icon: Users,
      title: 'Hodnotenia po práci',
      description: 'Reálni zákazníci, reálne skúsenosti.',
      color: 'text-orange-600'
    }
  ];

  const timelineSteps = [
    { label: 'Zadanie dopytu', emoji: '📝' },
    { label: 'Ponuky', emoji: '📊' },
    { label: 'Výber', emoji: '✅' },
    { label: 'Dokončenie', emoji: '🔨' },
    { label: 'Platba', emoji: '💳' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button
                onClick={onNavigateBack}
                className="mr-4 p-2 rounded-lg hover:bg-blue-50 transition-colors duration-200"
              >
                <ArrowLeft className="text-blue-600" size={20} />
              </button>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                ServisAI
              </h1>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {menuItems.map((item, index) => (
                  <a
                    key={index}
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      handleMenuClick(item.action);
                    }}
                    className={`px-3 py-2 text-sm font-medium transition-colors duration-200 hover:bg-blue-50 rounded-lg ${
                      item.action === 'howItWorks' 
                        ? 'text-blue-600 bg-blue-50' 
                        : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToAddCompany();
                  }}
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-2 text-sm font-semibold rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl ml-4"
                >
                  Pridať firmu
                </a>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-colors duration-200"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {menuItems.map((item, index) => (
                <a
                  key={index}
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleMenuClick(item.action);
                  }}
                  className={`block px-3 py-2 text-base font-medium hover:bg-blue-50 rounded-lg transition-colors duration-200 ${
                    item.action === 'howItWorks' 
                      ? 'text-blue-600 bg-blue-50' 
                      : 'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-400 to-indigo-500 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Ako fungujeme
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Nájdite spoľahlivého odborníka rýchlo, bezpečne a bez stresu.
          </p>
        </div>
      </div>

      {/* Steps Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div
                key={step.number}
                className="bg-white/70 backdrop-blur-md rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 relative"
              >
                {/* Step Number */}
                <div className="absolute -top-4 left-8">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {step.number}
                  </div>
                </div>

                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-xl flex items-center justify-center mb-6 mx-auto`}>
                  <IconComponent className="text-white" size={28} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-center mb-4 leading-relaxed">
                  {step.description}
                </p>
                
                {/* Example */}
                {step.example && (
                  <div className="bg-blue-50 rounded-lg p-3 mt-4">
                    <p className="text-sm text-blue-700 italic">
                      {step.example}
                    </p>
                  </div>
                )}

                {/* Arrow for desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 transform -translate-y-1/2">
                    <ArrowRight className="text-gray-300" size={24} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Why It Works Better Section */}
      <div className="bg-white/50 backdrop-blur-md py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Prečo to funguje lepšie
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Naša platforma kombinuje najlepšie technológie s overenými odborníkmi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <div
                  key={index}
                  className="text-center group"
                >
                  <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                    <div className="mb-4">
                      <IconComponent className={`${benefit.color} mx-auto group-hover:scale-110 transition-transform duration-300`} size={48} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Jednoduchý proces
          </h2>
          <p className="text-xl text-gray-600">
            Od zadania po dokončenie v 5 krokoch
          </p>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 transform -translate-y-1/2"></div>
            
            {/* Timeline Steps */}
            <div className="flex justify-between items-center relative">
              {timelineSteps.map((step, index) => (
                <div key={index} className="flex flex-col items-center">
                  {/* Circle */}
                  <div className="w-16 h-16 bg-white border-4 border-blue-500 rounded-full flex items-center justify-center text-2xl mb-4 shadow-lg">
                    {step.emoji}
                  </div>
                  {/* Label */}
                  <div className="bg-white/80 backdrop-blur-md rounded-lg px-4 py-2 shadow-md">
                    <p className="text-sm font-semibold text-gray-800 whitespace-nowrap">
                      {step.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="md:hidden space-y-6">
          {timelineSteps.map((step, index) => (
            <div key={index} className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-xl mr-4 shadow-lg">
                {step.emoji}
              </div>
              <div className="bg-white/80 backdrop-blur-md rounded-lg px-4 py-3 shadow-md flex-1">
                <p className="font-semibold text-gray-800">
                  {index + 1}. {step.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-400 to-indigo-500 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ste pripravení začať?
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            Pripojte sa k tisíckam spokojných zákazníkov a nájdite svojho odborníka už dnes
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={onNavigateBack}
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              <MessageSquare size={20} />
              Zadať dopyt
            </button>
            <button
              onClick={onNavigateToAddCompany}
              className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-orange-600 hover:to-red-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              <Building2 size={20} />
              Pridať firmu
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
              ServisAI
            </h2>
            <p className="text-gray-600">
              Váš AI asistent pre domácne služby
            </p>
            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-gray-500 text-sm">
                © 2025 ServisAI. Všetky práva vyhradené.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default HowItWorksPage;