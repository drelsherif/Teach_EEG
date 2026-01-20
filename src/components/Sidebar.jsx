import { MONTAGES } from '../data/montages';

function Sidebar({
  currentModule,
  modules,
  completedModules,
  onSelectModule,
  montage,
  setMontage,
  amplitude,
  setAmplitude,
  lowFilter,
  setLowFilter,
  highFilter,
  setHighFilter
}) {
  return (
    <aside className="sidebar">
      <div className="card">
        <div className="card-header">
          <h3>Learning Modules</h3>
        </div>
        <div className="card-body">
          {modules.map((mod, index) => (
            <div
              key={mod.id}
              className={`module-item ${currentModule === index ? 'active' : ''} ${
                completedModules.has(index) ? 'completed' : ''
              }`}
              onClick={() => onSelectModule(index)}
            >
              <div className="module-header">
                <span className="module-title">{mod.title}</span>
                <span className="module-badge">{mod.badge}</span>
              </div>
              <div className="module-description">{mod.description}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Display Controls</h3>
        </div>
        <div className="card-body">
          <div className="control-group">
            <label className="control-label">Montage</label>
            <div className="button-group" style={{ flexDirection: 'column' }}>
              {Object.keys(MONTAGES).map((m) => (
                <button
                  key={m}
                  className={`control-button ${montage === m ? 'active' : ''}`}
                  onClick={() => setMontage(m)}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <label className="control-label">Sensitivity (Amplitude)</label>
            <div className="slider-control">
              <div className="slider-header">
                <span></span>
                <span className="slider-value">{amplitude} µV/mm</span>
              </div>
              <input
                type="range"
                min="10"
                max="200"
                value={amplitude}
                onChange={(e) => setAmplitude(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="control-group">
            <label className="control-label">Low Filter (Hz)</label>
            <div className="slider-control">
              <div className="slider-header">
                <span></span>
                <span className="slider-value">{lowFilter} Hz</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="5"
                step="0.1"
                value={lowFilter}
                onChange={(e) => setLowFilter(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="control-group">
            <label className="control-label">High Filter (Hz)</label>
            <div className="slider-control">
              <div className="slider-header">
                <span></span>
                <span className="slider-value">{highFilter} Hz</span>
              </div>
              <input
                type="range"
                min="15"
                max="120"
                value={highFilter}
                onChange={(e) => setHighFilter(Number(e.target.value))}
              />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
