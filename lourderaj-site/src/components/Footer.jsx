export default function Footer() {
  return (
    <footer className="footer">
      <div className="footerContent">
        <div>
          <strong>Lourderaj Research Group</strong>
          <p>National Institute of Science Education and Research</p>
        </div>
        <div className="socialLinks" aria-label="Contact and social links">
          <a
            href="https://www.linkedin.com/in/upakarasamy-lourderaj-667818a3/"
            target="_blank"
            rel="noreferrer"
            aria-label="Upakarasamy Lourderaj on LinkedIn"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6.5 8.2H3.2V19h3.3V8.2ZM4.9 3A1.9 1.9 0 1 0 5 6.8 1.9 1.9 0 0 0 4.9 3ZM20.8 12.8c0-3.3-1.8-4.9-4.2-4.9a3.6 3.6 0 0 0-3.3 1.8V8.2H10V19h3.3v-5.3c0-1.4.3-2.8 2.1-2.8 1.8 0 1.8 1.7 1.8 2.9V19h3.3l.3-6.2Z" />
            </svg>
            LinkedIn
          </a>
          <a href="mailto:u.lourderaj@niser.ac.in" aria-label="Email Upakarasamy Lourderaj">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm9 7.1L20.2 7H3.8l8.2 5.1Zm0 2.3L3 8.8V17h18V8.8l-9 5.6Z" />
            </svg>
            Email
          </a>
        </div>
      </div>
      <p className="watermark">
        Made by{' '}
        <a href="https://iniyanlourderaj.com" target="_blank" rel="noreferrer">
          Iniyan Lourderaj
        </a>
      </p>
    </footer>
  );
}
