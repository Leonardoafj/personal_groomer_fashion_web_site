"use client";

import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Maria Silva",
    pet: "Luna (Shih Tzu)",
    rating: 5,
    text: "Simplesmente maravilhoso! A Luna volta sempre linda e cheirosa. A equipe é super carinhosa e profissional. Recomendo demais!",
  },
  {
    name: "João Santos",
    pet: "Thor (Golden Retriever)",
    rating: 5,
    text: "O Thor é muito agitado, mas aqui ele fica super tranquilo. O banho fica impecável e a tosa sempre no estilo que pedimos. Nota 10!",
  },
  {
    name: "Ana Paula",
    pet: "Mel (Poodle)",
    rating: 5,
    text: "Já levei a Mel em vários lugares, mas nenhum se compara à Personal Groomer. O spa é incrível, ela volta super relaxada!",
  },
  {
    name: "Carlos Oliveira",
    pet: "Bob (Yorkshire)",
    rating: 5,
    text: "Atendimento de primeira! O Bob tem a pele sensível e aqui usam produtos especiais. Nunca mais teve problemas. Excelente!",
  },
  {
    name: "Fernanda Lima",
    pet: "Nina (Maltês)",
    rating: 5,
    text: "A Nina é muito medrosa, mas a equipe tem uma paciência incrível. Ela adora vir aqui! O resultado é sempre perfeito.",
  },
  {
    name: "Roberto Alves",
    pet: "Max (Lhasa Apso)",
    rating: 5,
    text: "Preço justo, qualidade excepcional e muita dedicação. O Max sempre sai de lá parecendo um príncipe. Super indico!",
  },
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 bg-secondary text-primary text-sm font-medium rounded-full mb-4">
            Depoimentos
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground text-balance">
            O que nossos clientes dizem
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            A satisfação dos nossos clientes e seus pets é nossa maior recompensa.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card 
              key={testimonial.name} 
              className="bg-card border-border hover:border-primary/30 transition-colors"
            >
              <CardContent className="p-6">
                <Quote className="w-8 h-8 text-primary/20 mb-4" />
                
                <p className="text-foreground/80 leading-relaxed mb-6">
                  {`"${testimonial.text}"`}
                </p>
                
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={`star-${testimonial.name}-${i}`} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.pet}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
