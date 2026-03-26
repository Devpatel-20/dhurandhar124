/**
 * PATCH FILE: scratch-vm/src/blocks/scratch3_operators.js
 *
 * Add the following methods to the Scratch3OperatorBlocks class,
 * and register them in the getPrimitives() return object.
 *
 * ── Step 1: Add to getPrimitives() ───────────────────────────────────────────
 * Inside the existing getPrimitives() method, add:
 *
 *   operator_square: this.square.bind(this),
 *   operator_sqrt:   this.squareRoot.bind(this),
 *   operator_cube:   this.cube.bind(this),
 *
 * ── Step 2: Add handler methods ──────────────────────────────────────────────
 * Add the three methods below anywhere inside the Scratch3OperatorBlocks class.
 */

// ── square ───────────────────────────────────────────────────────────────────
/**
 * Compute the square of a number (n²).
 * @param {object} args - Block arguments.
 * @param {number|string} args.NUM - The input number.
 * @returns {number} n * n
 */
square(args) {
    const n = Cast.toNumber(args.NUM);
    return n * n;
}

// ── squareRoot ────────────────────────────────────────────────────────────────
/**
 * Compute the square root of a number (√n).
 * Edge case: returns the string "Invalid Input" for negative numbers
 * instead of NaN, making the result user-friendly in Scratch.
 * @param {object} args - Block arguments.
 * @param {number|string} args.NUM - The input number.
 * @returns {number|string} √n, or "Invalid Input" if n < 0
 */
squareRoot(args) {
    const n = Cast.toNumber(args.NUM);

    // Negative numbers have no real square root — return a friendly message
    if (n < 0) {
        return 'Invalid Input';
    }

    return Math.sqrt(n);
}

// ── cube (Bonus) ──────────────────────────────────────────────────────────────
/**
 * Compute the cube of a number (n³).
 * @param {object} args - Block arguments.
 * @param {number|string} args.NUM - The input number.
 * @returns {number} n * n * n
 */
cube(args) {
    const n = Cast.toNumber(args.NUM);
    return n * n * n;
}

// ── getPrimitives() addition ──────────────────────────────────────────────────
/*
 Merge the following into the existing getPrimitives() return object:

 getPrimitives() {
     return {
         // ... existing primitives ...
         operator_square: this.square.bind(this),
         operator_sqrt:   this.squareRoot.bind(this),
         operator_cube:   this.cube.bind(this),
     };
 }
*/
