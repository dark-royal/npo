'use client';

import { Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-primary-foreground py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Organization Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <img
                src="/images/whatsapp-20image-202026-01-27-20at-205.jpeg"
                alt="NPO Logo"
                className="h-8 w-8 rounded"
              />
              NPO
            </h3>
            <p className="text-foreground/70 text-sm leading-relaxed">
              Nigerian Physicians Ontario - Advancing healthcare excellence and professional development
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>
                <a href="#about" className="hover:text-primary-foreground transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#mission" className="hover:text-primary-foreground transition-colors">
                  Mission & Vision
                </a>
              </li>
              <li>
                <a href="#events" className="hover:text-primary-foreground transition-colors">
                  Events
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary-foreground transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Member Portal
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  News & Updates
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Join Membership
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Partnerships
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-foreground/70">
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:info@npo.ca" className="hover:text-primary-foreground transition-colors">
                  info@npo.ca
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <a href="tel:+14165551234" className="hover:text-primary-foreground transition-colors">
                  +1 (416) 555-1234
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>Toronto, Ontario, Canada</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-primary-foreground/20 mb-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-foreground/70">
            &copy; 2025 Nigerian Physicians Ontario. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-foreground/70 hover:text-primary-foreground transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="#" className="text-foreground/70 hover:text-primary-foreground transition-colors">
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
