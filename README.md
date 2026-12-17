# Đảo Rừng Tiếng Anh (Jungle Island English)

A 3D pop-up style English learning game for young children. The interface is in Vietnamese.

## Run
Unzip the folder and open `index.html` in Chrome or Edge. No install or server needed.

## Files
- `index.html`: page layout
- `style.css`: colors and 3D island effects
- `data.js`: lesson content (units, words, sentences)
- `app.js`: map, stations, games and progress

## Add a lesson
In `data.js`, fill in an empty unit:

    words:  [["cat","con mèo","🐱"], ["dog","con chó","🐶"], ["fish","con cá","🐟"]]
    frames: [["I have a cat","Mình có một con mèo"]]

Add at least 3 words and 1 sentence, otherwise the games will not work.

## Features
10 playable islands, mascots and hat shop, daily to-do list, and a teacher area (PIN, results, weak words, tasks, word import, report). Teacher code is in `extra.js`.

Each island has 8 stations (extra games are in `phase.js`).

## Limits
- All data, including the PIN, stays in one browser. The PIN only keeps a child out; it is not real security.
- Syncing across devices needs an online database (for example Firebase), which is not included.
