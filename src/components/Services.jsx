import { Icon } from './Icon';
import SectionHeading from './SectionHeading';

export default function Services({ services }) {
  return (
    <section className="section services-section" id="dich-vu">
      <div className="container">
        <SectionHeading
          eyebrow="Giải pháp của chúng tôi"
          title="Pháp lý toàn diện,"
          emphasis="đồng hành dài lâu."
          description="Mỗi khách hàng là một câu chuyện riêng. Chúng tôi lắng nghe kỹ, tư vấn đúng trọng tâm và hành động vì lợi ích của bạn."
        />
        <div className="service-grid">
          {services.map((service, index) => (
            <a
              className="service-card reveal"
              href="#lien-he"
              key={service.number}
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <div className="service-card-top">
                <span>{service.number}</span>
                <Icon name={service.icon} size={25} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-link">
                {service.link}
                <Icon name="arrow" size={17} />
              </div>
            </a>
          ))}
        </div>
        <div className="services-footer reveal">
          <span>Bạn đang cần hỗ trợ một vấn đề khác?</span>
          <a className="text-link" href="#lien-he">
            Trao đổi cùng luật sư <Icon name="arrow" size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
