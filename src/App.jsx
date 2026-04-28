import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Trees, 
  MapPin, 
  Calendar, 
  Wind, 
  Camera, 
  Info, 
  Leaf, 
  BookOpen, 
  Mail, 
  Compass, 
  Heart, 
  ChevronRight, 
  Star, 
  Menu, 
  X, 
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sun,
  Moon
} from 'lucide-react';

// --- CONFIG & DATA ---

const COLORS = {
  primary: '#2E8B57', // Sea Green
  secondary: '#88C9A1', // Soft Mint
  accent: '#F4A261', // Sunset Orange
  background: '#F1FAF4', // Off White
  dark: '#1B4332', // Deep Forest
};

const DESTINATIONS = [
  { id: 1, title: "Emerald Valley", type: "Adventure", price: 1200, rating: 4.9, img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800", desc: "A hidden gem in the heart of the Alps." },
  { id: 2, title: "Mist Peaks", type: "Adventure", price: 1500, rating: 4.8, img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800", desc: "Climb above the clouds in the majestic Mist Peaks." },
  { id: 3, title: "Azure Bay", type: "Relaxation", price: 900, rating: 4.7, img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800", desc: "Crystal clear waters and white sandy beaches." },
  { id: 4, title: "Serene Lake", type: "Relaxation", price: 800, rating: 4.6, img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800", desc: "Quiet morning reflections on the water." },
  { id: 5, title: "Amazonia Wild", type: "Wildlife", price: 2200, rating: 4.9, img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800", desc: "Encounter the rare species of the deep jungle." },
  { id: 6, title: "Desert Mirage", type: "Adventure", price: 1100, rating: 4.5, img: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&q=80&w=800", desc: "Golden dunes and starlit nights." }
];

// --- SHARED COMPONENTS ---

const SectionTitle = ({ children, subtitle }) => (
  <div className="mb-12 text-center">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="text-4xl md:text-5xl font-serif text-dark font-bold mb-4"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-primary font-medium tracking-widest uppercase text-sm"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: 60 }}
      className="h-1 bg-accent mx-auto mt-4 rounded-full"
    />
  </div>
);

const Button = ({ children, variant = 'primary', className = '', onClick }) => {
  const baseStyles = "px-8 py-3 rounded-full font-bold transition-all duration-300 transform active:scale-95 flex items-center gap-2 justify-center";
  const variants = {
    primary: "bg-[#2E8B57] text-white hover:bg-[#1B4332] shadow-lg hover:shadow-[#2E8B57]/30",
    secondary: "bg-[#F4A261] text-white hover:bg-[#E76F51] shadow-lg",
    outline: "border-2 border-[#2E8B57] text-[#2E8B57] hover:bg-[#2E8B57] hover:text-white"
  };
  return (
    <button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

// --- PAGE COMPONENTS ---

const HomePage = ({ navigate }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover brightness-75 scale-110"
            alt="Nature Background"
          />
        </motion.div>
        <div className="relative z-10 text-center text-white px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <Leaf className="w-16 h-16 mx-auto mb-6 text-secondary animate-pulse" />
            <h1 className="text-6xl md:text-8xl font-serif font-bold mb-6 drop-shadow-2xl">
              Explore the <br/> <span className="text-secondary italic">Beauty</span> of Nature
            </h1>
            <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto font-light opacity-90">
              Journey into the wild heart of the world with sustainable travel experiences designed for the soul.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Button onClick={() => navigate('destinations')}>Start Exploring</Button>
              <Button variant="outline" className="!text-white !border-white hover:!bg-white hover:!text-dark" onClick={() => navigate('about')}>Our Mission</Button>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white animate-bounce">
          <ChevronDown className="w-10 h-10" />
        </div>
      </section>

      {/* Quick Features */}
      <section className="py-24 bg-white px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: Trees, title: "Eco-Conscious", desc: "Every booking contributes directly to forest conservation." },
            { icon: Wind, title: "Pure Adventure", desc: "Expert-led expeditions off the beaten path." },
            { icon: Compass, title: "Tailored Trips", desc: "Customized itineraries to match your spirit." }
          ].map((feat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="text-center group p-8 rounded-3xl hover:bg-background transition-colors"
            >
              <div className="w-20 h-20 bg-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <feat.icon className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-3 text-dark">{feat.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

const DestinationsPage = ({ addToWishlist, wishlist }) => {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? DESTINATIONS : DESTINATIONS.filter(d => d.type === filter);

  return (
    <div className="pt-32 pb-24 px-4 bg-background min-h-screen">
      <SectionTitle subtitle="Curated Collections">Where Will You Go?</SectionTitle>
      
      <div className="flex flex-wrap justify-center gap-4 mb-16">
        {['All', 'Adventure', 'Relaxation', 'Wildlife'].map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-full transition-all ${filter === f ? 'bg-primary text-white shadow-lg' : 'bg-white text-dark hover:bg-secondary/20'}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filtered.map(dest => (
            <motion.div
              layout
              key={dest.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-[2rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all group relative"
            >
              <div className="relative h-72 overflow-hidden">
                <img src={dest.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={dest.title} />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1 rounded-full text-xs font-bold text-primary flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" /> {dest.rating}
                </div>
                <button 
                  onClick={() => addToWishlist(dest)}
                  className={`absolute top-4 right-4 p-3 rounded-full transition-all ${wishlist.some(i => i.id === dest.id) ? 'bg-accent text-white' : 'bg-white/80 text-dark hover:bg-white'}`}
                >
                  <Heart className={`w-5 h-5 ${wishlist.some(i => i.id === dest.id) ? 'fill-current' : ''}`} />
                </button>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-2xl font-serif font-bold text-dark">{dest.title}</h3>
                  <span className="text-primary font-bold text-lg">${dest.price}</span>
                </div>
                <p className="text-gray-500 text-sm mb-6 line-clamp-2">{dest.desc}</p>
                <Button className="w-full" variant="outline">
                  View Details <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

const BookingPage = () => {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({ destination: '', date: '', guests: 1, email: '' });

  const nextStep = () => setStep(s => Math.min(s + 1, 3));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  return (
    <div className="pt-32 pb-24 px-4 bg-background min-h-screen flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl w-full max-w-2xl"
      >
        <div className="flex justify-between mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 z-0" />
          <motion.div 
            className="absolute top-1/2 left-0 h-1 bg-primary -translate-y-1/2 z-0 transition-all duration-500"
            style={{ width: `${(step - 1) * 50}%` }}
          />
          {[1, 2, 3].map(i => (
            <div key={i} className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${step >= i ? 'bg-primary text-white' : 'bg-gray-200 text-gray-400'}`}>
              {step > i ? <CheckCircle2 className="w-6 h-6" /> : i}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="text-3xl font-serif font-bold mb-6">Choose Your Escape</h2>
              <div className="space-y-4">
                {DESTINATIONS.map(d => (
                  <div 
                    key={d.id}
                    onClick={() => setBookingData({...bookingData, destination: d.title})}
                    className={`p-4 border-2 rounded-2xl cursor-pointer transition-all ${bookingData.destination === d.title ? 'border-primary bg-primary/5' : 'border-gray-100 hover:border-secondary'}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold">{d.title}</span>
                      <span className="text-sm text-gray-500">{d.type}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="text-3xl font-serif font-bold mb-6">When are we going?</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold mb-2">Select Date</label>
                  <input type="date" className="w-full p-4 bg-background rounded-xl border-none focus:ring-2 focus:ring-primary outline-none" onChange={(e) => setBookingData({...bookingData, date: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Number of Travelers</label>
                  <input type="number" min="1" max="10" className="w-full p-4 bg-background rounded-xl border-none focus:ring-2 focus:ring-primary outline-none" value={bookingData.guests} onChange={(e) => setBookingData({...bookingData, guests: e.target.value})} />
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="text-center">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-12 h-12 text-primary" />
              </div>
              <h2 className="text-3xl font-serif font-bold mb-4">Almost Ready!</h2>
              <p className="text-gray-600 mb-8">Confirm your booking for <span className="font-bold text-dark">{bookingData.destination}</span> on <span className="font-bold text-dark">{bookingData.date || 'TBD'}</span> for <span className="font-bold text-dark">{bookingData.guests} guests</span>.</p>
              <input type="email" placeholder="Enter your email for confirmation" className="w-full p-4 bg-background rounded-xl border-none mb-4 outline-none" />
              <Button className="w-full">Confirm Booking</Button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-12 flex justify-between">
          {step > 1 && step < 3 && <Button variant="outline" onClick={prevStep}>Back</Button>}
          {step < 3 && (
            <Button className="ml-auto" onClick={nextStep} disabled={step === 1 && !bookingData.destination}>
              {step === 2 ? 'Review' : 'Continue'}
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

const GalleryPage = () => {
  const images = [
    "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1433086566608-5732f1ea4e0d?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&q=80&w=800"
  ];

  return (
    <div className="pt-32 pb-24 px-4 bg-white min-h-screen">
      <SectionTitle subtitle="Visual Journeys">Nature Captured</SectionTitle>
      <div className="max-w-7xl mx-auto columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {images.map((img, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-3xl overflow-hidden group relative cursor-pointer"
          >
            <img src={img} alt={`Gallery ${i}`} className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Camera className="text-white w-10 h-10" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const SustainabilityPage = () => {
  const goals = [
    { label: "Carbon Offset", value: 85, color: "#2E8B57" },
    { label: "Wildlife Conservation", value: 92, color: "#F4A261" },
    { label: "Local Communities Supported", value: 78, color: "#88C9A1" }
  ];

  return (
    <div className="pt-32 pb-24 px-4 bg-[#1B4332] text-white min-h-screen">
      <div className="max-w-4xl mx-auto text-center mb-20">
        <SectionTitle subtitle="Our Responsibility"><span className="text-white">Earth First</span></SectionTitle>
        <p className="text-xl text-secondary opacity-80 mt-[-2rem]">We believe travel should give back more than it takes.</p>
      </div>
      
      <div className="max-w-3xl mx-auto space-y-12">
        {goals.map((goal, i) => (
          <div key={i}>
            <div className="flex justify-between mb-4 font-bold">
              <span>{goal.label}</span>
              <span>{goal.value}%</span>
            </div>
            <div className="h-4 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: `${goal.value}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{ backgroundColor: goal.color }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-24 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: Leaf, title: "Plastic Free", desc: "100% reusable gear provided on all tours." },
          { icon: ShieldCheck, title: "Protected Lands", desc: "A portion of every ticket goes to national park preservation." },
          { icon: Sun, title: "Renewable Energy", desc: "Our base camps are 100% solar and wind powered." }
        ].map((item, i) => (
          <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center">
            <item.icon className="w-12 h-12 text-secondary mx-auto mb-6" />
            <h3 className="text-2xl font-serif mb-3 font-bold">{item.title}</h3>
            <p className="opacity-70">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigate = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToWishlist = (item) => {
    setWishlist(prev => 
      prev.some(i => i.id === item.id) 
        ? prev.filter(i => i.id !== item.id) 
        : [...prev, item]
    );
  };

  const menuItems = [
    { id: 'home', label: 'Home', icon: Trees },
    { id: 'destinations', label: 'Destinations', icon: MapPin },
    { id: 'booking', label: 'Book Trip', icon: Calendar },
    { id: 'activities', label: 'Activities', icon: Wind },
    { id: 'gallery', label: 'Gallery', icon: Camera },
    { id: 'about', label: 'Our Story', icon: Info },
    { id: 'sustainability', label: 'Impact', icon: Leaf },
    { id: 'blog', label: 'Stories', icon: BookOpen },
    { id: 'contact', label: 'Contact', icon: Mail }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isDarkMode ? 'dark bg-slate-900 text-white' : 'bg-background text-dark'}`}>
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-lg' : 'py-8 bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => navigate('home')}>
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
              <Compass className="text-white w-6 h-6" />
            </div>
            <span className={`text-2xl font-serif font-bold ${!scrolled && currentPage === 'home' ? 'text-white' : 'text-dark dark:text-white'}`}>
              Lumina<span className="text-primary">Nature</span>
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {menuItems.slice(0, 5).map(item => (
              <button 
                key={item.id} 
                onClick={() => navigate(item.id)}
                className={`font-medium transition-colors hover:text-primary ${currentPage === item.id ? 'text-primary' : (!scrolled && currentPage === 'home' ? 'text-white' : 'text-dark dark:text-white')}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-full border transition-all ${!scrolled && currentPage === 'home' ? 'text-white border-white/20' : 'text-dark dark:text-white border-gray-200 dark:border-white/10'}`}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <div className="relative">
              <Heart className={`w-6 h-6 cursor-pointer ${!scrolled && currentPage === 'home' ? 'text-white' : 'text-dark dark:text-white'}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full animate-bounce">
                  {wishlist.length}
                </span>
              )}
            </div>
            <button className="lg:hidden" onClick={() => setIsMenuOpen(true)}>
              <Menu className={!scrolled && currentPage === 'home' ? 'text-white' : 'text-dark dark:text-white'} />
            </button>
            <Button variant="primary" className="hidden lg:flex px-6 py-2" onClick={() => navigate('booking')}>
              Book Now
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-white dark:bg-slate-900 p-8 lg:hidden"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-2xl font-serif font-bold text-primary">LuminaNature</span>
              <button onClick={() => setIsMenuOpen(false)}>
                <X className="w-8 h-8" />
              </button>
            </div>
            <div className="space-y-6">
              {menuItems.map(item => (
                <button 
                  key={item.id} 
                  onClick={() => navigate(item.id)}
                  className="flex items-center gap-4 text-2xl font-serif font-medium w-full hover:text-primary transition-colors"
                >
                  <item.icon className="w-6 h-6 text-primary" />
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Routing Rendering */}
      <main>
        <AnimatePresence mode="wait">
          {currentPage === 'home' && <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><HomePage navigate={navigate} /></motion.div>}
          {currentPage === 'destinations' && <motion.div key="dest" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><DestinationsPage addToWishlist={addToWishlist} wishlist={wishlist} /></motion.div>}
          {currentPage === 'booking' && <motion.div key="book" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><BookingPage /></motion.div>}
          {currentPage === 'gallery' && <motion.div key="gal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><GalleryPage /></motion.div>}
          {currentPage === 'sustainability' && <motion.div key="sus" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><SustainabilityPage /></motion.div>}
          
          {/* Placeholder for other requested pages to demonstrate structure */}
          {['activities', 'about', 'blog', 'contact'].includes(currentPage) && (
            <motion.div key="placeholder" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-40 pb-40 text-center">
              <h2 className="text-6xl font-serif font-bold capitalize mb-4">{currentPage}</h2>
              <p className="text-gray-500 text-xl max-w-lg mx-auto">This section is currently being updated with our latest spring 2026 content. Check back shortly!</p>
              <div className="mt-8">
                <Button onClick={() => navigate('home')}>Back Home</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-dark text-white pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Compass className="text-white w-5 h-5" />
                </div>
                <span className="text-2xl font-serif font-bold">LuminaNature</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                We design experiences that reconnect you with the natural world, fostering a legacy of conservation and wonder.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-6">Explore</h4>
              <ul className="space-y-4 text-gray-400">
                {menuItems.slice(1, 5).map(item => (
                  <li key={item.id}><button onClick={() => navigate(item.id)} className="hover:text-primary transition-colors">{item.label}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-6">Legal</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-6">Join Our Newsletter</h4>
              <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                <input type="text" placeholder="Your Email" className="bg-transparent px-4 py-2 w-full outline-none" />
                <button className="bg-primary p-2 rounded-lg hover:scale-105 transition-transform">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
              <div className="flex gap-4 mt-8">
                {/* Social icons */}
                {[Camera, Mail, Compass].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-lg hover:bg-primary transition-colors">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-white/5 pt-12 text-center text-gray-500 text-sm">
            <p>© 2026 LuminaNature Expeditions. All Rights Reserved. Crafted with 🌿 by Earthlings.</p>
          </div>
        </div>
      </footer>

      {/* Floating Action Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: scrolled ? 1 : 0, scale: scrolled ? 1 : 0 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 z-40 bg-accent text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all"
      >
        <ChevronDown className="w-6 h-6 rotate-180" />
      </motion.button>
    </div>
  );
}
