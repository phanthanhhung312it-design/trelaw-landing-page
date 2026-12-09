import { Icon } from './Icon';
import SectionHeading from './SectionHeading';

export default function Process({ steps }) {
  return (
    <section className="section process-section" id="quy-trinh">
      <div className="container">
        <SectionHeading
          eyebrow="Working process"
          title="Rõ từng bước,"
          emphasis="vững từng hồ sơ."
          description="Từ cuộc trao đổi đầu tiên đến khi hoàn tất công việc, bạn luôn biết hồ sơ đang ở đâu và bước tiếp theo là gì."
        />
        <div className="process-grid">
          {steps.map((step, index) => (
            <article
              className="process-card reveal"
              key={step.number}
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <div className="process-card-top">
                <span className="process-number">{step.number}</span>
                <span className="process-icon">
                  <Icon name={step.icon} size={22} />
                </span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
        <div className="process-note reveal">
          <span>
            <Icon name="check" size={18} />
          </span>
          <p>
            <strong>Hồ sơ được xử lý có trách nhiệm.</strong> Chúng tôi xác nhận phạm vi công việc,
            người phụ trách và cách cập nhật ngay từ đầu.
          </p>
          <a className="text-link" href="#lien-he">
            Trao đổi với luật sư <Icon name="arrow" size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
