import { motion } from "motion/react";
import { Heart, ShieldCheck, CreditCard, Smartphone, Landmark, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function Donations() {
  const [amount, setAmount] = useState<string>("50");
  const [customAmount, setCustomAmount] = useState<string>("");

  const presetAmounts = ["20", "50", "100", "250", "500"];

  return (
    <div className="pt-24 pb-24 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Side: Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-stone-400 uppercase tracking-widest text-xs font-bold mb-4 block">Generosity</span>
            <h1 className="font-serif text-5xl md:text-6xl text-stone-900 mb-8 leading-tight">Support Our <span className="italic">Mission</span></h1>
            <p className="text-stone-600 text-lg mb-12 leading-relaxed max-w-lg">
              Your generosity enables us to serve our community, support global missions, and maintain our worship spaces. Every gift, no matter the size, makes a difference.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center flex-shrink-0 shadow-sm border border-stone-100">
                  <ShieldCheck className="text-stone-900" size={24} />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-bold text-stone-900 mb-2">Secure Giving</h4>
                  <p className="text-stone-500">Your transactions are encrypted and processed securely through our trusted partners.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center flex-shrink-0 shadow-sm border border-stone-100">
                  <Heart className="text-stone-900" size={24} />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-bold text-stone-900 mb-2">Tax Deductible</h4>
                  <p className="text-stone-500">Grace Community Church is a registered non-profit organization. All donations are tax-deductible.</p>
                </div>
              </div>
            </div>

            <div className="mt-16 p-8 bg-white rounded-3xl border border-stone-200 shadow-sm">
              <h4 className="font-serif text-xl font-bold text-stone-900 mb-4">Other Ways to Give</h4>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-stone-600">
                  <Landmark size={20} className="text-stone-400" />
                  <span>Bank Transfer: 01-2345-6789012-00</span>
                </div>
                <div className="flex items-center gap-4 text-stone-600">
                  <Smartphone size={20} className="text-stone-400" />
                  <span>Mobile Pay: @gracecommunity</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Donation Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-stone-100"
          >
            <h3 className="font-serif text-3xl font-bold text-stone-900 mb-8">Make a Donation</h3>
            
            <div className="space-y-8">
              {/* Amount Selection */}
              <div>
                <label className="block text-sm font-bold text-stone-400 uppercase tracking-widest mb-4">Select Amount</label>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {presetAmounts.map((preset) => (
                    <button
                      key={preset}
                      onClick={() => {
                        setAmount(preset);
                        setCustomAmount("");
                      }}
                      className={`py-4 rounded-2xl font-bold transition-all border ${
                        amount === preset && !customAmount
                          ? "bg-stone-900 text-white border-stone-900"
                          : "bg-white text-stone-600 border-stone-200 hover:border-stone-400"
                      }`}
                    >
                      ${preset}
                    </button>
                  ))}
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 font-bold">$</span>
                    <input
                      type="number"
                      placeholder="Custom"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        setAmount("");
                      }}
                      className={`w-full py-4 pl-8 pr-4 rounded-2xl font-bold border transition-all focus:outline-none ${
                        customAmount
                          ? "border-stone-900 ring-1 ring-stone-900"
                          : "border-stone-200 focus:border-stone-400"
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <label className="block text-sm font-bold text-stone-400 uppercase tracking-widest mb-4">Payment Method</label>
                <div className="grid grid-cols-2 gap-4">
                  <button className="flex items-center justify-center gap-3 py-4 rounded-2xl border border-stone-900 bg-stone-50 font-bold text-stone-900">
                    <CreditCard size={20} /> Card
                  </button>
                  <button className="flex items-center justify-center gap-3 py-4 rounded-2xl border border-stone-200 hover:border-stone-400 transition-all font-bold text-stone-600">
                    <Smartphone size={20} /> Digital
                  </button>
                </div>
              </div>

              {/* Form Fields */}
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full p-4 rounded-2xl border border-stone-200 focus:border-stone-400 focus:outline-none transition-all"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full p-4 rounded-2xl border border-stone-200 focus:border-stone-400 focus:outline-none transition-all"
                />
              </div>

              <button className="w-full bg-stone-900 text-white py-5 rounded-2xl font-bold text-lg hover:bg-stone-800 transition-all shadow-lg shadow-stone-200 flex items-center justify-center gap-2">
                Complete Donation <ArrowRight size={20} />
              </button>

              <p className="text-center text-stone-400 text-xs leading-relaxed">
                By clicking "Complete Donation", you agree to our terms of service and privacy policy. 
                Your gift is processed securely.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
