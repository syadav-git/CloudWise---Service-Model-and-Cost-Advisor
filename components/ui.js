export const Head = ({ title, text, children }) => (
  <header className="flex flex-wrap items-center justify-between gap-3">
    <div><h1>{title}</h1><p className="muted">{text}</p></div>{children}
  </header>);
export const Card = ({ title, children, className = "" }) => (
  <section className={"card " + className}>{title && <h2 className="mb-3">{title}</h2>}{children}</section>);
export const Stat = ({ label, value }) => (
  <div className="card"><p className="muted">{label}</p><p className="mt-1 text-xl font-bold break-words">{value}</p></div>);
export const Table = ({ children }) => <div className="overflow-x-auto"><table className="text-left">{children}</table></div>;
