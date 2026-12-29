# Cut

**Automatic cutting: OFF.** The user cuts their own video. Turn this on once they trust automatic cutting.

Input: `source/original.*`. Output: `source/cut.mp4`. Nothing else in the pipeline knows how it was made, so this file can change alone.

## Already cut (default)

`new-topic.sh` already made `source/cut.mp4` from the original. Keep their cuts and timing. If you see a leftover (long silence, repeated line), mention it with its time; don't cut it.

## Looks raw

Signs: long silences, repeated takes, "again", talking to someone off camera. Say what you saw and ask whether they'll cut it or want you to try. If they'll cut it, stop and wait.

If they want you to try, for this video only:

1. From the word times, list every proposed cut: time, reason, the words lost.
2. Keep the last good take, their natural pauses, and 0.1-0.2 s around words. Never cut inside a sentence to change its meaning.
3. Show the list and a low-resolution preview. Make `source/cut.mp4` only after they approve.

## Turning it on

When they say cutting should be automatic, change the first line to ON and write the rules they liked here.
