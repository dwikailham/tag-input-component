import { useState } from 'react';
import { TagInput } from './components/TagInput';
import './App.css';

function App() {
  const [tags, setTags] = useState<string[]>(['React', 'TypeScript', 'Vite', 'Design System']);
  const [caseSensitive, setCaseSensitive] = useState<boolean>(false);
  const [useMaxTags, setUseMaxTags] = useState<boolean>(true);
  const [maxTagsLimit, setMaxTagsLimit] = useState<number>(10);

  const loadPreset = (preset: string[]) => {
    setTags(preset);
  };

  const clearAll = () => {
    setTags([]);
  };

  return (
    <div className="app-container">
      {/* Background blobs for visual richness */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      <header className="app-header">
        <div className="badge">React & TypeScript Exercise</div>
        <h1>Interactive Tag Input Component</h1>
        <p className="subtitle">
          A high-fidelity, custom-styled input field with dynamic validation, hover effects, and strict tag safety.
        </p>
      </header>

      <main className="app-main">
        <section className="showcase-card">
          <div className="card-header">
            <div className="card-title-group">
              <span className="dot animate-pulse"></span>
              <h2>Tag Input Field</h2>
            </div>
            <p className="card-desc">Try typing a tag and hitting <kbd>Enter</kbd>. Try duplicates or empty strings to trigger validation.</p>
          </div>

          <div className="card-body">
            <TagInput
              tags={tags}
              onChange={setTags}
              placeholder="Type tag & press Enter..."
              maxTags={useMaxTags ? maxTagsLimit : undefined}
              caseSensitive={caseSensitive}
            />
          </div>
        </section>

        <section className="controls-grid">
          {/* Configuration Panel */}
          <div className="control-card">
            <h3>Component Props Settings</h3>
            <div className="control-options">
              {/* Case Sensitivity */}
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={caseSensitive}
                  onChange={(e) => setCaseSensitive(e.target.checked)}
                />
                <span className="slider"></span>
                <span className="toggle-label">
                  <strong>Case-Sensitive Duplicates</strong>
                  <span className="toggle-desc">Allow "React" and "react" simultaneously</span>
                </span>
              </label>

              {/* Toggle Limit */}
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={useMaxTags}
                  onChange={(e) => setUseMaxTags(e.target.checked)}
                />
                <span className="slider"></span>
                <span className="toggle-label">
                  <strong>Limit Maximum Tags</strong>
                  <span className="toggle-desc">Restrict the list size</span>
                </span>
              </label>

              {/* Adjust Limit */}
              {useMaxTags && (
                <div className="limit-input-group">
                  <label htmlFor="max-tags-limit-input">Max Limit:</label>
                  <input
                    id="max-tags-limit-input"
                    type="number"
                    min="1"
                    max="100"
                    value={maxTagsLimit}
                    onChange={(e) => setMaxTagsLimit(Math.max(1, parseInt(e.target.value) || 1))}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions Panel */}
          <div className="control-card">
            <h3>Interactive Presets</h3>
            <p className="panel-desc">Quickly populate or clear tags to test scaling and state changes.</p>
            <div className="preset-buttons">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => loadPreset(['Frontend', 'Performance', 'Aesthetics', 'Hooks', 'UX'])}
              >
                Frontend Tech
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => loadPreset(['Red', 'Green', 'Blue', 'Indigo', 'Violet', 'Rose', 'Cyan'])}
              >
                Colors List
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={clearAll}
                disabled={tags.length === 0}
              >
                Clear All
              </button>
            </div>
          </div>

          {/* State Mirror JSON */}
          <div className="control-card full-width">
            <div className="card-title-bar">
              <h3>Live React State Mirror</h3>
              <div className="state-badge">JSON Output</div>
            </div>
            <pre className="json-display">
              <code>{JSON.stringify({ tags, count: tags.length, caseSensitive, maxTags: useMaxTags ? maxTagsLimit : 'Unlimited' }, null, 2)}</code>
            </pre>
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>Built with React, TypeScript & Vanilla CSS. Elegant UI by Antigravity.</p>
      </footer>
    </div>
  );
}

export default App;
