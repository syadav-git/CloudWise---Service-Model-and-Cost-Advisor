"use client";
export default function Error({ reset }) {
  return <div role="alert"><p>This page could not load. Check the database connection, then try again.</p>
    <button onClick={reset} className="underline">Try again</button></div>;
}
