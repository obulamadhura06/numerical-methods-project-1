import React, { useState } from 'react';
import './Question.css';
import FooterNavigation from '../components/FooterNavigation';

const backendCode = `from gmpy2 import mpz

# Suppose you have Mersenne primes from Q3
mersennes = [
    {'exponent': 2203, 'mersenne': str(mpz(2)**2203 - 1)},
    {'exponent': 2281, 'mersenne': str(mpz(2)**2281 - 1)}
]

def find_perfect_numbers():
    perfect_list = []
    for item in mersennes:
        exp = item['exponent']
        M_val = mpz(item['mersenne'])
        perfect_num = (1 << (exp - 1)) * M_val
        perfect_list.append({'exponent': exp, 'perfect_number': str(perfect_num)})
    return perfect_list`;

const Question6 = () => {
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRunCode = async () => {
    setLoading(true);
    setOutput('');
    try {
      const response = await fetch('http://127.0.0.1:5001/perfect-numbers');
      const data = await response.json();

      // Extract only the perfect numbers
      const perfectNumbers = data.perfect_numbers?.map((p, i) => `${i + 1}. ${p.perfect_number}`).join('\n') || 'No results found';
      setOutput(perfectNumbers);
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
      <h1>Question 6: Perfect Numbers</h1>

      <p className="description">
        A <span className="highlight">perfect number</span> is a positive integer equal to the sum of its positive proper divisors (excluding itself). 
        For example, <span className="highlight">6</span> has divisors 1, 2, 3 and 1 + 2 + 3 = 6. 
        The next perfect number is <span className="highlight">28</span> since 1 + 2 + 4 + 7 + 14 = 28. 
        Euclid proved that if 2^p - 1 is prime, then 2^(p-1) * (2^p - 1) is a perfect number. 
        Euler proved all even perfect numbers follow this form. 
        Using the Mersenne primes from <span className="highlight">#3</span>, prove that this expression yields a perfect number.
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

export default Question6;
