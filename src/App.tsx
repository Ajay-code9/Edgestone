import { motion } from "motion/react";
import { ChevronRight, ChevronLeft, ChevronDown, Menu, Check, ChevronUp, Instagram, Linkedin, Youtube } from "lucide-react";
import { useState, useEffect, ReactNode } from "react";

const SECTION_WRAPPER = "px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24";

const NAV_LINKS = [
  { name: "RENT APARTMENTS", id: "rent-apartments" },
  { name: "BUY AND SELL", id: "buy-sell" },
  { name: "PROPERTY MANAGEMENT", id: "property-management" },
  { name: "INTERIOR AND DESIGN", id: "interior-design" },
];

const MORE_LINKS = [
  { name: "LEGAL SERVICES", id: "legal-services" },
  { name: "PARTNERSHIP PROGRAM", id: "partnership-program" },
  { name: "PRODUCTION AND STUDIO", id: "production-studio" },
];

const HERO_SLIDES = [
  {
    title: "Comprehensive Real Estate Services in Dubai",
    description: "Increasing Your Income Through Expert Management And Leasing Of Your Property",
    list: [
      "Deep Expertise And Market Experience",
      "Individual Strategies For Each Client",
      "Transparent And Detailed Reporting At All Stages",
      "Focused On Long-Term Cooperations",
    ],
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=2000",
  },
  {
    title: "Extensive Selection of Extra Services",
    description: "Providing A Comfortable Living For Tenants With Additional Services",
    list: [
      "One-Time Apartment Cleaning And Regular Service",
      "Available Transfer Services With Flexible Check-In & Check-Out",
      "On-Demand Doctor Visits And Babysitting Services",
      "Delivery Of Flowers, Fruits, And Gifts",
    ],
    image: "https://images.unsplash.com/photo-1582653280643-e79c79219b19?auto=format&fit=crop&q=80&w=2000",
  },
];

const HERO_SERVICES = [
  "Superior Residential and Commercial Construction",
  "Advanced Structural and Civil Engineering",
  "Comprehensive On-Site Technical Supervision",
  "Custom Interior Architecture and Finishing",
];

const SERVICES_CARDS = [
  {
    title: "INDUSTRIAL CONSTRUCTION",
    image: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "INFRASTRUCTURE DESIGN",
    image: "https://images.unsplash.com/photo-1510074377623-8cf13fb86c08?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "TECHNICAL MANAGEMENT",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "INTERIOR SYSTEMS",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "INTERIOR DESIGN",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "LEGAL SERVICES",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "PARTNERSHIP PROGRAM",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "PRODUCTION STUDIO",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1000",
  },
];

const STATS = [
  { value: "15+", label: "YEARS\nIN INDUSTRY" },
  { value: "500+", label: "COMPLETED\nPROJECTS" },
  { value: "200+", label: "TRUSTED\nENGINEERS" },
  { value: "750+", label: "MILLION DOLLARS\nPORTFOLIO VALUE" },
  { value: "120+", label: "AWARDS\nON BOARD" },
];

const SectionReveal = ({ children }: { children: ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

const ServiceSection = ({ 
  id,
  title, 
  description, 
  list, 
  buttonText, 
  image, 
  imageLeft = true 
}: { 
  id?: string;
  title: string; 
  description: string; 
  list: string[]; 
  buttonText: string; 
  image: string; 
  imageLeft?: boolean;
}) => {
  const Content = (
    <div className="w-full md:w-1/2 px-6 sm:px-10 md:px-[8%] py-12 md:py-16 flex flex-col justify-center items-start bg-[#f8f8f8] h-full overflow-hidden">
      <h3 className="text-[clamp(1.75rem,4vw,2.5rem)] font-black mb-6 uppercase tracking-tighter text-[#1a1a1a] leading-none">{title}</h3>
      <p className="text-[clamp(0.875rem,1.2vw,1rem)] text-gray-700 mb-8 leading-relaxed max-w-xl font-medium opacity-80">
        {description}
      </p>
      <ul className="space-y-3 mb-10 w-full">
        {list.map((item, id) => (
          <li key={id} className="flex items-center gap-3 group cursor-default">
            <div className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center group-hover:bg-[#1a1a1a] group-hover:border-[#1a1a1a] transition-all shrink-0">
              <Check className="text-gray-400 group-hover:text-white" size={10} strokeWidth={3} />
            </div>
            <span className="text-[clamp(0.8rem,1.1vw,0.95rem)] font-semibold text-[#1a1a1a] tracking-tight">{item}</span>
          </li>
        ))}
      </ul>
      <button className="bg-[#111111] text-white px-10 py-4 text-[10px] md:text-[11px] font-bold tracking-[0.2em] w-full sm:w-fit hover:bg-gray-800 transition-all uppercase active:scale-95 shadow-xl shadow-black/10">
        {buttonText}
      </button>
    </div>
  );

  const ImageContainer = (
    <div className="w-full md:w-1/2 h-[300px] sm:h-[400px] md:h-full overflow-hidden relative group">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-[1.02] group-hover:scale-100"
      />
    </div>
  );

  return (
    <section id={id} className={`w-full bg-white ${SECTION_WRAPPER} flex items-center justify-center min-h-[calc(100vh-92px)] py-10 md:py-16 lg:py-20 scroll-mt-[92px]`}>
      <div className={`flex flex-col md:flex-row ${imageLeft ? '' : 'md:flex-row-reverse'} items-stretch w-full min-h-[500px] md:h-[clamp(500px,70vh,800px)] max-w-[1400px] mx-auto overflow-hidden shadow-xl md:shadow-2xl`}>
        {ImageContainer}
        {Content}
      </div>
    </section>
  );
};

export default function App() {
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentServicePage, setCurrentServicePage] = useState(0);

  const servicesPerPage = 4;
  const totalServicePages = Math.ceil(SERVICES_CARDS.length / servicesPerPage);

  const handleNextService = () => {
    setCurrentServicePage((prev) => (prev + 1) % totalServicePages);
  };

  const handlePrevService = () => {
    setCurrentServicePage((prev) => (prev - 1 + totalServicePages) % totalServicePages);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
    setIsMoreOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-[#1a1a1a] selection:bg-gray-200 overflow-x-hidden pt-[92px]">
      {/* Header */}
      <header className="bg-[#0a0a0a] text-white px-4 md:px-12 py-5 flex items-center justify-between fixed top-0 w-full z-[100] border-b border-white/5 h-[92px]">
        <div className="flex items-center gap-4 cursor-pointer group z-[101]" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setIsMenuOpen(false); }}>
          <div className="w-36 md:w-44 lg:w-52 h-auto flex items-center justify-center">
            <img
              src="/EDGESTONE.svg"
              alt="Edgestone logo"
              className="opacity-80 group-hover:opacity-100 transition-opacity w-full h-auto object-contain"
            />
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-8 ml-auto mr-6">
          {NAV_LINKS.map((link) => (
            <button 
              key={link.id} 
              onClick={() => scrollToSection(link.id)}
              className="text-[11px] font-bold tracking-[0.15em] hover:text-gray-400 transition-all uppercase relative group whitespace-nowrap"
            >
              {link.name}
            </button>
          ))}
          <div className="relative">
            <button 
              onMouseEnter={() => setIsMoreOpen(true)}
              onClick={() => setIsMoreOpen(!isMoreOpen)}
              className="flex items-center gap-1 text-[11px] font-bold tracking-[0.15em] hover:text-gray-400 cursor-pointer uppercase whitespace-nowrap"
            >
              MORE <ChevronDown size={14} className={`transition-transform ${isMoreOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* More Dropdown */}
            {isMoreOpen && (
              <div 
                className="absolute top-full right-0 mt-4 w-64 bg-[#0a0a0a] border border-white/10 shadow-2xl py-4 z-50 backdrop-blur-xl"
                onMouseLeave={() => setIsMoreOpen(false)}
              >
                {MORE_LINKS.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="w-full text-left px-8 py-4 text-[10px] font-bold tracking-[0.2em] text-white hover:bg-white/10 transition-colors border-b border-white/5 last:border-none"
                  >
                    {link.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="flex justify-end gap-6 items-center">
          <button 
            className="lg:hidden text-white hover:text-gray-400 transition-colors z-[101]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <ChevronUp size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <motion.div 
          initial={false}
          animate={{ x: isMenuOpen ? 0 : '100%' }}
          transition={{ duration: 0.5, ease: "circOut" }}
          className="fixed inset-0 bg-[#0a0a0a] z-[100] pt-[120px] px-8 flex flex-col items-start gap-8 lg:hidden"
        >
          {[...NAV_LINKS, ...MORE_LINKS].map((link) => (
            <button 
              key={link.id} 
              onClick={() => { scrollToSection(link.id); setIsMenuOpen(false); }}
              className="text-2xl font-black tracking-widest text-white hover:text-gray-400 transition-colors uppercase text-left"
            >
              {link.name}
            </button>
          ))}
          <div className="mt-auto pb-12 w-full">
            <p className="text-[10px] tracking-[0.4em] opacity-40 uppercase mb-4">Contact us</p>
            <p className="text-sm font-bold text-white mb-1">Dubai, Business Bay</p>
            <p className="text-sm opacity-60">United Arab Emirates</p>
          </div>
        </motion.div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[calc(100dvh-92px)] md:h-[calc(100vh-92px)] md:min-h-[600px] bg-[#0a0a0a] overflow-hidden">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          {/* Background Image with Dark Overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-40 grayscale pointer-events-none transition-all duration-1000"
            style={{ backgroundImage: `url('${HERO_SLIDES[currentSlide].image}')` }}
          />

          <div className={`relative min-h-full flex flex-col justify-start md:justify-center max-w-[1600px] mx-auto w-full pt-32 md:pt-10 pb-20 md:pb-10 ${SECTION_WRAPPER}`}>
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start md:items-center">
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="max-w-xl text-left"
              >
                <h2 className="text-[clamp(1.75rem,8vw,3.5rem)] font-black text-white leading-[1.1] mb-6 uppercase tracking-tighter">
                  {HERO_SLIDES[currentSlide].title}
                </h2>
                <p className="text-sm md:text-base lg:text-lg text-white opacity-80 max-w-md mb-8 md:mb-10 font-medium leading-relaxed">
                  {HERO_SLIDES[currentSlide].description}
                </p>

                <ul className="space-y-3 md:space-y-4 mb-8 md:mb-0">
                  {HERO_SLIDES[currentSlide].list.map((item, id) => (
                    <li key={id} className="flex items-start gap-3 text-white group cursor-default">
                      <div className="bg-white rounded-full p-1 mt-1 group-hover:scale-110 transition-transform shrink-0">
                        <ChevronRight className="text-[#0a0a0a]" size={10} />
                      </div>
                      <span className="text-sm md:text-base font-medium opacity-80 tracking-tight group-hover:opacity-100 transition-opacity">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Consultation Form - Stays the same */}
              <div className="flex justify-center lg:justify-end">
                <div className="bg-[#ffffff05] backdrop-blur-3xl border border-white/10 p-6 md:p-10 w-full max-w-sm shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)]">
                  <h3 className="text-lg md:text-2xl font-bold text-white mb-6 md:mb-8 leading-tight tracking-tight">
                    Apply Now to Receive a Detailed and Free Consultation
                  </h3>

                  <form className="space-y-3 md:space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder="Your name" 
                        className="w-full bg-white/5 border border-white/10 text-white px-4 md:px-5 py-3 md:py-4 focus:bg-white/10 transition-all outline-none placeholder:text-gray-500 text-sm"
                      />
                    </div>
                    <div className="relative">
                      <input 
                        type="tel" 
                        placeholder="Your phone" 
                        className="w-full bg-white/5 border border-white/10 text-white px-4 md:px-5 py-3 md:py-4 focus:bg-white/10 transition-all outline-none placeholder:text-gray-500 text-sm"
                      />
                    </div>
                    <div className="relative group">
                      <select className="w-full bg-white/5 border border-white/10 text-white px-4 md:px-5 py-3 md:py-4 appearance-none focus:bg-white/10 transition-all outline-none text-sm cursor-pointer">
                        <option className="bg-[#0a0a0a]">Choose service</option>
                        <option className="bg-[#0a0a0a]">Industrial Construction</option>
                        <option className="bg-[#0a0a0a]">Residential Design</option>
                        <option className="bg-[#0a0a0a]">Project Management</option>
                      </select>
                      <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={16} />
                    </div>

                    <div className="flex items-start gap-3 mt-4 md:mt-6">
                      <input type="checkbox" id="privacy-hero" className="mt-1 w-3.5 h-3.5 accent-white shrink-0" />
                      <label htmlFor="privacy-hero" className="text-[10px] text-gray-400 leading-relaxed cursor-pointer select-none">
                        I consent to the processing of personal data in accordance with the <a href="#" className="text-white underline hover:no-underline font-medium">Privacy Policy</a>
                      </label>
                    </div>

                    <button className="w-full bg-white text-[#0a0a0a] py-4 font-black tracking-[0.2em] text-[11px] hover:bg-gray-100 transition-colors active:scale-[0.98] mt-4 uppercase">
                      SUBMIT
                    </button>
                  </form>
                </div>
              </div>
            </div>

            {/* Bottom Progress Bar */}
            <div className="absolute bottom-6 md:bottom-8 left-6 md:left-16 lg:left-32 right-6 md:right-16 lg:right-32 flex items-center gap-6 md:gap-8">
              <div className="flex-1 h-[1px] bg-white/20 relative">
                <div 
                  className="absolute top-0 h-full bg-white transition-all duration-700"
                  style={{ 
                    width: `${(1 / HERO_SLIDES.length) * 100}%`,
                    left: `${(currentSlide / HERO_SLIDES.length) * 100}%` 
                  }}
                />
              </div>
              <span className="text-white text-[10px] md:text-[11px] font-black tracking-[0.3em] opacity-80 uppercase whitespace-nowrap">
                {String(currentSlide + 1).padStart(2, '0')}/{String(HERO_SLIDES.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Services Grid Section */}
      <SectionReveal>
        <section className={`py-16 md:py-20 lg:py-28 ${SECTION_WRAPPER} max-w-[1600px] mx-auto overflow-hidden`}>
          <div className="relative">
            <motion.div 
              animate={{ x: `-${currentServicePage * 100}%` }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex gap-4 mb-16 lg:mb-20"
            >
              {SERVICES_CARDS.map((service, id) => (
                <div key={id} className="group relative h-[450px] min-w-full sm:min-w-[calc(50%-8px)] lg:min-w-[calc(25%-12px)] overflow-hidden bg-[#0a0a0a] cursor-pointer shrink-0">
                  <div 
                    className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 opacity-100"
                    style={{ backgroundImage: `url('${service.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                  
                  <div className="absolute inset-0 p-6 md:p-8 lg:p-10 flex flex-col justify-between z-10 items-center text-center">
                    <h4 className="text-[clamp(1.2rem,5vw,1.875rem)] lg:text-3xl font-extrabold text-white leading-[1.1] tracking-tight">
                      {service.title.split(' ').map((word, i) => (
                        <span key={i} className="block">{word}</span>
                      ))}
                    </h4>
                    
                    <button className="w-full border-2 border-white/30 text-white py-3 md:py-4 text-[10px] md:text-xs font-extrabold tracking-[0.15em] md:tracking-[0.2em] hover:bg-white hover:text-[#0a0a0a] hover:border-white transition-all uppercase">
                      DETAILS
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center justify-between border-t border-gray-100 pt-10">
            <div className="flex-1 max-w-[800px]">
              <div className="h-[1px] bg-gray-100 relative">
                <div 
                  className="absolute left-0 top-0 bottom-0 bg-gray-900 transition-all duration-500" 
                  style={{ 
                    width: `${((currentServicePage + 1) / totalServicePages) * 100}%`,
                  }}
                />
              </div>
            </div>
            
            <div className="flex items-center gap-10 ml-6 md:ml-10">
              <span className="text-xs md:text-sm font-black text-gray-900 tracking-[0.3em] whitespace-nowrap">
                {String(currentServicePage + 1).padStart(2, '0')} / {String(totalServicePages).padStart(2, '0')}
              </span>
              <div className="flex gap-2 md:gap-3">
                <button 
                  onClick={handlePrevService}
                  className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center border border-gray-200 text-gray-400 hover:text-gray-900 hover:border-gray-900 transition-all active:scale-95"
                >
                  <ChevronLeft size={20} md:size={24} />
                </button>
                <button 
                  onClick={handleNextService}
                  className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center border border-gray-200 text-gray-400 hover:text-gray-900 hover:border-gray-900 transition-all active:scale-95"
                >
                  <ChevronRight size={20} md:size={24} />
                </button>
              </div>
            </div>
          </div>
        </section>
      </SectionReveal>

      {/* Stats Counter Section */}
      <SectionReveal>
        <section className={`bg-white py-14 md:py-16 lg:py-20 border-b border-gray-50 ${SECTION_WRAPPER}`}>
          <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-y-10 md:gap-y-16">
              {STATS.map((stat, id) => (
                <div key={id} className={`relative px-4 flex flex-col items-center justify-center text-center group ${id === 4 ? 'col-span-2 lg:col-span-1' : ''}`}>
                  {id !== 0 && (
                    <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 h-16 w-[1px] bg-gray-100" />
                  )}
                  <span className="text-3xl md:text-5xl font-black tracking-tighter mb-2 text-[#1a1a1a] group-hover:scale-105 transition-transform duration-500 inline-block">
                    {stat.value}
                  </span>
                  <div className="text-[10px] md:text-[11px] font-extrabold tracking-[0.2em] md:tracking-[0.25em] text-[#1a1a1a] opacity-60 uppercase leading-relaxed whitespace-pre-line">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </SectionReveal>

      <SectionReveal>
        <ServiceSection 
          id="rent-apartments"
          title="RENT APARTMENTS"
          description="Discover Luxury Apartment Rentals In Dubai's Most Sought-After Neighborhoods. Our Expert Team Is Dedicated To Offering Comprehensive Support, Ensuring Your Stay Is Both Comfortable And Seamless."
          list={[
            "Top-10 Holiday Homes In Dubai",
            "Short-Term And Long-Term Rentals",
            "A Wide Selection Of Apartments From Budget To Luxury Segments",
            "Apartments And Villas In More Than 33 Locations In Dubai",
            "24/7 Concierge Service With Tenant Check-In And Check-Out Capability"
          ]}
          buttonText="FREE CONSULTATION"
          image="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000"
          imageLeft={true}
        />
      </SectionReveal>

      <SectionReveal>
        <ServiceSection 
          id="buy-sell"
          title="BUY AND SELL APARTMENTS"
          description="Maximize Your Investment Potential With Our Expert Guidance On Buying And Selling Properties In The UAE. We Provide Strategic Market Analysis To Ensure You Make Informed Decisions."
          list={[
            "Relocation Assistance And Visa Support",
            "Company Registration In The UAE",
            "Opening Bank Accounts In The UAE",
            "Accounting Support And VAT Registration",
            "Market Analysis And Valuation"
          ]}
          buttonText="FREE ROI ESTIMATE"
          image="https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa?auto=format&fit=crop&q=80&w=1000"
          imageLeft={false}
        />
      </SectionReveal>

      <SectionReveal>
        <ServiceSection 
          id="property-management"
          title="PROPERTY MANAGEMENT"
          description="We Provide Personalized Management Strategies For Each Investor, Turnkey Property Preparation And Management."
          list={[
            "TOP-3 Property Management Companies List",
            "Property Preparation And Commissioning",
            "Stable Property Occupancy And High ROI",
            "Maintenance And Technical Service Of Your Apartment",
            "Comprehensive Work With Tenants"
          ]}
          buttonText="FREE ROI ESTIMATE"
          image="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1000"
          imageLeft={true}
        />
      </SectionReveal>

      <SectionReveal>
        <ServiceSection 
          id="interior-design"
          title="INTERIOR AND DESIGN"
          description="Transform Your Living Space With Our Professional Interior Design Services. From Conceptualization To Completion, We Create Bespoke Interiors That Reflect Your Unique Style And Enhance Your Quality Of Life."
          list={[
            "Custom Architecture And Finishing",
            "Premium Furniture Selection",
            "Lighting Design And Implementation",
            "Bespoke Smart Home Solutions",
            "Turnkey Interior Renovation"
          ]}
          buttonText="FREE CONSULTATION"
          image="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1000"
          imageLeft={false}
        />
      </SectionReveal>

      <SectionReveal>
        <ServiceSection 
          id="legal-services"
          title="LEGAL SERVICES"
          description="We Offer Legal And Accounting Support, Relocation Assistance, Promotion Services, And Guidance In Identifying New Business Development Opportunities."
          list={[
            "Legal Consultation And Support",
            "Company Registration In The UAE",
            "Opening Bank Accounts In The UAE",
            "Accounting Support",
            "PRO Services"
          ]}
          buttonText="GET CONSULTATION"
          image="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1000"
          imageLeft={true}
        />
      </SectionReveal>

      <SectionReveal>
        <ServiceSection 
          id="partnership-program"
          title="PARTNERSHIP PROGRAM"
          description="We Offer A Variety Of Partnership Programs Across All Business Areas Within The Holding."
          list={[
            "Favorable Conditions For Partners",
            "Transparent Collaboration",
            "Access To Risk Free Investment Opportunities",
            "All Terms Outlined In A Contract",
            "Guaranteed Payouts"
          ]}
          buttonText="FREE CONSULTATION"
          image="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000"
          imageLeft={false}
        />
      </SectionReveal>

      <SectionReveal>
        <ServiceSection 
          id="production-studio"
          title="PRODUCTION AND STUDIO"
          description="We Provide Turnkey Project Production, Including Creative Development, Shooting Preparation And Execution, A Complete Post-Production Cycle, And A Podcast Studio In Dubai."
          list={[
            "Netflix-Licensed Equipment",
            "Diverse Studio Backgrounds",
            "Off-Site Shooting, Advertisements And Live Streams",
            "Editing, Color Grading, Sound Design, Animation, VFX",
            "Full-Fledged Video Production From Concept To Completion"
          ]}
          buttonText="FREE CONSULTATION"
          image="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1000"
          imageLeft={true}
        />
      </SectionReveal>

      {/* Footer Interface */}
      <footer className={`bg-[#111111] text-white pt-16 md:pt-20 lg:pt-28 pb-12 overflow-hidden ${SECTION_WRAPPER}`}>
        <div className="max-w-7xl mx-auto">
          {/* Top Footer Section (Address & Map) */}
          <div className="flex flex-col lg:flex-row gap-16 mb-20 lg:mb-32">
            <div className="flex-1 flex flex-col justify-between pt-4">
              <div className="mb-12">
                <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="flex items-center gap-4 text-xl sm:text-2xl font-bold tracking-tight hover:text-gray-400 transition-colors group"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center border border-white/20 group-hover:border-white transition-colors">
                    <ChevronUp size={20} />
                  </div>
                  Scroll to top
                </button>
              </div>

              <div className="mb-16">
                <h4 className="text-3xl sm:text-4xl font-extrabold tracking-tighter mb-8 italic">Address:</h4>
                <p className="text-base sm:text-lg md:text-xl font-medium leading-relaxed opacity-80 max-w-sm">
                  706, The Bayswater Tower,<br />
                  Marasi Dr - Business Bay -<br />
                  Dubai - United Arab Emirates
                </p>
              </div>

              <div>
                <h4 className="text-3xl sm:text-4xl font-extrabold tracking-tighter mb-8 italic">Socials:</h4>
                <div className="flex gap-4">
                  {[Instagram, Linkedin, Youtube].map((Icon, idx) => (
                    <a key={idx} href="#" className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-white text-[#111111] hover:bg-gray-300 transition-all transform hover:-translate-y-1">
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex-1 min-h-[400px] border border-white/10 group overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.170420138977!2d55.2713!3d25.1872!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDExJzEzLjkiTiA1NcKwMTYnMTYuNyJF!5e0!3m2!1sen!2sae!4v1714300000000!5m2!1sen!2sae" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
                title="Office Location"
              />
            </div>
          </div>

          {/* Bottom Sitemap Section */}
          <div className="pt-20 lg:pt-32 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 text-center sm:text-left">
            <div className="lg:col-span-1 flex flex-col items-center sm:items-start">
              <div className="flex items-center mb-12">
                <div className="w-40 md:w-48 h-auto flex items-center justify-center">
                  <img
                    src="/EDGESTONE.svg"
                    alt="Edgestone logo"
                    className="w-full h-auto object-contain opacity-95"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <a href="#" className="text-[10px] font-bold tracking-[0.2em] opacity-40 hover:opacity-100 transition-opacity uppercase">PRIVACY POLICY</a>
                <a href="#" className="text-[10px] font-bold tracking-[0.2em] opacity-40 hover:opacity-100 transition-opacity uppercase">TERMS & CONDITIONS</a>
              </div>
            </div>

            <div className="space-y-12">
              <div>
                <h5 className="text-[11px] font-black tracking-[0.2em] mb-4 opacity-100 uppercase">RENT APARTMENTS<br /><span className="opacity-40">IN DUBAI</span></h5>
                <h5 className="text-[11px] font-black tracking-[0.2em] opacity-100 uppercase">LEGAL SERVICES<br /><span className="opacity-40">IN UAE</span></h5>
              </div>
            </div>

            <div className="space-y-12">
              <div>
                <h5 className="text-[11px] font-black tracking-[0.2em] mb-4 opacity-100 uppercase">BUY & SELL<br /><span className="opacity-40">APARTMENTS</span></h5>
                <h5 className="text-[11px] font-black tracking-[0.2em] opacity-100 uppercase">PARTNERSHIP<br /><span className="opacity-40">PROGRAM</span></h5>
              </div>
            </div>

            <div className="space-y-12">
              <div>
                <h5 className="text-[11px] font-black tracking-[0.2em] mb-4 opacity-100 uppercase">PROPERTY<br /><span className="opacity-40">MANAGEMENT</span></h5>
                <h5 className="text-[11px] font-black tracking-[0.2em] mb-4 opacity-100 uppercase">PRODUCTION<br /><span className="opacity-40">STUDIO</span></h5>
              </div>
            </div>

            <div className="space-y-12">
              <div>
                <h5 className="text-[11px] font-black tracking-[0.2em] mb-4 opacity-100 uppercase">DESIGN, INTERIOR,<br /><span className="opacity-40">TECHNICAL SERVICE</span></h5>
                <h5 className="text-[11px] font-black tracking-[0.2em] opacity-100 uppercase">CAREER<br /><span className="opacity-40">AT EDGESTONE CONSTRUCTION</span></h5>
              </div>
            </div>
          </div>

          <div className="mt-20 lg:mt-32 pt-12 border-t border-white/5 flex flex-col gap-4 text-center sm:text-left">
            <p className="text-[9px] font-bold tracking-[0.25em] opacity-30 uppercase leading-relaxed">
              COPYRIGHT © 2026 EDGESTONE CONSTRUCTION LLC, ALL RIGHTS RESERVED
            </p>
            <p className="text-[9px] font-bold tracking-[0.25em] opacity-30 uppercase leading-relaxed mb-8 md:mb-12">
              EDGESTONE CONSTRUCTION LLC IS A GROUP COMPANY OF EDGESTONE HOLDING GROUP.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}


