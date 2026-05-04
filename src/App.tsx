/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  ShieldCheck, 
  Zap, 
  Sun, 
  EyeOff, 
  Home, 
  Briefcase, 
  ShoppingBag, 
  Stethoscope,
  ChevronRight,
  Menu,
  X,
  Instagram,
  Facebook,
  Linkedin,
  Phone,
  Mail,
  Send
} from 'lucide-react';

// --- Components ---

const IntroSplash = () => (
  <motion.div 
    initial={{ opacity: 1 }}
    exit={{ 
      opacity: 0,
      scale: 1.1,
      filter: "blur(20px)"
    }}
    transition={{ duration: 1.2, ease: [0.7, 0, 0.3, 1] }}
    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
  >
    <div className="text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="mb-4"
      >
        <span className="text-[10px] md:text-xs tracking-[0.8em] text-slate-300 font-bold uppercase block ml-[0.8em]">
          Bienvenido a
        </span>
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, letterSpacing: "1em" }}
        animate={{ opacity: 1, letterSpacing: "0.4em" }}
        transition={{ delay: 0.3, duration: 2, ease: "easeOut" }}
        className="text-5xl md:text-8xl font-thin text-slate-900 uppercase ml-[0.4em]"
      >
        Advantage
      </motion.h1>
      
      <motion.div 
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1, duration: 1.5, ease: "easeInOut" }}
        className="h-[1px] w-24 bg-slate-200 mx-auto mt-8 mb-8"
      />
      
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="text-[9px] md:text-[11px] tracking-[0.6em] text-slate-900 font-light uppercase ml-[0.6em]"
      >
        Tecnología en Cristales Inteligentes
      </motion.p>
    </div>
    
    {/* Decorative background element for the splash */}
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.03 }}
      transition={{ delay: 0.5, duration: 2 }}
      className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden"
    >
      <div className="w-[150%] h-[150%] border-[1px] border-slate-900 rounded-full animate-pulse" />
    </motion.div>
  </motion.div>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${isScrolled ? 'bg-white/90 backdrop-blur-md py-4 border-slate-100 shadow-sm' : 'bg-transparent py-8 border-transparent'}`}>
      <div className="max-w-7xl mx-auto px-12 flex justify-between items-center">
        <div className="flex flex-col">
          <span className={`text-2xl font-light tracking-[0.3em] uppercase transition-colors duration-500 ${isScrolled || mobileMenuOpen ? 'text-slate-800' : 'text-white'}`}>Advantage</span>
          <span className={`text-[10px] tracking-[0.4em] uppercase font-light mt-1 transition-colors duration-500 ${isScrolled || mobileMenuOpen ? 'text-slate-400' : 'text-white/50'}`}>PDLC SOLUTIONS</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-12">
          {['Inicio', 'Bondades', 'Aplicaciones', 'Contacto'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className={`text-[11px] tracking-[0.2em] uppercase font-medium border-b border-transparent hover:border-current pb-1 transition-all ${isScrolled ? 'text-slate-500 hover:text-slate-900' : 'text-white/80 hover:text-white'}`}
            >
              {item}
            </a>
          ))}
          <button className={`px-8 py-3 text-[10px] tracking-[0.2em] font-bold uppercase transition-all duration-300 shadow-lg ${isScrolled ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-slate-200' : 'bg-white text-slate-900 hover:bg-slate-100'}`}>
            Cotizar Proyecto
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={`md:hidden p-2 transition-colors ${isScrolled || mobileMenuOpen ? 'text-slate-900' : 'text-white'}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col p-12 space-y-8">
              {['Inicio', 'Bondades', 'Aplicaciones', 'Contacto'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg tracking-widest uppercase font-extralight text-slate-800"
                >
                  {item}
                </a>
              ))}
              <button className="w-full py-4 bg-slate-900 text-white text-xs tracking-[0.5em] font-bold uppercase">
                Cotizar
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const InteractiveHero = () => {
  const [isOpaque, setIsOpaque] = useState(false);
  
  return (
    <section id="inicio" className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-slate-900">
      {/* Background with PDLC effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2000')",
        }}
      />
      
      {/* Permanent Dark Overlay for readability */}
      <div className="absolute inset-0 bg-black/20 z-0" />
      
      {/* PDLC Layer */}
      <motion.div 
        animate={{ 
          backgroundColor: isOpaque ? "rgba(255, 255, 255, 0.5)" : "rgba(255, 255, 255, 0)",
          backdropFilter: isOpaque ? "blur(20px)" : "blur(0px)"
        }}
        transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
        className="absolute inset-0"
      />

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl pt-20">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
        >
          <div className="mb-6 flex justify-center">
            <div className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm transition-colors duration-1000 ${isOpaque ? 'bg-slate-900/10 text-slate-800' : 'bg-white/80 text-slate-900 backdrop-blur'}`}>
              Estado: {isOpaque ? 'Privado (OFF)' : 'Transparente (ON)'}
            </div>
          </div>
          <h2 className={`text-6xl md:text-8xl font-extralight tracking-tight leading-tight transition-colors duration-1000 ${isOpaque ? 'text-slate-800' : 'text-white'}`}>
            Privacidad Instantánea. <br />
            <span className="font-medium italic">Control Absoluto.</span>
          </h2>
          <p className={`mt-8 text-base md:text-lg tracking-wide font-light max-w-2xl mx-auto leading-relaxed transition-colors duration-1000 ${isOpaque ? 'text-slate-500' : 'text-white/90'}`}>
            Transforme sus espacios con tecnología de cristal inteligente de alta gama. Láminas PDLC para hogares y oficinas que requieren máxima versatilidad.
          </p>
        </motion.div>

        {/* Switch UI */}
        <div className="mt-16 flex flex-col items-center">
          <div className={`p-12 bg-white/10 backdrop-blur-2xl border border-white/20 transition-all duration-1000 ${isOpaque ? 'shadow-2xl shadow-slate-200/50' : ''}`}>
            <p className={`mb-6 text-[11px] tracking-[0.4em] uppercase font-bold transition-colors duration-1000 ${isOpaque ? 'text-slate-400' : 'text-white/60'}`}>
              {isOpaque ? 'Activar Transparencia' : 'Activar Privacidad'}
            </p>
            
            <button 
              onClick={() => setIsOpaque(!isOpaque)}
              className={`relative w-28 h-14 rounded-none border-2 p-1 transition-all duration-500 overflow-hidden ${isOpaque ? 'border-slate-800 bg-slate-50' : 'border-white bg-transparent'}`}
            >
              <motion.div 
                animate={{ x: isOpaque ? 52 : 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`w-10 h-10 shadow-xl ${isOpaque ? 'bg-slate-900' : 'bg-white'}`} 
              />
            </button>
          </div>
          
          <p className={`mt-8 text-[11px] font-bold tracking-[0.2em] uppercase transition-colors duration-1000 ${isOpaque ? 'text-slate-400' : 'text-white/50'}`}>
            Instalación certificada en 48hs
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <span className="text-[9px] uppercase tracking-[0.4em] text-white/40 font-bold">Descubrir</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
};

const Benefits = () => {
  const benefits = [
    {
      icon: <EyeOff className="w-5 h-5" />,
      title: "Hogares",
      desc: "Baños, balcones y fachadas con privacidad selectiva instantánea."
    },
    {
      icon: <Sun className="w-5 h-5" />,
      title: "Oficinas",
      desc: "Salas de juntas que se vuelven privadas con un solo clic."
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Comercial",
      desc: "Proyecciones dinámicas y vitrinas inteligentes de alto impacto."
    },
    {
      icon: <ShieldCheck className="w-5 h-5" />,
      title: "Sanidad",
      desc: "Higiene y control visual absoluto en clínicas y laboratorios."
    }
  ];

  return (
    <section id="bondades" className="py-32 bg-gradient-to-b from-white via-slate-50/50 to-white text-slate-800">
      <div className="max-w-7xl mx-auto px-12">
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-[11px] tracking-[0.4em] text-slate-400 uppercase font-bold">Tecnología</span>
            <h2 className="text-5xl font-extralight mt-4 tracking-tight leading-tight">Privacidad Inteligente. <br/><span className="font-medium text-slate-900">Aplicaciones Reales.</span></h2>
          </div>
          <p className="text-slate-500 font-light text-lg max-w-sm leading-relaxed border-l-2 border-slate-100 pl-8">
            Nuestras láminas PDLC de grado industrial están diseñadas para durar, ofreciendo versatilidad estética y funcional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {benefits.map((b, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 border-l-2 border-slate-100 hover:border-slate-900 transition-colors group"
            >
              <div className="text-slate-300 group-hover:text-slate-900 transition-colors mb-6">
                {b.icon}
              </div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 group-hover:text-slate-900 mb-3 transition-colors">{b.title}</h3>
              <p className="text-sm text-slate-600 font-light leading-relaxed">
                {b.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 border-t border-slate-100 pt-16 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex items-center gap-12">
            <div className="flex flex-col">
              <span className="text-3xl font-medium text-slate-900">99%</span>
              <span className="text-[10px] tracking-widest text-slate-400 uppercase font-bold">Filtro UV</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-medium text-slate-900">&lt;0.1s</span>
              <span className="text-[10px] tracking-widest text-slate-400 uppercase font-bold">Respuesta</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-medium text-slate-900">10y</span>
              <span className="text-[10px] tracking-widest text-slate-400 uppercase font-bold">Garantía</span>
            </div>
          </div>
          <button className="bg-slate-900 text-white px-10 py-5 text-[11px] tracking-[0.3em] font-bold uppercase hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
            Descargar Ficha Técnica
          </button>
        </div>
      </div>
    </section>
  );
};

const Applications = () => {
  const apps = [
    {
      title: "Oficinas & Corporativo",
      category: "Espacios de Trabajo",
      img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000",
      description: "Salas de juntas que se vuelven privadas al instante para presentaciones ejecutivas."
    },
    {
      title: "Residencial de Lujo",
      category: "Hogar Confort",
      img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1000",
      description: "Sustituya cortinas tradicionales en dormitorios y suites por elegancia tecnológica."
    },
    {
      title: "Retail & Showrooms",
      category: "Experiencia Cliente",
      img: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=80&w=1000",
      description: "Cree vitrinas inteligentes y efectos de revelación de productos de alto impacto."
    },
    {
      title: "Sector Salud",
      category: "Seguridad Sanitaria",
      img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1000",
      description: "Higiene y control visual en clínicas, quirófanos y laboratorios de alta precisión."
    }
  ];

  return (
    <section id="aplicaciones" className="py-32 bg-brand-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-12">
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-xl">
            <span className="text-[11px] tracking-[0.4em] text-slate-400 uppercase font-bold">Vitrina</span>
            <h2 className="text-4xl md:text-5xl font-extralight mt-4 text-slate-900 leading-tight">Soluciones para <br/><span className="font-medium">cada entorno.</span></h2>
          </div>
          <button className="text-slate-400 hover:text-slate-900 flex items-center gap-3 group transition-colors">
            <span className="text-[10px] tracking-widest uppercase font-bold">Ver Galería Completa</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {apps.map((app, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white group cursor-pointer border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={app.img} 
                  alt={app.title} 
                  className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
              </div>
              <div className="p-8">
                <span className="text-[9px] tracking-widest text-slate-400 uppercase font-bold mb-2 block">{app.category}</span>
                <h3 className="text-xl font-medium text-slate-900 mb-3">{app.title}</h3>
                <p className="text-sm text-slate-500 font-light leading-relaxed">
                  {app.description}
                </p>
                <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-[10px] font-bold text-slate-900 uppercase tracking-widest">Saber más</span>
                  <ChevronRight size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contacto" className="py-32 bg-white text-slate-900 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-12 grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
        <div>
          <span className="text-[11px] tracking-[0.4em] text-slate-400 uppercase font-bold">Proyectos</span>
          <h2 className="text-5xl md:text-6xl font-extralight mt-6 tracking-tight leading-[1.1]">¿Listo para <br/><span className="font-medium text-slate-900">empezar?</span></h2>
          <p className="text-slate-500 mt-10 font-light text-xl max-w-md leading-relaxed">
            Déjenos sus datos y un especialista técnico le asesorará en el desarrollo de su proyecto arquitectónico.
          </p>
          
          <div className="mt-16 space-y-8">
            <div className="flex items-center space-x-6">
              <div className="w-12 h-12 border border-slate-100 flex items-center justify-center bg-slate-50">
                <Phone size={18} className="text-slate-400" />
              </div>
              <div>
                <p className="text-[10px] tracking-widest text-slate-400 uppercase font-bold mb-1">Central de Atención</p>
                <span className="text-lg font-light text-slate-700">+34 900 123 456</span>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="w-12 h-12 border border-slate-100 flex items-center justify-center bg-slate-50">
                <Mail size={18} className="text-slate-400" />
              </div>
              <div>
                <p className="text-[10px] tracking-widest text-slate-400 uppercase font-bold mb-1">Email Técnico</p>
                <span className="text-lg font-light text-slate-700">proyectos@advantage-pdlc.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-slate-50 -z-10 transform translate-x-4 translate-y-4" />
          <div className="bg-white p-12 shadow-2xl border border-slate-100">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Nombre Completo</label>
                    <input required type="text" placeholder="Ej: Juan Pérez" className="w-full bg-slate-50/50 border border-slate-200 p-4 text-sm font-light focus:bg-white focus:border-slate-900 transition-all outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Email de Contacto</label>
                    <input required type="email" placeholder="email@empresa.com" className="w-full bg-slate-50/50 border border-slate-200 p-4 text-sm font-light focus:bg-white focus:border-slate-900 transition-all outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Tipo de Aplicación</label>
                    <select className="w-full bg-slate-50/50 border border-slate-200 p-4 text-sm font-light focus:bg-white focus:border-slate-900 transition-all outline-none appearance-none cursor-pointer">
                      <option>Residencial</option>
                      <option>Corporativo</option>
                      <option>Industrial / Sanitario</option>
                      <option>Retail</option>
                    </select>
                  </div>
                  <div className="space-y-2 pt-4">
                    <button type="submit" className="w-full py-5 bg-slate-900 text-white text-[11px] font-bold tracking-[0.4em] uppercase hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 flex items-center justify-center space-x-4">
                      <span>Enviar Solicitud</span>
                      <Send size={14} />
                    </button>
                    <p className="text-center text-[10px] text-slate-400 mt-4 tracking-widest">Respuesta en menos de 24 horas laborables</p>
                  </div>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-slate-900 text-white rounded-none flex items-center justify-center mx-auto mb-8 shadow-xl">
                    <ShieldCheck size={32} />
                  </div>
                  <h3 className="text-3xl font-light text-slate-900 mb-4">Solicitud Recibida</h3>
                  <p className="text-slate-500 font-light max-w-xs mx-auto">Su petición ha sido asignada a un especialista técnico certificado.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-12 text-[10px] uppercase tracking-[0.3em] font-bold text-slate-400 hover:text-slate-900 transition-colors border-b border-transparent hover:border-slate-900 pb-1"
                  >
                    Nueva consulta
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-20 bg-white border-t border-slate-100 text-slate-400">
    <div className="max-w-7xl mx-auto px-12 flex flex-col md:flex-row justify-between items-center gap-12">
      <div className="flex flex-col items-center md:items-start text-center md:text-left">
        <span className="text-2xl font-light tracking-[0.3em] text-slate-800 uppercase">Advantage</span>
        <span className="text-[9px] tracking-[0.3em] font-bold text-slate-400 mt-1 uppercase">Advanced PDLC Solutions</span>
        <p className="mt-6 text-[11px] max-w-xs font-light leading-relaxed">
          Suministro e instalación certificada de láminas inteligentes para arquitectura y diseño de interiores. Proyectos llave en mano.
        </p>
      </div>

      <div className="flex space-x-10 items-center">
        <div className="flex flex-col items-end">
          <span className="text-[9px] tracking-widest uppercase font-bold text-slate-300 mb-2">Sedes</span>
          <span className="text-[11px] font-light text-slate-600">Barcelona • Madrid • Valencia</span>
        </div>
        <div className="w-px h-10 bg-slate-100" />
        <div className="flex space-x-6">
          <Instagram size={18} className="hover:text-slate-900 transition-colors cursor-pointer" />
          <Facebook size={18} className="hover:text-slate-900 transition-colors cursor-pointer" />
          <Linkedin size={18} className="hover:text-slate-900 transition-colors cursor-pointer" />
        </div>
      </div>

      <p className="text-[10px] tracking-[0.2em] font-bold uppercase text-slate-300">
        © 2024 Advantage PDLC. Professional Excellence.
      </p>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 1500); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative font-sans text-slate-900 bg-white selection:bg-slate-900 selection:text-white overflow-x-hidden">
      <AnimatePresence>
        {showIntro && <IntroSplash />}
      </AnimatePresence>

      {!showIntro && (
        <>
          <Navbar />
          <main>
            <InteractiveHero />
            <Benefits />
            <Applications />
            
            {/* Tech Showcase Intro */}
            <section className="py-32 bg-slate-50 text-slate-900 text-center px-12 border-y border-slate-100">
              <div className="max-w-4xl mx-auto">
                <span className="text-[11px] tracking-[0.5em] text-slate-400 uppercase font-bold mb-6 block">Versatilidad Estética</span>
                <h2 className="text-4xl md:text-6xl font-extralight tracking-tight mb-10 leading-tight">
                  Un solo film, <br/><span className="italic font-medium text-slate-800">infinitas posibilidades arquitectónicas.</span>
                </h2>
                <p className="text-lg md:text-xl font-light text-slate-500 leading-relaxed mb-16 max-w-2xl mx-auto">
                  Nuestra tecnología se adapta a vidrios existentes o nuevas instalaciones, eliminando la necesidad de cortinas tradicionales y maximizando la luz natural.
                </p>
                <div className="h-[2px] w-16 bg-slate-200 mx-auto" />
              </div>
            </section>

            <ContactForm />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}
