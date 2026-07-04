import { Link } from "react-router-dom";
import "./Home.css"; 


const questions = [
  {
    id: 1,
    title: "Kaprekar Stream",
    description: (
      <span>
        A prime number is <span>12345678910987654321</span>. Find the next number that follows this pattern for n between <span>1000 and 3000</span>.
      </span>
    )
  },
  {
    id: 2,
    title: "Repunit Primes",
    description: (
      <span>
        Determine the 5 primes between N=<span>2</span> and N=<span>1040</span> using <span>1N</span> notation, where 1N = (10^N - 1)/9.
      </span>
    )
  },
  {
    id: 3,
    title: "Mersenne Primes",
    description: (
      <span>
        Find two <span>Mersenne primes</span> where p lies between <span>2201 and 2299</span>.
      </span>
    )
  },
  {
    id: 4,
    title: "Primes Between Mersennes",
    description: (
      <span>
        Using <span>Brocard's conjecture</span>, find at least four primes between squares of the Mersenne primes from #3.
      </span>
    )
  },
  {
    id: 5,
    title: "Large Palindromic Prime",
    description: (
      <span>
        Find a <span>palindromic prime</span> that has at least <span>50 digits</span>.
      </span>
    )
  },
  {
    id: 6,
    title: "Perfect Numbers",
    description: (
      <span>
        Using Mersenne primes from #3, find <span>perfect numbers</span> with more than <span>50 digits</span>.
      </span>
    )
  },
  {
    id: 7,
    title: "Goldbach Pairs",
    description: (
      <span>
        Explore <span>Goldbach's conjecture</span>: Every even number &gt;2 is the sum of two primes.
      </span>
    )
  }
];

function Home() {
  return (

    <div className="home-container">
      <h1>Prime Number Assignment</h1>
      <div className="cards-container">
        {questions.map((q) => (
          <Link key={q.id} to={`/question${q.id}`} className="card">
            <h2>{q.title}</h2>
            <p>{q.description}</p>
          </Link>
        ))}
      </div>
    </div>


  );
}

export default Home;
