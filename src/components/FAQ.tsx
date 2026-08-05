import { useState, useCallback } from "react";
import { FAQ_ITEMS } from "../config/project";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = useCallback((i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  }, []);

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="section-header">
          <h2 className="section-header__title">Frequently asked questions</h2>
          <p className="section-header__subtitle">
            Get your questions about the BichoCoin project answered
          </p>
        </div>

        <div className="faq__list">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div className="faq__item" key={item.question}>
                <button
                  className="faq__question"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                >
                  {item.question}
                  <span className={`faq__icon${isOpen ? " faq__icon--open" : ""}`}>+</span>
                </button>
                {isOpen && (
                  <div className="faq__answer" id={`faq-answer-${i}`} role="region">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
