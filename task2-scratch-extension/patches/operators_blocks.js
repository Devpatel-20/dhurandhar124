/**
 * PATCH FILE: scratch-blocks/blocks_vertical/operators.js
 *
 * Add these three block definitions inside the Blockly.Blocks section,
 * after the existing 'operator_mathop' block definition.
 *
 * Custom Blocks Added:
 *   1. operator_square     – computes n²
 *   2. operator_sqrt       – computes √n (returns "Invalid Input" for negatives)
 *   3. operator_cube       – computes n³  [Bonus]
 */

// ── operator_square ──────────────────────────────────────────────────────────
Blockly.Blocks['operator_square'] = {
  /**
   * Block definition for "square of [NUM]".
   * Category: Operators (green)
   */
  init: function () {
    this.jsonInit({
      message0: 'square of %1',
      args0: [
        {
          type: 'input_value',
          name: 'NUM',
        },
      ],
      category: Blockly.Categories.operators,
      extensions: ['colours_operators', 'output_number'],
    });
  },
};

// ── operator_sqrt ─────────────────────────────────────────────────────────────
Blockly.Blocks['operator_sqrt'] = {
  /**
   * Block definition for "square root of [NUM]".
   * Returns "Invalid Input" when NUM is negative (handled in VM).
   */
  init: function () {
    this.jsonInit({
      message0: 'square root of %1',
      args0: [
        {
          type: 'input_value',
          name: 'NUM',
        },
      ],
      category: Blockly.Categories.operators,
      extensions: ['colours_operators', 'output_number'],
    });
  },
};

// ── operator_cube (Bonus) ─────────────────────────────────────────────────────
Blockly.Blocks['operator_cube'] = {
  /**
   * Block definition for "cube of [NUM]".
   * Computes n³ = n * n * n.
   */
  init: function () {
    this.jsonInit({
      message0: 'cube of %1',
      args0: [
        {
          type: 'input_value',
          name: 'NUM',
        },
      ],
      category: Blockly.Categories.operators,
      extensions: ['colours_operators', 'output_number'],
    });
  },
};
