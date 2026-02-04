"use client";

import { Scissors, Droplets, Heart, Sparkles, Clock, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Droplets,
    title: "Banho Completo",
    description: "Banho relaxante com produtos premium, secagem profissional e perfume especial.",
    price: "A partir de R$ 50",
    features: ["Shampoo hipoalergênico", "Condicionador hidratante", "Perfume importado"],
  },
  {
    icon: Scissors,
    title: "Tosa Artística",
    description: "Cortes personalizados para todas as raças, respeitando o padrão ou seu estilo.",
    price: "A partir de R$ 80",
    features: ["Corte sob medida", "Acabamento perfeito", "Penteado finalizado"],
  },
  {
    icon: Heart,
    title: "Spa Day",
    description: "Experiência completa de relaxamento com hidratação, massagem e aromaterapia.",
    price: "A partir de R$ 120",
    features: ["Massagem relaxante", "Hidratação profunda", "Aromaterapia"],
  },
  {
    icon: Sparkles,
    title: "Pacote Fashion",
    description: "Combo completo com banho, tosa, spa e acessórios exclusivos para seu pet.",
    price: "A partir de R$ 180",
    features: ["Todos os serviços", "Laço ou gravata", "Fotos profissionais"],
  },
];

const benefits = [
  {
    icon: Clock,
    title: "Agendamento Flexível",
    description: "Horários que se adaptam à sua rotina",
  },
  {
    icon: Shield,
    title: "Produtos Premium",
    description: "Apenas produtos de alta qualidade e seguros",
  },
  {
    icon: Heart,
    title: "Atendimento Carinhoso",
    description: "Seu pet tratado com muito amor e cuidado",
  },
];

export function Services() {
  return (
    <section id="servicos" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 bg-secondary text-primary text-sm font-medium rounded-full mb-4">
            Nossos Serviços
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Cuidados especiais para cada necessidade
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Oferecemos uma variedade de serviços pensados para manter seu pet 
            sempre lindo, saudável e feliz.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="group relative overflow-hidden border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg bg-card"
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  {service.title}
                </h3>
                
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-foreground/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <div className="pt-4 border-t border-border">
                  <p className="text-lg font-semibold text-primary mb-3">{service.price}</p>
                  <Button variant="outline" className="w-full border-primary/30 hover:bg-primary hover:text-primary-foreground transition-colors bg-transparent">
                    Agendar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                <benefit.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">{benefit.title}</h4>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
