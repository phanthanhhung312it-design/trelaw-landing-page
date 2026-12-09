export default function Quote({ brand }) {
  return (
    <section className="quote-band">
      <div className="container quote-inner reveal">
        <span className="quote-mark" aria-hidden="true">
          “
        </span>
        <blockquote>
          “Sự an tâm của khách hàng chính là thước đo cho mọi giải pháp pháp lý mà chúng tôi đưa
          ra.”
        </blockquote>
        <div className="quote-attribution">
          <span /> {brand.name} — Cam kết của chúng tôi
        </div>
      </div>
    </section>
  );
}
