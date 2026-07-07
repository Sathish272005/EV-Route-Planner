import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Feature = ({ icon, title, desc, delay }) => (
  <div
    className="ev-card hover:neon-border transition-all duration-300 group animate-fade-in-up"
    style={{ animationDelay: `${delay}ms`, opacity: 0 }}
  >
    <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">{icon}</div>
    <h3 className="font-display font-bold text-white text-lg mb-2">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
  </div>
);

const Stat = ({ value, label }) => (
  <div className="text-center">
    <p className="font-display font-black text-4xl neon-text">{value}</p>
    <p className="text-slate-400 text-sm mt-1">{label}</p>
  </div>
);

export default function Landing() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen mesh-bg font-body">
      {/* Top nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-ev-green rounded-xl flex items-center justify-center text-ev-dark font-bold text-lg">⚡</div>
          <span className="font-display font-bold text-white text-xl">EV<span className="text-ev-green">Route</span></span>
        </div>
        <div className="flex gap-3">
          {user ? (
            <Link to="/dashboard" className="ev-btn-primary text-sm px-5 py-2">
              Dashboard →
            </Link>
          ) : (
            <>
              <Link to="/login" className="px-5 py-2 text-sm font-display text-slate-400 hover:text-white border border-ev-border hover:border-ev-green rounded-xl transition-all">
                Login
              </Link>
              <Link to="/register" className="ev-btn-primary text-sm px-5 py-2">
                Get Started
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero */}
      <div className="text-center px-6 py-20 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-ev-green/10 border border-ev-green/30 rounded-full px-4 py-2 text-ev-green text-sm font-display mb-8 animate-fade-in">
          <span className="w-2 h-2 bg-ev-green rounded-full animate-pulse" />
          Smart EV Trip Planning
        </div>

        <h1 className="font-display font-black text-6xl md:text-7xl text-white leading-tight mb-6 animate-fade-in-up">
          Plan Your<br />
          <span className="neon-text">Electric Journey</span>
        </h1>

        <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up animate-delay-100">
          Calculate routes, estimate battery consumption, and find charging stations along your path — all in one intelligent platform.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animate-delay-200">
          <Link to="/register" className="ev-btn-primary inline-flex items-center gap-2 text-base px-8 py-4">
            Start Planning Free ⚡
          </Link>
          <Link to="/login" className="inline-flex items-center gap-2 px-8 py-4 text-base font-display text-slate-300 border border-ev-border hover:border-ev-green rounded-xl transition-all">
            Sign In →
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-3xl mx-auto px-6 py-10">
        <div className="ev-card grid grid-cols-3 gap-8">
          <Stat value="500+" label="Charging Stations" />
          <Stat value="98%" label="Accuracy Rate" />
          <Stat value="0 CO₂" label="per trip planned" />
        </div>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="font-display font-bold text-3xl text-center text-white mb-12">
          Everything you need for <span className="neon-text">EV travel</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Feature delay={0} icon="🗺️" title="Smart Route Planning"
            desc="Enter start and destination, get optimal routes with real-time distance and duration estimates." />
          <Feature delay={100} icon="⚡" title="Battery Calculator"
            desc="Know exactly how much battery you'll use based on your vehicle's efficiency and capacity." />
          <Feature delay={200} icon="🔌" title="Charging Station Finder"
            desc="Discover nearby EV charging stations with availability status, charger type, and power output." />
          <Feature delay={300} icon="🛡️" title="Secure Authentication"
            desc="JWT-based auth keeps your data safe. Register once, plan routes anywhere." />
          <Feature delay={400} icon="📊" title="Route History"
            desc="All your past routes saved automatically. Review, repeat, or delete any previous trip." />
          <Feature delay={500} icon="🌍" title="Real Map Integration"
            desc="OpenStreetMap powered interactive maps with route polylines and station markers." />
        </div>
      </div>

      {/* CTA */}
      <div className="text-center px-6 py-16">
        <div className="ev-card max-w-lg mx-auto" style={{ boxShadow: '0 0 60px rgba(0,200,150,0.1)' }}>
          <p className="font-display font-black text-3xl text-white mb-3">Ready to go green?</p>
          <p className="text-slate-400 mb-6">Join thousands of EV drivers planning smarter trips.</p>
          <Link to="/register" className="ev-btn-primary inline-flex items-center gap-2 text-base px-8 py-4">
            Create Free Account ⚡
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-ev-border text-center py-6 text-slate-600 text-sm">
        <p>© 2024 EVRoute Planner · Built for a sustainable future ⚡</p>
      </footer>
    </div>
  );
}
