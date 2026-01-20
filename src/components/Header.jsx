function Header({ completedModules, totalModules }) {
  const progress = (completedModules.size / totalModules) * 100;

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <div className="logo-icon">EEG</div>
          <div className="logo-text">
            <h1>EEG Interpretation Training</h1>
            <p>Northwell Health Neurology Residency</p>
          </div>
        </div>
        <div className="progress-indicator">
          <span className="progress-label">Progress</span>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <span className="progress-text">
            {completedModules.size}/{totalModules}
          </span>
        </div>
      </div>
    </header>
  );
}

export default Header;
