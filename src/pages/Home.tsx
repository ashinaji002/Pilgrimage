import { motion } from "motion/react";
import { ArrowRight, Calendar, MapPin, Heart, Users, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] h-screen max-h-[900px] flex items-center justify-center overflow-hidden bg-stone-900">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=2000"
            alt="Church Interior"
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
            fetchpriority="high"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-900/40 via-transparent to-stone-900/80" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-stone-300 uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[10px] sm:text-xs font-bold mb-4 sm:mb-6"
          >
            Welcome to St. Thomas Syro Malabar Pilgrim Church
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-7xl text-white mb-6 sm:mb-8 leading-[1.1]"
          >
            Where Faith Meets <span className="italic">Community</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-stone-300 text-base sm:text-lg md:text-xl mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed px-2"
          >
            Join us this Sunday as we gather to worship, grow, and serve together in the heart of our city.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/history"
              className="bg-white text-stone-900 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold hover:bg-stone-100 active:bg-stone-200 transition-all flex items-center justify-center gap-2 text-sm sm:text-base min-h-[48px]"
            >
              Learn Our Story <ArrowRight size={18} />
            </Link>
            <a
              href="#services"
              className="bg-transparent border border-white/30 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold hover:bg-white/10 active:bg-white/20 transition-all backdrop-blur-sm text-sm sm:text-base min-h-[48px]"
            >
              View Service Times
            </a>
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            <div>
              <span className="text-stone-400 uppercase tracking-widest text-xs font-bold mb-3 sm:mb-4 block">Our Foundation</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-stone-900 mb-6 sm:mb-8 leading-tight">
                Built on Love, <br />Driven by Purpose.
              </h2>
              <p className="text-stone-600 text-base sm:text-lg mb-8 sm:mb-12 leading-relaxed">
                We believe in a church that is active, inclusive, and transformative. Our mission is to share the St. Thomas Syro Malabar Pilgrim Church of God with everyone we encounter.
              </p>
              
              <div className="space-y-6 sm:space-y-8">
                <div className="flex gap-4 sm:gap-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-stone-50 flex items-center justify-center flex-shrink-0 border border-stone-100">
                    <Sparkles className="text-stone-900" size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg sm:text-xl font-bold text-stone-900 mb-1 sm:mb-2">Our Mission</h4>
                    <p className="text-stone-500 text-sm sm:text-base">To lead people into a growing relationship with Jesus Christ through authentic community and service.</p>
                  </div>
                </div>
                <div className="flex gap-4 sm:gap-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-stone-50 flex items-center justify-center flex-shrink-0 border border-stone-100">
                    <Users className="text-stone-900" size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg sm:text-xl font-bold text-stone-900 mb-1 sm:mb-2">Our Vision</h4>
                    <p className="text-stone-500 text-sm sm:text-base">To be a beacon of hope and a catalyst for positive change in our local and global community.</p>
                  </div>
                </div>
                <div className="flex gap-4 sm:gap-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-stone-50 flex items-center justify-center flex-shrink-0 border border-stone-100">
                    <Heart className="text-stone-900" size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg sm:text-xl font-bold text-stone-900 mb-1 sm:mb-2">Our Values</h4>
                    <p className="text-stone-500 text-sm sm:text-base">St. Thomas Syro Malabar Pilgrim Church, Truth, Community, and Generosity are at the core of everything we do.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 sm:mt-12">
                <Link
                  to="/history"
                  className="inline-flex items-center gap-2 text-stone-900 font-bold border-b-2 border-stone-900 pb-1 hover:gap-4 transition-all text-sm sm:text-base"
                >
                  Learn Our Story <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            <div className="relative mt-8 lg:mt-0">
              <div className="aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl bg-stone-100">
                <img
                  src="./src/assets/images/golden cross.jpg"
                  alt="Community Gathering"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="absolute -bottom-6 -left-4 sm:-bottom-8 sm:-left-8 bg-stone-900 text-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl hidden md:block max-w-xs shadow-xl">
                <p className="font-serif text-lg sm:text-xl italic mb-3 sm:mb-4">"For where two or three are gathered in my name, there am I among them."</p>
                <p className="text-stone-400 text-xs sm:text-sm font-bold">— Matthew 18:20</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Worship Services Section */}
      <section id="services" className="py-12 sm:py-16 lg:py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <span className="text-stone-400 uppercase tracking-widest text-xs font-bold mb-3 sm:mb-4 block">Join Us in Worship</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-stone-900 mb-4 sm:mb-6">Worship Services</h2>
            <p className="text-stone-500 max-w-2xl mx-auto text-sm sm:text-base px-2">Experience the ancient Syro-Malabar liturgy at the sacred hilltop of Malayattoor, where St. Thomas the Apostle once prayed.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Daily Holy Qurbana */}
            <motion.div
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-stone-200"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-stone-900 flex items-center justify-center mb-6 sm:mb-8">
                <Calendar className="text-white" size={24} />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mb-4 sm:mb-6">Daily Holy Qurbana</h3>
              
              <div className="space-y-3 sm:space-y-4 text-stone-600">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-stone-100 pb-3 gap-1">
                  <span className="font-medium text-sm sm:text-base">Morning Masses</span>
                  <span className="font-mono text-stone-900 text-xs sm:text-sm">6:00 AM, 7:30 AM, 9:00 AM</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-stone-100 pb-3 gap-1">
                  <span className="font-medium text-sm sm:text-base">Afternoon</span>
                  <span className="font-mono text-stone-900 text-xs sm:text-sm">12:00 PM</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-stone-100 pb-3 gap-1">
                  <span className="font-medium text-sm sm:text-base">Evening</span>
                  <span className="font-mono text-stone-900 text-xs sm:text-sm">5:30 PM</span>
                </div>
                <p className="text-sm text-stone-500 mt-6 italic">
                  Additional masses during pilgrimage season and feast days
                </p>
              </div>
            </motion.div>

            {/* Special Services */}
            <motion.div
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-stone-200"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-stone-100 flex items-center justify-center mb-6 sm:mb-8">
                <Heart className="text-stone-900" size={24} />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mb-4 sm:mb-6">Special Services</h3>
              
              <div className="space-y-4 sm:space-y-5 text-stone-600">
                <div>
                  <span className="font-bold text-stone-900 block mb-1 text-sm sm:text-base">Confession</span>
                  <span className="text-xs sm:text-sm">Daily: 5:00 AM - 6:00 PM</span>
                </div>
                <div>
                  <span className="font-bold text-stone-900 block mb-1 text-sm sm:text-base">Adoration</span>
                  <span className="text-xs sm:text-sm">First Friday: 9:00 AM - 5:00 PM</span>
                </div>
                <div>
                  <span className="font-bold text-stone-900 block mb-1 text-sm sm:text-base">Novena to St. Thomas</span>
                  <span className="text-xs sm:text-sm">Every Sunday after evening Mass</span>
                </div>
                <div>
                  <span className="font-bold text-stone-900 block mb-1 text-sm sm:text-base">Way of the Cross</span>
                  <span className="text-xs sm:text-sm">Friday evenings during Lent</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Annual Feast */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 border-2 border-amber-200"
          >
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-2xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                <Sparkles className="text-amber-700" size={24} />
              </div>
              <div className="flex-1">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mb-3 sm:mb-4">Annual Feast - "Malayattoor Perunnal"</h3>
                <p className="text-stone-700 text-sm sm:text-base lg:text-lg leading-relaxed mb-4 sm:mb-6">
                  The most significant celebration at Malayattoor is the annual feast, celebrated for <strong>eight days</strong> beginning 
                  on the Sunday after Easter. This period draws hundreds of thousands of pilgrims from across India and around the world.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <div className="bg-white/70 rounded-xl p-4 sm:p-5">
                    <h4 className="font-bold text-stone-900 mb-1 sm:mb-2 text-sm sm:text-base">Duration</h4>
                    <p className="text-xs sm:text-sm text-stone-700">Eight days after Easter Sunday</p>
                  </div>
                  <div className="bg-white/70 rounded-xl p-4 sm:p-5">
                    <h4 className="font-bold text-stone-900 mb-1 sm:mb-2 text-sm sm:text-base">Timing</h4>
                    <p className="text-xs sm:text-sm text-stone-700">Late April / Early May</p>
                  </div>
                  <div className="bg-white/70 rounded-xl p-4 sm:p-5">
                    <h4 className="font-bold text-stone-900 mb-1 sm:mb-2 text-sm sm:text-base">Peak Days</h4>
                    <p className="text-xs sm:text-sm text-stone-700">Monday & Tuesday</p>
                  </div>
                </div>

                <p className="text-sm text-stone-600 italic">
                  During feast week, Holy Qurbana is celebrated every hour from early morning, 
                  with special processions, devotions, and the blessing of pilgrims throughout the day.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Location Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-6 sm:mt-8 bg-white rounded-2xl p-6 sm:p-8 border border-stone-200"
          >
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
              <MapPin className="text-stone-700 flex-shrink-0" size={24} />
              <div>
                <h4 className="font-bold text-stone-900 text-lg sm:text-xl mb-2 sm:mb-3">Visit the Sacred Hilltop</h4>
                <p className="text-stone-600 mb-3 sm:mb-4 text-sm sm:text-base">Malayattoor, Ernakulam District, Kerala, India - 683 589</p>
                <ul className="space-y-1 sm:space-y-2 text-stone-600 text-xs sm:text-sm">
                  <li>• 52 km from Kochi International Airport</li>
                  <li>• 50 km from Ernakulam Junction Railway Station</li>
                  <li>• Modest dress code required (shoulders and knees covered)</li>
                  <li>• Footwear must be removed before entering the main church</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl mb-6 sm:mb-8">Ready to take the next step?</h2>
          <p className="text-stone-400 text-base sm:text-lg mb-8 sm:mb-12 px-2">Whether you're visiting for the first time or looking for a place to call home, we'd love to meet you.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/services" className="bg-white text-stone-900 px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold hover:bg-stone-100 active:bg-stone-200 transition-all text-sm sm:text-base min-h-[48px] flex items-center justify-center">
              View Service Times
            </Link>
            <Link to="/history" className="bg-transparent border border-white/30 px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold hover:bg-white/10 active:bg-white/20 transition-all text-sm sm:text-base min-h-[48px] flex items-center justify-center">
              Learn Our Story
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
