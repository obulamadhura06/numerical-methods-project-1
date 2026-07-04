import React, { useState } from 'react';
import './Question.css';
import FooterNavigation from '../components/FooterNavigation';

const backendCode = `from sympy import isprime
from gmpy2 import mpz

def palindrome_generator(length):
    half_len = (length + 1) // 2
    start = 10 ** (half_len - 1)
    end = 10 ** half_len
    for i in range(start, end):
        s = str(i)
        pal = s + s[-2::-1]
        yield mpz(pal)

def find_large_palindromic_prime(min_digits=50):
    length = min_digits if min_digits % 2 == 1 else min_digits + 1
    while True:
        for pal in palindrome_generator(length):
            if isprime(pal):
                return pal
        length += 2`;

const Question5 = () => {
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRunCode = async () => {
    setLoading(true);
    setOutput('');
    try {
      const response = await fetch('http://127.0.0.1:5001/large-palindromic-prime');
      const data = await response.json();

      // Extract only the palindromic prime number
      const palPrime = data.palindromic_prime || 'No result found';
      setOutput(palPrime);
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
      <h1>Question 5: Large Palindromic Prime</h1>

      <p className="description">
        <span className="highlight">Palindromic prime numbers</span> are prime numbers that are also palindromes. 
        The simpler ones are <span className="highlight">11</span> and <span className="highlight">122333221</span>. 
        More interesting ones are <span className="highlight">1223334444555554444333221</span> and 
        <span className="highlight">12233355555333221</span>. 
        The largest found so far is 101888529 − 10944264 − 1 which has 1,888,529 digits. 
        Find a palindromic prime that has at least <span className="highlight">50 digits</span>.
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

export default Question5;
