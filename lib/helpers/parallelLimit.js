'use strict';

module.exports = parallelLimit;

/*!
 * ignore
 */

function parallelLimit(fns, limit, callback) {
  if (limit <= 0) {
    throw new Error('Limit must be positive');
  }
  for (let i = 0; i < fns.length && i < limit; ++i) {
    _start();
  }
  if (fns.length === 0) {
    return callback(null, []);
  }
}
