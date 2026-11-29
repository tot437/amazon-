import formatCurrencey from '../../scripts/utils/mony.js';
describe('test suite: formatCurrence.', () => {
  it('convert cents into dollars.', () => {
    expect(formatCurrencey(2095)).toEqual('20.95');
  });

  it('work with 0', () => {
    expect(formatCurrencey(0)).toEqual('0.00');
  });

  it('rounds up to the nearest cent', () => {
    expect(formatCurrencey(2000.5)).toEqual('20.01');
  });
});