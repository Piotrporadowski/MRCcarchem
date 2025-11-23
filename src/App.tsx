import { Menu, X, Droplet, Truck, CheckCircle, Phone, Mail, MapPin, Warehouse, FlaskConical, Shield, Cloud, Wind, Thermometer } from 'lucide-react';
import { useState } from 'react';
import emailjs from '@emailjs/browser';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // EmailJS nie wymaga inicjalizacji, jeśli przekazujemy public key jako parametr do send()

  const services = [
    {
      icon: Droplet,
      title: "Mycie Cystern",
      description: "Profesjonalne mycie i czyszczenie cystern z wykorzystaniem najnowocześniejszych technologii i certyfikowanego sprzętu.",
    },
    {
      icon: Warehouse,
      title: "Mycie Silosów",
      description: "Kompleksowe czyszczenie silosów przemysłowych z zachowaniem najwyższych standardów jakości i bezpieczeństwa.",
    },
    {
      icon: FlaskConical,
      title: "Trawienie",
      description: "Profesjonalne usługi trawienia metali z wykorzystaniem sprawdzonych metod i bezpiecznych preparatów chemicznych.",
    },
    {
      icon: Shield,
      title: "Pasywacja",
      description: "Zabezpieczanie powierzchni metalowych poprzez pasywację, zapewniające trwałą ochronę przed korozją.",
    },
  ];

  const additionalServices = [
    {
      icon: Cloud,
      title: "Parowanie",
      description: "Usługi parowania do dokładnego czyszczenia i przygotowania powierzchni do dalszych procesów.",
    },
    {
      icon: Wind,
      title: "Suszenie",
      description: "Profesjonalne suszenie powierzchni i wnętrz po procesach mycia i czyszczenia.",
    },
    {
      icon: Thermometer,
      title: "Podgrzewanie",
      description: "Podgrzewanie zbiorników i instalacji do wymaganej temperatury dla optymalnych procesów.",
    },
  ];

  const features = [
    "Najnowocześniejszy sprzęt",
    "Wykwalifikowani specjaliści",
    "Całodobowa obsługa awaryjna",
    "Odpowiedzialność ekologiczna",
    "Konkurencyjne ceny",
    "Szybki czas realizacji",
  ];

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // EmailJS konfiguracja
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_flmquyq';
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_fwhbq4u';
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      // Sprawdzenie czy public key jest dostępny
      if (!publicKey) {
        throw new Error('Public key EmailJS nie jest ustawiony. Dodaj VITE_EMAILJS_PUBLIC_KEY do pliku .env i zrestartuj serwer.');
      }

      // Sprawdzenie czy public key nie zawiera nieprawidłowych znaków (usuń białe znaki)
      const cleanPublicKey = publicKey.trim();
      if (cleanPublicKey.length === 0) {
        throw new Error('Public key nie został poprawnie skonfigurowany. Sprawdź plik .env i upewnij się, że serwer został zrestartowany.');
      }

      // Debugowanie (usuń w produkcji)
      console.log('EmailJS Config:', {
        serviceId,
        templateId,
        publicKeyLength: cleanPublicKey.length,
        publicKeyPrefix: cleanPublicKey.substring(0, 10) + '...',
        hasPublicKey: !!cleanPublicKey
      });

      const templateParams = {
        to_email: 'cwiklikjagoda@gmail.com',
        from_name: formData.name,
        from_email: formData.email,
        subject: 'Formularz strona internetowa',
        message: `
Temat: ${formData.subject}

Wiadomość:
${formData.message}

---
Wysłane przez: ${formData.name} (${formData.email})
        `.trim()
      };

      // Użycie EmailJS z public key jako czwarty parametr (zalecana metoda)
      await emailjs.send(serviceId, templateId, templateParams, cleanPublicKey);
      
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset statusu po 5 sekundach
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } catch (error: any) {
      console.error('Błąd wysyłania emaila:', error);
      // Wyświetl bardziej szczegółowy komunikat błędu
      if (error?.text) {
        console.error('Szczegóły błędu EmailJS:', error.text);
      }
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="fixed top-0 w-full bg-white shadow-sm z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Droplet className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">MRC Carchem II</span>
          </div>

          <div className="hidden md:flex gap-8 items-center">
            <button
              onClick={() => handleScroll('about')}
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              O nas
            </button>
            <button
              onClick={() => handleScroll('services')}
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              Usługi
            </button>
            <button
              onClick={() => handleScroll('features')}
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              Dlaczego My?
            </button>
            <button
              onClick={() => handleScroll('contact')}
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              Kontakt
            </button>
            <button
              onClick={() => handleScroll('contact')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Zapytaj o ofertę
            </button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-3">
            <button
              onClick={() => handleScroll('about')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded font-medium"
            >
              O nas
            </button>
            <button
              onClick={() => handleScroll('services')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded font-medium"
            >
              Usługi
            </button>
            <button
              onClick={() => handleScroll('features')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded font-medium"
            >
              Dlaczego My?
            </button>
            <button
              onClick={() => handleScroll('contact')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded font-medium"
            >
              Kontakt
            </button>
          </div>
        )}
      </header>

      <section id="about" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Profesjonalne Usługi Czyszczenia Cystern
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Eksperckie mycie zbiorników i cystern z wykorzystaniem najnowocześniejszego sprzętu i certyfikowanych techników. Zapewniamy, że Twoje systemy magazynowe pozostają czyste, bezpieczne i zgodne z normami.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => handleScroll('contact')}
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-semibold text-lg"
                >
                  Zamów usługę
                </button>
                <button
                  onClick={() => handleScroll('services')}
                  className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition font-semibold text-lg"
                >
                  Dowiedz się więcej
                </button>
              </div>
            </div>
            <div className="relative h-96 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <Truck className="w-full h-full" />
              </div>
              <div className="relative z-10 text-center">
                <Droplet className="w-20 h-20 text-white mx-auto mb-4" />
                <p className="text-white text-xl font-semibold">Czyste i Certyfikowane</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nasze Usługi</h2>
            <p className="text-xl text-gray-600">Kompleksowe rozwiązania w zakresie czyszczenia cystern i zbiorników</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="p-8 bg-gray-50 rounded-xl hover:shadow-lg transition duration-300 border border-gray-200"
                >
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="additional-services" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold text-gray-700 mb-3">Dodatkowe Usługi</h2>
            <p className="text-lg text-gray-500">Uzupełniające rozwiązania dla pełnej obsługi</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {additionalServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="p-6 bg-white rounded-lg hover:shadow-md transition duration-300 border border-gray-300 opacity-90"
                >
                  <div className="w-10 h-10 bg-gray-400 rounded-lg flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{service.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 bg-gradient-to-tr from-green-400 to-blue-500 rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <CheckCircle className="w-full h-full" />
              </div>
              <div className="relative z-10 text-center">
                <CheckCircle className="w-20 h-20 text-white mx-auto mb-4" />
                <p className="text-white text-xl font-semibold">Certyfikowane Przemysłowo</p>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">Dlaczego Warto Nas Wybrać</h2>
              <div className="grid grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-gray-700 font-medium">{feature}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Skontaktuj Się</h2>
            <p className="text-xl text-gray-600">Skontaktuj się z nami po bezpłatną wycenę lub usługę awaryjną</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-8 bg-gray-50 rounded-xl border border-gray-200">
              <Phone className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">Telefon</h3>
              <p className="text-gray-600">+48 123 456 789</p>
              <p className="text-sm text-gray-500 mt-2">Dostępne 24/7</p>
            </div>
            <div className="text-center p-8 bg-gray-50 rounded-xl border border-gray-200">
              <Mail className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">Email</h3>
              <p className="text-gray-600">info@cisterncare.pl</p>
              <p className="text-sm text-gray-500 mt-2">Odpowiedź w ciągu 2 godzin</p>
            </div>
            <div className="text-center p-8 bg-gray-50 rounded-xl border border-gray-200">
              <MapPin className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">Lokalizacja</h3>
              <p className="text-gray-600">Tarnów, Polska</p>
              <p className="text-sm text-gray-500 mt-2">Obszar działania: promień 100 km</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-gray-50 p-8 rounded-xl border border-gray-200">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Twoje imię"
                required
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Twój email"
                required
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div className="mb-6">
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Temat"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div className="mb-6">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Opisz nam swoje potrzeby dotyczące czyszczenia cystern..."
                rows={5}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            {submitStatus === 'success' && (
              <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                Wiadomość została wysłana pomyślnie!
              </div>
            )}
            {submitStatus === 'error' && (
              <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                Wystąpił błąd podczas wysyłania wiadomości. Spróbuj ponownie.
              </div>
            )}
            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold text-lg disabled:bg-blue-400 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Wysyłanie...' : 'Wyślij wiadomość'}
            </button>
          </form>
        </div>
      </section>

      <footer className="bg-gray-900 text-white px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Droplet className="w-6 h-6 text-white" />
                </div>
                <span className="text-lg font-bold">MRC Carchem II</span>
              </div>
              <p className="text-gray-400">Profesjonalne usługi czyszczenia cystern</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Usługi</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#services" className="hover:text-white transition">Mycie Cystern</a></li>
                <li><a href="#services" className="hover:text-white transition">Mycie Silosów</a></li>
                <li><a href="#services" className="hover:text-white transition">Trawienie</a></li>
                <li><a href="#services" className="hover:text-white transition">Pasywacja</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Szybkie linki</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#about" className="hover:text-white transition">O nas</a></li>
                <li><a href="#contact" className="hover:text-white transition">Kontakt</a></li>
                <li><a href="#features" className="hover:text-white transition">Dlaczego My?</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Kontakt</h4>
              <p className="text-gray-400">+48 123 456 789</p>
              <p className="text-gray-400">info@cisterncare.pl</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 MRC Carchem II. Wszelkie prawa zastrzeżone.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
