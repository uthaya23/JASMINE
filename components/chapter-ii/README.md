# Chapter II · The World We Are Creating

Route: `/chapter-ii` (linked from Chapter I's intro and finale). Everything for this
chapter lives in `app/chapter-ii/`, `components/chapter-ii/` and
`public/images/chapter-ii/`. Chapter I and the shared assets are not touched.

## The idea

The story is seen **through palace windows**. Each part is one scene that she
plays rather than scrolls, the stars persist across every scene (the *same sky*),
and the moon in the navigation waxes from crescent to full as the story moves on.
The magic carpet carries her between parts.

| Scene | Interaction | Why it's there |
| --- | --- | --- |
| Opening | Stars ignite, three lines, the story opens like a window. "Do you trust me?" → **Yes** | The film's question, answered by her |
| I · The Beginning of Us | Pull a lantern along a thread: two threads (you / me) cross closer until they meet on 24 August | Friendship becoming love, one conversation at a time |
| II · Your Little World | Rub the lamp; each wish releases one small thing, then a hidden one | The little things |
| III · Under the Same Sky | Two windows (his, hers) under one moon. Light her star, then his; the carpet flies between them and the wall dissolves | Long distance, with hope |
| IV · The Things I Adore About You | Find seven brighter stars; each reveals a reason, and together they trace a **J** | Reasons hidden in the sky |
| V · Our Unwritten Adventures | A gold map of places not yet visited; the carpet flies to each one she chooses | Dreams for the future |
| VI · Always Choosing You | The six parts become six stars that draw a jasmine flower, a sealed letter unfolds, then **Chapter III** asks for her first line, which she can send to him | An ending that is a beginning |

## Editing the words

Every line of narration is in `content.ts`. Change the text there; no component
needs editing.

## Music

`songs.ts` maps one song to each part. Five songs were chosen for the story
(Iktara, Tere Vaaste, Ranjha, Apna Bana Le, O Maahi). They aren't in the
repository, so until they are, each part plays a song that is already hosted
here, and the songbook offers a link to hear the chosen song on YouTube.

To use a chosen song, add its MP3 with exactly this name and redeploy:

```
public/audio/chapter-ii/iktara.mp3
public/audio/chapter-ii/tere-vaaste.mp3
public/audio/chapter-ii/ranjha.mp3
public/audio/chapter-ii/apna-bana-le.mp3
public/audio/chapter-ii/o-maahi.mp3
```

The page checks for these files at build time (`app/chapter-ii/page.tsx`), so a
missing file never causes a failed request. Music only starts after she taps
**Yes** with "Let our songs play along the way" selected, or presses play in the
songbook. If a song fails to load, the next one plays and she sees a short note.

## Structure

```
ChapterII.tsx          scene state machine, carpet transitions, header and footer
content.ts / songs.ts  words and music
hooks/                 useMusic (audio engine), useProgress (remembers her place)
stage/                 StarSky (canvas), Moon (phases), Skyline, ArchWindow, Lanterns, geometry
ui/                    PartHeading, MoonNav, MusicSeal, Songbook, PartTransition
scenes/                Opening and the six parts, each with its own CSS module
```

Accessibility: every interaction has a button or keyboard equivalent, focus moves
to each new part's heading, and `prefers-reduced-motion` removes movement while
keeping the story intact.
