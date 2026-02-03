// First run: npm install generate-password
// Then run: node password-generator.js

const generator = require('generate-password');

function generateRandomPassword() {
  const password = generator.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
    excludeSimilarCharacters: true
  });
  
  return password;
}

// Generate and display a random password
const password = generateRandomPassword();
console.log('Generated Password:', password);

// You can generate multiple passwords
console.log('\nGenerating 5 random passwords:');
for (let i = 1; i <= 5; i++) {
  console.log(`${i}. ${generateRandomPassword()}`);
}
