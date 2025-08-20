import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/components/ui/use-toast';
import { 
  Star, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Shield, 
  Award,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  ArrowRight,
  Building,
  Globe,
  Heart
} from 'lucide-react';

function App() {
  const { toast } = useToast();

  const handleJoinNow = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
      duration: 5000,
    });
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/971559606050', '_blank');
  };

  const benefits = [
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "High Commission Rates",
      description: "Earn up to 15% commission on every successful booking with our competitive rates"
    },
    {
      icon: <Building className="w-8 h-8" />,
      title: "Exclusive Properties",
      description: "Access to premium UAE holiday homes and luxury properties not available elsewhere"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Trusted Partnership",
      description: "Join a reliable network with proven track record and secure payment systems"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Growing Market",
      description: "Tap into the booming UAE tourism market with year-round demand"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Marketing Support",
      description: "Get professional marketing materials and ongoing support from our team"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Recognition Program",
      description: "Top performers receive special recognition and additional incentives"
    }
  ];

  const stats = [
    { number: "500+", label: "Premium Properties" },
    { number: "95%", label: "Client Satisfaction" },
    { number: "15%", label: "Commission Rate" },
    { number: "24/7", label: "Support Available" }
  ];

  return (
    <>
      <Helmet>
        <title>Join SVIZONA Holiday Homes - UAE Property Affiliate Partnership</title>
        <meta name="description" content="Join our exclusive affiliate partnership program for UAE holiday rental properties. Earn high commissions, access premium properties, and grow your real estate business with SVIZONA Holiday Homes." />
        <meta property="og:title" content="Join SVIZONA Holiday Homes - UAE Property Affiliate Partnership" />
        <meta property="og:description" content="Join our exclusive affiliate partnership program for UAE holiday rental properties. Earn high commissions, access premium properties, and grow your real estate business with SVIZONA Holiday Homes." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900">
        {/* Header */}
        <header className="relative z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center space-x-3"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-orange-500 rounded-lg flex items-center justify-center">
                  <Building className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">SVIZONA</h1>
                  <p className="text-sm text-amber-300">Holiday Homes</p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="hidden md:flex items-center space-x-6"
              >
                <a href="#benefits" className="text-white hover:text-amber-300 transition-colors">Benefits</a>
                <a href="#how-it-works" className="text-white hover:text-amber-300 transition-colors">How It Works</a>
                <a href="#contact" className="text-white hover:text-amber-300 transition-colors">Contact</a>
                <Button onClick={handleJoinNow} className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold px-6">
                  Join Now
                </Button>
              </motion.div>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/50 to-indigo-900/50"></div>
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <p className="text-amber-300 font-semibold text-lg">Hello Real Estate Associates</p>
                  <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                    Be Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Partner</span> &
                  </h1>
                  <div className="space-y-2">
                    <p className="text-2xl text-white">Earn Regular Income,</p>
                    <p className="text-2xl text-white">Perks, Benefits and</p>
                    <p className="text-2xl text-white">Access to Exclusive Properties</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-400" />
                    <span className="text-white text-lg">Enhance Your Portfolio</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-400" />
                    <span className="text-white text-lg">Be Our Authorized Partner</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-400" />
                    <span className="text-white text-lg">High Compensation</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-amber-300 font-semibold text-xl">WhatsApp Now</p>
                  <Button 
                    onClick={handleWhatsApp}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold text-xl px-8 py-4 rounded-xl"
                  >
                    +971 559 6060 50
                  </Button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="relative bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
                  <img  
                    className="w-full h-96 object-cover rounded-2xl" 
                    alt="Professional real estate agent with tablet showing property network"
                   src="https://images.unsplash.com/photo-1561154464-82e9adf32764" />
                  
                  {/* Floating Elements */}
                  <motion.div 
                    animate={{ y: [-10, 10, -10] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute -top-4 -right-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full p-4"
                  >
                    <DollarSign className="w-8 h-8 text-white" />
                  </motion.div>
                  
                  <motion.div 
                    animate={{ y: [10, -10, 10] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                    className="absolute -bottom-4 -left-4 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full p-4"
                  >
                    <Heart className="w-8 h-8 text-white" />
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white/5 backdrop-blur-sm">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-white/80 text-lg">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="benefits" className="py-20">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Why Partner With <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">SVIZONA</span>?
              </h2>
              <p className="text-xl text-white/80 max-w-3xl mx-auto">
                Join our exclusive network and unlock unprecedented opportunities in the UAE's thriving holiday rental market
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 group"
                >
                  <div className="text-amber-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{benefit.title}</h3>
                  <p className="text-white/80 leading-relaxed">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20 bg-white/5 backdrop-blur-sm">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                How Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Partnership</span> Works
              </h2>
              <p className="text-xl text-white/80 max-w-3xl mx-auto">
                Simple steps to start earning with our affiliate program
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: "01",
                  title: "Join Our Network",
                  description: "Sign up and get verified as our authorized partner agent"
                },
                {
                  step: "02", 
                  title: "Access Properties",
                  description: "Browse our exclusive portfolio of premium UAE holiday homes"
                },
                {
                  step: "03",
                  title: "Earn Commissions",
                  description: "Bring clients and earn up to 15% commission on every booking"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="text-center relative"
                >
                  <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-white">{item.step}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-white/80 text-lg leading-relaxed">{item.description}</p>
                  
                  {index < 2 && (
                    <ArrowRight className="hidden md:block absolute top-10 -right-4 w-8 h-8 text-amber-400" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-r from-amber-500/20 to-orange-600/20 backdrop-blur-md rounded-3xl p-12 border border-amber-400/30 text-center"
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to Start <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Earning</span>?
              </h2>
              <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
                Join hundreds of successful agents who are already earning with our partnership program
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={handleWhatsApp}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold text-lg px-8 py-4 rounded-xl"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  WhatsApp Now
                </Button>
                <Button 
                  onClick={handleJoinNow}
                  variant="outline"
                  className="border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-white font-bold text-lg px-8 py-4 rounded-xl"
                >
                  Join Partnership
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-white/5 backdrop-blur-sm">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Touch</span>
              </h2>
              <p className="text-xl text-white/80 max-w-3xl mx-auto">
                Ready to discuss partnership opportunities? Contact us today
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 text-center"
              >
                <Phone className="w-12 h-12 text-amber-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
                <p className="text-white/80">+971 559 6060 50</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 text-center"
              >
                <Mail className="w-12 h-12 text-amber-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Email</h3>
                <p className="text-white/80">partnerships@svizona.com</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 text-center"
              >
                <MapPin className="w-12 h-12 text-amber-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Location</h3>
                <p className="text-white/80">Dubai, UAE</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-white/20">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center space-x-3 mb-4 md:mb-0">
                <div className="w-10 h-10 bg-gradient-to-r from-amber-400 to-orange-500 rounded-lg flex items-center justify-center">
                  <Building className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="text-lg font-bold text-white">SVIZONA Holiday Homes</span>
                </div>
              </div>
              <p className="text-white/60">© 2024 SVIZONA Holiday Homes. All rights reserved.</p>
            </div>
          </div>
        </footer>

        <Toaster />
      </div>
    </>
  );
}

export default App;