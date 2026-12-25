import React, { useState } from 'react';
import PageBanner from '../components/PageBanner';
import { Phone, Mail, MapPin } from 'lucide-react';
const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Bridal Consultation',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
        <PageBanner/>
    <div className="bg-[#fdfbf7]">
      {/* Header */}
      <div className="bg-[#1a0f0d] text-white py-16 px-4 text-center hidden">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold text-[#d4af37] mb-3">Contact Us</h1>
          <p className="text-stone-300 text-base md:text-lg">
            Book a private bridal consultation or reach out with your queries.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left: Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            <div> 
              <h2 className="text-2xl font-bold text-[#1a0f0d] mb-2">Get in Touch</h2>
              <p className="text-stone-600 text-sm leading-relaxed">
                Planning your wedding jewellery? Our bridal experts are happy to assist you with custom designs, gold schemes, and private showroom appointments.
              </p>
            </div>
<div className="space-y-4">
  {/* Customer Care & Bridal Desk */}
  <div className="p-4 bg-white/85 backdrop-blur-md rounded-xl shadow-sm border border-[#d4af37]/40 flex items-start gap-3.5">
    <div className="w-10 h-10 rounded-full bg-[#801818] text-[#F6E299] flex items-center justify-center shrink-0">
      <Phone size={18} />
    </div>
    <div>
      <h6 className="font-serif font-bold text-sm text-[#1a0f0d] mb-0.5">
        Customer  Desk
      </h6>
      <a
        href="tel:+918041238916"
        className="text-sm text-stone-600 hover:text-[#801818] transition"
      >
         +91 80 1234 5678 / +91 98765 43210 (10:30 AM – 8:30 PM)
      </a>
    </div>
  </div>

  {/* Email Support */}
  <div className="p-4 bg-white/85 backdrop-blur-md rounded-xl shadow-sm border border-[#d4af37]/40 flex items-start gap-3.5">
    <div className="w-10 h-10 rounded-full bg-[#801818] text-[#F6E299] flex items-center justify-center shrink-0">
      <Mail size={18} />
    </div>
    <div>
      <h6 className="font-serif font-bold text-sm text-[#1a0f0d] mb-0.5">
        Email Support
      </h6>
      <a
        href="mailto:concierge@geethajewells.com"
        className="text-sm text-stone-600 hover:text-[#801818] transition"
      >
        care@gayatrijewellery.com
      </a>
    </div>
  </div>

  {/* Flagship Head Office */}
  <div className="p-4 bg-white/85 backdrop-blur-md rounded-xl shadow-sm border border-[#d4af37]/40 flex items-start gap-3.5">
    <div className="w-10 h-10 rounded-full bg-[#801818] text-[#F6E299] flex items-center justify-center shrink-0">
      <MapPin size={18} />
    </div>
    <div>
      <h6 className="font-serif font-bold text-sm text-[#1a0f0d] mb-0.5">
       Office
      </h6>
      <p className="text-sm text-stone-600">
        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
      </p>
    </div>
  </div>
</div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-10 rounded-lg shadow-sm border border-stone-100">
              <h3 className="text-xl font-bold text-[#1a0f0d] mb-6">Send Us a Message</h3>
              
              {submitted ? (
                <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-sm">
                  Thank you, <strong>{formData.name}</strong>! Our bridal team will contact you shortly.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1.5">Full Name *</label>
                      <input 
                        type="text" 
                        name="name" 
                        required 
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 text-sm border border-stone-300 rounded focus:outline-none focus:border-[#d4af37]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1.5">Phone Number *</label>
                      <input 
                        type="tel" 
                        name="phone" 
                        required 
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 text-sm border border-stone-300 rounded focus:outline-none focus:border-[#d4af37]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1.5">Email Address</label>
                      <input 
                        type="email" 
                        name="email" 
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 text-sm border border-stone-300 rounded focus:outline-none focus:border-[#d4af37]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1.5">Inquiry Type</label>
                      <select 
                        name="subject" 
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 text-sm border border-stone-300 rounded bg-white focus:outline-none focus:border-[#d4af37]"
                      >
                        <option value="Bridal Consultation">Book Bridal Consultation</option>
                        <option value="Custom Design">Custom Jewellery Design</option>
                        <option value="Gold Saving Scheme">Gold Saving Scheme</option>
                        <option value="General Query">General Query</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1.5">Message *</label>
                    <textarea 
                      name="message" 
                      rows="4" 
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 text-sm border border-stone-300 rounded focus:outline-none focus:border-[#d4af37]"
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    className="bg-[#1a0f0d] text-white px-8 py-3 rounded text-sm font-semibold hover:bg-stone-800 transition"
                  >
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
    </>
  );
};

export default ContactUs;
