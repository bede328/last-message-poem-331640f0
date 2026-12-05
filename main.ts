// Output contract: this program writes the finished poem to
// /output/entry.txt as UTF-8 text with no trailing newline.
// The poem must stay within the competition gate of 1-1000
// characters; the length check below fails loudly before any
// file is written if the gate is ever violated.
import { mkdirSync, writeFileSync } from "node:fs";

// "Still Saved as Dad" — a poem about the last message never sent:
// the birthday text typed every year to a father who is gone, then deleted.
// 923 characters, 26 lines. Written with AI drafting; the finished poem is
// original work, shaped line by line for a single central image (the number
// still saved as "Dad", the voicemail greeting that outlived him) and an
// ending that lands instead of fading.
const poem = `Your number is still saved as Dad.
Not "Dad (old)." Not deleted. Dad.
As if the phone doesn't know.

Every year on your birthday I open the thread
and type "happy birthday, dad"
and stare at the words until they blur,
until my thumb finds the backspace
on its own, like it always does.

I call sometimes, just to hear the greeting.
"Hi, you've reached—" and then your voice,
younger than I remember, in a hurry,
telling a stranger to leave a message.
I always hang up before the beep.
I have nothing to say to a machine
that outlived you.

The message I never sent isn't long.
It's only this:
I turned out alright.
The house you built still stands.
I still check the oil before long drives,
the way you taught me, hand on the dipstick,
and every time, for one second,
you're standing right there beside me.

I never sent it because sending it
would mean admitting that the number
is the only part of you that still answers.`;

if (poem.length < 1 || poem.length > 1000) {
  throw new Error(`poem length ${poem.length} out of gate range 1-1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", poem, "utf8");
console.log(`wrote ${poem.length} chars to /output/entry.txt`);
