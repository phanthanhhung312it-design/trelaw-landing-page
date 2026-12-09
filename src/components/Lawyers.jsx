import { Icon } from './Icon';
import SectionHeading from './SectionHeading';

export default function Lawyers({ lawyers }) {
  return (
    <section className="section lawyers-section" id="doi-ngu">
      <div className="container">
        <SectionHeading
          eyebrow="Our lawyers"
          title="Người đồng hành,"
          emphasis="đúng chuyên môn."
          description="Đội ngũ luật sư giàu kinh nghiệm, am hiểu thực tiễn và theo sát từng vấn đề của khách hàng."
        />
        <div className="lawyer-grid">
          {lawyers.map((lawyer, index) => (
            <article
              className="lawyer-card reveal"
              key={lawyer.name}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="lawyer-photo">
                <img src={lawyer.image} alt={lawyer.alt} loading="lazy" />
                <span>{lawyer.experience}</span>
              </div>
              <div className="lawyer-info">
                <span className="lawyer-role">{lawyer.role}</span>
                <h3>{lawyer.name}</h3>
                <p>
                  <strong>Lĩnh vực:</strong> {lawyer.expertise}
                </p>
                <a href="#lien-he" aria-label={`Đặt lịch với ${lawyer.name}`}>
                  Đặt lịch tư vấn <Icon name="arrow" size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
