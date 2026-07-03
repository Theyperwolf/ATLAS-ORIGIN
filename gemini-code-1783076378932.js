"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Anchor, 
  Sword, 
  Compass, 
  Users, 
  Flag, 
  Swords, 
  Map, 
  ChevronDown, 
  Discord, 
  X, 
  ExternalLink 
} from 'lucide-react';

// --- DONNÉES DU SITE ---
const factions = [
  {
    id: "chevaliers",
    name: "Les Chevaliers",
    icon: Shield,
    color: "from-blue-600/20 to-amber-500/10",
    borderColor: "group-hover:border-blue-500",
    glow: "shadow-blue-500/20",
    desc: "Les Chevaliers représentent l'honneur, la justice et la discipline. Ils construisent d'immenses royaumes fortifiés et défendent leurs terres avec courage.",
    objectives: ["Défendre le royaume", "Développer les villes", "Nouer des alliances", "Protéger les citoyens"],
    style: ["Défense", "Organisation", "Diplomatie"],
    criteria: ["Mature", "Respectueux", "Actif", "Esprit d'équipe"],
    img: "/images/chevaliers.jpg"
  },
  {
    id: "vikings",
    name: "Les Vikings",
    icon: Swords,
    color: "from-red-600/20 to-amber-500/10",
    borderColor: "group-hover:border-red-500",
    glow: "shadow-red-500/20",
    desc: "Les Vikings vivent pour l'exploration, les pillages et la gloire. Ils dominent les mers et frappent sans prévenir.",
    objectives: ["Piller", "Explorer", "Conquérir", "Devenir les plus puissants"],
    style: ["Offensif", "Raid", "Navigation"],
    criteria: ["Courageux", "Actif", "Combat", "Bon esprit"],
    img: "/images/vikings.jpg"
  },
  {
    id: "romains",
    name: "Les Romains",
    icon: Flag,
    color: "from-purple-600/20 to-amber-500/10",
    borderColor: "group-hover:border-purple-500",
    glow: "shadow-purple-500/20",
    desc: "Les Romains excellent dans l'organisation militaire et l'expansion territoriale. Leur empire repose sur une discipline exemplaire.",
    objectives: ["Étendre l'empire", "Construire des routes", "Contrôler les ressources", "Maintenir l'ordre"],
    style: ["Empire", "Stratégie", "Organisation"],
    criteria: ["Sérieux", "Discipline", "Travail d'équipe", "Présence régulière"],
    img: "/images/romains.jpg"
  },
  {
    id: "pirates",
    name: "Les Pirates",
    icon: Anchor,
    color: "from-emerald-600/20 to-amber-500/10",
    borderColor: "group-hover:border-emerald-500",
    glow: "shadow-emerald-500/20",
    desc: "Les Pirates vivent libres. Ils écument les mers à la recherche de richesses et n'obéissent à aucune loi.",
    objectives: ["Piller les navires", "Trouver des trésors", "Contrôler les océans", "Faire fortune"],
    style: ["Navigation", "Attaque surprise", "Commerce illégal"],
    criteria: ["Actif", "Audacieux", "Rusé", "Esprit d'aventure"],
    img: "/images/pirates.jpg"
  }
];

const steps = [
  { num: "01", title: "Rejoindre Discord", desc: "Connecte-toi à notre communauté et lie ton compte Minecraft." },
  { num: "02", title: "Lire le règlement", desc: "Prends connaissance des lois qui régissent Atlas Origin." },
  { num: "03", title: "Choisir une faction", desc: "Prête allégeance à l'un des 4 empires majeurs." },
  { num: "04", title: "Passer la candidature", desc: "Rédige ton histoire et valide ton entrée en RP." },
  { num: "05", title: "Commencer l'aventure", desc: "Entre sur le serveur et forge ton propre destin." }
];

const faqs = [
  { q: "Le serveur est-il gratuit ?", a: "Oui, Atlas Origin est entièrement gratuit d'accès. Des cosmétiques purement esthétiques sont disponibles pour soutenir le projet." },
  { q: "Comment rejoindre une faction ?", a: "Après avoir été accepté sur le Discord, vous pourrez postuler directement auprès des chefs de faction en jeu ou via les salons dédiés." },
  { q: "Puis-je changer de faction ?", a: "Le changement de faction est possible mais implique des mécaniques de trahison ou d'exil scénarisées en RP." },
  { q: "Y a-t-il des mods ?", a: "Le serveur utilise un pack de textures 3D et des plugins serveur avancés. Aucune installation de mod complexe n'est requise côté joueur !" },
  { q: "Le serveur est-il Bedrock ou Java ?", a: "Le serveur est basé sur Java Edition pour garantir une expérience de jeu et de modding optimale." }
];

const galleryImages = [
  "/images/gallery1.jpg", "/images/gallery2.jpg", "/images/gallery3.jpg",
  "/images/gallery4.jpg", "/images/gallery5.jpg", "/images/gallery6.jpg"
];

// --- COMPOSANTS AUXILIAIRES ---
function Counter({ value, label, icon: Icon }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800 p-6 rounded-xl text-center flex flex-col items-center group hover:border-amber-500/40 transition-all duration-300"
    >
      <div className="p-4 bg-amber-500/10 rounded-full text-amber-400 mb-4 group-hover:scale-110 transition-transform">
        <Icon size={28} />
      </div>
      <h3 className="text-4xl font-extrabold text-white tracking-tight mb-2">{value}</h3>
      <p className="text-zinc-400 uppercase text-xs tracking-widest font-semibold">{label}</p>
    </motion.div>
  );
}

// --- COMPOSANT PRINCIPAL ---
export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const [lightboxImg, setLightboxImg] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-black text-zinc-100 font-sans min-h-screen selection:bg-amber-500 selection:text-black overflow-x-hidden">
      
      {/* Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-blue-500 via-amber-500 to-blue-600 z-50 transition-all duration-100"
        style={{ width: `${scrollProgress * 100}%` }}
      />

      {/* NAVBAR */}
      <nav className={`fixed top-0 w-full z-40 transition-all duration-500 ${isScrolled ? 'bg-black/80 backdrop-blur-md border-b border-zinc-800/80 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <span className="text-xl font-black tracking-widest bg-gradient-to-r from-white via-amber-400 to-amber-600 bg-clip-text text-transparent uppercase">
            Atlas Origin
          </span>
          <div className="hidden md:flex space-x-8 text-sm uppercase tracking-wider font-medium text-zinc-400">
            <a href="#concept" className="hover:text-amber-400 transition-colors">Concept</a>
            <a href="#factions" className="hover:text-amber-400 transition-colors">Factions</a>
            <a href="#rejoindre" className="hover:text-amber-400 transition-colors">Rejoindre</a>
            <a href="#galerie" className="hover:text-amber-400 transition-colors">Galerie</a>
          </div>
          <a href="#rejoindre" className="bg-amber-500 hover:bg-amber-400 text-black px-5 py-2 rounded text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:shadow-[0_0_25px_rgba(245,158,11,0.5)]">
            Jouer maintenant
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative h-screen flex flex-col justify-center items-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center z-0 scale-105 transform motion-safe:animate-[pulse_8s_infinite]" style={{ backgroundImage: "linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.9)), url('/images/hero-bg.jpg')" }} />
        
        {/* Ambient Particle overlay simulation */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.8))]" />

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative z-10 max-w-4xl"
        >
          <span className="text-amber-500 uppercase tracking-[0.4em] text-xs font-bold mb-4 block">Serveur Minecraft Roleplay Épique</span>
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-white mb-6 uppercase drop-shadow-[0_10px_10px_rgba(0,0,0,0.8)]">
            Atlas <span className="bg-gradient-to-b from-amber-300 to-amber-600 bg-clip-text text-transparent">Origin</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 font-light tracking-wide max-w-2xl mx-auto mb-10 italic">
            "Choisis ton destin. Forge ton empire."
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a href="https://discord.gg" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold uppercase tracking-widest text-xs px-8 py-4 rounded-lg transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)]">
              Rejoindre le Discord
            </a>
            <a href="#factions" className="w-full sm:w-auto bg-zinc-900/80 hover:bg-zinc-800 text-amber-400 border border-amber-500/30 hover:border-amber-500 font-bold uppercase tracking-widest text-xs px-8 py-4 rounded-lg backdrop-blur-sm transition-all">
              Découvrir les factions
            </a>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 font-semibold">Scroll</span>
          <motion.div 
            animate={{ y: [0, 8, 0] }} 
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-5 h-8 border-2 border-zinc-700 rounded-full flex justify-center p-1"
          >
            <div className="w-1 h-2 bg-amber-500 rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* CONCEPT SECTION */}
      <section id="concept" className="py-24 px-6 relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-amber-500 text-xs font-bold tracking-widest uppercase block mb-2">// Le Concept</span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white uppercase mb-6">Une Histoire Écrite par les Joueurs</h2>
            <p className="text-zinc-400 leading-relaxed text-lg mb-6">
              Atlas Origin est un serveur Minecraft RP immersif où quatre puissantes factions s'affrontent pour la domination du monde. Ici, pas de scripts pré-écrits : chaque décision, alliance ou trahison influence l'histoire de la carte de manière permanente.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {["Diplomatie", "Commerce", "Conquêtes", "Batailles", "Politique", "Trahisons"].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 p-4 rounded-lg text-center font-bold tracking-wider uppercase text-xs text-zinc-300 hover:border-amber-500/50 transition-colors"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FACTIONS SECTION */}
      <section id="factions" className="py-24 px-6 bg-zinc-950 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-white mb-4">Les 4 Grandes Factions</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-sm md:text-base">Prête serment et défends les couleurs de ton empire au péril de ta vie.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {factions.map((fac) => {
              const IconComponent = fac.icon;
              return (
                <motion.div
                  key={fac.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`group relative rounded-2xl overflow-hidden border border-zinc-800 bg-gradient-to-b ${fac.color} backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-zinc-600 shadow-xl ${fac.glow}`}
                >
                  {/* Image d'illustration de fond de carte */}
                  <div className="h-44 bg-zinc-900 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent z-10" />
                    <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700 opacity-60" style={{ backgroundImage: `url(${fac.img})` }} />
                    <div className="absolute bottom-4 left-4 z-20 flex items-center gap-3">
                      <div className="p-2 bg-black/60 rounded-lg text-amber-400 border border-zinc-700">
                        <IconComponent size={22} />
                      </div>
                      <h3 className="text-xl font-black uppercase text-white tracking-wide">{fac.name}</h3>
                    </div>
                  </div>

                  {/* Contenu carte */}
                  <div className="p-5 space-y-4 text-xs">
                    <p className="text-zinc-400 leading-relaxed text-xs">{fac.desc}</p>
                    
                    <div>
                      <h4 className="text-amber-400 uppercase font-bold tracking-wider mb-1">Objectifs :</h4>
                      <ul className="list-disc list-inside text-zinc-400 space-y-0.5">
                        {fac.objectives.map(o => <li key={o}>{o}</li>)}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {fac.style.map(s => <span key={s} className="bg-zinc-900 px-2 py-0.5 rounded text-[10px] text-zinc-300 font-medium border border-zinc-800">{s}</span>)}
                    </div>

                    <div className="pt-2 border-t border-zinc-800/60">
                      <span className="text-[10px] text-zinc-500 uppercase block mb-1">Recrutement :</span>
                      <div className="flex flex-wrap gap-1 text-[10px] text-zinc-400">
                        {fac.criteria.join(' • ')}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TIMELINE COMMENT REJOINDRE */}
      <section id="rejoindre" className="py-24 px-6 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black uppercase tracking-tight text-white mb-4">Rejoindre l'Aventure</h2>
          <p className="text-zinc-400">Suis ces étapes simples pour commencer à forger ton empire.</p>
        </div>

        <div className="relative border-l border-zinc-800 ml-4 md:ml-32 space-y-12">
          {steps.map((step, idx) => (
            <motion.div 
              key={step.num}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative pl-8 group"
            >
              <div className="absolute -left-[17px] top-0 bg-black border-2 border-amber-500 w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-amber-400 group-hover:bg-amber-500 group-hover:text-black transition-colors">
                {step.num}
              </div>
              <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-wide">{step.title}</h3>
              <p className="text-zinc-400 text-sm max-w-xl">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* GALERIE MASONRY */}
      <section id="galerie" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black uppercase tracking-tight text-white mb-4">Captures d'Écran</h2>
            <p className="text-zinc-400">Un aperçu de la beauté de notre monde persistant.</p>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {galleryImages.map((src, index) => (
              <motion.div 
                key={index} 
                whileHover={{ scale: 1.02 }}
                className="break-inside-avoid bg-zinc-900 rounded-xl overflow-hidden cursor-pointer border border-zinc-800"
                onClick={() => setLightboxImg(src)}
              >
                <img src={src} alt="Minecraft RP" className="w-full h-auto object-cover opacity-80 hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHTBOX DE LA GALERIE */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-md"
            onClick={() => setLightboxImg(null)}
          >
            <button className="absolute top-6 right-6 text-white hover:text-amber-400">
              <X size={32} />
            </button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={lightboxImg} 
              alt="Agrandissement" 
              className="max-w-full max-h-[90vh] rounded-lg shadow-2xl border border-zinc-800" 
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* STATISTIQUES */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <Counter value="500+" label="Joueurs Actifs" icon={Users} />
          <Counter value="4" label="Factions Royales" icon={Flag} />
          <Counter value="42" label="Guerres Déclarées" icon={Swords} />
          <Counter value="120+" label="Territoires Revendiqués" icon={Map} />
        </div>
      </section>

      {/* FAQ ACCORDÉON */}
      <section className="py-24 px-6 max-w-3xl mx-auto">
        <h2 className="text-4xl font-black text-center uppercase tracking-tight text-white mb-12">Foire Aux Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-zinc-800 bg-zinc-900/30 rounded-xl overflow-hidden">
              <button 
                className="w-full flex justify-between items-center p-5 text-left font-semibold text-white hover:bg-zinc-900/50 transition-colors"
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
              >
                <span>{faq.q}</span>
                <ChevronDown className={`transform transition-transform ${activeFaq === idx ? 'rotate-180 text-amber-400' : 'text-zinc-500'}`} />
              </button>
              <AnimatePresence>
                {activeFaq === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden bg-zinc-900/10"
                  >
                    <p className="p-5 text-sm text-zinc-400 border-t border-zinc-900/60 leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-12 px-6 text-center text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-left">
            <span className="text-lg font-black tracking-widest text-white uppercase block mb-1">Atlas Origin</span>
            <p>© 2026 Atlas Origin. Non affilié à Mojang Studios AB.</p>
          </div>
          <div className="flex gap-6 items-center">
            <a href="https://discord.gg" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
              Discord <ExternalLink size={12} />
            </a>
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-white transition-colors">Boutique</a>
          </div>
        </div>
      </footer>

    </div>
  );
}