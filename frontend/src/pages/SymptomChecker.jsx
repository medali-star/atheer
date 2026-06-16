import { useState } from 'react';
import './Forms.css';

const SymptomChecker = () => {
  const [symptoms, setSymptoms] = useState([]);
  const [duration, setDuration] = useState(1);
  const [severity, setSeverity] = useState('Low');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const symptomList = [
    'Infrequent bowel movements',
    'Hard or lumpy stools',
    'Straining during bowel movements',
    'Feeling of incomplete evacuation',
    'Abdominal pain or cramps',
    'Bloating',
    'Blood in stool',
    'Weight loss'
  ];

  const toggleSymptom = (s) => {
    setSymptoms(prev => prev.includes(s) ? prev.filter(item => item !== s) : [...prev, s]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('/api/symptom-checker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symptoms, duration, severity })
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Error submitting symptoms', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container form-page">
      <div className="section-title">
        <h2>Symptom Checker</h2>
        <p>Assess your digestive symptoms. Please note this is not a substitute for professional medical advice.</p>
      </div>

      <div className="form-container">
        {!result ? (
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label className="input-label">What symptoms are you experiencing? (Select all that apply)</label>
              <div className="checkbox-grid">
                {symptomList.map(s => (
                  <label key={s} className="checkbox-label">
                    <input 
                      type="checkbox" 
                      checked={symptoms.includes(s)}
                      onChange={() => toggleSymptom(s)}
                    />
                    {s}
                  </label>
                ))}
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">How many days have you had these symptoms?</label>
              <input 
                type="number" 
                min="1" 
                className="input-field" 
                value={duration}
                onChange={e => setDuration(Number(e.target.value))}
              />
            </div>

            <div className="input-group">
              <label className="input-label">How severe is the discomfort?</label>
              <select 
                className="input-field"
                value={severity}
                onChange={e => setSeverity(e.target.value)}
              >
                <option value="Low">Low (Mild discomfort)</option>
                <option value="Medium">Medium (Affecting daily activities)</option>
                <option value="High">High (Severe pain or distress)</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary w-100" disabled={loading}>
              {loading ? 'Analyzing...' : 'Analyze Symptoms'}
            </button>
          </form>
        ) : (
          <div className={`result-card result-${result.riskLevel.toLowerCase()}`}>
            <h3>Analysis Result</h3>
            <div className="risk-badge">Risk Level: {result.riskLevel}</div>
            <p>{result.recommendation}</p>
            <button className="btn btn-secondary mt-4" onClick={() => setResult(null)}>
              Check Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SymptomChecker;
