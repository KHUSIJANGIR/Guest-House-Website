import React, { useEffect, useState } from "react";
import HomePage from "./HomePage";
import AboutPage from "./AboutPage";

export default function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  if (path === "/about") {
    return <AboutPage />;
  }

  return <HomePage />;
}
