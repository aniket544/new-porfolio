import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    setStatus('Opening your email client...');
    window.location.href = `mailto:contact@ovincodex.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="min-h-screen bg-[#09090b] border-t border-zinc-900/60 py-24 px-6 md:px-16 flex items-center justify-center font-mono">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Information Block (Takes 5 Columns) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="text-zinc-600 text-xs tracking-widest uppercase">// 04. Data Transmission</div>
          <h3 className="text-3xl md:text-4xl font-bold tracking-tighter text-white uppercase leading-none">
            Start A <br />Project Node.
          </h3>
          <p className="text-zinc-400 font-sans text-xs leading-relaxed max-w-sm">
            Have an architecture layout, a custom CRM pipeline, or a high-performance system engine to build? Reach out directly through the data terminal or secure email routing.
          </p>
          
          <div className="space-y-2 text-xs text-zinc-500">
            <div><span className="text-zinc-700">ROUTING //</span> contact@ovincodex.com</div>
            <div><span className="text-zinc-700">LOCATION //</span> India // Global Remote</div>
          </div>
        </div>

        {/* Right Input Terminal Form (Takes 7 Columns) */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 w-full space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-zinc-600 uppercase tracking-wider">// Identification / Name</label>
              <input 
                type="text" 
                required
                className="w-full bg-black border border-zinc-900 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-zinc-750 transition-colors font-sans"
                placeholder="Your name or organization"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-zinc-600 uppercase tracking-wider">// Routing / Email</label>
              <input 
                type="email" 
                required
                className="w-full bg-black border border-zinc-900 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-zinc-750 transition-colors font-sans"
                placeholder="name@domain.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-zinc-600 uppercase tracking-wider">// Scope Details / Message</label>
            <textarea 
              rows="5"
              required
              className="w-full bg-black border border-zinc-900 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-zinc-750 transition-colors font-sans resize-none"
              placeholder="Describe the system framework or project objectives..."
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
            />
          </div>

          <button 
            type="submit"
            className="w-full sm:w-auto px-8 py-3 bg-white text-black font-bold text-xs uppercase rounded-xl hover:bg-zinc-200 transition-colors cursor-pointer block text-center"
          >
            Initiate Connection  
          </button>
          {status && (
            <p role="status" className="text-[11px] text-zinc-500">
              {status}
            </p>
          )}
        </form>

      </div>
    </section>
  );
};

export default Contact;