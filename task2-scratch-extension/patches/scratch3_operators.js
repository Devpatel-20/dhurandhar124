/**
 * PATCH FILE: scratch-vm/src/blocks/scratch3_operators.js
 *
 * HOW TO APPLY:
 *   Open scratch-vm/src/blocks/scratch3_operators.js
 *   1. Add the three operator_* keys inside getPrimitives() (Step 1 below)
 *   2. Paste the three methods inside the Scratch3OperatorBlocks class (Step 2 below)
 *
 * This file is valid JavaScript — you can also copy it as a reference
 * for the complete class structure.
 */

'use strict';

const Cast = require('../util/cast');

/**
 * Scratch3OperatorBlocks – EXTENDED VERSION
 *
 * This shows the NEW methods added on top of the existing ones.
 * Do NOT replace the entire file — only add what is marked with [ADD].
 */
class Scratch3OperatorBlocks {
    constructor (runtime) {
        this.runtime = runtime;
    }

    // ── Step 1: MODIFY getPrimitives() ─────────────────────────────────────
    // Find the existing getPrimitives() in scratch3_operators.js and ADD
    // the three [ADD] lines below into its return object:
    getPrimitives () {
        return {
            // ... all existing operator primitives remain here unchanged ...

            // [ADD] Custom blocks – square, square root, cube
            operator_square: this.square.bind(this),
            operator_sqrt:   this.squareRoot.bind(this),
            operator_cube:   this.cube.bind(this),
        };
    }

    // ── Step 2: ADD these three methods inside the class ────────────────────

    /**
     * Computes n² (square of the input number).
     * @param {object} args          - Block arguments object.
     * @param {number|string} args.NUM - The number to square.
     * @returns {number} n * n
     */
    square (args) {
        const n = Cast.toNumber(args.NUM);
        return n * n;
    }

    /**
     * Computes √n (square root of the input number).
     * Edge case: negative numbers have no real square root, so we return
     * the user-friendly string "Invalid Input" instead of NaN.
     * @param {object} args          - Block arguments object.
     * @param {number|string} args.NUM - The number to take the square root of.
     * @returns {number|string} Math.sqrt(n), or 'Invalid Input' when n < 0
     */
    squareRoot (args) {
        const n = Cast.toNumber(args.NUM);
        if (n < 0) {
            return 'Invalid Input';
        }
        return Math.sqrt(n);
    }

    /**
     * Computes n³ (cube of the input number). [Bonus block]
     * @param {object} args          - Block arguments object.
     * @param {number|string} args.NUM - The number to cube.
     * @returns {number} n * n * n
     */
    cube (args) {
        const n = Cast.toNumber(args.NUM);
        return n * n * n;
    }
}

module.exports = Scratch3OperatorBlocks;
