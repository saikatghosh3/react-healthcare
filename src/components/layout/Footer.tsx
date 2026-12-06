import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ChevronDown,
} from 'lucide-react';

const quickLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Our Doctors', to: '/doctors' },
  { label: 'Our Services', to: '/services' },
  { label: 'Patient Portal', to: '/portal' },
  { label: 'FAQs', to: '/faq' },
  { label: 'Contact Us', to: '/contact' },
];

const serviceLinks = [
  { label: 'Medical Specialties', to: '/services' },
  { label: 'Health Packages', to: '/services' },
  { label: 'Preventive Care', to: '/services' },
  { label: 'Video Consultancy', to: '/video-consultation' },
  { label: 'Home Collection', to: '/home-collection' },
];

const socials = [
  { icon: Facebook, label: 'Facebook' },
  { icon: Twitter, label: 'Twitter' },
  { icon: Instagram, label: 'Instagram' },
  { icon: Linkedin, label: 'LinkedIn' },
];

const FooterColumn: React.FC<{
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}> = ({ title, defaultOpen = false, children }) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-white/10 pb-4 lg:border-none lg:pb-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-1 text-left lg:pointer-events-none"
        aria-expanded={open}
      >
        <h3 className="text-sm font-bold uppercase tracking-wider text-white">
          {title}
        </h3>
        <ChevronDown
          className={`h-4 w-4 text-slate-500 transition-transform lg:hidden ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div className={`${open ? 'mt-4 block' : 'hidden'} lg:mt-5 lg:block`}>
        {children}
      </div>
    </div>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr] lg:gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 shadow-card">
                <Heart className="h-6 w-6 text-white" />
              </span>
              <span className="text-2xl font-extrabold text-white">
                Health<span className="text-blue-500">Care</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Quality healthcare for over 20 years — compassionate care,
              advanced technology and a team of experts dedicated to your
              wellbeing.
            </p>
            <div className="mt-5 flex gap-2.5">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-all hover:-translate-y-0.5 hover:border-transparent hover:bg-blue-600 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <FooterColumn title="Quick Links" defaultOpen>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-slate-400 transition-colors hover:text-blue-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterColumn>

          {/* Services */}
          <FooterColumn title="Our Services">
            <ul className="space-y-2.5 text-sm">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-slate-400 transition-colors hover:text-blue-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterColumn>

          {/* Contact + newsletter */}
          <FooterColumn title="Get in Touch">
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" />
                <span className="text-slate-400">
                  123 Healthcare Ave, Medical City, MC 12345
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-blue-500" />
                <a
                  href="tel:+12345678900"
                  className="text-slate-400 transition-colors hover:text-blue-400"
                >
                  +1 (234) 567-8900
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-blue-500" />
                <a
                  href="mailto:contact@healthcare.com"
                  className="text-slate-400 transition-colors hover:text-blue-400"
                >
                  contact@healthcare.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-blue-500" />
                <span className="text-slate-400">Open 24/7 · Emergencies</span>
              </li>
            </ul>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-4 flex overflow-hidden rounded-full border border-white/10 bg-white/5 focus-within:border-blue-500"
            >
              <input
                type="email"
                placeholder="Email for health tips"
                aria-label="Email address"
                className="w-full bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex shrink-0 items-center bg-blue-600 px-4 text-white transition-colors hover:bg-blue-700"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </FooterColumn>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-5">
          <div className="flex flex-col items-center justify-between gap-3 text-xs text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} HealthCare. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <Link to="/privacy-policy" className="transition-colors hover:text-white">
                Privacy Policy
              </Link>
              <Link to="/terms" className="transition-colors hover:text-white">
                Terms of Service
              </Link>
              <Link to="/faq" className="transition-colors hover:text-white">
                FAQs
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
