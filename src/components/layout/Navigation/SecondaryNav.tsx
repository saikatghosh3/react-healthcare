import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Video, Truck, MessageSquare, MapPin } from 'lucide-react';

const quickActions = [
  { to: '/video-consultation', label: 'Video Consultancy', icon: Video },
  { to: '/home-collection', label: 'Home Collection', icon: Truck },
  { to: '/feedback', label: 'Feedback', icon: MessageSquare },
];

export const SecondaryNav = () => {
  return (
    <div className="hidden bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-slate-400 md:block">
      <div className="flex h-9 items-center justify-between gap-4 px-3 text-xs sm:px-5 lg:px-6">
        <div className="flex items-center gap-5">
          <a
            href="tel:+12345678900"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Phone className="h-3.5 w-3.5 text-blue-400" />
            +1 (234) 567-8900
          </a>
          <a
            href="mailto:contact@healthcare.com"
            className="hidden items-center gap-1.5 transition-colors hover:text-white lg:inline-flex"
          >
            <Mail className="h-3.5 w-3.5 text-blue-400" />
            contact@healthcare.com
          </a>
          <span className="hidden items-center gap-1.5 lg:inline-flex">
            <MapPin className="h-3.5 w-3.5 text-blue-400" />
            123 Healthcare Ave, Medical City
          </span>
        </div>

        <div className="flex items-center gap-4">
          {quickActions.map(({ to, label, icon: Icon }, i) => (
            <Fragment key={to}>
              {i > 0 && <span className="h-3 w-px bg-white/10" />}
              <Link
                to={to}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Icon className="h-3.5 w-3.5 text-blue-400" />
                {label}
              </Link>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};
