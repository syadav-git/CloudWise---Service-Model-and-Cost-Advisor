"use client";
export default function Error({ reset }) {
  return <div role="alert" className="card"><p>This page could not load. Check the database connection, then try again.</p>
    <button onClick={reset} className="btn mt-3">Try again</button></div>;
}
