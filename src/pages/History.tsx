import { motion } from "motion/react";
import { ArrowLeft, Cross, Mountain, Users, Footprints, Church, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

export default function HistoryPage() {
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
          <span className="text-stone-400 uppercase tracking-widest text-xs font-bold mb-4 block">A Sacred Heritage</span>
          <h1 className="font-serif text-5xl md:text-6xl text-stone-900 mb-6 leading-tight">
            St. Thomas Syro Malabar<br />Pilgrim Church, Malayattoor
          </h1>
          <p className="text-stone-500 text-xl mb-12 max-w-3xl">
            A blessed hilltop where St. Thomas the Apostle prayed, now one of the most revered Christian pilgrimage sites in India.
          </p>
          
          <div className="aspect-[16/9] rounded-3xl overflow-hidden mb-16 shadow-2xl">
            <img
              src="./src/assets/images/st thomas.jpg"
              alt="Malayattoor Church on Hilltop"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* The Apostolic Heritage */}
          <div className="mb-20">
            <h2 className="font-serif text-4xl text-stone-900 mb-8 flex items-center gap-4">
              <Cross className="text-stone-700" size={36} />
              The Apostolic Heritage
            </h2>
            <div className="prose prose-stone prose-lg max-w-none text-stone-600 leading-relaxed space-y-6">
              <p className="text-xl leading-relaxed">
                In 52 AD, St. Thomas the Apostle arrived in India, bringing the light of Christianity to the ancient land of Kerala. 
                According to sacred tradition, while journeying through the region, St. Thomas climbed a hilltop to pray — 
                a place now known as <strong>Malayattoor</strong> (meaning "Hilltop").
              </p>
              <p>
                It is believed that the Apostle prayed on this sacred hill, and his presence blessed this ground for eternity. 
                The footprints of St. Thomas, known as "Marth Thomman Kallu," are preserved here as a testimony to his divine visit. 
                For nearly two millennia, faithful pilgrims have ascended this holy hill seeking blessings, healing, and spiritual renewal.
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-20">
            <h2 className="font-serif text-4xl text-stone-900 mb-12 text-center">Journey Through Time</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <motion.div
                whileHover={{ y: -8 }}
                className="p-8 bg-gradient-to-br from-stone-50 to-white rounded-3xl border border-stone-200 shadow-sm"
              >
                <Footprints className="text-stone-900 mb-4" size={36} />
                <h3 className="font-serif text-2xl font-bold text-stone-900 mb-3">52 AD</h3>
                <p className="text-stone-600 leading-relaxed">
                  St. Thomas the Apostle prays on the sacred hilltop of Malayattoor, blessing the land with his presence.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -8 }}
                className="p-8 bg-gradient-to-br from-stone-50 to-white rounded-3xl border border-stone-200 shadow-sm"
              >
                <Church className="text-stone-900 mb-4" size={36} />
                <h3 className="font-serif text-2xl font-bold text-stone-900 mb-3">16th Century</h3>
                <p className="text-stone-600 leading-relaxed">
                  Portuguese missionaries establish a church structure on the hilltop, recognizing its historical significance.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -8 }}
                className="p-8 bg-gradient-to-br from-stone-50 to-white rounded-3xl border border-stone-200 shadow-sm"
              >
                <Mountain className="text-stone-900 mb-4" size={36} />
                <h3 className="font-serif text-2xl font-bold text-stone-900 mb-3">1938</h3>
                <p className="text-stone-600 leading-relaxed">
                  The present church structure is consecrated, welcoming thousands of pilgrims annually to this holy site.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -8 }}
                className="p-8 bg-gradient-to-br from-stone-50 to-white rounded-3xl border border-stone-200 shadow-sm"
              >
                <Users className="text-stone-900 mb-4" size={36} />
                <h3 className="font-serif text-2xl font-bold text-stone-900 mb-3">1952</h3>
                <p className="text-stone-600 leading-relaxed">
                  Commemoration of 1900 years of St. Thomas's arrival in India draws massive crowds to Malayattoor.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -8 }}
                className="p-8 bg-gradient-to-br from-stone-50 to-white rounded-3xl border border-stone-200 shadow-sm"
              >
                <Cross className="text-stone-900 mb-4" size={36} />
                <h3 className="font-serif text-2xl font-bold text-stone-900 mb-3">1986</h3>
                <p className="text-stone-600 leading-relaxed">
                  Pope John Paul II mentions Malayattoor in his papal message, recognizing its significance to the faithful.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -8 }}
                className="p-8 bg-gradient-to-br from-stone-50 to-white rounded-3xl border border-stone-200 shadow-sm"
              >
                <Calendar className="text-stone-900 mb-4" size={36} />
                <h3 className="font-serif text-2xl font-bold text-stone-900 mb-3">Present Day</h3>
                <p className="text-stone-600 leading-relaxed">
                  Millions of pilgrims visit annually, especially during the feast week after Easter, seeking divine grace.
                </p>
              </motion.div>
            </div>
          </div>

          {/* The Pilgrimage Experience */}
          <div className="mb-20 bg-stone-50 rounded-3xl p-12">
            <h2 className="font-serif text-4xl text-stone-900 mb-8">The Pilgrimage Experience</h2>
            <div className="prose prose-stone prose-lg max-w-none text-stone-600 leading-relaxed space-y-6">
              <p>
                Every year, hundreds of thousands of pilgrims undertake the sacred journey to Malayattoor, 
                many climbing the hill barefoot as an act of devotion and penance. The annual feast, celebrated 
                for eight days after Easter, transforms the hilltop into a vibrant center of faith, prayer, and communal worship.
              </p>
              <p>
                The Syro-Malabar Church, one of the 23 Eastern Catholic Churches in communion with Rome, 
                preserves ancient liturgical traditions dating back to St. Thomas himself. The Holy Qurbana 
                (Eucharistic celebration) is offered in Syriac-Malayalam, maintaining a living connection to our apostolic roots.
              </p>
              <p className="text-lg font-medium text-stone-900 italic border-l-4 border-stone-900 pl-6">
                "Malayattoor is not just a church; it is a testament to faith that has endured for two millennia. 
                Here, every stone speaks of devotion, and every prayer echoes through the ages."
              </p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="p-12 bg-gradient-to-br from-stone-900 to-stone-800 rounded-3xl text-center text-white shadow-2xl">
            <Mountain className="mx-auto mb-6 text-stone-300" size={56} />
            <h3 className="font-serif text-4xl mb-4">Visit the Sacred Hilltop</h3>
            <p className="text-stone-300 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
              Experience the spiritual power of this ancient pilgrimage site. Walk where St. Thomas walked, 
              pray where he prayed, and be part of a tradition that spans two thousand years.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/services" className="inline-block bg-white text-stone-900 px-10 py-4 rounded-full font-bold hover:bg-stone-100 transition-all">
                View Service Times
              </Link>
              <Link to="/" className="inline-block bg-transparent border-2 border-white text-white px-10 py-4 rounded-full font-bold hover:bg-white/10 transition-all">
                Back to Home
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
