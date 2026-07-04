import React, { useState } from 'react';
import './Question.css';
import FooterNavigation from '../components/FooterNavigation';

const backendCode = `from gmpy2 import mpz, is_prime

def lucas_lehmer_test(exponent):
    if exponent == 2:
        return True
    M = mpz(2) ** exponent - 1
    s = mpz(4)
    for _ in range(exponent - 2):
        s = (s * s - 2) % M
    return s == 0

def find_mersenne_primes(start_exp=2201, end_exp=2300):
    mersenne_list = []
    for exp in range(start_exp, end_exp):
        if is_prime(exp) and lucas_lehmer_test(exp):
            M = mpz(2) ** exp - 1
            mersenne_list.append({'exponent': exp, 'mersenne': str(M)})
    return mersenne_list`;

const Question3 = () => {
  const [output, setOutput] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleRunCode = async () => {
    setLoading(true);
    setOutput([]);
    try {
      const response = await fetch('http://127.0.0.1:5001/mersenne-primes');
      const data = await response.json();

      // Extract only Mersenne numbers
      const numbers = data.mersenne_primes.map(item => ({
        exponent: item.exponent,
        mersenne: item.mersenne
      }));
      setOutput(numbers);
    } catch (error) {
      setOutput([{ error: 'Error fetching result.' }]);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="question-container">
        <h1>Question 3: Mersenne Primes</h1>

        <p className="description">
          We are interested in <span className="highlight">Mersenne primes</span>. 
          A Mersenne prime is a prime number that is one less than a power of two. 
          The largest Mersenne prime discovered was on Oct 12, 2024 when 2^p - 1, 
          where p = <span className="highlight">136,279,841</span>. This has <span className="highlight">41,024,320 digits</span>. 
          Find the two primes where p lies between <span className="highlight">2201 and 2299</span>. 
          These primes were discovered in 1952.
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
              {output.map((item, index) => (
                <li key={index}>
                  Exponent <strong>{item.exponent}</strong>: {item.mersenne}
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
      <FooterNavigation/>
    </>
  );
};

export default Question3;
