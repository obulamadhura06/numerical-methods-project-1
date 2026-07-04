import React, { useState } from 'react';
import './Question.css';
import FooterNavigation from '../components/FooterNavigation';

const backendCode = `from sympy import isprime, primerange

def generate_repunit(n):
    return int('1' * n)

def find_repunit_primes(limit=1040):
    repunit_list = []
    for n in primerange(2, limit + 1):
        Rn = generate_repunit(n)
        if isprime(Rn):
            repunit_list.append({'n': n, 'repunit': str(Rn)})
    return repunit_list`;

const Question2 = () => {
  const [output, setOutput] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleRunCode = async () => {
    setLoading(true);
    setOutput([]);
    try {
      const response = await fetch('http://127.0.0.1:5001/repunit-primes');
      const data = await response.json();

      // Extract only the repunit numbers
      const numbers = data.repunit_primes.map(
  item => `I${item.n} = ${item.repunit}`);
      setOutput(numbers);
    } catch (error) {
      setOutput(['Error fetching result.']);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="question-container">
        <h1>Question 2: Repunit Primes</h1>

        <p className="description">
          11 is prime, 111 is not prime. We use the notation <span className="highlight">1N</span> which means <span className="highlight">N ones</span>. 
          For example, 17 → seven ones: 1111111. <span className="highlight">1N</span> is represented by (10^N-1)/9. 
          If N is prime, 1N might be prime. If N is not prime, 1N cannot be prime. 
          Determine the 5 primes between <span className="highlight">N = 2</span> and <span className="highlight">N = 1040</span>.
        </p>

        <div className="code-box">
          <pre>{backendCode}</pre>
        </div>

        <button className="run-btn" onClick={handleRunCode} disabled={loading}>
          {loading ? 'Running...' : 'Run Code'}
        </button>

        {output.length > 0 && (
          <div className="output-box">
            <ol>
              {output.map((num, index) => (
                <li key={index}>{num}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
      <FooterNavigation/>
    </>
  );
};

export default Question2;
