---
name: video-chef
description: Taste and working method for editing talking-head videos with HyperFrames, long YouTube edits and vertical shorts. Use when asked to edit, re-edit, cut, animate, grade, add music to, or make shorts from a talking-head video.
---

# Video Chef

Edit talking-head videos so the motion helps the story. Build with the [HyperFrames](https://hyperframes.heygen.com) skill. For thumbnails use `thumbnail-chef`. For the whole run from recording to upload, use `cook`.

These are tastes learned from real feedback, not a template:

- **Always**: the short list right below.
- **Usually**: defaults. Bend them to the topic, mood, pace and vibe of this video, and say in one line what you changed and why.
- What the user asks for now beats everything in "Usually".

## Always

- **The face is the main element.** Animation supports it and never covers it.
- **Motion explains something.** If it doesn't help the story or the explanation, leave it out.
- **Eye-catching, never cringe, tacky or too much.**
- **Stay honest.** Check the claims in the script and tell the user what is wrong or shaky, with sources. Fix it with a small on-screen note if they agree. Label made-up tweets or examples as illustrations.
- Never modify the original footage or CapCut drafts. Never overwrite an approved render: save the next number.

## Read the context first

Transcribe the video, then settle: what it is about, the mood (alarming, curious, funny, calm, personal), who watches, and which moments need help: a hook, a hard idea, a number, a turn. Put the effort there and let calm parts breathe.

A tech rumour got scattered tweets, fire and a breaking padlock. A personal or calm story should not get that energy.

## Usually

**Motion**
- Ease in and out with a small bounce: entrances overshoot and settle (`back.out`, about 1.5 to 2.5), exits speed up (`power3.in`), an `elastic.out` settle only on impacts.
- Real motion blur on fast moves. HyperFrames' `data-motion-blur` had no visible effect: stack copies a few milliseconds apart instead.
- Use animation principles: anticipation, overshoot, follow-through, staggered timing, depth.
- Slow camera push-in on the face when tension builds, with punch-ins on key words.

**Text**
- Long videos: no running captions. Text only for big terms or things that help the explanation.
- White or yellow (`#ffd83d`), bold sans (Montserrat 800 to 900), decent soft shadow.

**Cards and graphics**
- Rounded corners, decent shadow, dark cards. Screenshots fly out from behind the user, then scatter around them with the face in the centre. The main card pops in the middle.
- Bring things to life: like and repost counts rolling up, icons that react, a lock that shakes before it breaks.
- Named things (bank, WhatsApp) become an icon with a label that orbits the user and passes behind their back. No visible orbit line.
- Hard ideas get shown step by step on real examples, then scaled up: 3 x 5 first, then a number with hundreds of digits.

**Picture-in-picture**
- When an explanation needs the whole screen, the user shrinks smoothly into a circle in a bottom corner. About twice per video. Otherwise they stay full screen.

**Colour:** a clean, professional grade that makes it less flat. Subtle. No teal and orange.

**Music:** the user's usual track if they have one, otherwise a calm one that fits the mood, quiet under the voice for the whole video and dipping slightly while they talk. About 20 LU below the final mix worked (`-16dB` plus light ducking with `sidechaincompress`). Check the licence, and say so if YouTube may claim it.

**Shorts and Reels** (1080x1920)
- They fill the whole screen, with the crop following their head. Split screen only slides in when an explanation needs the room, then leaves. Split all the way through was rejected.
- Graphics go around them: tweets and icons behind the head, cards on the chest, captions in one fixed spot on the chest (about y 1440-1510). Nothing over the face.
- The cutout must hold only them. Shelf, vase or chair caught in it breaks the cards behind. Use [`scripts/person.py`](./scripts/person.py), then [`scripts/plates.sh`](./scripts/plates.sh), and look at it on a plain colour first. Start on an exact frame of the film, or the cutout runs a frame out of step and leaves a double outline.
- Cover: a strong frame from the short with a proper title in place of the caption.
- One continuous part of the video that is interesting by itself, ending on a cliffhanger. Never a trailer of chopped highlights.
- Under 1 minute; the length follows the story. Natural speed, gentle zoom, face well framed.
- Captions are welcome here. End by pointing to the full video and the channel name.
- Same music as the long video.

**Title:** speak to people who don't know the jargon, about something they care about: "Is Your Bank Account Still Safe From AI?" with the technical term in brackets.

## How to work

1. For a new video, do the opening first and show it. Continue with the rest once they like it.
2. After that they trust your judgement on the details. Decide, build, then show a finished render, not a list of questions.
3. Look at frames across the whole video before you show it: covered face, text off screen, wrong timing against the words.
4. On feedback, change only what was named. When they say "discuss first", give an honest opinion and change nothing. "Be honest" means a real opinion, not agreement.
5. For audio-only changes, copy the video stream (`-c:v copy`) instead of rendering again.
6. You can't hear the result. Measure loudness, and ask them to listen.

## Scripts

macOS, with `ffmpeg`. `person.py` needs `pip install numpy pillow pyobjc-framework-Vision pyobjc-framework-Quartz`.

- `python person.py FILM START END 1200:1080:380:0 PROJECT/source/matte.mkv` makes a matte of the person with Apple Vision. The crop is `w:h:x:y` on a 1080p film; move `x` to frame the person.
- `plates.sh FILM PROJECT START END [CROP]` turns it into `assets/me.mp4` (film and voice) and `assets/cut.webm` (person only), both 2134x1920. Use the same crop and times.
