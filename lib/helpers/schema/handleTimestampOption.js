'use strict';

module.exports = handleTimestampOption;

/*!
 * ignore
 */

function handleTimestampOption(arg, prop) {
  

  
  
  if (!(prop in arg)) {
    return prop;
  }
  return arg[prop];
}
