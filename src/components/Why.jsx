import { Icon } from './Icon';
import SectionHeading from './SectionHeading';

export default function Why({ reasons }) {
  return (
    <section className="section why-section" id="vi-sao-chon">
      <div className="container">
        <SectionHeading
          align="left"
          light
          eyebrow="Why choose us"
          title="Đúng chuyên môn."
          emphasis="Trọn sự an tâm."
          description="Chúng tôi xây dựng niềm tin bằng cách làm việc rõ ràng, bảo mật và luôn đặt lợi ích hợp pháp của khách hàng lên trước."
        />
        <div className="why-grid">
          {reasons.map((reason, index) => (
            <article
              className="why-card reveal"
              key={reason.title}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <span className="why-icon">
                <Icon name={reason.icon} size={24} />
              </span>
              <span className="why-number">0{index + 1}</span>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
