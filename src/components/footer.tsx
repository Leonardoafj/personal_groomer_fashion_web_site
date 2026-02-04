"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Instagram, Facebook, MessageCircle } from "lucide-react";

const footerLinks = {
  services: [
    { label: "Banho Completo", href: "#servicos" },
    { label: "Tosa Artística", href: "#servicos" },
    { label: "Spa Day", href: "#servicos" },
    { label: "Pacote Fashion", href: "#servicos" },
  ],
  company: [
    { label: "Sobre Nós", href: "#sobre" },
    { label: "Galeria", href: "#galeria" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "Contato", href: "#contato" },
  ],
  legal: [
    { label: "Termos de Uso", href: "#" },
    { label: "Política de Privacidade", href: "#" },
  ],
};

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: MessageCircle, href: "#", label: "WhatsApp" },
];

export function Footer() {
  return (
    <footer className="bg-foreground text-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <Image
                src="/logo.png"
                alt="Personal Groomer Fashion"
                width={50}
                height={50}
                className="object-contain rounded-full bg-card p-1"
              />
              <div>
                <p className="font-serif text-lg font-semibold text-card leading-tight">
                  Personal Groomer
                </p>
                <p className="text-xs text-card/60 tracking-wider uppercase">
                  Fashion
                </p>
              </div>
            </Link>
            <p className="text-sm text-card/70 leading-relaxed mb-6">
              Transformando pets em estrelas com carinho e profissionalismo desde 2016.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-card/10 flex items-center justify-center text-card/70 hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-card mb-4">Serviços</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-card/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-card mb-4">Empresa</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-card/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-card mb-4">Contato</h4>
            <ul className="space-y-3 text-sm text-card/70">
              <li>Rua dos Pets, 123</li>
              <li>Centro - São Paulo, SP</li>
              <li>(11) 99999-9999</li>
              <li>contato@personalgroomer.com.br</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-card/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-card/60">
            © {new Date().getFullYear()} Personal Groomer Fashion. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-card/60 hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <p className="text-sm text-card/60 flex items-center gap-1">
            Feito com <Heart className="w-4 h-4 text-primary fill-primary" /> para pets
          </p>
        </div>
      </div>
    </footer>
  );
}
