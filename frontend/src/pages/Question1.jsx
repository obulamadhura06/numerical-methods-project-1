import React, { useState } from 'react';
import './Question.css';
import FooterNavigation from '../components/FooterNavigation';

const backendCode = `def generate_kaprekar(n: int) -> int:
    number = 0
    for i in range(1, n + 1):
        number = number * (10 ** len(str(i))) + i
    for i in range(n - 1, 0, -1):
        number = number * (10 ** len(str(i))) + i
    return number

def stream_kaprekar_candidates(start=1000, end=3000):
    for i in range(start, end + 1):
        candidate = generate_kaprekar(i)
        if gmpy2.is_prime(candidate):
            return candidate`;

const Question1 = () => {
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRunCode = () => {
    setLoading(true);
    setOutput('');

    const eventSource = new EventSource('http://127.0.0.1:5001/kaprekar-stream?start=1000&end=3000');


    eventSource.onmessage = (e) => {
      const data = JSON.parse(e.data);
      console.log(data);
      if (data.found) {
        setOutput(`Kaprekar prime found: ${data.kaprekar} at i=${data.i}`);
        setLoading(false);
        eventSource.close();
      } else {
        setOutput(`Checking i=${data.current_i}, elapsed=${data.elapsed}s`);
      }
    };

    eventSource.onerror = (err) => {
      console.error('SSE error:', err);
      setOutput('Error in SSE connection.');
      setLoading(false);
      eventSource.close();
    };
  };

  return (
    <>
      <div className="question-container">
        <h1>Question 1: Kaprekar Stream</h1>

        <p className="description">
          A prime number is <span className="highlight">12345678910987654321</span>. Here <span className="highlight">n = 10</span>. 
          Find the next number that follows this pattern. That number n lies between <span className="highlight">1000 and 3000</span>. 
          This was discovered by an Indian.
        </p>

        <div className="code-box">
          <pre>{backendCode}</pre>
        </div>

        <button className="run-btn" onClick={handleRunCode} disabled={loading}>
          {loading ? 'Running...' : 'Run Code'}
        </button>

        {output && (
          <div className="output-box">
            <pre>{output}</pre>
          </div>
        )}
      </div>
      <FooterNavigation/>
    </>
  );
};

export default Question1;
