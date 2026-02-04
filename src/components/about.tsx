"use client";

import Image from "next/image";
import { CheckCircle2, Award, Users, Heart } from "lucide-react";

const highlights = [
  "Mais de 8 anos de experiência",
  "Profissionais certificados",
  "Ambiente climatizado e seguro",
  "Produtos de alta qualidade",
  "Atendimento personalizado",
  "Preços justos e transparentes",
];

const stats = [
  { icon: Award, value: "500+", label: "Pets Atendidos" },
  { icon: Users, value: "200+", label: "Clientes Fiéis" },
  { icon: Heart, value: "100%", label: "Satisfação" },
];

export function About() {
  return (
    <section id="sobre" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20" />
              <Image
                src="/logo.png"
                alt="Personal Groomer Fashion - Nosso espaço"
                fill
                className="object-contain p-12 bg-muted"
              />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-8 -right-8 bg-card p-6 rounded-xl shadow-xl border border-border max-w-xs">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-foreground">8+</p>
                  <p className="text-sm text-muted-foreground">Anos de experiência</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Dedicados ao bem-estar e beleza do seu pet
              </p>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <span className="inline-block px-4 py-1 bg-secondary text-primary text-sm font-medium rounded-full mb-4">
              Sobre Nós
            </span>
            
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6 text-balance">
              Paixão e dedicação em cada cuidado
            </h2>
            
            <p className="text-muted-foreground leading-relaxed mb-6">
              A Personal Groomer Fashion nasceu do amor pelos animais e da vontade de 
              oferecer o melhor em cuidados estéticos para cães. Nossa missão é 
              transformar cada visita em uma experiência especial, onde seu pet 
              recebe todo o carinho e atenção que merece.
            </p>
            
            <p className="text-muted-foreground leading-relaxed mb-8">
              Contamos com uma equipe de profissionais qualificados e apaixonados, 
              que utilizam as melhores técnicas e produtos do mercado para garantir 
              resultados impecáveis e a segurança do seu melhor amigo.
            </p>

            {/* Highlights Grid */}
            <div className="grid sm:grid-cols-2 gap-3 mb-10">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">{item}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 p-6 bg-card rounded-xl border border-border">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="font-serif text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
