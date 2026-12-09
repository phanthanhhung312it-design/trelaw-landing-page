import { Icon } from './Icon';

export default function Hero({ brand }) {
  return (
    <section className="hero" id="top">
      <div className="hero-grain" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow eyebrow-light">
            <span /> Đối tác pháp lý của bạn
          </div>
          <h1>
            Vững pháp lý.
            <br />
            <em>Trọn niềm tin.</em>
          </h1>
          <p>
            Chúng tôi giúp bạn vững vàng trước mọi quyết định — bằng sự am hiểu, tận tâm và giải
            pháp pháp lý thực tiễn.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href="#lien-he">
              Đặt lịch tư vấn <Icon name="arrow" size={18} />
            </a>
            <a className="text-link text-link-light" href="#dich-vu">
              Khám phá dịch vụ <Icon name="chevronDown" size={16} />
            </a>
          </div>
          <div className="hero-proof">
            <div className="proof-avatars" aria-hidden="true">
              <span>MK</span>
              <span>LT</span>
              <span>AN</span>
            </div>
            <div>
              <strong>Được tin tưởng bởi</strong>
              <small>hơn 500+ khách hàng</small>
            </div>
            <div className="proof-rating">
              <span role="img" aria-label="Đánh giá 5 trên 5 sao">
                {Array.from({ length: 5 }, (_, index) => (
                  <Icon key={index} name="star" size={12} />
                ))}
              </span>
              <small>4.9/5 đánh giá</small>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo">
            <img
              src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=85"
              alt="Tượng nữ thần công lý trong văn phòng luật"
            />
          </div>
          <div className="photo-caption">
            <span>01 — 04</span>
            <span>
              {brand.name}, {brand.address}
            </span>
          </div>
          <div className="hero-card">
            <span className="hero-card-icon">
              <Icon name="scales" size={21} />
            </span>
            <div>
              <strong>Đồng hành pháp lý</strong>
              <small>Tận tâm trong từng giải pháp</small>
            </div>
            <span className="card-arrow">
              <Icon name="arrow" size={17} />
            </span>
          </div>
          <div className="hero-outline" aria-hidden="true" />
        </div>
      </div>
      <div className="hero-index" aria-hidden="true">
        01 / 04
      </div>
    </section>
  );
}
