import React, { useState } from 'react';
import './App.css';

function App() {
  const [number, setNumber] = useState('');
  const [isPrime, setIsPrime] = useState(null);
  const [divisors, setDivisors] = useState([]);
  const [checkingSteps, setCheckingSteps] = useState([]);

  const checkPrime = () => {
    const num = parseInt(number);
    
    if (isNaN(num) || num < 2) {
      alert('Please enter a number greater than 1');
      return;
    }
    
    if (num > 1000000) {
      alert('Please enter a number less than 1,000,000');
      return;
    }

    const divisorsFound = [];
    const steps = [];
    
    // Check divisibility from 2 to sqrt(num)
    const limit = Math.sqrt(num);
    
    for (let i = 2; i <= limit; i++) {
      if (num % i === 0) {
        divisorsFound.push(i);
        divisorsFound.push(num / i);
        steps.push(`Divisible by ${i} and ${num / i}`);
      }
    }
    
    // Remove duplicates and sort
    const uniqueDivisors = [...new Set(divisorsFound)].sort((a, b) => a - b);
    setDivisors(uniqueDivisors);
    setCheckingSteps(steps);
    
    if (uniqueDivisors.length === 0) {
      setIsPrime(true);
    } else {
      setIsPrime(false);
    }
  };

  const resetAll = () => {
    setNumber('');
    setIsPrime(null);
    setDivisors([]);
    setCheckingSteps([]);
  };

  return (
    <div
        className="App"
        style={{
          backgroundImage: `url(${process.env.PUBLIC_URL}/program-bg.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
      <div className="container">
        <h1>Prime Number Checker</h1>
        <p className="subtitle">A prime number is divisible only by 1 and itself</p>
        
        <div className="input-section">
          <div className="input-group">
            <input
              type="number"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder="Enter a number to check"
              min="2"
              max="1000000"
            />
            <div className="button-group">
              <button onClick={checkPrime} className="check-btn">
                Check Prime
              </button>
              <button onClick={resetAll} className="reset-btn">
                Reset
              </button>
            </div>
          </div>
        </div>

        {isPrime !== null && (
          <div className={`result-section ${isPrime ? 'prime' : 'not-prime'}`}>
            <h2>
              {number} is {isPrime ? 'PRIME ✅' : 'NOT PRIME ❌'}
            </h2>
            
            <div className="factors-section">
              <h3>Divisors:</h3>
              <p>1, {divisors.length > 0 ? divisors.join(', ') : '(none)'}, {number}</p>
              
              {divisors.length > 0 && (
                <div className="divisors-count">
                  Total divisors: {divisors.length + 2} (1 + {divisors.length} + itself)
                </div>
              )}
            </div>
          </div>
        )}

        {checkingSteps.length > 0 && (
          <div className="steps-section">
            <h3>Checking Steps:</h3>
            <div className="steps-container">
              {checkingSteps.slice(0, 10).map((step, index) => (
                <div key={index} className="step">
                  <span className="step-number">Step {index + 1}:</span>
                  <span className="step-detail">{step}</span>
                </div>
              ))}
              {checkingSteps.length > 10 && (
                <div className="more-steps">... and {checkingSteps.length - 10} more checks</div>
              )}
            </div>
          </div>
        )}

        <div className="info-section">
          <div className="info-box">
            <h3>Prime Numbers Properties:</h3>
            <ul>
              <li>Only divisible by 1 and itself</li>
              <li>Greater than 1</li>
              <li>Examples: 2, 3, 5, 7, 11, 13, 17, 19, 23...</li>
              <li>2 is the only even prime number</li>
            </ul>
          </div>
          
          <div className="info-box">
            <h3>Prime vs Composite:</h3>
            <ul>
              <li>Prime: 2, 3, 5, 7, 11, 13...</li>
              <li>Composite: 4, 6, 8, 9, 10, 12...</li>
              <li>1 is neither prime nor composite</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;