// SPDX-License-Identifier: MIT
// Writes a short, warm letter to a friend after their first crypto mistake
// to /output/entry.txt. One honest lesson, real encouragement, plain words.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const letter = `Hey. I know that sick feeling in your stomach — I had it too, the first time I watched money disappear into a coin I barely understood. I still remember checking my phone every ten minutes, like the numbers might change their mind. It doesn't mean you're stupid. It means you tried something new and trusted the wrong loud voice.

Here's the one thing I wish someone had told me: only put in money you've already said goodbye to. Not money you can afford to lose — money you'd be fine never seeing again. That's the whole rule.

You're not done. You're just starting with better eyes. Leave it alone for a week, breathe, and we'll figure out the next step together.`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 700 characters,
// not only white space. Refuse to write anything outside that range.
const charCount = [...letter].length;
if (charCount < 1 || charCount > 700 || letter.trim().length === 0) {
  throw new Error(`letter is ${charCount} characters, outside the 1-700 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter, "utf8");
chmodSync("/output/entry.txt", 0o644);
