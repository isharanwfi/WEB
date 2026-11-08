'use strict';

const candidates = [];

// Ask for the candidates and store them as objects
const candidateCount = Number(prompt('Enter the number of candidates:'));

for (let i = 1; i <= candidateCount; i++) {
  const name = prompt(`Name for candidate ${i}`);
  candidates.push({
    name: name,
    votes: 0,
  });
}

// Ask each voter who they vote for
const voterCount = Number(prompt('Enter the number of voters:'));

for (let i = 1; i <= voterCount; i++) {
  const vote = prompt(`Voter ${i}: who do you vote for? (leave empty for an empty vote)`);

  // An empty value (or a cancelled prompt) is an empty vote
  if (vote === null || vote.trim() === '') {
    continue;
  }

  // Find the candidate with the entered name and add one vote
  for (const candidate of candidates) {
    if (candidate.name === vote.trim()) {
      candidate.votes++;
    }
  }
}

// Sort the candidates from the most votes to the least votes
candidates.sort((a, b) => b.votes - a.votes);

// Announce the winner and the results
console.log(`The winner is ${candidates[0].name} with ${candidates[0].votes} votes.`);
console.log('results:');
for (const candidate of candidates) {
  console.log(`${candidate.name}: ${candidate.votes} votes`);
}