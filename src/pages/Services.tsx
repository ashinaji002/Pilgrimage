import { motion } from "motion/react";
import { ArrowLeft, Calendar, Heart, Cross, Sparkles, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function ServicesPage() {
  return (
    <div className="pt-24 pb-24">
      <div className="max-w-5xl mx-auto px-4">
        <Link to="/" className="inline-flex items-center gap-2 text-stone-500 hover:text-stone-900 active:text-stone-700 transition-colors mb-12 py-2 px-3 -ml-3 rounded-lg hover:bg-stone-50 active:bg-stone-100 min-h-[44px]">
          <ArrowLeft size={20} /> Back to Home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-stone-400 uppercase tracking-widest text-xs font-bold mb-4 block">Join Us in Worship</span>
          <h1 className="font-serif text-5xl md:text-6xl text-stone-900 mb-6 leading-tight">
            Worship Services
          </h1>
          <p className="text-stone-500 text-xl mb-12 max-w-3xl">
            Experience the ancient Syro-Malabar liturgy at the sacred hilltop of Malayattoor, where St. Thomas the Apostle once prayed.
          </p>
          
          <div className="aspect-[16/9] rounded-3xl overflow-hidden mb-16 shadow-2xl">
            <img
              src="./src/assets/images/st thomas.jpg"
              alt="Malayattoor Church Services"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Worship Services */}
          <div className="mb-20">
            <h2 className="font-serif text-4xl text-stone-900 mb-8 flex items-center gap-4">
              <Calendar className="text-stone-700" size={36} />
              Worship Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                <h3 className="font-serif text-2xl font-bold text-stone-900 mb-6">Daily Holy Qurbana</h3>
                <div className="space-y-4 text-stone-600">
                  <div className="flex justify-between items-center border-b border-stone-100 pb-3">
                    <span className="font-medium">Morning</span>
                    <span className="font-mono">6:00 AM, 7:30 AM, 9:00 AM</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-stone-100 pb-3">
                    <span className="font-medium">Afternoon</span>
                    <span className="font-mono">12:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-stone-100 pb-3">
                    <span className="font-medium">Evening</span>
                    <span className="font-mono">5:30 PM</span>
                  </div>
                  <p className="text-sm text-stone-500 mt-4 italic">
                    Additional masses during pilgrimage season and feast days
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
                <h3 className="font-serif text-2xl font-bold text-stone-900 mb-6">Special Services</h3>
                <div className="space-y-4 text-stone-600">
                  <div className="pb-3">
                    <span className="font-medium text-stone-900 block mb-1">Confession</span>
                    <span className="text-sm">Daily: 5:00 AM - 6:00 PM</span>
                  </div>
                  <div className="pb-3">
                    <span className="font-medium text-stone-900 block mb-1">Adoration</span>
                    <span className="text-sm">First Friday: 9:00 AM - 5:00 PM</span>
                  </div>
                  <div className="pb-3">
                    <span className="font-medium text-stone-900 block mb-1">Novena</span>
                    <span className="text-sm">Every Sunday after evening Mass</span>
                  </div>
                  <div className="pb-3">
                    <span className="font-medium text-stone-900 block mb-1">Way of the Cross</span>
                    <span className="text-sm">Friday evenings during Lent</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-10 border-2 border-amber-200">
              <h3 className="font-serif text-3xl font-bold text-stone-900 mb-4 flex items-center gap-3">
                <Cross className="text-amber-700" size={32} />
                Annual Feast - "Malayattoor Perunnal"
              </h3>
              <div className="space-y-4 text-stone-700">
                <p className="text-lg leading-relaxed">
                  The most significant celebration at Malayattoor is the annual feast, celebrated for <strong>eight days</strong> beginning 
                  on the Sunday after Easter. This period draws hundreds of thousands of pilgrims from across India and around the world.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  <div className="bg-white/70 rounded-xl p-5">
                    <h4 className="font-bold text-stone-900 mb-2">Feast Days</h4>
                    <p className="text-sm">Eight days after Easter Sunday</p>
                    <p className="text-xs text-stone-500 mt-2">Typically: Late April / Early May</p>
                  </div>
                  <div className="bg-white/70 rounded-xl p-5">
                    <h4 className="font-bold text-stone-900 mb-2">Peak Days</h4>
                    <p className="text-sm">Monday & Tuesday of feast week</p>
                    <p className="text-xs text-stone-500 mt-2">Largest pilgrim gatherings</p>
                  </div>
                </div>
                <p className="text-sm text-stone-600 mt-6 italic">
                  During feast week, Holy Qurbana is celebrated every hour from early morning, 
                  with special processions, devotions, and the blessing of pilgrims throughout the day.
                </p>
              </div>
            </div>

            <div className="mt-8 p-6 bg-stone-100 rounded-xl">
              <h4 className="font-bold text-stone-900 mb-3">Pilgrimage Guidelines</h4>
              <ul className="space-y-2 text-stone-600 text-sm">
                <li>• Modest dress code required (shoulders and knees covered)</li>
                <li>• Footwear must be removed before entering the main church</li>
                <li>• Photography restricted during Holy Qurbana</li>
                <li>• Special arrangements for elderly and differently-abled pilgrims</li>
                <li>• Drinking water and basic facilities available on the hilltop</li>
              </ul>
            </div>
          </div>

          {/* The Syro-Malabar Liturgy */}
          <div className="mb-20 bg-stone-50 rounded-3xl p-12">
            <h2 className="font-serif text-4xl text-stone-900 mb-8 flex items-center gap-4">
              <Sparkles className="text-stone-700" size={36} />
              The Syro-Malabar Liturgy
            </h2>
            <div className="prose prose-stone prose-lg max-w-none text-stone-600 leading-relaxed space-y-6">
              <p>
                The Syro-Malabar Church, one of the 23 Eastern Catholic Churches in communion with Rome, 
                preserves ancient liturgical traditions dating back to St. Thomas himself. The Holy Qurbana 
                (Eucharistic celebration) is offered in Syriac-Malayalam, maintaining a living connection to our apostolic roots.
              </p>
              <p>
                The liturgy reflects the rich heritage of the Church of the East, with elements that have remained 
                unchanged for nearly two millennia. Pilgrims experience a worship tradition that connects them 
                directly to the early Christian community established by St. Thomas in India.
              </p>
              <p className="text-lg font-medium text-stone-900 italic border-l-4 border-stone-900 pl-6">
                "The Holy Qurbana at Malayattoor is not merely a ritual, but a sacred encounter with the living 
                presence of Christ, celebrated in the very tradition passed down from the Apostles."
              </p>
            </div>
          </div>

          {/* Location & Contact */}
          <div className="p-12 bg-gradient-to-br from-stone-900 to-stone-800 rounded-3xl text-white shadow-2xl">
            <MapPin className="mx-auto mb-6 text-stone-300" size={56} />
            <h3 className="font-serif text-4xl mb-4 text-center">Visit the Sacred Hilltop</h3>
            <p className="text-stone-300 text-lg mb-8 max-w-2xl mx-auto leading-relaxed text-center">
              Experience the spiritual power of this ancient pilgrimage site. Walk where St. Thomas walked, 
              pray where he prayed, and be part of a tradition that spans two thousand years.
            </p>
            
            <div className="bg-white/10 rounded-2xl p-8 mb-8 backdrop-blur-sm">
              <h4 className="font-bold text-white text-xl mb-4">Location</h4>
              <p className="text-stone-300 mb-4">Malayattoor, Ernakulam District, Kerala, India - 683 589</p>
              <ul className="space-y-2 text-stone-300 text-sm">
                <li>• 52 km from Kochi International Airport</li>
                <li>• 50 km from Ernakulam Junction Railway Station</li>
                <li>• Regular bus services available from Ernakulam and Aluva</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/" className="inline-block bg-white text-stone-900 px-10 py-4 rounded-full font-bold hover:bg-stone-100 transition-all text-center">
                Back to Home
              </Link>
              <Link to="/history" className="inline-block bg-transparent border-2 border-white text-white px-10 py-4 rounded-full font-bold hover:bg-white/10 transition-all text-center">
                Learn Our History
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
