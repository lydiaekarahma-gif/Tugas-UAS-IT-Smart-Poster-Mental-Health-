
import React, { useState, useEffect } from 'react';
import { Quote } from 'lucide-react';

interface DailyQuoteProps {
  mode?: 'night' | 'day' | 'split';
}

const quotes = [
  "Jangan menyerah. Biasanya kunci terakhir dalam kumpullah yang membuka kunci pintu.",
  "Kamu lebih berani dari yang kamu yakini, dan lebih kuat dari yang kamu kira.",
  "Istirahat bukanlah kemalasan, itu adalah obat.",
  "Satu-satunya cara untuk melakukan pekerjaan hebat adalah dengan mencintai apa yang kamu lakukan.",
  "Tidak apa-apa untuk tidak baik-baik saja. Itu bagian dari menjadi manusia.",
  "Setiap hari mungkin tidak baik, tetapi ada sesuatu yang baik di setiap hari.",
  "Bernafaslah. Ini hanya hari yang buruk, bukan kehidupan yang buruk."
];

const DailyQuote: React.FC<DailyQuoteProps> = ({ mode = 'split' }) => {
  const [quote, setQuote] = useState("");
  const isDay = mode === 'day';

  useEffect(() => {
    // Pick a random quote on mount
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(randomQuote);
  }, []);

  return (
    <div className={`backdrop-blur-sm p-6 rounded-2xl mb-8 relative overflow-hidden animate-in fade-in slide-in-from-top-4 duration-700 border
      ${isDay 
        ? 'bg-stone-200/50 border-stone-300 shadow-sm' 
        : 'bg-white/10 border-white/20'
      }
    `}>
      <Quote className={`absolute top-4 left-4 w-8 h-8 rotate-180 ${isDay ? 'text-stone-400' : 'text-white/20'}`} />
      <div className="relative z-10 text-center">
        <h4 className={`text-xs uppercase tracking-widest mb-2 ${isDay ? 'text-stone-500 font-bold' : 'text-white/70'}`}>
          Motivasi Hari Ini
        </h4>
        <p className={`text-xl md:text-2xl font-medium italic leading-relaxed ${isDay ? 'text-stone-800' : 'text-white'}`}>
          "{quote}"
        </p>
      </div>
      <Quote className={`absolute bottom-4 right-4 w-8 h-8 ${isDay ? 'text-stone-400' : 'text-white/20'}`} />
    </div>
  );
};

export default DailyQuote;
