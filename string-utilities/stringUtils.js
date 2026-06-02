const capitalize = (str) => (typeof str !== 'string' || !str || str.length <= 0) ? 'Argument must be a valid string' : str[0].toUpperCase() + str.slice(1);


const reverse = (str) => (typeof str !== 'string' || !str || str.length <= 0) ? 'Argument must be a valid string' : str.split('').reverse().join('');

const contains = (str, subStr) => (typeof str !== 'string' || !str || str.length <= 0) ? 'Argument must be a valid string' : str.includes(subStr);

module.exports = { capitalize, reverse, contains };
