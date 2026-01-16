const throttle = (func, limit) => {
  // track the timerid and time
  let lastFunc;
  let lastRan;
  return function () {
    // capture the context and arguments
    const context = this;
    const args = arguments;
    // if not yet run, run it once
    if (!lastRan) {
      func.apply(context, args);
      lastRan = Date.now();
    } else {
      // reset the timer
      clearTimeout(lastFunc);
      // start it again
      lastFunc = setTimeout(function () {
        if (Date.now() - lastRan >= limit) {
          func.apply(context, args);
          lastRan = Date.now();
        }
      }, limit - (Date.now() - lastRan));
    }
  };
};
export default throttle;
