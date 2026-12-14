import test from 'node:test';
import assert from 'node:assert/strict';
import { pigSprite, pigReaction } from '../site/pig.mjs';
import { existsSync } from 'node:fs';

test('all outfits have both sprites and unknown saved outfits fall back to plain', () => {
  for (const style of ['pixel', 'party', 'douli', 'glasses']) {
    for (const blush of [true, false]) {
      const path = pigSprite(style, blush);
      assert.equal(path, './pig/pig-' + style + (blush ? '-blush' : '') + '.png');
      assert.ok(existsSync(new URL('../site/' + path, import.meta.url)));
    }
  }
  assert.equal(pigSprite('old', false), pigSprite('pixel', false));
});

test('third tap blushes and twentieth tap adds speech', () => {
  assert.deepEqual(pigReaction(2), { blush: false, speech: false });
  assert.deepEqual(pigReaction(3), { blush: true, speech: false });
  assert.deepEqual(pigReaction(20), { blush: true, speech: true });
});
