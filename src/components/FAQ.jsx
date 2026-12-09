import { useState } from 'react';
import { Icon } from './Icon';

export default function FAQ({ faqs }) {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <section className="section faq-section" id="goc-phap-ly">
      <div className="container faq-grid">
        <div className="faq-heading reveal">
          <div className="eyebrow">
            <span /> Góc pháp lý
          </div>
          <h2>
            Giải đáp những
            <br />
            <em>điều bạn quan tâm.</em>
          </h2>
          <p>Chưa tìm thấy câu trả lời? Chúng tôi luôn sẵn sàng lắng nghe.</p>
          <a className="text-link" href="#lien-he">
            Hỏi luật sư <Icon name="arrow" size={17} />
          </a>
        </div>
        <div className="faq-list reveal">
          {faqs.map((faq, index) => (
            <div
              className={`faq-item${activeFaq === index ? ' faq-active' : ''}`}
              key={faq.question}
            >
              <button
                type="button"
                aria-expanded={activeFaq === index}
                onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}
              >
                <span>{faq.question}</span>
                <Icon name="plus" size={20} />
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
