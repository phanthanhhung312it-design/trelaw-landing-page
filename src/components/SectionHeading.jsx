export default function SectionHeading({
  eyebrow,
  title,
  emphasis,
  description,
  light = false,
  align = 'split',
}) {
  return (
    <div className={align === 'split' ? 'section-heading reveal' : 'why-heading reveal'}>
      <div>
        <div className={`eyebrow${light ? ' eyebrow-light' : ''}`}>
          <span /> {eyebrow}
        </div>
        <h2>
          {title}
          {emphasis && (
            <>
              <br />
              <em>{emphasis}</em>
            </>
          )}
        </h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}
