# UG Rehaul

A redesign of the Ultimate Guitar website, built with React, Bootstrap classes and Bootswatch as a school quiz project.

**Client's current website:** https://www.ultimate-guitar.com/

## About the client
Ultimate Guitar was set up in 1998 by Eugeny Naidenov. It is the world’s biggest digital musical resource. As well as containing more than 2 million user and official guitar, bass and ukulele tablatures and song lyrics, it also features articles about music, information on instruments and educational content. Ultimate Guitar has more than 30 million members. These range in experience from complete novices trying to learn basic guitar open chords through to advanced musicians seeking precise and performable transcriptions.

## Why the current website needs improvement
Viewport settings stop users from zooming on a mobile device (user-scalable=no) so people with poor eyesight cannot magnify small chord and tab images on a mobile screen.

Too many elements and intrusive advertising: As well as continual banner advertising, users are continually shown pop-up video players and subscription promotion pop-ups for Ultimate Guitar Pro. These all interrupt the user’s ability to read music.

Information overload: The home page and tabs page include information-heavy tables, side bar and news feed, alongside top charts. All of this is displayed within thin columns and so is hard to quickly browse.

Navigation and legibility: Sub menus can be hard to find as they are multi-levelled. Additionally, key functionality such as key transposition and tab type selection is not clearly prioritised. Poor contrast also affects the legibility of sub menus, as they are displayed in a light grey colour.

## Routes
| Route | Page | Description |
|---|---|---|
| `/` | Home | Hero search, stats, features, trending tabs, Pro promo, team |
| `/tabs` | Tabs | Searchable and filterable list of songs |
| `/tabs/:tabId` | Tab detail | Chord sheet and song details |
| `/news` | News | Article cards |
| `/pro` | Pro | Pricing plans |
| `/about` | About | Story, stats and team |
| `*` | Not found | 404 page |

## Tech stack
React, Vite, React Router, Bootstrap (classes only), Bootswatch (THEME NAME). JavaScript only.

## How to run (Windows and Mac)
1. Install Node.js LTS from https://nodejs.org and Git from https://git-scm.com.
2. Open PowerShell (Windows) or Terminal (Mac) and run:
```
git clone YOUR-REPO-URL
cd ultimate-guitar-rehaul
npm install
npm run dev
```
3. Open the link it print, usually http://localhost:5173.

## Project structure
List src/components, src/pages, src/data and src/assets and what each holds.