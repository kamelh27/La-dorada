import './App.css'
import React, { useState } from 'react';
import { ChevronDown, Play, Users, BookOpen, Download, Menu, X } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('inicio');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const logoUrl = "./src/assets/LOGO_LA_DORADA.png";

  const scrollToSection = (section) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full min-h-screen bg-linear-to-br from-amber-900 via-yellow-800 to-amber-950 text-amber-50 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-amber-950/95 backdrop-blur-sm shadow-lg z-50 border-b-2 border-yellow-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <img src={logoUrl}
                alt="La Dorada Logo"
                className='W-12 h-12 object-contain'
              />

              <span className="text-2xl font-bold text-yellow-400 tracking-wider">LA DORADA</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-6">
              {['inicio', 'juego', 'personajes', 'lore', 'demo', 'creditos'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize hover:text-yellow-400 transition-colors font-semibold ${activeSection === section ? 'text-yellow-400' : 'text-amber-200'
                    }`}
                >
                  {section}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-yellow-400"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-amber-950 border-t border-yellow-600">
            <div className="px-4 py-3 space-y-3">
              {['inicio', 'juego', 'personajes', 'lore', 'demo', 'creditos'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left capitalize text-amber-200 hover:text-yellow-400 transition-colors font-semibold py-2"
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
        <div className="absolute inset-0 bg-linear-to-b  from-transparent via-amber-900/30 to-amber-950"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 bg-yellow-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-600 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl">
          <div className="mb-8 flex justify-center">
            <img src={logoUrl}
              alt="La Dorada Logo"
              className='w-48 h-48 object-contain drop-shadow-2xl transform hover:scale-110 transition-transform'
            />
          </div>
          <h1 className="text-7xl md:text-8xl font-bold mb-6 text-transparent bg-clip-text bg-linear-to-r from-yellow-200 via-yellow-400 to-amber-500 animate-pulse">
            LA DORADA
          </h1>
          <p className="text-2xl md:text-3xl mb-8 text-amber-200 font-light tracking-wide">
            Una aventura épica en busca del oro legendario
          </p>
          <p className="text-lg md:text-xl mb-12 text-amber-300 max-w-3xl mx-auto leading-relaxed">
            Sumérgete en un mundo de misterio, exploración y tesoros perdidos. Descubre la leyenda que ha cautivado a exploradores durante siglos.
          </p>
          <button
            onClick={() => scrollToSection('demo')}
            className="bg-linear-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-amber-950 font-bold py-4 px-10 rounded-full text-xl shadow-2xl transform hover:scale-105 transition-all flex items-center space-x-3 mx-auto"
          >
            <Play size={24} />
            <span>Jugar Demo</span>
          </button>

          <div className="mt-16 animate-bounce">
            <ChevronDown size={40} className="mx-auto text-yellow-400" />
          </div>
        </div>
      </section>

      {/* Gameplay Section */}
      <section id="juego" className="min-h-screen py-20 px-4 bg-linear-to-b  from-amber-950 to-amber-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-12 text-center text-yellow-400">Gameplay y Mecánicas</h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-amber-800/40 backdrop-blur-sm p-8 rounded-2xl border-2 border-yellow-600/50 shadow-xl hover:shadow-2xl transition-shadow">
              <h3 className="text-3xl font-bold mb-4 text-yellow-300">Exploración</h3>
              <p className="text-amber-100 leading-relaxed text-lg">
                Recorre vastos territorios llenos de secretos ocultos, desde densas selvas tropicales hasta antiguas ruinas precolombinas. Cada rincón guarda pistas sobre la ubicación de La Dorada, la ciudad de oro perdida.
              </p>
            </div>

            <div className="bg-amber-800/40 backdrop-blur-sm p-8 rounded-2xl border-2 border-yellow-600/50 shadow-xl hover:shadow-2xl transition-shadow">
              <h3 className="text-3xl font-bold mb-4 text-yellow-300">Combate Táctico</h3>
              <p className="text-amber-100 leading-relaxed text-lg">
                Enfrenta peligros tanto naturales como humanos. Sistema de combate por turnos que requiere estrategia, uso inteligente del entorno y gestión de recursos limitados para sobrevivir.
              </p>
            </div>

            <div className="bg-amber-800/40 backdrop-blur-sm p-8 rounded-2xl border-2 border-yellow-600/50 shadow-xl hover:shadow-2xl transition-shadow">
              <h3 className="text-3xl font-bold mb-4 text-yellow-300">Resolución de Enigmas</h3>
              <p className="text-amber-100 leading-relaxed text-lg">
                Descifra jeroglíficos ancestrales, activa mecanismos antiguos y resuelve complejos puzzles ambientales que protegen los tesoros más valiosos de la civilización perdida.
              </p>
            </div>

            <div className="bg-amber-800/40 backdrop-blur-sm p-8 rounded-2xl border-2 border-yellow-600/50 shadow-xl hover:shadow-2xl transition-shadow">
              <h3 className="text-3xl font-bold mb-4 text-yellow-300">Gestión de Recursos</h3>
              <p className="text-amber-100 leading-relaxed text-lg">
                Administra cuidadosamente tu inventario, provisiones, herramientas de exploración y artefactos recolectados. Cada decisión puede marcar la diferencia entre el éxito y el fracaso.
              </p>
            </div>
          </div>

          <div className="bg-linear-to-r from-yellow-600/20 to-amber-700/20 p-8 rounded-2xl border-2 border-yellow-500/50">
            <h3 className="text-3xl font-bold mb-4 text-yellow-300 text-center">Características Principales</h3>
            <ul className="grid md:grid-cols-2 gap-4 text-amber-100 text-lg">
              <li className="flex items-start space-x-3">
                <span className="text-yellow-400 text-2xl">•</span>
                <span>Mundo abierto no lineal con múltiples caminos</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-yellow-400 text-2xl">•</span>
                <span>Sistema de elecciones con consecuencias narrativas</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-yellow-400 text-2xl">•</span>
                <span>Ciclo día/noche dinámico que afecta gameplay</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-yellow-400 text-2xl">•</span>
                <span>Sistema de reputación con diferentes facciones</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Characters Section */}
      <section id="personajes" className="min-h-screen py-20 px-4 bg-linear-to-b from-amber-900 to-amber-950 flex items-center">
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-5xl font-bold mb-12 text-center text-yellow-400 flex items-center justify-center space-x-4">
            <Users size={48} />
            <span>Personaje</span>
          </h2>

          <div className="flex justify-center">
            <div className="bg-amber-800/40 backdrop-blur-sm p-10 rounded-2xl border-2 border-yellow-600/50 shadow-xl transform hover:scale-105 transition-transform max-w-2xl w-full">
              <div className="w-32 h-32 bg-linear-to-br from-yellow-400 to-amber-600 rounded-full mx-auto mb-6 flex items-center justify-center text-6xl font-bold text-amber-950 shadow-2xl">
                G
              </div>
              <h3 className="text-4xl font-bold mb-4 text-yellow-300 text-center">El Guerrero</h3>
              <p className="text-lg text-yellow-400 text-center mb-6 italic">Protector de La Dorada</p>
              <p className="text-amber-100 leading-relaxed text-lg text-center">
                Un valiente guerrero cuya misión ancestral es proteger los secretos de La Dorada de aquellos que buscan saquear sus tesoros. Entrenado desde joven en las artes del combate y en el conocimiento de las antiguas tradiciones, porta las armas sagradas de sus antepasados y posee una determinación inquebrantable para cumplir su deber.
              </p>

              <div className="mt-8 pt-6 border-t border-yellow-600/30">
                <h4 className="text-xl font-bold text-yellow-400 mb-4 text-center">Habilidades</h4>
                <div className="grid grid-cols-2 gap-4 text-amber-100">
                  <div className="text-center">
                    <p className="font-semibold text-yellow-300">Combate Cuerpo a Cuerpo</p>
                    <p className="text-sm">Maestría en armas tradicionales</p>
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-yellow-300">Resistencia</p>
                    <p className="text-sm">Aguante superior en batalla</p>
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-yellow-300">Conocimiento Ancestral</p>
                    <p className="text-sm">Sabiduría de los antiguos</p>
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-yellow-300">Protección Divina</p>
                    <p className="text-sm">Bendición de los dioses</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lore Section */}
      <section id="lore" className="min-h-screen py-20 px-4 bg-linear-to-b  from-amber-950 to-amber-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-12 text-center text-yellow-400 flex items-center justify-center space-x-4">
            <BookOpen size={48} />
            <span>El Universo de La Dorada</span>
          </h2>

          <div className="bg-amber-800/40 backdrop-blur-sm p-10 rounded-2xl border-2 border-yellow-600/50 shadow-2xl mb-8">
            <h3 className="text-3xl font-bold mb-6 text-yellow-300">La Leyenda</h3>
            <p className="text-amber-100 leading-relaxed text-lg mb-4">
              Durante siglos, exploradores y conquistadores han buscado la mítica ciudad de oro conocida como El Dorado. Pero pocos saben que La Dorada no es simplemente una ciudad cubierta de oro, sino el corazón espiritual de una civilización ancestral que dominó artes místicas y tecnologías avanzadas para su época.
            </p>
            <p className="text-amber-100 leading-relaxed text-lg">
              El oro de La Dorada no era solo riqueza material, sino la manifestación física de la energía vital del mundo, canalizada y custodiada por los antiguos sacerdotes. Cuando la civilización cayó ante invasores extranjeros, los últimos guardianes ocultaron la ciudad y sus secretos, dejando solo fragmentos de mapas y profecías para aquellos dignos de encontrarla.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-linear-to-br from-amber-800/40 to-amber-900/40 backdrop-blur-sm p-8 rounded-2xl border-2 border-yellow-600/50">
              <h3 className="text-2xl font-bold mb-4 text-yellow-300">El Mundo</h3>
              <p className="text-amber-100 leading-relaxed">
                La historia se desarrolla en un vasto territorio inspirado en las selvas y montañas de Sudamérica durante el siglo XIX. Lugares exóticos, peligrosos y llenos de maravillas naturales y arquitectónicas esperan ser descubiertos.
              </p>
            </div>

            <div className="bg-linear-to-br from-amber-800/40 to-amber-900/40 backdrop-blur-sm p-8 rounded-2xl border-2 border-yellow-600/50">
              <h3 className="text-2xl font-bold mb-4 text-yellow-300">Los Conflictos</h3>
              <p className="text-amber-100 leading-relaxed">
                Diversos grupos compiten por el control de La Dorada: arqueólogos idealistas, cazatesoros sin moral, descendientes de los guardianes y potencias coloniales. Cada uno con sus propios motivos y métodos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="min-h-screen py-20 px-4 bg-linear-to-b  from-amber-900 to-amber-950 flex items-center">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8 text-yellow-400 flex items-center justify-center space-x-4">
            <Download size={48} />
            <span>Demo Jugable</span>
          </h2>

          <div className="bg-amber-800/40 backdrop-blur-sm p-12 rounded-3xl border-2 border-yellow-600/50 shadow-2xl">
            <p className="text-2xl text-amber-100 mb-8 leading-relaxed">
              Experimenta la aventura de primera mano. Juega la demo y descubre los primeros secretos de La Dorada.
            </p>

            <div className="space-y-6">
              <a
                href="https://play.unity.com/en/games/4be4501c-67e1-4380-8a6e-c70f3896b76f/el-dorado"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-linear-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-amber-950 font-bold py-5 px-12 rounded-full text-2xl shadow-2xl transform hover:scale-105 transition-all"
              >
                <Play className="inline mr-3" size={28} />
                Jugar Demo en Navegador
              </a>

              <div className="text-amber-300 text-sm">
                <p>También disponible para descarga:</p>
                <div className="flex justify-center space-x-6 mt-4">
                  <a href="#" className="hover:text-yellow-400 transition-colors underline">Windows</a>
                  <a href="#" className="hover:text-yellow-400 transition-colors underline">macOS</a>
                  <a href="#" className="hover:text-yellow-400 transition-colors underline">Linux</a>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-yellow-600/30">
              <p className="text-amber-200 text-lg mb-3">
                <strong className="text-yellow-400">Versión Demo:</strong> 0.5.0 Alpha
              </p>
              <p className="text-amber-300">
                Incluye el prólogo completo y el primer capítulo de la historia principal
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Credits Section */}
      <section id="creditos" className="min-h-screen py-20 px-4 bg-linear-to-b from-amber-950 to-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-12 text-center text-yellow-400">Créditos y Desarrollo</h2>

          <div className="bg-amber-800/40 backdrop-blur-sm p-10 rounded-2xl border-2 border-yellow-600/50 shadow-2xl mb-8">
            <h3 className="text-3xl font-bold mb-6 text-yellow-300 text-center">Equipo de Desarrollo</h3>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="text-xl font-bold text-yellow-400 mb-3">Dirección</h4>
                <ul className="text-amber-100 space-y-2">
                  <li>• Director del Proyecto: Kamel Lozano</li>
                  <li>• Director Creativo: Jesus Leyva</li>
                  <li>• Productor: Jesus Leyva</li>
                </ul>
              </div>

              <div>
                <h4 className="text-xl font-bold text-yellow-400 mb-3">Programación</h4>
                <ul className="text-amber-100 space-y-2">
                  <li>• Lead Programmer: Kamel Lozano</li>
                  <li>• Gameplay Programmer: Kamel Lozano</li>
                  <li>• UI Programmer: Kamel Lozano</li>
                </ul>
              </div>

              <div>
                <h4 className="text-xl font-bold text-yellow-400 mb-3">Arte y Diseño</h4>
                <ul className="text-amber-100 space-y-2">
                  <li>• Director de Arte: Kamel Lozano</li>
                  <li>• Artista Conceptual: Kamel Lozano</li>
                  <li>• Diseñador de Niveles: Jesus Leyva</li>
                </ul>
              </div>

              <div>
                <h4 className="text-xl font-bold text-yellow-400 mb-3">Narrativa y Audio</h4>
                <ul className="text-amber-100 space-y-2">
                  <li>• Guionista Principal: Jesus Leyva</li>
                  <li>• Compositor: Jesus Leyva</li>
                  <li>• Diseñador de Sonido: Kamel Lozano</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-linear-to-r from-amber-800/40 to-amber-900/40 backdrop-blur-sm p-10 rounded-2xl border-2 border-yellow-600/50">
            <h3 className="text-3xl font-bold mb-6 text-yellow-300 text-center">Proceso de Desarrollo</h3>

            <div className="space-y-6 text-amber-100 text-lg">
              <div>
                <h4 className="text-xl font-bold text-yellow-400 mb-2">Fase de Concepto (Meses 1-3)</h4>
                <p className="leading-relaxed">
                  Investigación histórica y cultural sobre las leyendas de El Dorado. Desarrollo del documento de diseño del juego, concept art inicial y prototipo de mecánicas básicas.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-bold text-yellow-400 mb-2">Pre-producción (Meses 4-6)</h4>
                <p className="leading-relaxed">
                  Definición de la arquitectura técnica, pipeline de arte, diseño de niveles principales y escritura del guion completo. Establecimiento del estilo visual definitivo.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-bold text-yellow-400 mb-2">Producción (Meses 7-18)</h4>
                <p className="leading-relaxed">
                  Desarrollo iterativo de todos los sistemas del juego, creación de assets, implementación de niveles, grabación de audio y composición musical. Testing continuo y ajuste de balance.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-bold text-yellow-400 mb-2">Estado Actual</h4>
                <p className="leading-relaxed">
                  La demo alpha se encuentra disponible con el prólogo y primer capítulo completamente jugables. Actualmente en fase de testing para recibir feedback de la comunidad antes del desarrollo completo.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-yellow-600/30 text-center">
              <p className="text-amber-200 text-lg mb-4">
                <strong className="text-yellow-400">Motor del Juego:</strong> Unity
              </p>
              <p className="text-amber-200 text-lg">
                <strong className="text-yellow-400">Tiempo de Desarrollo:</strong> 18 meses (En progreso)
              </p>
            </div>
          </div>

          <div className="mt-12 text-center text-amber-300">
            <p className="text-xl mb-4">Agradecimientos especiales a todos los que han apoyado este proyecto</p>
            <p className="text-lg">© 2024 La Dorada Game Studio. Todos los derechos reservados.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-8 px-4 border-t-2 border-yellow-600">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex justify-center space-x-8 mb-6">
            <a href="#" className="text-amber-300 hover:text-yellow-400 transition-colors">Twitter</a>
            <a href="#" className="text-amber-300 hover:text-yellow-400 transition-colors">Instagram</a>
            <a href="#" className="text-amber-300 hover:text-yellow-400 transition-colors">Discord</a>
            <a href="#" className="text-amber-300 hover:text-yellow-400 transition-colors">YouTube</a>
          </div>
          <p className="text-amber-400 text-sm">
            Contacto: info@ladoradagame.com
          </p>
        </div>
      </footer>
    </div>
  );
}
