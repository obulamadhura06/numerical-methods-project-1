import React, { useState } from 'react';
import './Question.css';
import FooterNavigation from '../components/FooterNavigation';

const backendCode = `from sympy import isprime, nextprime

def goldbach_pair(N):
    assert N % 2 == 0 and N > 2
    p = 2
    while p <= N // 2:
        q = N - p
        if isprime(p) and isprime(q):
            return (p, q)
        p = nextprime(p)
    return None

def find_goldbach_pairs(even_numbers=None):
    if even_numbers is None:
        even_numbers = [10**49 + 12, 10**50 + 88]
    pairs = []
    for N in even_numbers:
        pair = goldbach_pair(N)
        pairs.append({'N': str(N), 'pair': [str(pair[0]), str(pair[1])] if pair else None})
    return pairs`;

const Question7 = () => {
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRunCode = async () => {
    setLoading(true);
    setOutput('');
    try {
      const response = await fetch('http://127.0.0.1:5001/goldbach-pairs', {
        method: 'POST', // backend expects POST
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ even_numbers: [10**49 + 12, 10**50 + 88] })
      });
      const data = await response.json();

      // Extract only the pairs for display
      const formattedPairs = data.pairs?.map((p, i) => 
        p ? `${i + 1}. ${p[0]} + ${p[1]}` : `${i + 1}. No pair found`
      ).join('\n') || 'No results found';

      setOutput(formattedPairs);
    } catch (error) {
      setOutput('Error fetching result.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <div className="question-container">
      <h1>Question 7: Goldbach Pairs</h1>

      <p className="description">
        Explore <span className="highlight">Goldbach's conjecture</span>: 
        Every even number greater than 2 is the sum of two prime numbers. 
        Use this principle to find Goldbach pairs for numbers with more than 
        <span className="highlight">50 digits</span>.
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

export default Question7;
