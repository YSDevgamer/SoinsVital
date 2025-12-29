import React, { useState, useEffect } from 'react';
import { 
  Check, 
  ChevronRight, 
  Star, 
  ShieldCheck, 
  MapPin, 
  ChevronDown, 
  Zap, 
  X,
  User,
  CheckCircle,
  RotateCcw, 
  ThumbsUp as LikeIcon,
  PhoneCall,
  Truck,
  ArrowLeft,
  Smartphone,
  LockKeyhole,
  Phone
} from 'lucide-react';

// --- Formatter ---
const formatPrice = (amount: number) => {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " GNF";
};

// --- Shared Components ---

const StarRating = ({ rating = 5, size = 14, color = "#FFC107" }) => (
  <div className="flex gap-0.5">
    {[...Array(5)].map((_, i) => (
      <Star key={i} size={size} fill={i < rating ? color : 'none'} color={color} />
    ))}
  </div>
);

const Button = ({ children, className = "", onClick, type = "button", disabled = false }: { children?: React.ReactNode, className?: string, onClick?: () => void, type?: "button" | "submit", disabled?: boolean }) => (
  <button 
    type={type}
    onClick={onClick}
    disabled={disabled}
    className={`bg-[#FE4815] text-white font-bold py-4 px-6 rounded shadow-lg transform transition active:scale-95 hover:brightness-110 flex items-center justify-center gap-2 w-full max-md:max-w-md mx-auto disabled:opacity-70 disabled:cursor-not-allowed ${className}`}
  >
    {children}
  </button>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 bg-white">
      <button 
        onClick={(e) => { e.preventDefault(); setIsOpen(!isOpen); }}
        className="w-full py-5 flex items-center justify-between text-left hover:bg-gray-50 px-6 transition-colors"
      >
        <span className="font-bold text-[#191E2A] text-sm md:text-base">{question}</span>
        <ChevronDown className={`transition-transform duration-300 text-gray-400 ${isOpen ? 'rotate-180 text-[#FE4815]' : ''}`} size={20} />
      </button>
      {isOpen && (
        <div className="px-6 pb-5 text-gray-600 leading-relaxed text-sm md:text-base">
          {answer}
        </div>
      )}
    </div>
  );
};

// --- Landing Page View ---

const LandingPageView = ({ onOrderNow }: { onOrderNow: () => void }) => {
  const price = 690000;
  const originalPrice = 1380000;

  return (
    <div className="overflow-x-hidden font-cabin text-[#191E2A]">
      {/* 1. Promo Banner Top */}
      <div className="bg-[#191E2A] text-white py-3 px-4 text-center flex items-center justify-center gap-2 text-[10px] md:text-sm font-bold uppercase tracking-widest">
        <Zap size={16} fill="#FFC107" className="text-[#FFC107]" />
        Livraison GRATUITE + 50% de réduction aujourd'hui UNIQUEMENT !
      </div>

      {/* 2. Navigation */}
      <nav className="bg-[#2B274E] py-4 px-6 md:px-12 flex items-center justify-between shadow-md sticky top-0 z-50">
        <img src="https://neuexa.com/cdn/shop/files/White_PNG_410x.png?v=1699270447" alt="Logo" className="h-7 md:h-9 object-contain cursor-pointer" />
        <div className="hidden md:flex gap-10 text-white font-bold text-[11px] uppercase tracking-widest">
          <a href="#" className="hover:text-[#FE4815] transition">Accueil</a>
          <a href="#" className="hover:text-[#FE4815] transition">Best-Sellers</a>
          <a href="#" className="hover:text-[#FE4815] transition">Nous contacter</a>
        </div>
        <button onClick={onOrderNow} className="bg-[#FE4815] text-white px-6 py-2.5 rounded font-black text-[10px] uppercase shadow-lg hover:scale-105 active:scale-95 transition">Commander</button>
      </nav>

      {/* 3. Hero Section */}
      <section className="bg-gradient-to-b from-[#F5F5F3] to-white pt-10 md:pt-20 pb-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10 lg:gap-16">
          <div className="flex-1 text-center md:text-left order-2 md:order-1">
            <div className="inline-flex items-center gap-2 bg-[#FFC107] text-[#191E2A] px-4 py-2 rounded-sm font-black text-[11px] uppercase mb-8 shadow-sm tracking-wider">
               <Zap size={14} fill="currentColor" /> OFFRE LIMITÉE EN GUINÉE
            </div>
            
            <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-4 mb-6">
              <StarRating />
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-[2px]">Plus de 12 500 clients satisfaits</span>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black leading-[1.1] mb-8 text-[#191E2A]">
              BodySculpt | Appareil de massage sculptant pour lisser et redessiner votre silhouette
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed font-medium max-w-2xl">
              Améliore visiblement l’apparence de votre peau en seulement quelques minutes par jour, sans douleur.
            </p>

            <div className="bg-white p-6 rounded-2xl space-y-4 mb-10 text-left border border-gray-100 shadow-xl shadow-gray-200/50">
               {[
                 "Vibrations ciblées → Réduit visiblement la cellulite",
                 "Action raffermissante → Ventre, cuisses, bras...",
                 "Routine rapide → 15 minutes, 3 fois par semaine",
                 "Utilisable chez vous → Confort total, sans contrainte"
               ].map((item, i) => (
                 <div key={i} className="flex gap-4 items-center font-bold text-[#191E2A] text-sm">
                   <div className="bg-[#FE4815] p-1 rounded-full text-white shadow-sm flex-shrink-0"><Check size={12} strokeWidth={4} /></div>
                   <span>{item}</span>
                 </div>
               ))}
            </div>

            <Button onClick={onOrderNow} className="py-7 text-base md:text-lg shadow-2xl border-b-4 border-[#C1320A] rounded-xl w-full max-w-md">
              OBTENEZ 50 % DE RÉDUCTION <ChevronRight size={22} />
            </Button>

            {/* Localized Testimonial under button */}
            <div className="mt-10 flex flex-col sm:flex-row items-start gap-5 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm max-w-lg mx-auto md:mx-0">
               <img src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=200" className="w-14 h-14 rounded-full border-2 border-[#FE4815] object-cover flex-shrink-0" alt="User" />
               <div className="flex-1 text-left">
                 <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-sm">Fatoumata Diallo</span>
                    <div className="flex items-center gap-1.5 text-[10px] bg-[#F5F5F3] px-2 py-1 rounded-full text-gray-500 font-bold">
                       <LikeIcon size={12} fill="#FE4815" className="text-[#FE4815]" /> 243
                    </div>
                 </div>
                 <p className="text-xs text-gray-500 italic leading-relaxed">
                   « J’ai commencé après mes grossesses, surtout pour mon ventre. J’utilise BodySculpt 15 minutes par jour, et je vois enfin une vraie différence ici à Conakry. Ma peau est plus lisse ! »
                 </p>
               </div>
            </div>
          </div>

          <div className="flex-1 order-1 md:order-2 w-full max-w-md md:max-w-none flex justify-center items-center">
            {/* Header Image: Deep rounded angles, no borders, soft natural shadow */}
            <div className="relative w-full max-w-[480px] rounded-[3rem] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.12)] bg-white">
              <img 
                src="https://assets.lightfunnels.com/cdn-cgi/image/width=3840,quality=80,format=auto/https://assets.lightfunnels.com/account-53674/images_library/4ccd3e94-d8ea-4e22-ae71-e9cfab0e6db9.Bodysculpt%20Main%20Image.png" 
                alt="BodySculpt Device" 
                className="w-full h-auto object-cover block rounded-[3rem]" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Brand Logos Static Banner */}
      <div className="bg-[#F5F5F3] py-12 border-y border-gray-200">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-8 md:gap-16 items-center px-12 opacity-40 grayscale">
          <img src="https://assets.lightfunnels.com/account-1/images_library/cfa91da7-2136-4e03-855d-2f7f4a4fa838.Nooro Body Massager™ Muscle Pain Relief Device – nooro US (3).png" className="h-8 md:h-10 w-auto object-contain" />
          <img src="https://assets.lightfunnels.com/account-1/images_library/67d79e3a-cb17-4e36-a2e2-1c63463bf390.Nooro Body Massager™ Muscle Pain Relief Device – nooro US (8).png" className="h-8 md:h-10 w-auto object-contain" />
          <img src="https://assets.lightfunnels.com/account-1/images_library/f6a701d3-5801-4bb9-82e6-849c0b3f56a5.Nooro Body Massager™ Muscle Pain Relief Device – nooro US (6).png" className="h-8 md:h-10 w-auto object-contain" />
          <img src="https://assets.lightfunnels.com/account-1/images_library/d16b5b44-5ec0-4c4d-b5a4-3cc7aaedd130.Nooro Body Massager™ Muscle Pain Relief Device – nooro US (2).png" className="h-8 md:h-10 w-auto object-contain" />
          <img src="https://assets.lightfunnels.com/account-1/images_library/050e4303-ddd9-4fc2-8819-7045f67879e8.Nooro Body Massager™ Muscle Pain Relief Device – nooro US (10).png" className="h-8 md:h-10 w-auto object-contain" />
        </div>
      </div>

      {/* 5. Main Testimonials Grid Localized for Conakry */}
      <section className="py-24 px-6 bg-white text-center">
        <div className="max-w-4xl mx-auto mb-20">
          <span className="bg-[#F5F5F3] text-[#FE4815] px-4 py-1.5 rounded font-black text-[11px] uppercase mb-6 inline-block tracking-widest">AVIS VÉRIFIÉS</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#191E2A] mb-8">Tout le monde l'adore !</h2>
          <p className="text-gray-500 text-lg md:text-xl leading-relaxed">Déjà plus de 12 500 utilisatrices satisfaites ont intégré BodySculpt à leur routine bien-être en Guinée.</p>
        </div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 text-left">
           {[
             { name: "Mariama Ciré Camara", location: "Conakry", comment: "J’ai perdu du poids après ma grossesse et j’avais beaucoup de peau relâchée. Après deux semaines d’utilisation de BodySculpt à Dixinn, je vois déjà une peau plus ferme. Je ne pensais pas voir de résultat aussi vite !", img: "https://assets.lightfunnels.com/account-53674/images_library/44594bf0-711f-41f6-832d-03a201d2c23d.5f9f5e23-bfcb-4318-ae24-c37044d329a4.webp" },
             { name: "Hadja Aminata Soumah", location: "Conakry", comment: "La qualité de BodySculpt est excellente. En quelques jours à peine, j’ai réussi à faire disparaître des varicosités sur mes jambes. C’est une machine très pratique et facile à utiliser ici au pays.", img: "https://assets.lightfunnels.com/account-53674/images_library/1e70b8ff-acf2-46a8-a061-d61d4dede990.7e79df11-f159-4281-ad44-dd488fec6593.webp" },
             { name: "Maimouna Diallo", location: "Conakry", comment: "J’ai acheté BodySculpt pour soulager des douleurs dans les cuisses. Le coussin est très doux et apaisant. Il m’a totalement détendue à chaque séance. Je ne regrette absolument pas mon achat !", img: "https://assets.lightfunnels.com/account-53674/images_library/f12d45f6-aae6-4d5c-b215-aeb1105d0619.8091c718-a740-466c-954a-e2b68b8eaa36.webp" }
           ].map((user, i) => (
             <div key={i} className="bg-white rounded-3xl shadow-2xl shadow-gray-200 border border-gray-100 overflow-hidden flex flex-col group transition-all duration-500">
               <div className="relative overflow-hidden h-64 sm:h-72 lg:h-80">
                 <img src={user.img} className="w-full h-full object-cover transition duration-700" alt={user.name} />
                 <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black uppercase text-[#FE4815]">Vérifié</div>
               </div>
               <div className="p-8 md:p-10">
                 <div className="flex justify-between items-center mb-6">
                    <div>
                      <h4 className="font-black text-[#191E2A] text-lg mb-1">{user.name}</h4>
                      <div className="flex items-center gap-1 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                        <MapPin size={12} className="text-[#FE4815]" /> {user.location}, Guinée
                      </div>
                    </div>
                    <StarRating size={12} />
                 </div>
                 <p className="text-sm text-gray-600 leading-relaxed font-medium italic">"{user.comment}"</p>
               </div>
             </div>
           ))}
        </div>
      </section>

      {/* 6. Why BodySculpt Section */}
      <section className="py-20 px-6 bg-[#F4F5F7]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="flex-1 w-full max-w-lg mx-auto">
            <img src="https://assets.lightfunnels.com/cdn-cgi/image/width=1080,quality=80,format=auto/https://assets.lightfunnels.com/account-53674/images_library/a1f15ca8-a0e8-4d1c-a3bf-6e34fd646e2c.Bodysculpt Image 5.png" alt="Detail" className="w-full h-auto object-cover rounded-3xl shadow-2xl border-4 md:border-8 border-white" />
          </div>
          <div className="flex-1 text-left">
            <span className="text-[#FE4815] font-black text-xs uppercase tracking-[4px] mb-6 block text-center md:text-left">PROMESSE BODYSCULPT</span>
            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight text-center md:text-left">Pourquoi BodySculpt change tout ?</h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed text-center md:text-left">
              Tu connais cette sensation : ventre relâché, peau qui manque de fermeté... BodySculpt est ton rituel minceur intelligent à domicile.
            </p>
            <div className="space-y-6 mb-12">
               {[
                 "Cible les zones complexes (ventre, hanches, bras)",
                 "Raffermit visiblement l’apparence de la peau",
                 "Lisse visuellement l’aspect peau d’orange"
               ].map((t, i) => (
                 <div key={i} className="flex gap-4 items-center font-bold text-base md:text-lg">
                    <CheckCircle className="text-[#FE4815] flex-shrink-0" size={24} />
                    <span>{t}</span>
                 </div>
               ))}
            </div>
            <Button onClick={onOrderNow} className="md:ml-0 shadow-2xl py-6 rounded-2xl w-full md:w-fit px-12">VÉRIFIER LA DISPONIBILITÉ <ChevronRight /></Button>
          </div>
        </div>
      </section>

      {/* 7. Comparison Table */}
      <section className="py-24 px-6 bg-white overflow-x-auto">
        <div className="max-w-4xl mx-auto">
           <h2 className="text-3xl md:text-4xl font-black mb-16 leading-tight text-center">Pourquoi BodySculpt surpasse les crèmes ?</h2>
           <div className="rounded-3xl border border-gray-100 shadow-2xl overflow-hidden min-w-[300px]">
             <table className="w-full text-left border-collapse">
               <thead>
                 <tr className="bg-[#191E2A] text-white font-black text-xs md:text-sm uppercase tracking-widest">
                   <th className="p-4 md:p-6">Avantages</th>
                   <th className="p-4 md:p-6 text-center bg-[#FE4815]">BodySculpt</th>
                   <th className="p-4 md:p-6 text-center">Autre</th>
                 </tr>
               </thead>
               <tbody className="font-bold text-sm md:text-base divide-y divide-gray-50">
                  {[
                    ["Agit mécaniquement en profondeur", true, false],
                    ["Stimule la micro-circulation", true, false],
                    ["Résultats visibles & durables", true, false],
                    ["Utilisation ciblée & ergonomique", true, false],
                    ["Effet lissant immédiat", true, true]
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50 transition">
                       <td className="p-4 md:p-6 text-gray-700">{row[0]}</td>
                       <td className="p-4 md:p-6 text-center">{row[1] ? <CheckCircle className="mx-auto text-green-500" /> : <X className="mx-auto text-red-300" />}</td>
                       <td className="p-4 md:p-6 text-center">{row[2] ? <CheckCircle className="mx-auto text-green-500" /> : <X className="mx-auto text-red-300" />}</td>
                    </tr>
                  ))}
               </tbody>
             </table>
           </div>
        </div>
      </section>

      {/* 8. GIF Section / Special Offer */}
      <section className="py-20 px-6 bg-[#191E2A] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">
          <div className="flex-1 text-center md:text-left order-2 md:order-1">
            <h2 className="text-4xl md:text-6xl font-black leading-tight mb-10">Offre Spéciale En Ce Moment !</h2>
            
            <div className="flex flex-col sm:flex-row items-center gap-6 mb-12 bg-white/5 p-8 md:p-10 rounded-3xl border border-white/10 backdrop-blur-sm">
               <div className="text-center sm:text-left">
                 <p className="text-[10px] font-black uppercase tracking-widest opacity-50 mb-3">Prix Normal</p>
                 <p className="text-2xl md:text-3xl line-through text-gray-500 font-black tracking-tighter">{formatPrice(originalPrice)}</p>
               </div>
               <div className="hidden sm:block h-16 w-px bg-white/10 mx-4"></div>
               <div className="text-center sm:text-left">
                 <p className="text-[10px] font-black uppercase tracking-widest text-[#FFC107] mb-3">Prix Promo</p>
                 <p className="text-4xl md:text-5xl lg:text-6xl font-black text-[#FFC107] tracking-tighter">{formatPrice(price)}</p>
               </div>
               <div className="bg-[#FE4815] text-white px-4 py-2 rounded-lg font-black text-xs uppercase sm:ml-auto">ÉCONOMISEZ 50%</div>
            </div>

            <div className="space-y-5 mb-12 text-left">
               {[
                 "50% DE REMISE – Aujourd'hui seulement !",
                 "Garantie 90 jours – Résultats ou Remboursé !",
                 "Livraison GRATUITE partout en Guinée",
                 "Paiement Cash à la livraison"
               ].map((item, i) => (
                 <div key={i} className="flex gap-4 items-center text-sm md:text-base font-bold">
                    <div className="w-6 h-6 rounded-full bg-[#FFC107] flex-shrink-0 flex items-center justify-center text-[#191E2A]"><Check size={14} strokeWidth={4} /></div>
                    <span>{item}</span>
                 </div>
               ))}
            </div>

            <Button onClick={onOrderNow} className="py-7 text-xl shadow-2xl rounded-2xl w-full max-w-none">APPLIQUER LA REMISE MAINTENANT <ChevronRight /></Button>
          </div>
          <div className="flex-1 order-1 md:order-2 w-full max-w-md lg:max-w-lg mx-auto">
             <img src="https://assets.lightfunnels.com/account-53674/images_library/7c39b96a-9872-4b8b-a78b-c772c8036a6a.BodySculpt-Achraf-circulation-4-5-H3-ezgif.com-optimize.gif" 
                  alt="Promo Action" className="rounded-3xl shadow-2xl border-4 border-white/10 w-full h-auto object-cover" />
          </div>
        </div>
      </section>

      {/* 9. Facebook Feed Reviews Localized for Conakry */}
      <section className="py-24 px-6 bg-[#F5F5F3]">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black mb-4">Avis des Guinéennes</h2>
          <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[4px]">Plus de 70 000 clientes satisfaites</p>
        </div>
        <div className="max-w-4xl mx-auto space-y-8">
           {[
             { name: "Aïssatou Sow", time: "21h", likes: 54, comment: "Je teste BodySculpt depuis 2 semaines ici à Kaloum. Après mes 3 enfants, ma peau était très relâchée. En deux semaines seulement, j’ai déjà remarqué une amélioration visible. C'est magique !", img: "https://images.unsplash.com/photo-1567532939604-b6c5b0ad2e01?auto=format&fit=crop&q=80&w=200" },
             { name: "Kadiatou Barry", time: "14h", likes: 34, comment: "Reçu en 24h à Conakry. J’ai déjà vu des résultats au niveau du ventre. Franchement, la qualité est au rendez-vous. Je suis très satisfaite de mon achat !", img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=200" },
             { name: "Ramatoulaye Bangoura", time: "2j", likes: 164, comment: "J'avais vu plein d'avis sur Facebook alors j'ai testé. Ma peau n'est plus relâchée malgré ma perte de poids. Mon mari adore les résultats, je le recommande à toutes mes amies de Conakry !", img: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&q=80&w=200" }
           ].map((r, i) => (
             <div key={i} className="bg-white p-8 md:p-10 rounded-3xl border border-gray-100 shadow-sm transition hover:shadow-xl duration-500">
               <div className="flex gap-5 mb-8">
                 <img src={r.img} className="w-14 h-14 rounded-full border-2 border-gray-50 object-cover flex-shrink-0" alt="Avatar" />
                 <div className="flex-1">
                   <h4 className="font-bold text-[#191E2A] text-base md:text-lg">{r.name}</h4>
                   <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                     <span>{r.time}</span> • <span className="text-green-500 flex items-center gap-1"><ShieldCheck size={12} /> Avis Vérifié</span>
                   </div>
                 </div>
               </div>
               <p className="text-gray-600 mb-8 leading-relaxed font-medium">"{r.comment}"</p>
               <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                 <div className="flex gap-4 sm:gap-8 text-[11px] font-black text-gray-400 uppercase tracking-widest">
                   <button className="hover:text-[#FE4815] transition">Aimer</button>
                   <button className="hover:text-[#FE4815] transition">Répondre</button>
                 </div>
                 <div className="flex items-center gap-2 bg-[#F5F5F3] px-3 py-1.5 rounded-full">
                   <LikeIcon size={12} fill="#FE4815" className="text-[#FE4815]" />
                   <span className="text-xs font-black">{r.likes}</span>
                 </div>
               </div>
             </div>
           ))}
        </div>
      </section>

      {/* 10. FAQ Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-center mb-16">Questions fréquentes</h2>
          <div className="border border-gray-100 rounded-3xl overflow-hidden shadow-2xl shadow-gray-100">
            <FAQItem question="Est-ce que BodySculpt aide vraiment pour la cellulite ?" answer="Oui. Les vibrations mécaniques pénètre profondément pour casser les amas graisseux et relancer la circulation sanguine naturellement." />
            <FAQItem question="Où peut-on l’utiliser ?" answer="Sur le ventre, les cuisses, les bras, les hanches et les fesses — toutes les zones où la peau a besoin d'être raffermie." />
            <FAQItem question="Quand voit-on les premiers résultats ?" answer="En général après 3 à 4 semaines d'utilisation régulière (15 min par zone, 3 à 5 fois par semaine)." />
            <FAQItem question="Quelles sont les méthodes de paiement ?" answer="Nous acceptons uniquement le paiement Cash à la livraison pour votre sécurité totale en Guinée." />
          </div>
        </div>
      </section>

      {/* 11. Footer */}
      <footer className="bg-[#191E2A] text-white pt-20 pb-32 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20 border-b border-white/5 pb-16 text-center md:text-left">
          <div>
            <h3 className="text-xl font-bold mb-8 uppercase tracking-widest text-[#FFC107]">À propos</h3>
            <div className="flex flex-col gap-5 text-sm font-bold text-gray-400">
              <a href="#" className="hover:text-white transition">Politique de remboursement</a>
              <a href="#" className="hover:text-white transition">Confidentialité</a>
              <a href="#" className="hover:text-white transition">Conditions d'utilisation</a>
              <a href="#" className="text-[#FE4815] hover:brightness-125">Nous contacter</a>
            </div>
          </div>
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-xl font-bold mb-8 uppercase tracking-widest text-[#FFC107]">Support Guinée</h3>
            <p className="text-gray-400 mb-8 leading-relaxed font-medium">
              Notre équipe est à votre disposition du Lundi au Vendredi de 9h00 à 18h00.
            </p>
            <div className="flex items-center gap-4 bg-white/5 p-6 rounded-2xl border border-white/10 w-fit">
               <div className="bg-[#FE4815] p-3 rounded-xl flex-shrink-0"><Phone size={24} /></div>
               <p className="text-xl lg:text-2xl font-black tracking-tighter text-white whitespace-nowrap">+224 6XX XX XX XX</p>
            </div>
          </div>
        </div>
        <div className="mt-12 text-center text-[10px] text-gray-600 font-bold uppercase tracking-widest">
           © 2024 BodySculpt® Guinée Officiel. Tous droits réservés.
        </div>
      </footer>

      {/* 12. Mobile Sticky CTA */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-xl border-t border-gray-100 z-50">
        <Button onClick={onOrderNow} className="py-5 shadow-2xl rounded-xl uppercase font-black tracking-tighter w-full">
          Commander à {formatPrice(price)} <ChevronRight size={20} />
        </Button>
      </div>
    </div>
  );
};

// --- Simplified African Market Checkout Page ---

const CheckoutPageView = ({ onBack, onSuccess }: { onBack: () => void, onSuccess: () => void }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [formData, setFormData] = useState({ name: '', city: '', address: '', phone: '' });

  const unitPrice = 690000;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const today = new Date();
    const formattedDate = today.toISOString().slice(0, 19).replace('T', ' ');

    const data = new FormData();
    data.append('Order date', formattedDate);
    data.append('SKU', 'BodySculpt');
    data.append('Total quantity', quantity.toString());
    data.append('Full name', formData.name);
    data.append('Variant price', unitPrice.toString());
    data.append('Total charge', (unitPrice * quantity).toString());
    data.append('Phone', formData.phone);
    data.append('City', formData.city);
    data.append('Address', formData.address);

    try {
      await fetch('https://script.google.com/macros/s/AKfycbys4aeyaoFrTc_jD_yVmOTgbLmhqMLjEqoDTJkJZN76RE0AbNbQHpltximv5Ns1ozLP/exec', {
        method: 'POST',
        body: data,
        mode: 'no-cors'
      });
      onSuccess();
    } catch (error) {
      console.error('Error:', error);
      alert("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white min-h-screen text-[#191E2A]">
      <header className="p-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white/90 backdrop-blur-md z-10 shadow-sm">
        <button onClick={onBack} className="p-2 text-gray-400 hover:text-[#FE4815] transition">
          <ArrowLeft size={24} />
        </button>
        <span className="font-black text-[11px] uppercase tracking-[3px]">Paiement Sécurisé</span>
        <div className="w-10"></div>
      </header>

      <div className="max-w-xl mx-auto px-6 py-10">
        {/* Simple Product Summary */}
        <div className="bg-[#F5F5F3] p-5 rounded-3xl flex items-center gap-5 mb-10 border border-gray-100">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-2xl p-2 flex-shrink-0 shadow-sm">
            <img src="https://assets.lightfunnels.com/account-53674/products_images/65f18174-f610-4c3f-8ef5-639c54fb6a0f.4ccd3e94-d8ea-4e22-ae71-e9cfab0e6db9.Bodysculpt%20Main%20Image.png" className="w-full h-full object-contain" alt="product" />
          </div>
          <div className="flex-1">
            <h3 className="font-black text-sm uppercase">BodySculpt Premium</h3>
            <p className="text-[10px] text-[#FE4815] font-black uppercase mt-1 tracking-wider">LIVRAISON GRATUITE</p>
            <p className="text-lg font-black mt-1 text-[#191E2A]">{formatPrice(unitPrice)}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
          <div>
            <label className="block text-[10px] font-black uppercase text-gray-400 mb-3 ml-1 tracking-widest">Nom Complet</label>
            <div className="relative group">
              <User className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#FE4815] transition" size={20} />
              <input 
                required 
                type="text" 
                placeholder="Ex: Mariama Camara" 
                className="w-full pl-14 pr-4 py-4 md:py-5 bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[#FE4815] rounded-2xl outline-none transition-all font-bold text-base md:text-lg"
                value={formData.name} 
                onChange={e => setFormData({...formData, name: e.target.value})} 
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase text-gray-400 mb-3 ml-1 tracking-widest">Numéro de Téléphone</label>
            <div className="relative group">
              <Smartphone className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#FE4815] transition" size={20} />
              <input 
                required 
                type="tel" 
                placeholder="Ex: 622 00 00 00" 
                className="w-full pl-14 pr-4 py-4 md:py-5 bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[#FE4815] rounded-2xl outline-none transition-all font-bold text-base md:text-lg"
                value={formData.phone} 
                onChange={e => setFormData({...formData, phone: e.target.value})} 
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:gap-5">
            <div>
              <label className="block text-[10px] font-black uppercase text-gray-400 mb-3 ml-1 tracking-widest">Ville</label>
              <input 
                required 
                type="text" 
                placeholder="Conakry" 
                className="w-full px-5 py-4 md:py-5 bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[#FE4815] rounded-2xl outline-none transition-all font-bold text-base md:text-lg"
                value={formData.city} 
                onChange={e => setFormData({...formData, city: e.target.value})} 
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase text-gray-400 mb-3 ml-1 tracking-widest">Quartier</label>
              <input 
                required 
                type="text" 
                placeholder="Dixinn" 
                className="w-full px-5 py-4 md:py-5 bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[#FE4815] rounded-2xl outline-none transition-all font-bold text-base md:text-lg"
                value={formData.address} 
                onChange={e => setFormData({...formData, address: e.target.value})} 
              />
            </div>
          </div>

          <div className="pt-6 border-t border-gray-50">
             <div className="flex justify-between items-center mb-8 font-black">
                <span className="uppercase text-[11px] tracking-widest opacity-40">Total à payer</span>
                <span className="text-2xl md:text-3xl text-[#FE4815]">{formatPrice(unitPrice * quantity)}</span>
             </div>
             
             <div className="flex items-center gap-4 p-5 bg-green-50 rounded-2xl mb-10 border border-green-100">
                <div className="bg-green-500 p-2 rounded-lg text-white shadow-lg shadow-green-200 flex-shrink-0"><CheckCircle size={20} /></div>
                <div>
                   <p className="text-xs font-black text-green-700 uppercase">Paiement CASH à la réception</p>
                   <p className="text-[10px] text-green-600 font-bold">Zéro frais d'avance requis</p>
                </div>
             </div>

             <Button 
               type="submit" 
               disabled={isSubmitting}
               className="w-full max-w-none py-6 md:py-7 text-lg md:text-xl rounded-3xl border-b-4 border-[#C1320A] shadow-2xl shadow-[#FE4815]/20"
             >
               {isSubmitting ? "Traitement..." : "CONFIRMER MA COMMANDE"}
             </Button>

             <div className="flex justify-center gap-8 mt-10 opacity-30">
               <LockKeyhole size={24} />
               <ShieldCheck size={24} />
               <RotateCcw size={24} />
             </div>
             <p className="text-center text-[10px] text-gray-400 mt-6 font-bold uppercase tracking-[4px]">
               BodySculpt® Guinée
             </p>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- Simple Success View ---

const ThankYouPageView = ({ onBackHome }: { onBackHome: () => void }) => {
  return (
    <div className="min-h-screen bg-[#F5F5F3] flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl max-w-xl w-full border border-gray-100">
        <div className="w-20 h-20 md:w-24 md:h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-10 shadow-lg shadow-green-50">
          <CheckCircle size={48} strokeWidth={3} />
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-[#191E2A] mb-4 tracking-tighter uppercase">COMMANDE REÇUE !</h1>
        <p className="text-gray-500 font-medium mb-12 leading-relaxed text-base md:text-lg px-4">
          Merci ! Un de nos agents de Conakry va vous appeler dans les 30 minutes pour confirmer votre adresse de livraison.
        </p>
        
        <div className="space-y-4 mb-12 text-left px-4">
           <div className="flex items-center gap-4 bg-[#F5F5F3] p-4 rounded-2xl border border-gray-50">
              <PhoneCall className="text-[#FE4815] flex-shrink-0" />
              <span className="font-bold text-sm">Confirmation obligatoire par appel</span>
           </div>
           <div className="flex items-center gap-4 bg-[#F5F5F3] p-4 rounded-2xl border border-gray-50">
              <Truck className="text-[#FE4815] flex-shrink-0" />
              <span className="font-bold text-sm">Livraison gratuite sous 24h</span>
           </div>
        </div>

        <Button onClick={onBackHome} className="py-5 md:py-6 uppercase shadow-xl max-w-xs rounded-2xl w-full">
          Retour à la boutique
        </Button>
      </div>
    </div>
  );
};

// --- Main App Entry ---

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'checkout' | 'thanks'>('landing');

  // Unified Scroll and Conversion Tracking Effect
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Facebook Pixel Tracking Logic
    if (typeof window !== 'undefined' && (window as any).fbq) {
      if (view === 'landing') {
        (window as any).fbq('track', 'PageView');
      } else if (view === 'thanks') {
        (window as any).fbq('track', 'Lead');
      }
    }
  }, [view]);

  return (
    <div className="min-h-screen bg-white text-[#191E2A] selection:bg-[#FE4815]/10 selection:text-[#FE4815]">
      {view === 'landing' && (
        <LandingPageView onOrderNow={() => setView('checkout')} />
      )}
      {view === 'checkout' && (
        <CheckoutPageView onBack={() => setView('landing')} onSuccess={() => setView('thanks')} />
      )}
      {view === 'thanks' && (
        <ThankYouPageView onBackHome={() => setView('landing')} />
      )}
    </div>
  );
};

export default App;