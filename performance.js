// Recursively calculate the nth Fibonacci number with memoization
const fibonacci = (() => {
  const cache = {};
  
  const fib = (n) => {
    if (n <= 0) return 0;
    if (n === 1) return 1;
    if (cache[n]) return cache[n];
    
    cache[n] = fib(n - 1) + fib(n - 2);
    return cache[n];
  };
  
  return fib;
})();
// fix the above code to use iterative approach for better performance

// Iterative approach for even better performance
const fibonacciIterative = (n) => {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  
  let prev = 0, curr = 1;
  for (let i = 2; i <= n; i++) {
    [prev, curr] = [curr, prev + curr];
  }
  return curr;
};