function LearningPanel({
  module,
  selectedAnswer,
  showFeedback,
  onQuizAnswer,
  onCheckAnswer,
  onNextModule,
  isLastModule
}) {
  return (
    <div className="learning-panel">
      <div className="learning-content">
        <h2>{module.content.title}</h2>
        <p>{module.content.text}</p>

        <div className="artifact-features">
          <h4>Key Features</h4>
          <div className="feature-list">
            {module.content.features.map((feature, index) => (
              <div key={index} className="feature-item">
                <div className="feature-icon">✓</div>
                <div className="feature-text">{feature}</div>
              </div>
            ))}
          </div>
        </div>

        {module.content.quiz && (
          <div className="quiz-section">
            <div className="quiz-question">{module.content.quiz.question}</div>
            <div className="quiz-options">
              {module.content.quiz.options.map((option, index) => (
                <div
                  key={index}
                  className={`quiz-option 
                    ${selectedAnswer === index ? 'selected' : ''} 
                    ${showFeedback && index === module.content.quiz.correct ? 'correct' : ''} 
                    ${
                      showFeedback &&
                      selectedAnswer === index &&
                      index !== module.content.quiz.correct
                        ? 'incorrect'
                        : ''
                    }`}
                  onClick={() => !showFeedback && onQuizAnswer(index)}
                >
                  {option}
                </div>
              ))}
            </div>

            <div className="action-buttons">
              {!showFeedback ? (
                <button
                  className="primary-button"
                  onClick={onCheckAnswer}
                  disabled={selectedAnswer === null}
                >
                  Check Answer
                </button>
              ) : (
                <button
                  className="primary-button"
                  onClick={onNextModule}
                  disabled={isLastModule}
                >
                  {isLastModule ? 'Course Complete!' : 'Next Module →'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default LearningPanel;
