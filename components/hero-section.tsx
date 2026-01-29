'use client';

import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="pt-24 pb-16 bg-gradient-to-b from-primary/10 to-background">
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <div className="flex justify-center mb-8">
          <img
            src="/images/whatsapp-20image-202026-01-27-20at-205.jpeg"
            alt="NPO Logo"
            className="h-40 w-40"
          />
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
          Nigerian Physicians Ontario
        </h1>
        <p className="text-lg md:text-xl text-foreground/80 mb-8 max-w-2xl mx-auto text-balance">
          Advancing healthcare excellence, education, and professional development for Nigerian physicians and healthcare professionals in Ontario
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            Learn More
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary/5 bg-transparent"
          >
            Join Us
          </Button>
        </div>

        <div className="flex justify-center animate-bounce">
          <ChevronDown className="text-primary" size={32} />
        </div>
      </div>
    </section>
  );
}
