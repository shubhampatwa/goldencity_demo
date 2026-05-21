import { motion } from 'framer-motion';
import { FiUsers, FiDollarSign, FiGlobe, FiShield, FiBriefcase, FiAward } from 'react-icons/fi';
import { FaBitcoin, FaEthereum, FaHandshake } from 'react-icons/fa';
import { SiChainlink } from 'react-icons/si';
import MehdiRezakhani_Pic from '../assets/MehdiRezakhani2.jpeg';

function About() {
  const stats = [
    { value: '$250M+', label: 'Property Transactions', icon: FiDollarSign },
    { value: '15,000+', label: 'Active Investors', icon: FiUsers },
    { value: '45+', label: 'Countries Served', icon: FiGlobe },
    { value: '100%', label: 'Secure Transactions', icon: FiShield }
  ];

  const team = [
    { name: 'Julien C.', role: 'CEO & Founder', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', bio: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi amet debiti' },
    { name: 'Roman Cole', role: 'CTO', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80', bio: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi amet debiti' },
    { name: 'Mehdi Rezakhani', role: 'Web & Mobile Developer', image: MehdiRezakhani_Pic, bio: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi amet debiti' },
    { name: 'Yuliia Kryvobok', role: 'Software Engineer', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80', bio: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi amet debiti' }
  ];

  const partners = [
    { name: 'Bitcoin', icon: FaBitcoin, color: 'text-orange-500' },
    { name: 'Ethereum', icon: FaEthereum, color: 'text-purple-500 dark:text-purple-400' },
    { name: 'Chainlink', icon: SiChainlink, color: 'text-blue-500 dark:text-blue-400' }
  ];

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-950">
      {/* Hero Section */}
      <section className="relative bg-secondary-900 dark:bg-secondary-950 text-white py-20 sm:py-24 overflow-hidden border-b border-secondary-800">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary-500/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-primary-800/30 blur-3xl" />
        <div className="container relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Revolutionizing Real Estate Investment
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-secondary-200">
              We're bridging the gap between traditional real estate and cryptocurrency,
              making property investment accessible, secure, and transparent through blockchain technology.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-secondary-900 border border-transparent dark:border-secondary-800 rounded-lg p-6 text-center shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-4 text-primary-600 dark:text-primary-400" />
                <div className="text-2xl sm:text-3xl font-bold text-secondary-900 dark:text-white mb-2">{stat.value}</div>
                <div className="text-secondary-600 dark:text-secondary-300 text-sm sm:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white dark:bg-secondary-900/40">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold mb-6 text-secondary-900 dark:text-white">Our Mission</h2>
            <p className="text-base sm:text-lg text-secondary-600 dark:text-secondary-300">
              To democratize real estate investment by leveraging blockchain technology,
              making property ownership accessible to investors worldwide through
              fractional ownership and cryptocurrency transactions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: FaHandshake, title: 'Accessibility', text: 'Making real estate investment available to everyone through fractional ownership and cryptocurrency payments.' },
              { icon: FiShield, title: 'Security', text: 'Ensuring secure transactions through blockchain technology and smart contracts.' },
              { icon: FiGlobe, title: 'Global Reach', text: 'Connecting property investors and opportunities worldwide through our platform.' }
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="text-center"
              >
                <div className="bg-primary-50 dark:bg-primary-950/50 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <card.icon className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-secondary-900 dark:text-white">{card.title}</h3>
                <p className="text-secondary-600 dark:text-secondary-300">{card.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12 text-secondary-900 dark:text-white">Our Leadership Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-secondary-900 border border-transparent dark:border-secondary-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <img src={member.image} alt={member.name} className="w-full h-64 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 text-secondary-900 dark:text-white">{member.name}</h3>
                  <p className="text-primary-600 dark:text-primary-400 font-medium mb-4">{member.role}</p>
                  <p className="text-secondary-600 dark:text-secondary-300 text-sm">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 bg-white dark:bg-secondary-900/40">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12 text-secondary-900 dark:text-white">Supported Cryptocurrencies</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <partner.icon className={`w-16 h-16 mx-auto mb-4 ${partner.color}`} />
                <h3 className="text-xl font-semibold text-secondary-900 dark:text-white">{partner.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12 text-secondary-900 dark:text-white">Recognition & Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {[
              { icon: FiAward, title: 'Best Blockchain Innovation', sub: 'Real Estate Tech Awards 2024' },
              { icon: FiBriefcase, title: 'Fastest Growing PropTech', sub: 'Forbes Innovation 2024' },
              { icon: FiShield, title: 'Most Secure Platform', sub: 'Blockchain Security Excellence 2024' }
            ].map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-white dark:bg-secondary-900 border border-transparent dark:border-secondary-800 p-6 rounded-lg shadow-md text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <a.icon className="w-12 h-12 mx-auto mb-4 text-primary-600 dark:text-primary-400" />
                <h3 className="text-xl font-semibold mb-2 text-secondary-900 dark:text-white">{a.title}</h3>
                <p className="text-secondary-600 dark:text-secondary-300">{a.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
