import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const services = [
  {
    number: '01',
    icon: 'briefcase',
    title: 'Pháp lý doanh nghiệp',
    description:
      'Từ thành lập, quản trị nội bộ đến tái cấu trúc — nền tảng pháp lý vững chắc cho mọi giai đoạn phát triển.',
    link: 'Tìm hiểu dịch vụ',
  },
  {
    number: '02',
    icon: 'document',
    title: 'Hợp đồng & giao dịch',
    description:
      'Soạn thảo, rà soát và đàm phán hợp đồng để bảo vệ tối đa quyền lợi trong từng giao dịch.',
    link: 'Tìm hiểu dịch vụ',
  },
  {
    number: '03',
    icon: 'scales',
    title: 'Tranh tụng & giải quyết tranh chấp',
    description:
      'Đại diện và bảo vệ quyền lợi của bạn bằng chiến lược thực tiễn, quyết đoán và hiệu quả.',
    link: 'Tìm hiểu dịch vụ',
  },
  {
    number: '04',
    icon: 'home',
    title: 'Đầu tư & bất động sản',
    description:
      'Thẩm định pháp lý, tư vấn đầu tư và đồng hành trong các thương vụ bất động sản phức tạp.',
    link: 'Tìm hiểu dịch vụ',
  },
];

const processSteps = [
  {
    number: '01',
    icon: 'phone',
    title: 'Tiếp nhận & lắng nghe',
    description: 'Ghi nhận nhu cầu, mục tiêu và những vướng mắc pháp lý bạn đang gặp phải.',
  },
  {
    number: '02',
    icon: 'document',
    title: 'Rà soát hồ sơ',
    description: 'Luật sư nghiên cứu tài liệu, xác định rủi ro và làm rõ các thông tin cần thiết.',
  },
  {
    number: '03',
    icon: 'scales',
    title: 'Thống nhất phương án',
    description: 'Trình bày hướng xử lý, phạm vi công việc, chi phí và thời gian dự kiến minh bạch.',
  },
  {
    number: '04',
    icon: 'check',
    title: 'Triển khai & cập nhật',
    description: 'Thực hiện công việc theo thỏa thuận, chủ động cập nhật tiến độ đến khi hoàn tất.',
  },
];

const reasons = [
  {
    icon: 'receipt',
    title: 'Minh bạch chi phí',
    description: 'Phạm vi công việc, mức phí và các mốc thanh toán được thống nhất trước khi triển khai.',
  },
  {
    icon: 'shield',
    title: 'Bảo mật thông tin',
    description: 'Hồ sơ và nội dung trao đổi được quản lý cẩn trọng, bảo mật theo nguyên tắc nghề nghiệp.',
  },
  {
    icon: 'badge',
    title: 'Chuyên môn & uy tín',
    description: 'Luật sư phù hợp được phân công theo từng lĩnh vực, theo sát hồ sơ và chịu trách nhiệm rõ ràng.',
  },
];

const lawyers = [
  {
    name: 'Nguyễn Minh Khuê',
    role: 'Luật sư điều hành',
    experience: '15+ năm kinh nghiệm',
    expertise: 'Doanh nghiệp · Đầu tư',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=85',
    alt: 'Chân dung luật sư Nguyễn Minh Khuê',
  },
  {
    name: 'Trần Quốc Bảo',
    role: 'Luật sư thành viên',
    experience: '12+ năm kinh nghiệm',
    expertise: 'Tranh tụng · Thương mại',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85',
    alt: 'Chân dung luật sư Trần Quốc Bảo',
  },
  {
    name: 'Lê Thu Hà',
    role: 'Luật sư thành viên',
    experience: '10+ năm kinh nghiệm',
    expertise: 'Hợp đồng · Lao động',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=85',
    alt: 'Chân dung luật sư Lê Thu Hà',
  },
];

const faqs = [
  {
    question: 'Buổi tư vấn ban đầu có mất phí không?',
    answer:
      'Buổi trao đổi đầu tiên kéo dài khoảng 30 phút hoàn toàn miễn phí. Luật sư sẽ lắng nghe, đánh giá sơ bộ vấn đề và đề xuất hướng xử lý phù hợp.',
  },
  {
    question: 'Tôi có thể nhận tư vấn từ xa không?',
    answer:
      'Có. Chúng tôi hỗ trợ tư vấn qua điện thoại, video call và email trên toàn quốc. Hồ sơ được tiếp nhận và bảo mật theo cùng một quy trình chuyên nghiệp.',
  },
  {
    question: 'Thông tin của tôi có được bảo mật không?',
    answer:
      'Bảo mật thông tin khách hàng là nguyên tắc nghề nghiệp cốt lõi. Mọi thông tin và tài liệu bạn chia sẻ đều được giữ kín tuyệt đối theo quy định pháp luật.',
  },
];

function Icon({ name, size = 22 }) {
  const shared = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  const paths = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    briefcase: <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" /></>,
    document: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h8" /></>,
    scales: <><path d="m12 3 8 4-8 4-8-4 8-4Z" /><path d="M4 7v5l-2 4h6l-2-4V7m14 0v5l-2 4h6l-2-4V7M12 11v9m-5 2h10" /></>,
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v12h14V9M9 21v-7h6v7" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3.1a2 2 0 0 1-.6 1.7L7.7 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 1.7-.6l3.1.5a2 2 0 0 1 2.2 2.5Z" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    receipt: <><path d="M4 3v18l3-2 3 2 3-2 3 2 4-2V3l-4 2-3-2-3 2-3-2-3 2Z" /><path d="M8 9h8M8 13h8" /></>,
    badge: <><circle cx="12" cy="8" r="6" /><path d="m8.2 13-1.1 8 4.9-2.8 4.9 2.8-1.1-8" /><path d="m10 8 1.3 1.3L14 6.7" /></>,
  };

  return <svg {...shared}>{paths[name]}</svg>;
}

function SocialIcon({ name }) {
  const paths = {
    facebook: <path d="M14 8h3V4h-3a5 5 0 0 0-5 5v3H6v4h3v6h4v-6h3l1-4h-4V9a1 1 0 0 1 1-1Z" />,
    linkedin: <><path d="M5 9v10M5 5v.01M10 19v-6a4 4 0 0 1 8 0v6M10 9v10" /><circle cx="5" cy="5" r="1" /></>,
    youtube: <><rect x="3" y="5" width="18" height="14" rx="4" /><path d="m10 9 5 3-5 3V9Z" /></>,
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="Minh Khuê Legal - Trang chủ" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="brand-copy">
              <strong>MINH KHUÊ</strong>
              <small>LEGAL &amp; PARTNERS</small>
            </span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
          <nav className={`main-nav${menuOpen ? ' nav-open' : ''}`} aria-label="Điều hướng chính">
            <a href="#dich-vu" onClick={closeMenu}>Dịch vụ</a>
            <a href="#quy-trinh" onClick={closeMenu}>Quy trình</a>
            <a href="#vi-sao-chon" onClick={closeMenu}>Lý do chọn</a>
            <a href="#doi-ngu" onClick={closeMenu}>Luật sư</a>
            <a href="#goc-phap-ly" onClick={closeMenu}>FAQ</a>
            <a className="nav-contact" href="#lien-he" onClick={closeMenu}>
              Liên hệ <Icon name="arrow" size={17} />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-grain" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow eyebrow-light"><span /> ĐỐI TÁC PHÁP LÝ CỦA BẠN</div>
              <h1>Vững pháp lý.<br /><em>Trọn niềm tin.</em></h1>
              <p>
                Chúng tôi giúp bạn vững vàng trước mọi quyết định — bằng sự am hiểu, tận tâm và giải pháp pháp lý thực tiễn.
              </p>
              <div className="hero-actions">
                <a className="button button-gold" href="#lien-he">
                  Đặt lịch tư vấn <Icon name="arrow" size={18} />
                </a>
                <a className="text-link text-link-light" href="#dich-vu">
                  Khám phá dịch vụ <span>↓</span>
                </a>
              </div>
              <div className="hero-proof">
                <div className="proof-avatars" aria-hidden="true">
                  <span>MK</span><span>LT</span><span>AN</span>
                </div>
                <div><strong>Được tin tưởng bởi</strong><small>hơn 500+ khách hàng</small></div>
                <div className="proof-rating"><span>★★★★★</span><small>4.9/5 đánh giá</small></div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-photo">
                <img
                  src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=85"
                  alt="Tượng nữ thần công lý trong văn phòng luật"
                />
              </div>
              <div className="photo-caption"><span>01 — 04</span><span>Minh Khuê Legal, Hà Nội</span></div>
              <div className="hero-card">
                <span className="hero-card-icon"><Icon name="scales" size={21} /></span>
                <div><strong>Đồng hành pháp lý</strong><small>Tận tâm trong từng giải pháp</small></div>
                <span className="card-arrow"><Icon name="arrow" size={17} /></span>
              </div>
              <div className="hero-outline" aria-hidden="true" />
            </div>
          </div>
          <div className="hero-index" aria-hidden="true">01 / 04</div>
        </section>

        <section className="trust-strip" aria-label="Điểm nổi bật">
          <div className="container trust-inner">
            <p>ĐỒNG HÀNH CÙNG NHỮNG QUYẾT ĐỊNH QUAN TRỌNG</p>
            <div className="trust-stats">
              <div><strong>15<span>+</span></strong><small>Năm kinh nghiệm</small></div>
              <div><strong>500<span>+</span></strong><small>Khách hàng tin chọn</small></div>
              <div><strong>1.200<span>+</span></strong><small>Hồ sơ thành công</small></div>
              <div><strong>98<span>%</span></strong><small>Khách hàng hài lòng</small></div>
            </div>
          </div>
        </section>

        <section className="section about-section" id="ve-chung-toi">
          <div className="container about-grid">
            <div className="about-visual reveal">
              <div className="about-photo">
                <img
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85"
                  alt="Đội ngũ luật sư cùng thảo luận hồ sơ"
                  loading="lazy"
                />
              </div>
              <div className="about-note"><span>15</span><p>Năm kiến tạo<br />niềm tin pháp lý</p></div>
              <div className="about-seal" aria-hidden="true">MK<span>EST. 2009</span></div>
            </div>
            <div className="about-copy reveal">
              <div className="eyebrow"><span /> VỀ MINH KHUÊ LEGAL</div>
              <h2>Luật pháp vững vàng.<br /><em>Tương lai an tâm.</em></h2>
              <p className="lead">
                Chúng tôi tin rằng, một lời khuyên pháp lý đúng lúc có thể tạo nên khác biệt lớn.
              </p>
              <p>
                Minh Khuê Legal là công ty luật độc lập với đội ngũ luật sư giàu kinh nghiệm trong nhiều lĩnh vực. Chúng tôi không chỉ giải quyết vấn đề — chúng tôi giúp bạn nhìn thấy cơ hội và chủ động bảo vệ điều quan trọng.
              </p>
              <a className="text-link" href="#doi-ngu">Câu chuyện của chúng tôi <Icon name="arrow" size={17} /></a>
              <div className="signature"><span className="signature-mark">M.K.</span><small>Luật sư Nguyễn Minh Khuê<br />Sáng lập &amp; Điều hành</small></div>
            </div>
          </div>
        </section>

        <section className="section services-section" id="dich-vu">
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <div className="eyebrow"><span /> GIẢI PHÁP CỦA CHÚNG TÔI</div>
                <h2>Pháp lý toàn diện,<br /><em>đồng hành dài lâu.</em></h2>
              </div>
              <p>Mỗi khách hàng là một câu chuyện riêng. Chúng tôi lắng nghe kỹ, tư vấn đúng trọng tâm và hành động vì lợi ích của bạn.</p>
            </div>
            <div className="service-grid">
              {services.map((service, index) => (
                <a className="service-card reveal" href="#lien-he" key={service.number} style={{ transitionDelay: `${index * 90}ms` }}>
                  <div className="service-card-top"><span>{service.number}</span><Icon name={service.icon} size={25} /></div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="service-link">{service.link}<Icon name="arrow" size={17} /></div>
                </a>
              ))}
            </div>
            <div className="services-footer reveal">
              <span>Bạn đang cần hỗ trợ một vấn đề khác?</span>
              <a className="text-link" href="#lien-he">Trao đổi cùng luật sư <Icon name="arrow" size={17} /></a>
            </div>
          </div>
        </section>

        <section className="section process-section" id="quy-trinh">
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <div className="eyebrow"><span /> WORKING PROCESS</div>
                <h2>Rõ từng bước,<br /><em>vững từng hồ sơ.</em></h2>
              </div>
              <p>Từ cuộc trao đổi đầu tiên đến khi hoàn tất công việc, bạn luôn biết hồ sơ đang ở đâu và bước tiếp theo là gì.</p>
            </div>
            <div className="process-grid">
              {processSteps.map((step, index) => (
                <article className="process-card reveal" key={step.number} style={{ transitionDelay: `${index * 90}ms` }}>
                  <div className="process-card-top">
                    <span className="process-number">{step.number}</span>
                    <span className="process-icon"><Icon name={step.icon} size={22} /></span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
            <div className="process-note reveal">
              <span><Icon name="check" size={18} /></span>
              <p><strong>Hồ sơ được xử lý có trách nhiệm.</strong> Chúng tôi xác nhận phạm vi công việc, người phụ trách và cách cập nhật ngay từ đầu.</p>
              <a className="text-link" href="#lien-he">Trao đổi với luật sư <Icon name="arrow" size={17} /></a>
            </div>
          </div>
        </section>

        <section className="section why-section" id="vi-sao-chon">
          <div className="container">
            <div className="why-heading reveal">
              <div className="eyebrow eyebrow-light"><span /> WHY CHOOSE US</div>
              <h2>Đúng chuyên môn.<br /><em>Trọn sự an tâm.</em></h2>
              <p>Chúng tôi xây dựng niềm tin bằng cách làm việc rõ ràng, bảo mật và luôn đặt lợi ích hợp pháp của khách hàng lên trước.</p>
            </div>
            <div className="why-grid">
              {reasons.map((reason, index) => (
                <article className="why-card reveal" key={reason.title} style={{ transitionDelay: `${index * 100}ms` }}>
                  <span className="why-icon"><Icon name={reason.icon} size={24} /></span>
                  <span className="why-number">0{index + 1}</span>
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="quote-band">
          <div className="container quote-inner reveal">
            <span className="quote-mark">“</span>
            <blockquote>“Sự an tâm của khách hàng chính là thước đo cho mọi giải pháp pháp lý mà chúng tôi đưa ra.”</blockquote>
            <div className="quote-attribution"><span /> MINH KHUÊ LEGAL — CAM KẾT CỦA CHÚNG TÔI</div>
          </div>
        </section>

        <section className="section lawyers-section" id="doi-ngu">
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <div className="eyebrow"><span /> OUR LAWYERS</div>
                <h2>Người đồng hành,<br /><em>đúng chuyên môn.</em></h2>
              </div>
              <p>Đội ngũ luật sư giàu kinh nghiệm, am hiểu thực tiễn và theo sát từng vấn đề của khách hàng.</p>
            </div>
            <div className="lawyer-grid">
              {lawyers.map((lawyer, index) => (
                <article className="lawyer-card reveal" key={lawyer.name} style={{ transitionDelay: `${index * 100}ms` }}>
                  <div className="lawyer-photo">
                    <img src={lawyer.image} alt={lawyer.alt} loading="lazy" />
                    <span>{lawyer.experience}</span>
                  </div>
                  <div className="lawyer-info">
                    <span className="lawyer-role">{lawyer.role}</span>
                    <h3>{lawyer.name}</h3>
                    <p><strong>Lĩnh vực:</strong> {lawyer.expertise}</p>
                    <a href="#lien-he" aria-label={`Đặt lịch với ${lawyer.name}`}>Đặt lịch tư vấn <Icon name="arrow" size={16} /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq-section" id="goc-phap-ly">
          <div className="container faq-grid">
            <div className="faq-heading reveal">
              <div className="eyebrow"><span /> GÓC PHÁP LÝ</div>
              <h2>Giải đáp những<br /><em>điều bạn quan tâm.</em></h2>
              <p>Chưa tìm thấy câu trả lời? Chúng tôi luôn sẵn sàng lắng nghe.</p>
              <a className="text-link" href="#lien-he">Hỏi luật sư <Icon name="arrow" size={17} /></a>
            </div>
            <div className="faq-list reveal">
              {faqs.map((faq, index) => (
                <div className={`faq-item${activeFaq === index ? ' faq-active' : ''}`} key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={activeFaq === index}
                    onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}
                  >
                    <span>{faq.question}</span><Icon name="plus" size={20} />
                  </button>
                  <div className="faq-answer"><p>{faq.answer}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="lien-he">
          <div className="container contact-grid">
            <div className="contact-copy reveal">
              <div className="eyebrow eyebrow-light"><span /> BẮT ĐẦU TỪ MỘT CUỘC TRÒ CHUYỆN</div>
              <h2>Vấn đề của bạn,<br /><em>chúng tôi lắng nghe.</em></h2>
              <p>Để lại thông tin, luật sư của chúng tôi sẽ liên hệ trong vòng một ngày làm việc.</p>
              <div className="contact-details">
                <a href="tel:+842439388888"><span><Icon name="phone" size={18} /></span><div><small>GỌI CHO CHÚNG TÔI</small><strong>024 3938 8888</strong></div></a>
                <div><span className="contact-pin">⌖</span><div><small>VĂN PHÒNG HÀ NỘI</small><strong>Tầng 8, 18 Lý Thường Kiệt, Hoàn Kiếm</strong></div></div>
              </div>
            </div>
            <form className="contact-form reveal" onSubmit={handleSubmit}>
              <div className="form-heading"><strong>Đặt lịch tư vấn</strong><span>Bảo mật · Không mất phí ban đầu</span></div>
              <label>Họ và tên<input name="name" type="text" placeholder="Nguyễn Văn An" required /></label>
              <div className="form-row">
                <label>Số điện thoại<input name="phone" type="tel" placeholder="0912 345 678" required /></label>
                <label>Email<input name="email" type="email" placeholder="email@vidu.vn" required /></label>
              </div>
              <label>Lĩnh vực cần tư vấn
                <select name="service" defaultValue="" required>
                  <option value="" disabled>Chọn lĩnh vực</option>
                  <option>Pháp lý doanh nghiệp</option>
                  <option>Hợp đồng &amp; giao dịch</option>
                  <option>Tranh tụng &amp; tranh chấp</option>
                  <option>Đầu tư &amp; bất động sản</option>
                  <option>Khác</option>
                </select>
              </label>
              <label>Nội dung cần hỗ trợ<textarea name="message" rows="3" placeholder="Mô tả ngắn gọn vấn đề của bạn..." /></label>
              <button className="button button-gold form-submit" type="submit">
                Gửi yêu cầu tư vấn <Icon name="arrow" size={18} />
              </button>
              {submitted && <p className="form-success" role="status"><Icon name="check" size={18} /> Cảm ơn bạn! Chúng tôi sẽ liên hệ sớm nhất.</p>}
              <small className="form-privacy">Thông tin của bạn được bảo mật tuyệt đối.</small>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand footer-col reveal">
            <a className="trelaw-brand" href="#top" aria-label="TRELAW - về đầu trang">
              <span className="trelaw-mark" aria-hidden="true">T</span>
              <span className="trelaw-wordmark">TRE<span>LAW</span><small>LAW FIRM &amp; CONSULTING</small></span>
            </a>
            <strong className="footer-slogan">Uy tín <span>–</span> Tận tâm</strong>
            <p>Đồng hành cùng doanh nghiệp và cá nhân bằng giải pháp pháp lý tận tâm, minh bạch và hiệu quả.</p>
            <div className="footer-socials" aria-label="Mạng xã hội">
              <a href="https://www.facebook.com/trelaw" aria-label="TRELAW trên Facebook" target="_blank" rel="noreferrer"><SocialIcon name="facebook" /></a>
              <a href="https://www.linkedin.com/company/trelaw" aria-label="TRELAW trên LinkedIn" target="_blank" rel="noreferrer"><SocialIcon name="linkedin" /></a>
              <a href="https://www.youtube.com/@trelaw" aria-label="TRELAW trên YouTube" target="_blank" rel="noreferrer"><SocialIcon name="youtube" /></a>
            </div>
          </div>
          <div className="footer-col reveal" style={{ transitionDelay: '90ms' }}>
            <h2 className="footer-heading">THÔNG TIN LIÊN HỆ</h2>
            <ul className="footer-list contact-list">
              <li><span className="footer-detail-icon">⌖</span><span>TP. Hồ Chí Minh, Việt Nam</span></li>
              <li><span className="footer-detail-icon">☎</span><a href="tel:+842800000000">(+84) 28 0000 0000</a></li>
              <li><span className="footer-detail-icon">✉</span><a href="mailto:contact@trelaw.vn">contact@trelaw.vn</a></li>
              <li><span className="footer-detail-icon">◷</span><span>Thứ 2 – Thứ 6: 08:00 – 17:30</span></li>
            </ul>
          </div>
          <div className="footer-col reveal" style={{ transitionDelay: '180ms' }}>
            <h2 className="footer-heading">LIÊN KẾT NHANH</h2>
            <ul className="footer-list">
              <li><a href="#ve-chung-toi">Về TRELAW</a></li>
              <li><a href="#dich-vu">Dịch vụ pháp lý</a></li>
              <li><a href="#doi-ngu">Đội ngũ luật sư</a></li>
              <li><a href="#goc-phap-ly">Góc pháp lý</a></li>
              <li><a href="#lien-he">Liên hệ tư vấn</a></li>
            </ul>
          </div>
          <div className="footer-col reveal" style={{ transitionDelay: '270ms' }}>
            <h2 className="footer-heading">HỖ TRỢ</h2>
            <ul className="footer-list">
              <li><a href="mailto:contact@trelaw.vn?subject=Chinh%20sach%20bao%20mat">Chính sách bảo mật</a></li>
              <li><a href="mailto:contact@trelaw.vn?subject=Dieu%20khoan%20su%20dung">Điều khoản sử dụng</a></li>
              <li><a href="mailto:contact@trelaw.vn?subject=Ho%20tro%20khach%20hang">Hỗ trợ khách hàng</a></li>
              <li><a href="#goc-phap-ly">Câu hỏi thường gặp</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-divider" />
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Công ty TNHH Tư vấn Luật TRELAW. Bảo lưu mọi quyền.</span>
          <a href="#top">Về đầu trang <Icon name="arrow" size={15} /></a>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
