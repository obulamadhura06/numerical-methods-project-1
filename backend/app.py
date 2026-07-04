from flask import Flask, jsonify, request, Response
from flask_cors import CORS
import gmpy2
from gmpy2 import mpz, next_prime, is_prime
from sympy import isprime, primerange, nextprime
import sys
import time

sys.set_int_max_str_digits(20000)

app = Flask(__name__)
CORS(app) # Enable CORS for frontend access

# ---------------- Q1: Kaprekar-like numbers ----------------
def generate_kaprekar(n: int) -> int:
    number = 0
    for i in range(1, n + 1):
        number = number * (10 ** len(str(i))) + i
    for i in range(n - 1, 0, -1):
        number = number * (10 ** len(str(i))) + i
    return number

@app.route("/kaprekar-stream")
def kaprekar_stream():
    start = int(request.args.get("start", 1000))
    end = int(request.args.get("end", 3000))

    def stream():
        start_time = time.time()
        for i in range(start, end + 1):
            candidate = generate_kaprekar(i)
            elapsed = round(time.time() - start_time, 2)
            # send current progress
            yield f"data: {{\"current_i\": {i}, \"elapsed\": {elapsed}}}\n\n"
            if gmpy2.is_prime(candidate):
                yield f"data: {{\"found\": true, \"i\": {i}, \"kaprekar\": \"{candidate}\", \"elapsed\": {elapsed}}}\n\n"
                break
    return Response(stream(), mimetype="text/event-stream", headers={
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
        "Access-Control-Allow-Origin": "*"
    })

# ---------------- Q2: Repunit primes ----------------
def generate_repunit(n):
    return int("1" * n)

@app.route("/repunit-primes", methods=["GET"])
def repunit_primes():
    limit = int(request.args.get("limit", 1040))
    start_time = time.time()
    repunit_list = []
    for n in primerange(2, limit + 1):
        Rn = generate_repunit(n)
        if isprime(Rn):
            repunit_list.append({"n": n, "repunit": str(Rn)})
    elapsed = round(time.time() - start_time, 2)
    return jsonify({"repunit_primes": repunit_list, "elapsed_seconds": elapsed})

# ---------------- Q3: Mersenne primes ----------------
LAST_MERSENNE_RESULTS = None

def lucas_lehmer_test(exponent):
    if exponent == 2:
        return True
    M = mpz(2) ** exponent - 1
    s = mpz(4)
    for _ in range(exponent - 2):
        s = (s * s - 2) % M
    return s == 0

@app.route("/mersenne-primes", methods=["GET"])
def mersenne_primes():
    global LAST_MERSENNE_RESULTS
    start_exp = int(request.args.get("start_exp", 2201))
    end_exp = int(request.args.get("end_exp", 2300))
    start_time = time.time()
    mersenne_list = []
    for exp in range(start_exp, end_exp):
        if gmpy2.is_prime(exp) and lucas_lehmer_test(exp):
            M = mpz(2) ** exp - 1
            mersenne_list.append({"exponent": exp, "mersenne": str(M)})
    elapsed = round(time.time() - start_time, 2)
    result = {"mersenne_primes": mersenne_list, "elapsed_seconds": elapsed}
    LAST_MERSENNE_RESULTS = result
    return jsonify(result)

# ---------------- Q4: Primes between Mersenne squares ----------------
@app.route("/primes-between-mersennes", methods=["GET"])
def primes_between_mersennes():
    max_primes = int(request.args.get("max_primes", 4))
    start_time = time.time()
    if LAST_MERSENNE_RESULTS and len(LAST_MERSENNE_RESULTS.get("mersenne_primes", [])) >= 2:
        M1 = mpz(LAST_MERSENNE_RESULTS["mersenne_primes"][0]["mersenne"])
        M2 = mpz(LAST_MERSENNE_RESULTS["mersenne_primes"][1]["mersenne"])
    else:
        M1 = mpz(2)**2203 - 1
        M2 = mpz(2)**2281 - 1

    primes_list = []
    candidate = next_prime(M1**2)
    while candidate < M2**2 and len(primes_list) < max_primes:
        primes_list.append(candidate)
        candidate = next_prime(candidate)
    elapsed = round(time.time() - start_time, 2)
    return jsonify({"primes_between_mersennes": [str(p) for p in primes_list], "elapsed_seconds": elapsed})

# ---------------- Q5: Large palindromic prime ----------------
def palindrome_generator(length):
    half_len = (length + 1) // 2
    start = 10 ** (half_len - 1)
    end = 10 ** half_len
    for i in range(start, end):
        s = str(i)
        pal = s + s[-2::-1]
        yield mpz(pal)

@app.route("/large-palindromic-prime", methods=["GET"])
def large_palindromic_prime():
    min_digits = int(request.args.get("min_digits", 50))
    start_time = time.time()
    length = min_digits if min_digits % 2 == 1 else min_digits + 1
    while True:
        for pal in palindrome_generator(length):
            if isprime(pal):
                elapsed = round(time.time() - start_time, 2)
                return jsonify({"palindromic_prime": str(pal), "digits": len(str(pal)), "elapsed_seconds": elapsed})
        length += 2

# ---------------- Q6: Perfect numbers from Mersenne primes ----------------
@app.route("/perfect-numbers", methods=["GET"])
def perfect_numbers():
    start_time = time.time()
    if LAST_MERSENNE_RESULTS and LAST_MERSENNE_RESULTS.get("mersenne_primes"):
        mersennes = LAST_MERSENNE_RESULTS["mersenne_primes"]
    else:
        mersennes = [
            {"exponent": 2203, "mersenne": str(mpz(2)**2203 - 1)},
            {"exponent": 2281, "mersenne": str(mpz(2)**2281 - 1)}
        ]

    perfect_list = []
    for item in mersennes:
        exp = item["exponent"]
        M_val = mpz(item["mersenne"])
        perfect_num = (1 << (exp - 1)) * M_val
        perfect_list.append({"exponent": exp, "perfect_number": str(perfect_num)})
    elapsed = round(time.time() - start_time, 2)
    return jsonify({"perfect_numbers": perfect_list, "elapsed_seconds": elapsed})

# ---------------- Q7: Goldbach pairs for large even numbers ----------------
@app.route("/goldbach-pairs", methods=["POST"])
def goldbach_pairs():
    even_numbers = request.json.get("even_numbers", [])
    even_numbers = [int(n) for n in even_numbers]  # ensure integers
    start_time = time.time()

    def goldbach_pair(N):
        assert N % 2 == 0 and N > 2
        p = 2
        while p <= N // 2:
            q = N - p
            if isprime(int(p)) and isprime(int(q)):  # ensure ints
                return p, q
            p = nextprime(p)
        return None

    pairs = []
    for N in even_numbers:
        pair = goldbach_pair(N)
        pairs.append([str(pair[0]), str(pair[1])] if pair else None)

    elapsed = round(time.time() - start_time, 2)
    return jsonify({"numbers": [str(N) for N in even_numbers], "pairs": pairs, "elapsed_seconds": elapsed})

# ---------------- Main ----------------
if __name__ == "__main__":
    app.run(debug=True, port=5001)
