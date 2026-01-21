/**
 * Creates a deep clone of the provided object, including nested objects and arrays.
 * Handles Date objects and preserves their values.
 *
 * @param {*} obj - The value to deep clone. Can be an object, array, Date, or primitive.
 * @returns {*} A deep copy of the input value.
 */

function deepClone(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  if (obj instanceof Date) return new Date(obj);
  if (Array.isArray(obj)) return obj.map(deepClone);

  const cloned = {};
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) cloned[key] = deepClone(obj[key]);
  }
  return cloned;
}

export default deepClone;

function deepClone(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  if (obj instanceof Date) return new Date(obj);
  if (Array.isArray(obj)) return obj.map(deepClone);
  const cloned = {};
  for (let key in obj) {
    if (obj.hasOwn(key)) cloned[key] = deepClone(obj[key]);
  }
  return cloned;
}

// Test
const original = { a: 1, b: { c: 2 }, d: new Date() };
const copy = deepClone(original);
console.log(copy.b !== original.b); // true
