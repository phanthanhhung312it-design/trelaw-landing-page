import { Icon } from './Icon';

export function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Điểm nổi bật">
      <div className="container trust-inner">
        <p>Đồng hành cùng những quyết định quan trọng</p>
        <div className="trust-stats">
          <div>
            <strong>
              15<span>+</span>
            </strong>
            <small>Năm kinh nghiệm</small>
          </div>
          <div>
            <strong>
              500<span>+</span>
            </strong>
            <small>Khách hàng tin chọn</small>
          </div>
          <div>
            <strong>
              1.200<span>+</span>
            </strong>
            <small>Hồ sơ thành công</small>
          </div>
          <div>
            <strong>
              98<span>%</span>
            </strong>
            <small>Khách hàng hài lòng</small>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function About({ brand }) {
  return (
    <section className="section" id="ve-chung-toi">
      <div className="container about-grid">
        <div className="about-visual reveal">
          <div className="about-photo">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85"
              alt="Đội ngũ luật sư cùng thảo luận hồ sơ"
              loading="lazy"
            />
          </div>
          <div className="about-note">
            <span>15</span>
            <p>
              Năm kiến tạo
              <br />
              niềm tin pháp lý
            </p>
          </div>
          <div className="about-seal" aria-hidden="true">
            {brand.name[0]}
            <span>Law firm</span>
          </div>
        </div>
        <div className="about-copy reveal">
          <div className="eyebrow">
            <span /> về {brand.name}
          </div>
          <h2>
            Luật pháp vững vàng.
            <br />
            <em>Tương lai an tâm.</em>
          </h2>
          <p className="lead">
            Chúng tôi tin rằng, một lời khuyên pháp lý đúng lúc có thể tạo nên khác biệt lớn.
          </p>
          <p>
            {brand.name} đồng hành cùng khách hàng với đội ngũ luật sư giàu kinh nghiệm trong nhiều
            lĩnh vực. Chúng tôi không chỉ giải quyết vấn đề — chúng tôi giúp bạn nhìn thấy cơ hội và
            chủ động bảo vệ điều quan trọng.
          </p>
          <a className="text-link" href="#doi-ngu">
            Câu chuyện của chúng tôi <Icon name="arrow" size={17} />
          </a>
          <div className="signature">
            <span className="signature-mark">T.</span>
            <small>
              Đội ngũ luật sư
              <br />
              {brand.name}
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}
