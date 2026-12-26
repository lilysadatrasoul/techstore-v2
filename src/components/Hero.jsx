import React from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { products, slides } from "../data/products.js";

export default function Hero({ slide, onSlideChange, onOpenProduct }) {
  const [id, title, sub] = slides[slide];
  const hero = products[id - 1];

  return (
    <section className={"hero slide" + slide}>
      <div className="copy">
        <small>Featured tech</small>
        <h1>{title}</h1>
        <p>{sub}</p>
        <button className="primary" onClick={() => onOpenProduct(hero)}>
          Shop now <ArrowRight />
        </button>
      </div>
      <img key={id} src={hero.img} alt={title} />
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
          onClick={() => onSlideChange((slide + 2) % 3)}
        >
          <ChevronLeft />
        </button>
        <button aria-label="Next" onClick={() => onSlideChange((slide + 1) % 3)}>
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}
