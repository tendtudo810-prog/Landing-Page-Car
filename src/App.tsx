/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Car, 
  Sparkles, 
  ShieldCheck, 
  Droplets, 
  CheckCircle2, 
  MessageCircle, 
  Instagram, 
  Phone,
  ArrowRight,
  Star
} from "lucide-react";
import { useEffect, useState } from "react";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const whatsappUrl = "https://wa.me/5511999999999?text=Olá Carlos da Elite Car Detail, quero um orçamento e agendar um serviço";

  const services = [
    {
      title: "Lavagem Detalhada",
      description: "Dedicação total em cada componente, da lataria às rodas e acabamentos internos.",
      icon: <Droplets className="w-8 h-8 text-brand-red" />,
    },
    {
      title: "Polimento Profissional",
      description: "Elimina riscos leves, marcas de lavagem e devolve o brilho profundo da pintura.",
      icon: <Sparkles className="w-8 h-8 text-brand-red" />,
    },
    {
      title: "Vitrificação de Pintura",
      description: "Proteção duradoura anti-chuva ácida, UV e contaminação com efeito espelho.",
      icon: <ShieldCheck className="w-8 h-8 text-brand-red" />,
    },
    {
      title: "Higienização Interna",
      description: "Limpeza profunda de estofados, painéis e eliminação de odores e bactérias.",
      icon: <Car className="w-8 h-8 text-brand-red" />,
    },
  ];

  const gallery = [
    {
      title: "Polimento Profissional",
      subtitle: "Brilho Restaurado",
      image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Antes & Depois",
      subtitle: "Transformação Completa",
      image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Vitrificação",
      subtitle: "Efeito Espelho",
      image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Higienização",
      subtitle: "Interior Impecável",
      image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800",
    },
  ];

  const testimonials = [
    {
      name: "Ricardo Silva",
      text: "O Carlos é fera. Meu carro saiu da vitrificação parecendo que acabou de sair da concessionária, ou melhor ainda!",
      car: "BMW M3"
    },
    {
      name: "Ana Paula",
      text: "Higienização interna impecável. O cuidado com os detalhes é o que diferencia a Elite de qualquer outro lugar.",
      car: "Audi Q5"
    }
  ];

  return (
    <div className="min-h-screen selection:bg-brand-red selection:text-white">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-brand-dark/90 backdrop-blur-md py-4 border-b border-white/10" : "bg-transparent py-6"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-display font-bold tracking-tighter italic">
            ELITE<span className="text-brand-red">CAR</span>DETAIL
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest">
            <a href="#about" className="hover:text-brand-red transition-colors">Sobre</a>
            <a href="#services" className="hover:text-brand-red transition-colors">Serviços</a>
            <a href="#before-after" className="hover:text-brand-red transition-colors">Antes & Depois</a>
            <a href="#cta" className="hover:text-brand-red transition-colors">Contato</a>
          </div>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="bg-brand-red px-5 py-2 rounded-full text-xs font-bold uppercase tracking-tighter hover:bg-red-700 transition-colors">
            Agendar
          </a>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1920" 
            alt="Premium Car" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-7xl font-display font-black leading-tight tracking-tight mb-8 uppercase italic">
              Seu carro com aparência de <span className="text-brand-red">zero km</span>
            </h1>
            <p className="text-lg text-gray-400 mb-10 max-w-lg leading-relaxed">
              Premium car care for clients who demand the next level. Detalhamento exclusivo com acabamento de elite.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary group">
                Agendar Agora
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="flex items-center gap-4 px-6 py-4 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-brand-dark bg-gray-600 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                    </div>
                  ))}
                </div>
                <div className="text-xs">
                  <div className="flex text-yellow-500 mb-0.5">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
                  </div>
                  <span className="text-gray-400">+500 clientes satisfeitos</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Feature Pills Floating */}
        <div className="absolute bottom-12 left-0 w-full overflow-hidden pointer-events-none">
          <div className="flex gap-4 animate-marquee whitespace-nowrap px-6">
            {[...Array(2)].map((_, idx) => (
              <div key={idx} className="flex gap-4">
                {["Lavagem Detalhada", "Polimento", "Vitrificação", "Higienização", "Proteção UV", "Estética de Elite"].map((f, i) => (
                  <span key={i} className="px-6 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-medium uppercase tracking-widest backdrop-blur-sm">
                    {f}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="section-padding bg-brand-gray relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-display font-bold mb-8 uppercase italic">
              Sobre a <span className="text-brand-red">Elite Car Detail</span>
            </h2>
            <div className="space-y-6 text-gray-400 leading-relaxed">
              <p>
                Eu sou o Carlos, fundador da Elite Car Detail. Nossa estética nasceu da paixão por carros e da busca incessante pela perfeição.
              </p>
              <p>
                Aqui, não tratamos seu veículo como apenas mais um na fila. Cada carro é um projeto único que recebe atenção aos mínimos detalhes, utilizando os melhores produtos do mercado mundial.
              </p>
              <p className="text-white font-medium italic border-l-4 border-brand-red pl-6 py-2">
                "Não é apenas um lava jato. É excelência em cada centímetro de lataria."
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mt-12">
              <div>
                <div className="text-3xl font-display font-bold text-brand-red mb-1">10+</div>
                <div className="text-xs uppercase tracking-widest text-gray-500">Anos de Experiência</div>
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-brand-red mb-1">2k+</div>
                <div className="text-xs uppercase tracking-widest text-gray-500">Carros Detalhados</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1599256621730-535171e28e50?auto=format&fit=crop&q=80&w=800" 
                alt="Carlos - Elite Car Detail" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-brand-red/10 rounded-2xl -z-10 blur-2xl" />
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 uppercase italic">
            Nossos Serviços <span className="text-brand-red">Premium</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Atendemos com foco em detalhamento, proteção de pintura e conforto interno. Tudo para o carro parecer novo e o cliente sair satisfeito.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-brand-gray border border-white/5 rounded-2xl hover:border-brand-red/30 transition-all group"
            >
              <div className="mb-6 p-4 bg-brand-dark rounded-xl w-fit group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase italic tracking-tight">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Results Section */}
      <section id="before-after" className="section-padding bg-brand-gray">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 uppercase italic">
            Galeria de <span className="text-brand-red">Resultados</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Veja os contrastes antes/depois e carros com acabamento de alto padrão. Resultados reais de quem confia na Elite.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {gallery.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative group overflow-hidden rounded-2xl border border-white/10 aspect-video"
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 p-8">
                <h4 className="text-2xl font-display font-bold uppercase italic">{item.title}</h4>
                <p className="text-brand-red text-sm font-bold uppercase tracking-widest">{item.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding border-y border-white/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          {testimonials.map((t, i) => (
            <div key={i} className="p-10 bg-white/5 rounded-3xl border border-white/10 relative">
              <div className="absolute top-8 right-10 text-brand-red opacity-20">
                <Star className="w-12 h-12 fill-current" />
              </div>
              <p className="text-xl italic text-gray-300 mb-8 leading-relaxed">
                "{t.text}"
              </p>
              <div>
                <div className="font-bold uppercase tracking-widest">{t.name}</div>
                <div className="text-brand-red text-xs font-bold">{t.car}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Differentials */}
      <section className="section-padding bg-brand-dark">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-brand-red/10 rounded-full flex items-center justify-center text-brand-red">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-bold uppercase tracking-widest mb-1">Produtos Profissionais</h4>
              <p className="text-sm text-gray-500">Usamos apenas marcas líderes mundiais.</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-brand-red/10 rounded-full flex items-center justify-center text-brand-red">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-bold uppercase tracking-widest mb-1">Experiência Comprovada</h4>
              <p className="text-sm text-gray-500">Anos cuidando de máquinas de alto padrão.</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-brand-red/10 rounded-full flex items-center justify-center text-brand-red">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-bold uppercase tracking-widest mb-1">Serviço Detalhado</h4>
              <p className="text-sm text-gray-500">Foco total na perfeição e acabamento.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1920" 
            alt="Car Detail" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-dark/80" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-display font-black mb-8 uppercase italic leading-tight">
              Pronto para <span className="text-brand-red">agendar?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-12">
              Deixe sua vaga garantida para detalhamento de elite. Entre em contato agora e transforme seu carro.
            </p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary text-xl px-12 py-6">
              <MessageCircle className="mr-3 w-6 h-6" />
              Chamar no WhatsApp
            </a>
            <div className="mt-12 flex justify-center gap-8 text-gray-500">
              <a href="#" className="hover:text-brand-red transition-colors flex items-center gap-2">
                <Instagram className="w-5 h-5" />
                @elitecardetail
              </a>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                (11) 99999-9999
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center text-gray-600 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-display font-bold italic tracking-tighter">
            ELITE<span className="text-brand-red">CAR</span>DETAIL
          </div>
          <p>&copy; 2024 Elite Car Detail. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Termos</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float */}
      <a 
        href={whatsappUrl} 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform active:scale-95"
      >
        <MessageCircle className="w-8 h-8 fill-current" />
      </a>
    </div>
  );
}
