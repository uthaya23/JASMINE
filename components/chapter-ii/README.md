# Chapter II · The World We Are Creating

Route: `/chapter-ii` (linked from Chapter I's intro and finale). Everything for this
chapter lives in `app/chapter-ii/`, `components/chapter-ii/` and
`public/images/chapter-ii/`. Chapter I and the shared assets are not touched.

## The idea

The story is seen **through palace windows**. Each part is one scene that she
plays rather than scrolls, the stars persist across every scene (the *same sky*),
and the moon in the navigation waxes from crescent to full as the story moves on.
The magic carpet carries her between parts.

| Scene | Interaction | What it carries |
| --- | --- | --- |
| Opening · And Our Story Goes On… | Three beats over the night sky (tap to move on), then the window opens on the two of them together | A continuation of a love that already exists, not a first meeting |
| I · The Day Our Two Worlds Became One | Draw two threads ("my world", "your world") together until they meet and reveal **24 August** | The date their story became theirs |
| II · Our Little Language | Open three sealed letters, each holding one of her real messages, exactly as she wrote them | Aladdin, Jasmine, and her words |
| III · Two Worlds, One Us | Two windows. Light his star (தமிழ், Tamil), then hers (ଓଡ଼ିଆ, Odia); the carpet crosses and हिन्दी (Hindi) lights between them | Long distance, and learning each other's languages |
| IV · The Girl Behind the Name | Begins with her words "I'm just a normal girl". Seven stars, seven small truths, tracing a **J**, then his passage about loving the real her | The person behind the name |
| V · The Moments Still Waiting for Us | A gold map: the Chennai surprise is the one lit memory; five outlined marks are hopes, not plans | One real memory, and the moments ahead |
| VI · I Would Still Choose Our Story | Six stars draw a jasmine flower, his letter unfolds, and an open page invites her to write its first line and send it to him | An open page, not a goodbye |

## Editing the words

Every line of narration is in `content.ts`, with a `Source:` note on each part
saying where its personal details come from. Her quoted words are kept exactly as
she wrote them. Never add words to her that she did not say.

## Music

One song for each part (`songs.ts`):

| Part | Song | Artist | File |
| --- | --- | --- | --- |
| I | Iktara (stand-in: Pehli Dafa) | Kavita Seth, Amit Trivedi | `public/audio/chapter-ii/iktara.mp3` when added |
| II | Heeriye | Jasleen Royal, Arijit Singh | `public/audio/chapter 2/Heeriye Arijit Singh 320 Kbps.mp3` |
| III | O Maahi | Arijit Singh | `public/audio/chapter 2/O Maahi Dunki 320 Kbps.mp3` |
| IV | Tere Hawaale | Arijit Singh, Shilpa Rao | `public/audio/chapter 2/Tere Hawaale Laal Singh Chaddha 320 Kbps.mp3` |
| V | Tere Vaaste | Varun Jain, Sachin-Jigar | `public/audio/chapter 2/Tere Vaaste Zara Hatke Zara Bachke 320 Kbps.mp3` |
| VI | Jo Tum Mere Ho | Anuv Jain | `public/audio/chapter 2/Jo Tum Mere Ho Anuv Jain 320 Kbps.mp3` |

Paths with spaces are URL-encoded in `songs.ts`. Music only starts after she opts
in on the opening screen or presses play; one audio element is shared, so songs
never overlap. If a song fails to load, the player names it and stops; it never
swaps in a different song. Part I keeps its original behaviour: Iktara plays once
its file is added, and until then the stand-in is labelled as a stand-in.

## Fonts

Self-hosted in `app/chapter-ii/fonts/`, so builds never need the network:
Cinzel, Cormorant Garamond and Pinyon Script (Latin), plus tiny Noto Serif subsets
containing only the glyphs for தமிழ், சென்னை, हिन्दी and ଓଡ଼ିଆ. If you add text in
those scripts, regenerate the subsets to include its characters.

## Structure

```
ChapterII.tsx          scene state machine, carpet transitions, header and footer
scenes/                Opening, OurFirstDay, OurLanguage, TwoWorlds, GirlBehindTheName,
                       MomentsWaiting, StillChooseOurStory (each with its own CSS module)
content.ts / songs.ts  words and music
hooks/                 useMusic (audio engine), useProgress (remembers her place)
stage/                 StarSky (canvas), Moon (phases), Skyline, ArchWindow, Lanterns, geometry
ui/                    PartHeading, MoonNav, MusicSeal, Songbook, PartTransition
```

Accessibility: every interaction has a button or keyboard equivalent, focus moves
to each new part's heading, and `prefers-reduced-motion` removes movement while
keeping the story intact.
