import React, { useState } from 'react';
import './Question.css';
import FooterNavigation from '../components/FooterNavigation';

const backendCode = `from gmpy2 import mpz, next_prime

# Suppose you have two Mersenne primes from Q3
M1 = mpz(2)**2203 - 1
M2 = mpz(2)**2281 - 1

def find_primes_between_mersennes(max_primes=4):
    primes_list = []
    candidate = next_prime(M1**2)
    while candidate < M2**2 and len(primes_list) < max_primes:
        primes_list.append(candidate)
        candidate = next_prime(candidate)
    return primes_list`;

const Question4 = () => {
  const [output, setOutput] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleRunCode = async () => {
    setLoading(true);
    setOutput([]);
    try {
      const response = await fetch('http://127.0.0.1:5001/primes-between-mersennes');
      const data = await response.json();

      // Extract only the primes
      const primes = data.primes_between_mersennes || [];
      setOutput(primes);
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
        <h1>Question 4: Primes Between Mersennes</h1>

        <p className="description">
          <span className="highlight">Brocard's conjecture</span> is the conjecture (open problem) 
          that there are at least four prime numbers between (p_n)^2 and (p_(n+1))^2, 
          where p_n is the nth prime number, for every n ≥ 2. 
          Use the two prime numbers you obtained in <span className="highlight">#3</span> 
          and determine at least four prime numbers between the squares of those numbers.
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
              {output.map((prime, index) => (
                <li key={index}>{prime}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
      <FooterNavigation/>
    </>
  );
};

export default Question4;
