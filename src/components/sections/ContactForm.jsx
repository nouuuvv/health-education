import React from 'react';
import { motion } from 'framer-motion';

const ContactForm = () => {
  return (
    <section className="w-full py-20 px-6 max-w-3xl mx-auto flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12 text-center"
      >
        <h2 className="text-4xl font-bold mb-4">Connect With Us</h2>
        <p className="text-gray-400">Have feedback or questions? Drop a message below.</p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="glassmorphism p-8 md:p-12 flex flex-col gap-6"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="flex flex-col md:flex-row gap-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-wellness-cyan focus:bg-white/10 transition-all text-white placeholder-gray-400"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-wellness-cyan focus:bg-white/10 transition-all text-white placeholder-gray-400"
          />
        </div>
        <textarea
          placeholder="Your Message..."
          rows="5"
          className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-wellness-cyan focus:bg-white/10 transition-all text-white placeholder-gray-400 resize-none"
        ></textarea>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-wellness-cyan to-wellness-green text-white font-bold py-4 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-shadow"
        >
          Send Message
        </motion.button>
      </motion.form>
    </section>
  );
};

export default ContactForm;
