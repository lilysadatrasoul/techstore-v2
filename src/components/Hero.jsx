import React from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { products, slides } from "../data/products.js";

export default function Hero({ slide, onSlideChange, onOpenProduct }) {
  const [id, title, sub] = slides[slide];
  const hero = products[id - 1];

  return (
    <section className={"hero slide" + slide} aria-label="Featured products">
      <div className="copy">
        <h2 className="hero-title">{title}</h2>
        <p>{sub}</p>
        <button className="primary" onClick={() => onOpenProduct(hero)}>
          Shop now <ArrowRight />
        </button>
      </div>
      <img key={id} src={hero.img} alt={title} fetchPriority="high" decoding="async" />
      <div className="dots">
        {slides.map(([k, label], i) => (
          <button
            key={k}
            aria-label={label}
            aria-pressed={slide === i}
            onClick={() => onSlideChange(i)}
          />
        ))}
      </div>
      <div className="arrows">
        <button
          aria-label="Previous"
          onClick={() => onSlideChange((slide + slides.length - 1) % slides.length)}
        >
          <ChevronLeft />
        </button>
        <button aria-label="Next" onClick={() => onSlideChange((slide + 1) % slides.length)}>
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}
