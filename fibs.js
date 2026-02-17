function fibs(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];

  const sequence = [0, 1];

  for (let i = 2; i < n; i += 1) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }

  return sequence;
}

console.log(fibs(8)); // [0, 1, 1, 2, 3, 5, 8, 13]


fibsRec = (n, sequence = [0, 1]) => {
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return sequence;

  const nextFib = sequence[sequence.length - 1] + sequence[sequence.length - 2];
  return fibsRec(n, [...sequence, nextFib]);
};

console.log(fibsRec(8)); // [0, 1, 1, 2, 3, 5, 8, 13]