const { capitalize, reverse, contains } = require('./stringUtils');

console.log(capitalize('hello')); // Expected output: 'Hello'
console.log(capitalize('launchcode')); // Expected output: 'Launchcode'
console.log(capitalize('')); // Expected output: 'Argument must be a valid string'
console.log(capitalize(12345)); // Expected output: 'Argument must be a valid string'
console.log(capitalize()); // Expected output: 'Argument must be a valid string'

console.log(reverse('Hello')); // Expected output: 'olleH'
console.log(reverse('Launchcode')); // Expected output: 'edochcnuaL'
console.log(reverse('')); // Expected output: 'Argument must be a valid string'
console.log(reverse(12345)); // Expected output: 'Argument must be a valid string'
console.log(reverse()); // Expected output: 'Argument must be a valid string'

console.log(contains('Hello', 'ell')); // Expected output: true
console.log(contains('Hello', 'Launch')); // Expected output: false
console.log(contains('')); // Expected output: 'Argument must be a valid string'
console.log(contains(12345)); // Expected output: 'Argument must be a valid string'
console.log(contains()); // Expected output: 'Argument must be a valid string'



