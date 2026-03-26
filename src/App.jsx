import { useState } from "react";
import { useEffect } from "react";
import Header from "./components/Header";
import ExtensionCard from "./components/ExtensionCard";
import FilterTabs from "./components/FilterTabs";
import extensionsData from "./data/extensions"; // make sure each has unique id
import "./App.css";

function App() {
  const [isDark, setIsDark] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");
  const [extensions, setExtensions] = useState(extensionsData);
  useEffect(() => {
    document.body.className = isDark ? "dark" : "light";
  }, [isDark]);
  // Filter extensions based on activeFilter
  const filteredExtensions = extensions.filter((ext) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Active") return ext.isActive;
    if (activeFilter === "Inactive") return !ext.isActive;
  });

  // Toggle slider for a card
  const handleToggle = (id) => {
    setExtensions((prev) =>
      prev.map((ext) =>
        ext.id === id ? { ...ext, isActive: !ext.isActive } : ext,
      ),
    );
  };

  // Remove a card
  const handleRemove = (id) => {
    setExtensions((prev) => prev.filter((ext) => ext.id !== id));
  };

  return (
    <>
      <Header isDark={isDark} toggleTheme={() => setIsDark((prev) => !prev)} />

      <div className="container">
        <FilterTabs
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
        />

        <div className="card-grid">
          {filteredExtensions.map((ext) => (
            <ExtensionCard
              key={ext.id}
              logo={ext.logo}
              name={ext.name}
              description={ext.description}
              isActive={ext.isActive}
              onToggle={() => handleToggle(ext.id)}
              onRemove={() => handleRemove(ext.id)}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
