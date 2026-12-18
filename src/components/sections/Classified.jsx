// Turkish-only projects, shown as a terminal listing under Selected Work.
// The text is plain HTML in the published page; motion.js only adds `is-live`
// so the command types itself once, and CSS does the rest.

const entries = [
  {
    name: "muninn/",
    about: "PostgreSQL 19 resmi dokümanı, görsellerle ve gerçek çıktılarla",
    href: "https://lxppyter.github.io/muninn/",
  },
  {
    name: "argus-panoptes/",
    about: "Algoritmalar ve veri yapıları, adım adım",
    href: "https://lxppyter.github.io/argus-panoptes/",
  },
  {
    name: "docker-notes/",
    about: "Docker'ı sıfırdan, yaparak öğren",
    href: "https://lxppyter.github.io/docker-notes/",
  },
  {
    name: "kotoba/",
    about: "YDS kelimeleri, aralıklı tekrar kartlarıyla",
    href: "https://lxppyter.github.io/kotoba/",
  },
  {
    name: "huginn/",
    about: "Sistem tasarımı, junior'dan senior'a",
    href: null, // Not published yet
  },
];

const COMMAND = "ls ~/gizli --lang=tr";
const open = entries.filter((entry) => entry.href).length;

const Row = ({ entry, index }) => {
  const inner = (
    <>
      <span className="term-name">{entry.name}</span>
      <span className="term-about">{entry.about}</span>
      <span className="term-act">[ {entry.href ? "ERİŞ" : "KİLİTLİ"} ]</span>
    </>
  );
  return (
    <li style={{ "--i": index }}>
      {entry.href ? (
        <a href={entry.href} target="_blank" rel="noopener noreferrer">
          {inner}
        </a>
      ) : (
        <span className="term-row is-locked" title="Henüz yayında değil">
          {inner}
        </span>
      )}
    </li>
  );
};

const Classified = () => (
  <div className="classified" lang="tr">
    <div className="classified-head">
      <h3 id="classified-title" className="label">
        Gizli Projeler
      </h3>
      <span>[ TR_ONLY ]</span>
    </div>

    <div className="terminal" data-terminal>
      <p className="term-bar" aria-hidden="true">
        <span>root@lxppyter:~/gizli</span>
        <span>tty1</span>
      </p>
      <p className="term-note">
        {"// CLASSIFIED — "}
        <strong>yalnızca Türkçe bilenler için.</strong> Bu projeler Türkçe
        yazıldı; çevirisi yok, olmayacak.
      </p>
      <p className="term-cmd">
        <span className="term-prompt" aria-hidden="true">
          ${" "}
        </span>
        <span className="term-typed" style={{ "--n": COMMAND.length }}>
          {COMMAND}
        </span>
      </p>
      <ul className="term-list">
        {entries.map((entry, index) => (
          <Row key={entry.name} entry={entry} index={index} />
        ))}
      </ul>
      <p className="term-foot" style={{ "--i": entries.length }}>
        {entries.length} dizin · {open} erişilebilir · {entries.length - open}{" "}
        kilitli
        <span className="term-cursor" aria-hidden="true">
          _
        </span>
      </p>
    </div>
  </div>
);

export default Classified;
