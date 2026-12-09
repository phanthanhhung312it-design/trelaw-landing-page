import { Icon, SocialIcon } from './Icon';

export default function Footer({ brand, phoneLink }) {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand footer-col reveal">
          <a className="trelaw-brand" href="#top" aria-label={`${brand.name} - về đầu trang`}>
            <span className="trelaw-mark" aria-hidden="true">
              {brand.name[0]}
            </span>
            <span className="trelaw-wordmark">
              {brand.name}
              <small>Law firm &amp; consulting</small>
            </span>
          </a>
          <strong className="footer-slogan">
            Uy tín <span>–</span> Tận tâm
          </strong>
          <p>
            Đồng hành cùng doanh nghiệp và cá nhân bằng giải pháp pháp lý tận tâm, minh bạch và hiệu
            quả.
          </p>
          <div className="footer-socials" aria-label="Mạng xã hội">
            <a
              href="https://www.facebook.com/trelaw"
              aria-label={`${brand.name} trên Facebook`}
              target="_blank"
              rel="noreferrer"
            >
              <SocialIcon name="facebook" />
            </a>
            <a
              href="https://www.linkedin.com/company/trelaw"
              aria-label={`${brand.name} trên LinkedIn`}
              target="_blank"
              rel="noreferrer"
            >
              <SocialIcon name="linkedin" />
            </a>
            <a
              href="https://www.youtube.com/@trelaw"
              aria-label={`${brand.name} trên YouTube`}
              target="_blank"
              rel="noreferrer"
            >
              <SocialIcon name="youtube" />
            </a>
          </div>
        </div>
        <div className="footer-col reveal" style={{ transitionDelay: '90ms' }}>
          <h2 className="footer-heading">Thông tin liên hệ</h2>
          <ul className="footer-list contact-list">
            <li>
              <span className="footer-detail-icon">
                <Icon name="mapPin" size={16} />
              </span>
              <span>{brand.address}</span>
            </li>
            <li>
              <span className="footer-detail-icon">
                <Icon name="phone" size={16} />
              </span>
              <a href={phoneLink}>{brand.phone}</a>
            </li>
            <li>
              <span className="footer-detail-icon">
                <Icon name="mail" size={16} />
              </span>
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
            </li>
            <li>
              <span className="footer-detail-icon">
                <Icon name="clock" size={16} />
              </span>
              <span>Thứ 2 – Thứ 6: 08:00 – 17:30</span>
            </li>
          </ul>
        </div>
        <div className="footer-col reveal" style={{ transitionDelay: '180ms' }}>
          <h2 className="footer-heading">Liên kết nhanh</h2>
          <ul className="footer-list">
            <li>
              <a href="#ve-chung-toi">Về {brand.name}</a>
            </li>
            <li>
              <a href="#dich-vu">Dịch vụ pháp lý</a>
            </li>
            <li>
              <a href="#doi-ngu">Đội ngũ luật sư</a>
            </li>
            <li>
              <a href="#goc-phap-ly">Góc pháp lý</a>
            </li>
            <li>
              <a href="#lien-he">Liên hệ tư vấn</a>
            </li>
          </ul>
        </div>
        <div className="footer-col reveal" style={{ transitionDelay: '270ms' }}>
          <h2 className="footer-heading">Hỗ trợ</h2>
          <ul className="footer-list">
            <li>
              <a href={`mailto:${brand.email}?subject=Chinh%20sach%20bao%20mat`}>
                Chính sách bảo mật
              </a>
            </li>
            <li>
              <a href={`mailto:${brand.email}?subject=Dieu%20khoan%20su%20dung`}>
                Điều khoản sử dụng
              </a>
            </li>
            <li>
              <a href={`mailto:${brand.email}?subject=Ho%20tro%20khach%20hang`}>
                Hỗ trợ khách hàng
              </a>
            </li>
            <li>
              <a href="#goc-phap-ly">Câu hỏi thường gặp</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-divider" />
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} Công ty TNHH Tư vấn Luật {brand.name}. Bảo lưu mọi quyền.
        </span>
        <a href="#top">
          Về đầu trang <Icon name="arrow" size={15} />
        </a>
      </div>
    </footer>
  );
}
