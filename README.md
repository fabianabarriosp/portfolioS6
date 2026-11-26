# Fabiana's Showcase Portfolio

My semester 6 portfolio for ICT & Media Design at Fontys.
Instead of a list of projects, my work hangs on a fridge door full of my own magnets:
travel souvenirs, photos, a concert ticket and the letters of my name. You can drag
every magnet around, and some of them do something when you click them.

**Live site:** https://portfolios6.vercel.app 

## What you can do

- **Drag** any magnet. It bounces when you let go.
- **Hover** a magnet and it pops a little, so you know you can touch it.
- **Click a project card** to open the project page: a sheet pinned to the fridge
  with the project video, a short description, tools and skills.
- **Click the smiley** to get in touch: smileys burst across the screen and my email
  appears in the middle, with a Copy button and a link to my LinkedIn.
- **Click the personal magnets:** the Venezuela mug, the polaroid and the Arsenal photo
  each have their own small surprise.

## Built with

- [React 19](https://react.dev) and [Vite](https://vite.dev)
- [React Router](https://reactrouter.com) for the fridge page and the project pages
- Plain CSS for all animations
- Hosted on [Vercel](https://vercel.com), which updates automatically on every push to GitHub

## Run it on your computer

You need [Node.js](https://nodejs.org) (version 20 or newer).

```bash
# 1. Download the code
git clone https://github.com/fabianabarriosp/portfolioS6.git
cd portfolioS6

# 2. Install everything the project needs (only the first time)
npm install

# 3. Start the site
npm run dev
```

Then open the link shown in the terminal, usually http://localhost:5173.

To make the version that goes online: `npm run build`.

## How the project is organised

```
public/assets/          all images and videos (magnets, fridge, project videos)
src/
  main.jsx              the two pages: "/" (fridge) and "/project/:id" (project page)
  App.jsx               the fridge: the list of all magnets (MAGNETS) and the 4 project cards
  Magnet.jsx            one magnet: dragging, bounce, hover pop and the click effects
  ProjectCard.jsx       a project card that flips open its project page
  ProjectPage.jsx       the pinned sheet, filled from the list of projects (PROJECTS)
  SmileyExplosion.jsx   the contact explosion with my email
  *.css                 the styles for each part
```

Positions come straight from my Figma design (1512 × 982). The functions `px`, `py`,
`pw` and `ph` in `App.jsx` turn those numbers into sizes that fit any screen.

### Add a magnet
Put the image in `public/assets`, then add one line to the `MAGNETS` list in `App.jsx`
with its `id`, image, position, size and rotation. No new code is needed.

### Edit a project page
Open `ProjectPage.jsx` and change the text inside the quotes in the `PROJECTS` list.
Add a `link:` line to show a "View live site" button.

## Made by

Fabiana Barrios – ICT & Media Design, Fontys University of Applied Sciences, 2026
