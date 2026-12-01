import formatCurrencey from '../../scripts/utils/mony.js';
console.log('test suite: formatCurrence.')
console.log('convert cents into dollars.');
if (formatCurrencey(2095) === '20.95') {
  console.log('passed');
} else {
  console.log('failed');
}
console.log('work with 0');
if (formatCurrencey(0) === '0.00') {
  console.log('passed');
} else {
  console.log('failed');
}
console.log('rounds up to the nearest cent');
if (formatCurrencey(2000.5) === '20.01') {
  console.log('passed');
} else {
  console.log('failed');
}