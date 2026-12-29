# Skills

My agent skills for Claude Code. Each skill is a folder with a `SKILL.md` that tells the agent when to use it and how.

## Skills

### [Writing](./skills/writing/README.md)

- **[blog-writer](./skills/writing/blog-writer/SKILL.md)**: Writes personal blog posts from your own experience, in plain words, told as a story with honest results.

### [Communication](./skills/communication/README.md)

- **[brief-explanation](./skills/communication/brief-explanation/SKILL.md)**: Answers technical questions short and layered: the answer first, one idea per message, then "go deeper" teasers to pick from.
- **[bros-mode](./skills/communication/bros-mode/SKILL.md)**: Talks like your chronically-online homie, with sad-boy emojis, slang and sarcasm, and the facts still right. Only on when you call `/bros-mode`.

### [Design](./skills/design/README.md)

- **[thumbnail-chef](./skills/design/thumbnail-chef/SKILL.md)**: Makes YouTube thumbnails for talking-head videos: your real face, one strong visual idea and a few heavy words, adapted to the topic and mood.

### [Video](./skills/video/README.md)

- **[cook](./skills/video/cook/SKILL.md)**: Runs a whole video from one recording: asks a few questions that fit the video, edits it, then after your approval makes thumbnails, shorts and text, and uploads.
- **[video-chef](./skills/video/video-chef/SKILL.md)**: Edits talking-head videos and full-screen shorts with HyperFrames: motion that explains, no clutter, the face always clear.

## Installation

With [skills.sh](https://skills.sh):

```bash
npx skills@latest add alramdein/skills
```

Or by hand, for Claude Code:

```bash
git clone git@github.com:alramdein/skills.git
ln -s "$PWD/skills/skills/writing/blog-writer" ~/.claude/skills/blog-writer
```

## Layout

```
skills/
└── <category>/
    ├── README.md        # what's in this category
    └── <skill>/
        ├── SKILL.md
        └── references/  # optional, loaded when the skill needs them
```
