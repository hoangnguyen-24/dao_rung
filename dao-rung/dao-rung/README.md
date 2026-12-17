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

## Notes
- Progress is saved only in the browser on this computer.
- Speech uses the browser's English voice. The font loads from Google Fonts (needs internet).
- The "Giáo viên" button unlocks stations and has no password.
- Not built yet: teacher dashboard, database, to-do list, avatars and skin shop.
