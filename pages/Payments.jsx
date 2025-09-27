import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Heart, 
  CreditCard, 
  DollarSign, 
  Calendar, 
  User, 
  Mail, 
  Phone, 
  MapPin,
  Shield,
  CheckCircle,
  Gift,
  Repeat,
  Zap
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import LiquidChrome from "./LiquidChrome";

export default function DonationScreen() {
  const { user } = useAuth();
  const [donationAmount, setDonationAmount] = useState("");
  const [customAmount, setCustomAmount] = useState("");
  const [donationType, setDonationType] = useState("one-time");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [donorInfo, setDonorInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    anonymous: false
  });
  const [step, setStep] = useState(1); // 1: Amount, 2: Info, 3: Payment, 4: Confirmation
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Predefined donation amounts
  const presetAmounts = [25, 50, 100, 250, 500, 1000];

  useEffect(() => {
    if (user) {
      setDonorInfo(prev => ({
        ...prev,
        name: user.displayName || "",
        email: user.email || ""
      }));
    }
  }, [user]);

  const handleAmountSelect = (amount) => {
    setDonationAmount(amount.toString());
    setCustomAmount("");
  };

  const handleCustomAmountChange = (value) => {
    setCustomAmount(value);
    setDonationAmount("");
  };

  const handleDonorInfoChange = (field, value) => {
    setDonorInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateStep1 = () => {
    const amount = customAmount || donationAmount;
    if (!amount || parseFloat(amount) <= 0) {
      setError("Please enter a valid donation amount");
      return false;
    }
    if (parseFloat(amount) > 10000) {
      setError("Maximum donation amount is $10,000");
      return false;
    }
    setError("");
    return true;
  };

  const validateStep2 = () => {
    if (!donorInfo.anonymous) {
      if (!donorInfo.name.trim()) {
        setError("Please enter your name");
        return false;
      }
      if (!donorInfo.email.trim()) {
        setError("Please enter your email");
        return false;
      }
    }
    setError("");
    return true;
  };

  const handleNext = () => {
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
    setError("");
  };

  const processDonation = async () => {
    setLoading(true);
    setError("");

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Save donation to Firestore
      const donationData = {
        amount: parseFloat(customAmount || donationAmount),
        type: donationType,
        paymentMethod,
        donorInfo: {
          ...donorInfo,
          userId: user?.uid || null
        },
        status: "completed",
        createdAt: serverTimestamp(),
        anonymous: donorInfo.anonymous
      };

      await addDoc(collection(db, "donations"), donationData);
      
      setStep(4); // Success step
    } catch (err) {
      setError("Payment processing failed. Please try again.");
      console.error("Donation error:", err);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setDonationAmount("");
    setCustomAmount("");
    setDonationType("one-time");
    setPaymentMethod("card");
    setDonorInfo({
      name: "",
      email: "",
      phone: "",
      address: "",
      anonymous: false
    });
    setStep(1);
    setError("");
  };

  const getCurrentAmount = () => {
    return parseFloat(customAmount || donationAmount || 0);
  };

  return (
    <div className="min-h-screen relative bg-transparent">
      {/* LiquidChrome Background */}
      <div className="fixed inset-0 z-0">
        <LiquidChrome
          baseColor={[0.05, 0.05, 0.1]}
          speed={0.3}
          amplitude={0.5}
          frequencyX={2.5}
          frequencyY={2.5}
          interactive={true}
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 min-h-screen bg-transparent">
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-3 mb-4">
              <Heart className="w-12 h-12 text-red-400 drop-shadow-lg" />
              <h1 className="text-5xl font-bold drop-shadow-2xl">
                <span className="bg-gradient-to-r from-red-400 via-pink-500 to-purple-500 bg-clip-text text-transparent animate-gradient-x">
                  Support Our Cause
                </span>
              </h1>
            </div>
            <p className="text-gray-200 text-lg max-w-2xl mx-auto backdrop-blur-sm bg-white/10 rounded-xl p-4">
              Your generous donation helps us continue our mission and make a difference in our community.
            </p>
          </motion.div>

          {/* Progress Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-6 mb-8 border border-white/20"
          >
            <div className="flex justify-between items-center mb-6">
              {[1, 2, 3, 4].map((stepNumber) => (
                <div key={stepNumber} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    step >= stepNumber 
                      ? 'bg-blue-500 border-blue-500 text-white' 
                      : 'border-gray-400 text-gray-400'
                  } transition-all duration-300`}>
                    {step > stepNumber ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      stepNumber
                    )}
                  </div>
                  {stepNumber < 4 && (
                    <div className={`w-20 h-1 mx-2 ${
                      step > stepNumber ? 'bg-blue-500' : 'bg-gray-400'
                    } transition-all duration-300`} />
                  )}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-4 gap-4 text-center text-sm text-gray-200">
              <div>Amount</div>
              <div>Your Info</div>
              <div>Payment</div>
              <div>Confirmation</div>
            </div>
          </motion.div>

          {/* Donation Form */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-6 border border-white/20"
              >
                {/* Step 1: Donation Amount */}
                {step === 1 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-white mb-4">Select Donation Amount</h2>
                    
                    {/* Donation Type */}
                    <div className="space-y-3">
                      <label className="text-gray-200 font-medium">Donation Type</label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          onClick={() => setDonationType("one-time")}
                          className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                            donationType === "one-time" 
                              ? "border-blue-500 bg-blue-500/20" 
                              : "border-white/20 hover:border-white/40"
                          }`}
                        >
                          <Zap className="w-6 h-6 mx-auto mb-2 text-white" />
                          <span className="text-white font-medium">One-Time</span>
                        </button>
                        <button
                          onClick={() => setDonationType("monthly")}
                          className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                            donationType === "monthly" 
                              ? "border-green-500 bg-green-500/20" 
                              : "border-white/20 hover:border-white/40"
                          }`}
                        >
                          <Repeat className="w-6 h-6 mx-auto mb-2 text-white" />
                          <span className="text-white font-medium">Monthly</span>
                        </button>
                      </div>
                    </div>

                    {/* Preset Amounts */}
                    <div className="space-y-3">
                      <label className="text-gray-200 font-medium">Select Amount</label>
                      <div className="grid grid-cols-3 gap-3">
                        {presetAmounts.map((amount) => (
                          <button
                            key={amount}
                            onClick={() => handleAmountSelect(amount)}
                            className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                              donationAmount === amount.toString() 
                                ? "border-purple-500 bg-purple-500/20" 
                                : "border-white/20 hover:border-white/40"
                            }`}
                          >
                            <span className="text-white font-bold text-lg">${amount}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Custom Amount */}
                    <div className="space-y-3">
                      <label className="text-gray-200 font-medium">Or Enter Custom Amount</label>
                      <div className="relative">
                        <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-300 w-5 h-5" />
                        <input
                          type="number"
                          placeholder="0.00"
                          value={customAmount}
                          onChange={(e) => handleCustomAmountChange(e.target.value)}
                          className="w-full pl-12 pr-4 py-3 border border-white/30 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-transparent bg-white/20 backdrop-blur-sm text-white placeholder-gray-300"
                          min="1"
                          max="10000"
                          step="0.01"
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="p-3 bg-red-500/20 text-red-200 rounded-lg backdrop-blur-sm">
                        {error}
                      </div>
                    )}
                  </div>
                )}

                {/* Step 2: Donor Information */}
                {step === 2 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-white mb-4">Your Information</h2>
                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          id="anonymous"
                          checked={donorInfo.anonymous}
                          onChange={(e) => handleDonorInfoChange("anonymous", e.target.checked)}
                          className="w-5 h-5 rounded border-white/30 bg-white/20"
                        />
                        <label htmlFor="anonymous" className="text-gray-200">
                          Make this donation anonymous
                        </label>
                      </div>

                      {!donorInfo.anonymous && (
                        <>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="relative">
                              <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-300 w-5 h-5" />
                              <input
                                type="text"
                                placeholder="Full Name"
                                value={donorInfo.name}
                                onChange={(e) => handleDonorInfoChange("name", e.target.value)}
                                className="w-full pl-12 pr-4 py-3 border border-white/30 rounded-xl focus:ring-2 focus:ring-blue-400 bg-white/20 backdrop-blur-sm text-white placeholder-gray-300"
                              />
                            </div>
                            <div className="relative">
                              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-300 w-5 h-5" />
                              <input
                                type="email"
                                placeholder="Email Address"
                                value={donorInfo.email}
                                onChange={(e) => handleDonorInfoChange("email", e.target.value)}
                                className="w-full pl-12 pr-4 py-3 border border-white/30 rounded-xl focus:ring-2 focus:ring-blue-400 bg-white/20 backdrop-blur-sm text-white placeholder-gray-300"
                              />
                            </div>
                          </div>

                          <div className="relative">
                            <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-300 w-5 h-5" />
                            <input
                              type="tel"
                              placeholder="Phone Number (Optional)"
                              value={donorInfo.phone}
                              onChange={(e) => handleDonorInfoChange("phone", e.target.value)}
                              className="w-full pl-12 pr-4 py-3 border border-white/30 rounded-xl focus:ring-2 focus:ring-blue-400 bg-white/20 backdrop-blur-sm text-white placeholder-gray-300"
                            />
                          </div>

                          <div className="relative">
                            <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-300 w-5 h-5" />
                            <input
                              type="text"
                              placeholder="Address (Optional)"
                              value={donorInfo.address}
                              onChange={(e) => handleDonorInfoChange("address", e.target.value)}
                              className="w-full pl-12 pr-4 py-3 border border-white/30 rounded-xl focus:ring-2 focus:ring-blue-400 bg-white/20 backdrop-blur-sm text-white placeholder-gray-300"
                            />
                          </div>
                        </>
                      )}
                    </div>

                    {error && (
                      <div className="p-3 bg-red-500/20 text-red-200 rounded-lg backdrop-blur-sm">
                        {error}
                      </div>
                    )}
                  </div>
                )}

                {/* Step 3: Payment Method */}
                {step === 3 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-white mb-4">Payment Method</h2>
                    
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <button
                          onClick={() => setPaymentMethod("card")}
                          className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                            paymentMethod === "card" 
                              ? "border-blue-500 bg-blue-500/20" 
                              : "border-white/20 hover:border-white/40"
                          }`}
                        >
                          <CreditCard className="w-8 h-8 mx-auto mb-2 text-white" />
                          <span className="text-white font-medium">Credit/Debit Card</span>
                        </button>
                        <button
                          onClick={() => setPaymentMethod("paypal")}
                          className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                            paymentMethod === "paypal" 
                              ? "border-blue-500 bg-blue-500/20" 
                              : "border-white/20 hover:border-white/40"
                          }`}
                        >
                          <CreditCard className="w-8 h-8 mx-auto mb-2 text-white" />
                          <span className="text-white font-medium">PayPal</span>
                        </button>
                      </div>

                      {/* Payment Form (simplified) */}
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <input
                            type="text"
                            placeholder="Card Number"
                            className="w-full px-4 py-3 border border-white/30 rounded-xl bg-white/20 backdrop-blur-sm text-white placeholder-gray-300"
                          />
                          <input
                            type="text"
                            placeholder="CVC"
                            className="w-full px-4 py-3 border border-white/30 rounded-xl bg-white/20 backdrop-blur-sm text-white placeholder-gray-300"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <input
                            type="text"
                            placeholder="MM/YY"
                            className="w-full px-4 py-3 border border-white/30 rounded-xl bg-white/20 backdrop-blur-sm text-white placeholder-gray-300"
                          />
                          <input
                            type="text"
                            placeholder="ZIP Code"
                            className="w-full px-4 py-3 border border-white/30 rounded-xl bg-white/20 backdrop-blur-sm text-white placeholder-gray-300"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 bg-green-500/20 rounded-lg">
                        <Shield className="w-5 h-5 text-green-400" />
                        <span className="text-green-200 text-sm">Your payment information is secure and encrypted</span>
                      </div>
                    </div>

                    {error && (
                      <div className="p-3 bg-red-500/20 text-red-200 rounded-lg backdrop-blur-sm">
                        {error}
                      </div>
                    )}
                  </div>
                )}

                {/* Step 4: Confirmation */}
                {step === 4 && (
                  <div className="text-center space-y-6">
                    <CheckCircle className="w-20 h-20 text-green-400 mx-auto" />
                    <h2 className="text-3xl font-bold text-white">Thank You!</h2>
                    <p className="text-gray-200 text-lg">
                      Your donation of <span className="text-green-400 font-bold">${getCurrentAmount().toFixed(2)}</span> has been processed successfully.
                    </p>
                    <p className="text-gray-300">
                      A confirmation email has been sent to {donorInfo.email || "your email address"}.
                    </p>
                    <div className="flex gap-4 justify-center">
                      <button
                        onClick={resetForm}
                        className="px-6 py-3 bg-blue-600/80 text-white rounded-xl hover:bg-blue-700/80 transition-colors backdrop-blur-sm"
                      >
                        Make Another Donation
                      </button>
                      <button className="px-6 py-3 border border-white/30 text-white rounded-xl hover:bg-white/10 transition-colors">
                        View Receipt
                      </button>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                {step < 4 && (
                  <div className="flex justify-between pt-6">
                    <button
                      onClick={handleBack}
                      disabled={step === 1}
                      className={`px-6 py-3 rounded-xl transition-colors ${
                        step === 1 
                          ? "border border-white/20 text-gray-400 cursor-not-allowed" 
                          : "border border-white/30 text-white hover:bg-white/10"
                      }`}
                    >
                      Back
                    </button>
                    
                    <button
                      onClick={step === 3 ? processDonation : handleNext}
                      disabled={loading}
                      className="px-6 py-3 bg-blue-600/80 text-white rounded-xl hover:bg-blue-700/80 transition-colors backdrop-blur-sm flex items-center gap-2"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Processing...
                        </>
                      ) : step === 3 ? (
                        <>
                          <CreditCard className="w-4 h-4" />
                          Complete Donation
                        </>
                      ) : (
                        "Continue"
                      )}
                    </button>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Donation Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-6 border border-white/20 sticky top-6"
              >
                <h3 className="text-xl font-bold text-white mb-4">Donation Summary</h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-gray-200">
                    <span>Amount:</span>
                    <span className="text-white font-bold">${getCurrentAmount().toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-200">
                    <span>Type:</span>
                    <span className="text-white capitalize">{donationType}</span>
                  </div>
                  
                  {donationType === "monthly" && (
                    <div className="flex justify-between text-gray-200">
                      <span>Monthly Total:</span>
                      <span className="text-green-400 font-bold">${getCurrentAmount().toFixed(2)}/month</span>
                    </div>
                  )}
                  
                  <div className="border-t border-white/20 pt-3">
                    <div className="flex justify-between text-lg font-bold text-white">
                      <span>Total:</span>
                      <span>${getCurrentAmount().toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Impact Message */}
                <div className="mt-6 p-4 bg-green-500/20 rounded-xl">
                  <Gift className="w-6 h-6 text-green-400 mb-2" />
                  <p className="text-green-200 text-sm">
                    Your donation will help support our community programs and initiatives.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}