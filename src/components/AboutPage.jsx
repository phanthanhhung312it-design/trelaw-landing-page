import { Icon } from './Icon';

const coreValues = [
  {
    icon: 'scales',
    title: 'Tầm nhìn',
    text: 'Trở thành đơn vị tư vấn pháp lý tin cậy, đồng hành cùng khách hàng trong những quyết định quan trọng.',
  },
  {
    icon: 'shield',
    title: 'Sứ mệnh',
    text: 'Cung cấp lời tư vấn rõ ràng, thực tiễn và phù hợp, giúp khách hàng chủ động bảo vệ quyền lợi.',
  },
  {
    icon: 'badge',
    title: 'Giá trị cốt lõi',
    text: 'Tinh thần trách nhiệm, chuyên môn, minh bạch và tôn trọng tuyệt đối thông tin của khách hàng.',
  },
];

const strengths = [
  {
    icon: 'document',
    title: 'Tư vấn theo bối cảnh thực tế',
    text: 'Đề xuất phương án dựa trên mục tiêu, tình hình và khả năng triển khai của từng khách hàng.',
  },
  {
    icon: 'receipt',
    title: 'Phạm vi và chi phí minh bạch',
    text: 'Thống nhất nội dung công việc, thời gian và mức phí trước khi bắt đầu thực hiện.',
  },
  {
    icon: 'phone',
    title: 'Luôn sẵn sàng đồng hành',
    text: 'Chủ động trao đổi tiến độ và giải thích các bước tiếp theo bằng ngôn ngữ dễ hiểu.',
  },
  {
    icon: 'shield',
    title: 'Cam kết bảo mật',
    text: 'Bảo vệ tài liệu, hồ sơ và thông tin trao đổi theo nguyên tắc nghề nghiệp.',
  },
];

export default function AboutPage({ brand }) {
  return (
    <>
      <section className="about-hero" id="top">
        <div className="about-hero-grain" aria-hidden="true" />
        <div className="container about-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="#top">Trang chủ</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Về chúng tôi</span>
          </nav>
          <div className="about-hero-copy reveal">
            <div className="eyebrow eyebrow-light">
              <span /> Hành trình &amp; con người
            </div>
            <h1>Về chúng tôi</h1>
            <p>
              {brand.name} tin rằng tư vấn pháp lý tốt bắt đầu từ sự lắng nghe, bám sát thực tiễn và
              trách nhiệm với từng quyết định của khách hàng.
            </p>
          </div>
        </div>
      </section>

      <section className="section about-story">
        <div className="container about-story-grid">
          <div className="about-story-visual reveal">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"
              alt="Không gian làm việc chuyên nghiệp của đơn vị tư vấn pháp lý"
              loading="lazy"
            />
            <div className="about-story-label">
              <Icon name="scales" size={24} />
              <span>Minh bạch — Thận trọng — Tận tâm</span>
            </div>
          </div>
          <div className="about-story-copy reveal">
            <div className="eyebrow">
              <span /> Giới thiệu {brand.name}
            </div>
            <h2>
              Pháp lý rõ ràng,
              <br />
              <em>quyết định vững vàng.</em>
            </h2>
            <p className="lead">
              Một đơn vị tư vấn pháp lý được xây dựng theo định hướng thực tiễn và tinh thần đồng
              hành lâu dài.
            </p>
            <p>
              {brand.name} tập trung tư vấn trong các lĩnh vực pháp lý doanh nghiệp, hợp đồng, giao
              dịch, tranh chấp và bất động sản. Từng hồ sơ được tiếp cận từ góc nhìn rủi ro, mục
              tiêu kinh doanh và tính khả thi trong thực tế.
            </p>
            <p>
              Nội dung trên trang này là giới thiệu tổng quát; quy mô, lịch sử hoạt động và kinh
              nghiệm chi tiết sẽ được cập nhật theo thông tin chính thức của đơn vị.
            </p>
            <a className="text-link" href="#lien-he">
              Trao đổi về nhu cầu của bạn <Icon name="arrow" size={17} />
            </a>
          </div>
        </div>
      </section>

      <section className="section about-values">
        <div className="container">
          <div className="about-values-heading reveal">
            <div className="eyebrow eyebrow-light">
              <span /> Định hướng phát triển
            </div>
            <h2>
              Tầm nhìn và giá trị
              <br />
              <em>đồng hành bền vững.</em>
            </h2>
          </div>
          <div className="about-value-grid">
            {coreValues.map((item, index) => (
              <article
                className="about-value-card reveal"
                key={item.title}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="about-value-icon">
                  <Icon name={item.icon} size={28} />
                </div>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-strengths">
        <div className="container about-strengths-grid">
          <div className="about-strengths-heading reveal">
            <div className="eyebrow">
              <span /> Thế mạnh của {brand.name}
            </div>
            <h2>
              Chuyên nghiệp trong
              <br />
              <em>từng chi tiết.</em>
            </h2>
            <p>
              Chúng tôi xây dựng quy trình làm việc rõ ràng để mỗi mối quan hệ khách hàng đều được
              thấu hiểu, theo dõi và bảo vệ nhất quán.
            </p>
          </div>
          <div className="about-strength-list">
            {strengths.map((item, index) => (
              <article
                className="about-strength-item reveal"
                key={item.title}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="about-strength-icon">
                  <Icon name={item.icon} size={22} />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
