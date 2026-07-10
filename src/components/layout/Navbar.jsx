import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center glassmorphism border-b-0 rounded-none bg-wellness-navy/50">
      <div className="text-xl font-bold tracking-wider text-wellness-cyan">HealthFlow</div>
      <div className="hidden md:flex gap-8 items-center text-sm font-medium">
        <a href="#topics" className="hover:text-wellness-green transition-colors">Topics</a>
        <a href="#tips" className="hover:text-wellness-green transition-colors">Daily Tips</a>
        <a href="#body" className="hover:text-wellness-green transition-colors">Awareness</a>
        <a href="#habits" className="hover:text-wellness-green transition-colors">Habits</a>
      </div>
      <button className="glass-button px-5 py-2 rounded-full text-sm font-semibold">Join Journey</button>
    </nav>
  );
};

export default Navbar;
