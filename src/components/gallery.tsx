"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const galleryImages = [
  { id: 1, title: "Tosa Yorkshire", category: "Tosa" },
  { id: 2, title: "Banho Shih Tzu", category: "Banho" },
  { id: 3, title: "Spa Poodle", category: "Spa" },
  { id: 4, title: "Tosa Golden", category: "Tosa" },
  { id: 5, title: "Banho Maltês", category: "Banho" },
  { id: 6, title: "Fashion Lhasa", category: "Fashion" },
];

const categories = ["Todos", "Banho", "Tosa", "Spa", "Fashion"];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredImages = activeCategory === "Todos" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const navigateImage = (direction: "prev" | "next") => {
    if (selectedImage === null) return;
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage);
    if (direction === "prev") {
      const newIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1;
      setSelectedImage(filteredImages[newIndex].id);
    } else {
      const newIndex = currentIndex === filteredImages.length - 1 ? 0 : currentIndex + 1;
      setSelectedImage(filteredImages[newIndex].id);
    }
  };

  return (
    <section id="galeria" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1 bg-secondary text-primary text-sm font-medium rounded-full mb-4">
            Galeria
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Nossos trabalhos em destaque
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Veja algumas das transformações que realizamos com muito carinho e profissionalismo.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-foreground hover:bg-secondary/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {filteredImages.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setSelectedImage(image.id)}
              className={`group relative overflow-hidden rounded-xl cursor-pointer ${
                index === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <div className={`relative ${index === 0 ? "aspect-square" : "aspect-square"}`}>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30" />
                <Image
                  src="/logo.png"
                  alt={image.title}
                  fill
                  className="object-contain p-8 bg-muted group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-card text-sm font-medium">{image.title}</p>
                  <p className="text-card/80 text-xs">{image.category}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage !== null && (
          <div 
            className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setSelectedImage(null);
              if (e.key === "ArrowLeft") navigateImage("prev");
              if (e.key === "ArrowRight") navigateImage("next");
            }}
          >
            <button
              type="button"
              className="absolute top-4 right-4 text-card hover:text-card/80 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            
            <button
              type="button"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-card hover:text-card/80 transition-colors p-2"
              onClick={(e) => {
                e.stopPropagation();
                navigateImage("prev");
              }}
            >
              <ChevronLeft className="w-10 h-10" />
            </button>
            
            <div 
              className="relative max-w-4xl w-full aspect-square"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src="/logo.png"
                alt={galleryImages.find(img => img.id === selectedImage)?.title || ""}
                fill
                className="object-contain bg-muted rounded-xl"
              />
            </div>
            
            <button
              type="button"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-card hover:text-card/80 transition-colors p-2"
              onClick={(e) => {
                e.stopPropagation();
                navigateImage("next");
              }}
            >
              <ChevronRight className="w-10 h-10" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
