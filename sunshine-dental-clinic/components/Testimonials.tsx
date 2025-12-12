import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Anjali Verma",
    role: "Local Resident",
    content: "I had a severe toothache and visited Sunshine Dental. Dr. Soumya performed the Root Canal so gently, I barely felt a thing. Highly recommended!",
    rating: 5,
    image: "https://picsum.photos/60?random=20"
  },
  {
    name: "Rahul Singh",
    role: "Software Engineer",
    content: "The best place for cosmetic dentistry in Lucknow. I got crowns done here and my smile looks perfect now. The clinic is very clean and modern.",
    rating: 5,
    image: "https://picsum.photos/60?random=21"
  },
  {
    name: "Meera Gupta",
    role: "Teacher",
    content: "Dr. Soumya is very professional. My son is getting orthodontic treatment here and we are already seeing great results with his braces.",
    rating: 5,
    image: "https://picsum.photos/60?random=22"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-[#F8FAFB] relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute left-[-10%] top-[20%] w-[400px] h-[400px] rounded-full border border-gray-200/50" />
      <div className="absolute right-[-5%] bottom-[10%] w-[300px] h-[300px] rounded-full bg-medical-light/5 blur-3xl" />

      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-display font-bold text-medical-dark">Patient Stories</h2>
          <p className="mt-4 text-gray-500">Rated 5.0 Stars by our happy patients.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg transform transition-transform duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl" />
              <div className="relative p-8 rounded-2xl border border-white/50 backdrop-blur-sm">
                <Quote className="text-medical-light/20 absolute top-6 right-6" size={48} />
                
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + (i * 0.1) }}
                    >
                      <Star size={16} className="text-yellow-400 fill-yellow-400" />
                    </motion.div>
                  ))}
                </div>

                <p className="text-gray-600 mb-8 font-body leading-relaxed italic">"{t.content}"</p>

                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" />
                    <div className="absolute inset-0 rounded-full border-2 border-medical-light opacity-0 group-hover:opacity-100 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="font-bold text-medical-dark">{t.name}</h4>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;