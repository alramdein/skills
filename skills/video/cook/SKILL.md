---
name: cook
description: Runs a whole video pipeline from one recording - asks a few questions that fit the video, edits it in the user's taste, then after approval makes thumbnails, 1-2 shorts with covers, titles and descriptions, and uploads. Use when they type /cook, say "cook this video", drop a video in _inbox, or want to continue a video already in the pipeline.
---

# Cook

One recording in, a published video out. The user approves twice: the video, then the package.

`/cook [video path or topic]`. With no argument: list the videos in `_inbox/` and the topics whose `STATUS.md` is unfinished, take the obvious one, ask only if there are several.

This skill holds the order of work. Taste lives elsewhere, so read it there and never copy it here:

- Editing, music, shorts: the `video-chef` skill (with `hyperframes` for building).
- Every thumbnail and cover: the `thumbnail-chef` skill, in its own agent when the host supports agents.
- Uploading: [`scripts/post.py`](./scripts/post.py), through [Upload-Post](https://docs.upload-post.com), a third-party service with a free plan. It gets access to the connected accounts, so the user decides whether to use it. Without it, open each platform's upload page and hand over the files and text.

## Workspace

The current folder, or `COOK_ROOT` when it is set. Videos wait in `_inbox/`; each topic gets its own folder with `main-video/`, `shorts/short-N/` and `reels/reel-N/` (each with `thumbnails/`), plus `projects/` for the editable sources.

## State

`<topic>/STATUS.md` is the memory of the run: current step, the brief (questions and answers), approved files, titles, upload ids and links. Update it after every step. When it exists, read it and continue from there; never redo an approved step.

## 1. Prepare

1. From the workspace folder, run this skill's [`scripts/new-topic.sh`](./scripts/new-topic.sh) by its full path: `bash <skill>/scripts/new-topic.sh VIDEO topic-name`. It makes the topic folder and `source/original.*`. The recording itself is never changed.
2. Cut: read [steps/cut.md](steps/cut.md). It decides how `source/cut.mp4` is made. **Every later step reads only `source/cut.mp4`.**
3. Transcribe it with word times, in the language they speak: `hyperframes transcribe source/cut.mp4 -d source -l en`. Always pass the language: for languages the default models don't cover, or a mix, add `-m medium`.
4. Read the whole transcript and look at frames across the video.

## 2. Ask

Only after step 1, because the questions come from this video. Use AskUserQuestion: 2 to 4 questions, one round, a second round only if an answer opens a real new choice.

A question earns its place when the answer changes the edit **and** the video, the saved taste, or an earlier answer doesn't settle it. Write each one about a real moment, with the time and their words, and offer concrete options with your pick first. Never use a fixed list, and never repeat last video's questions out of habit.

Where good questions come from:

- A claim that looks wrong or unproven: fix with an on-screen note, cut, or keep?
- Something they mention but don't show: do they have the screenshot, chart or link?
- A story or joke that could be played straight or big.
- A hard idea that could be explained in two different ways.
- A mood that fits two directions, or doesn't fit their usual music.
- A name, face or private detail that maybe should be hidden.
- Two moments that could each be the hook.

Not worth asking: caption style, fonts, grade, music level, folder names, "should I start?". If nothing is really open, say so in one line and start.

Write the answers into the brief. If one is a lasting taste, also add it to `video-chef` or `thumbnail-chef`.

## 3. Edit

1. Check the claims in the transcript against sources. Tell them what is wrong or shaky.
2. Build in `projects/main-video/` following `video-chef`.
3. For a first look, render the opening 20-30 seconds before the full film. Continue when they like it; skip this if they asked for no stops.
4. Render the full film, look at frames across all of it, measure loudness.

**STOP: approval 1.** Give the file path, length, what you'd still question, and ask if the video is approved. On feedback change only what was named, save the next version, and ask again. Do not start step 4 before a clear yes.

Then copy the approved render to `main-video/<topic>-full.mp4`.

## 4. Package

On a small machine (8 GB), run one render or image model at a time. While one runs, write text.

1. **Title and text**: 3 titles with your pick, description, chapters from the real timings, corrections, tags. Save to `main-video/youtube-text.txt`. Titles must stay honest: a rumour is called a rumour.
2. **Thumbnails** (`thumbnail-chef`): give it the video path, the title, topic, mood from the brief, and the output folder. Ask for 2 different ideas.
3. **Shorts**: pick 1 or 2 by `video-chef`'s rules. Two only when two parts are each strong alone; say why. Build in `projects/short-N/`, finished files in `shorts/short-N/` and `reels/reel-N/`.
4. **Covers** (`thumbnail-chef`): one per short, 1080x1920, into `thumbnails/`.
5. **Captions**: `captions.txt`, plus one `post.json` beside each video, shaped like [post.example.json](post.example.json).

**STOP: approval 2.** Show in one message: the thumbnails, titles, shorts, covers, captions, and a table of every post with account, platform, date and time. Ask them to choose and to approve that exact list.

## 5. Upload

Only the list they approved, on the accounts in it.

1. `post.py check`: accounts, and uploads left. The free plan has 10 a month, and one full package is up to 5 (main, 2 shorts, 2 reels). If it doesn't fit, say so and let them choose.
2. `post.py send FILE` for each (dry run), then `--go`.
3. Main video first: `"to": ["youtube"]`, `"privacy": "private"`, `"tags"`. Long videos through this tool are not proven yet, so they check it in YouTube Studio and press publish. If it fails, open YouTube's upload page and the folder, and let them drop it in.
4. Once the main video has its link, put it in the short descriptions, then send the shorts and reels.
5. Upload-Post shares one daily YouTube limit with all its customers, reset at midnight Pacific time. Schedule YouTube posts soon after that. Failed on the limit: schedule again after the reset. Check `post.py status` before any retry, so nothing is posted twice.

Report with the real links and what is still waiting. "Sent" is not "live".

## After

Add lasting feedback to `video-chef` or `thumbnail-chef`, and process lessons here.
