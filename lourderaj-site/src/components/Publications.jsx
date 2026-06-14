import { publications } from '../data/publications.js';

export default function Publications() {
  return (
    <section id="publications" className="section light">
      <p className="eyebrow">Publications</p>
      <h2>Selected Publications</h2>
      <div
        className="publicationScroll"
        tabIndex="0"
        role="region"
        aria-label={`Scrollable list of ${publications.length} publications`}
      >
        <ol className="pubList">
          {publications.map((publication) => (
            <li key={`${publication.title}-${publication.citation}`}>
              <strong className="publicationTitle">{publication.title}</strong>
              {publication.citation && (
                <span className="publicationCitation">{publication.citation}</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
