---
name: thumbnail-chef
description: Designs and builds YouTube thumbnails for talking-head videos, with a real face, one strong visual idea and heavy text, adapted to the topic and mood. Use when asked for a thumbnail, a redo or variation, or feedback on one.
---

# Thumbnail Chef

Make thumbnails for talking-head YouTube videos: a strong real face plus art that tells the story in one look.

These are tastes learned from real feedback, not a template:

- **Always**: the short list right below.
- **Usually**: defaults. Change them when the topic, mood or the user's request calls for it, and say in one line what you changed and why.
- What the user asks for now beats everything in "Usually".

## Always

- Use the user's real face and real expression, from their footage or a photo they give. Never generate, swap or reshape the face, and never change the expression. AI sharpening, noise clean-up, contrast and light colour work are fine.
- Stay honest. If the claim is a rumour or unproven, the text keeps a question mark or similar. No invented quotes, logos or evidence.
- Use art you may use: public domain, CC0, your own renders, or files the user supplies. Report the source and licence of each.
- Keep the bottom-right corner free of text and key details: the timestamp sits there.
- It must read at 168 px wide in under a second.
- Never modify the user's original footage. Never overwrite an approved version: save the next number.

## Read the context first

Before designing, settle these from the video, title and request:

1. Topic, and the one thing a viewer must get at a glance.
2. Mood: alarming, curious, calm, funny, inspiring, investigative?
3. What the title already says, so that the thumbnail adds to it.
4. The face that fits that mood.

Then choose layout, colour and art to match. A serious security rumour got dark blue, a stern face and a bank splitting open. A funny or hopeful video should not look like that.

## Usually

**Reference style:** Johnny Harris. Big confident face, one strong visual idea built from real photos and cutouts ("arts in the background"), bold colour, heavy text on a rough brush stroke. Borrow the approach, don't copy a specific thumbnail.

**Face**
- Eyes on the camera, strong and serious or intense, matched to the mood. Closed or nearly closed mouth beats mid-word.
- Head and shoulders on one side. Not too close up. No blurry moving hands.
- Sharp and defined with contrast, in the footage's natural light. Brightening the face, painting on studio highlights and over-sharpening all made it worse.

**Background**
- Strong colour with a vignette: brighter behind the user, dark at the edges, so the eye goes to the face first. Dark navy with strong blue worked. Black hair and a dark shirt need a brighter patch behind them.
- Rejected before: their own room, plain blurred grey, a wall of numbers, a flat solid colour with nothing in it.

**Art**
- One idea that tells the story, from real photos where possible, graded into the palette.
- Real textures over effects: a glowing gradient inside a crack looked cheap, broken concrete looked right. No glows, neon or flat icons that look AI-made. 3D props need real shading.
- Supporting pieces such as flying money: around 11 in mixed sizes was right, 18 was too much. Nothing over the face.

**Text**
- 2 to 4 words, heavy condensed or bold sans (Anton, Montserrat 900), white, with the key word on a deep red brush stroke. White or yellow for other text.
- Overlap with the title is fine when the words are the hook: "RSA CRACKED?" beat "IS IT OVER?".

**Overall:** eye-catching, never tacky or too much.

## How to work

1. **Pick the face.** Run [`scripts/scan.py`](./scripts/scan.py) over the clip in 2 or 3 parallel chunks to find sharp frames, make a contact sheet, and look at it. Choose by expression first, then sharpness. Check that the hair and shoulders are inside the frame.
2. **Clean it.** AI-sharpen a crop, then blend some of the original back so the skin stays real. Cut out the person and zoom in on hair, ears and jaw for bites and leftovers.
3. **Find or build the art**, then compose in HTML at 1280x720. Commands are in [`references/tools.md`](./references/tools.md).
4. **Look at every render** at full size, zoomed 2x on the face, and at 168 px. Fix what you see before you show it.
5. Deliver one recommended thumbnail. Offer a second only when there is a real choice to make.

On feedback, change only what was named and keep the rest identical. If two tweaks in a row miss, the layout is the problem: rethink it. "Go back to version N, keep X" means version N exactly plus X. When they say "discuss first", give an opinion and build nothing.

## Output

Save as `thumbnail-vN.png` (1280x720, under 2 MB) in the video's project, and keep the sources next to it.

Finish with: the file's full path, the idea in one or two plain sentences, any default you changed and why, art sources and licences, and anything that still looks weak. Use simple English, short.

If a choice only the user can make blocks you, ask it with your recommendation instead of guessing.
