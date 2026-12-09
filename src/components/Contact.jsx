import { useState } from 'react';
import { Icon } from './Icon';

export default function Contact({ brand, phoneLink }) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    // TODO: gửi dữ liệu tới API.
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <section className="contact-section" id="lien-he">
      <div className="container contact-grid">
        <div className="contact-copy reveal">
          <div className="eyebrow eyebrow-light">
            <span /> Bắt đầu từ một cuộc trò chuyện
          </div>
          <h2>
            Vấn đề của bạn,
            <br />
            <em>chúng tôi lắng nghe.</em>
          </h2>
          <p>Để lại thông tin, luật sư của chúng tôi sẽ liên hệ trong vòng một ngày làm việc.</p>
          <div className="contact-details">
            <a href={phoneLink}>
              <span>
                <Icon name="phone" size={18} />
              </span>
              <div>
                <small>Gọi cho chúng tôi</small>
                <strong>{brand.phone}</strong>
              </div>
            </a>
            <div>
              <span className="contact-pin">
                <Icon name="mapPin" size={20} />
              </span>
              <div>
                <small>Văn phòng</small>
                <strong>{brand.address}</strong>
              </div>
            </div>
          </div>
        </div>
        <form className="contact-form reveal" onSubmit={handleSubmit}>
          <div className="form-heading">
            <strong>Đặt lịch tư vấn</strong>
            <span>Bảo mật · Không mất phí ban đầu</span>
          </div>
          <label>
            Họ và tên
            <input name="name" type="text" placeholder="Nguyễn Văn An" required />
          </label>
          <div className="form-row">
            <label>
              Số điện thoại
              <input name="phone" type="tel" placeholder="0912 345 678" required />
            </label>
            <label>
              Email
              <input name="email" type="email" placeholder="email@vidu.vn" required />
            </label>
          </div>
          <label>
            Lĩnh vực cần tư vấn
            <select name="service" defaultValue="" required>
              <option value="" disabled>
                Chọn lĩnh vực
              </option>
              <option>Pháp lý doanh nghiệp</option>
              <option>Hợp đồng &amp; giao dịch</option>
              <option>Tranh tụng &amp; tranh chấp</option>
              <option>Đầu tư &amp; bất động sản</option>
              <option>Khác</option>
            </select>
          </label>
          <label>
            Nội dung cần hỗ trợ
            <textarea name="message" rows="3" placeholder="Mô tả ngắn gọn vấn đề của bạn..." />
          </label>
          <button className="button button-gold form-submit" type="submit">
            Gửi yêu cầu tư vấn <Icon name="arrow" size={18} />
          </button>
          {submitted && (
            <p className="form-success" role="status">
              <Icon name="check" size={18} /> Cảm ơn bạn! Chúng tôi sẽ liên hệ sớm nhất.
            </p>
          )}
          <small className="form-privacy">Thông tin của bạn được bảo mật tuyệt đối.</small>
        </form>
      </div>
    </section>
  );
}
