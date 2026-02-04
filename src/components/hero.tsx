"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Star } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary via-background to-background" />
      
      {/* Decorative Elements */}
      <div className="absolute top-40 left-10 w-20 h-20 bg-primary/10 rounded-full blur-2xl" />
      <div className="absolute bottom-40 right-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">
                Cuidado premium para seu pet
              </span>
            </div>
            
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Beleza e cuidado que seu{" "}
              <span className="text-primary">melhor amigo</span> merece
            </h1>
            
            <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Transforme seu pet em uma verdadeira estrela com nossos serviços 
              exclusivos de banho, tosa e spa canino. Qualidade e carinho em cada detalhe.
            </p>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8">
                Agendar Agora
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8 border-primary/30 hover:bg-secondary bg-transparent">
                Conhecer Serviços
              </Button>
            </div>
            
            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <p className="font-serif text-3xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Pets Atendidos</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="font-serif text-3xl font-bold text-primary">5.0</p>
                <div className="flex items-center justify-center lg:justify-start gap-1">
                  <Star className="w-3 h-3 fill-primary text-primary" />
                  <span className="text-sm text-muted-foreground">Avaliação</span>
                </div>
              </div>
              <div className="text-center lg:text-left">
                <p className="font-serif text-3xl font-bold text-primary">8+</p>
                <p className="text-sm text-muted-foreground">Anos de Exp.</p>
              </div>
            </div>
          </div>
          
          {/* Image */}
          <div className="relative">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/20 animate-spin" style={{ animationDuration: '30s' }} />
              <div className="absolute inset-4 rounded-full border-2 border-primary/10" />
              
              {/* Main image container */}
              <div className="absolute inset-8 rounded-full bg-gradient-to-br from-secondary to-muted overflow-hidden shadow-2xl">
                <Image
                  src="/logo.png"
                  alt="Personal Groomer Fashion - Cachorro estilizado"
                  fill
                  className="object-contain p-8"
                  priority
                />
              </div>
              
              {/* Floating badges */}
              <div className="absolute top-12 -left-4 bg-card px-4 py-2 rounded-full shadow-lg border border-border">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">Spa Premium</span>
                </div>
              </div>
              
              <div className="absolute bottom-12 -right-4 bg-card px-4 py-2 rounded-full shadow-lg border border-border">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-1">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-6 h-6 rounded-full bg-primary/20 border-2 border-card"
                      />
                    ))}
                  </div>
                  <span className="text-sm font-medium text-foreground">+200 clientes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
