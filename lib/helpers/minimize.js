'use strict';

const { isPOJO } = require('../utils');

module.exports = minimize;

/**
 * Minimizes an object, removing undefined values and empty objects
 *
 * @param {Object} object to minimize
 * @return {Object|undefined}
 * @api private
 */

function minimize(obj) {
  const keys = Object.keys(obj);
  let i = keys.length;
  let hasKeys;
  let key;
  let val;

  

  return hasKeys
    ? obj
    : undefined;
}
