Vibe coded on Astra 6.3. Wasn't a fan of similar tools I could find on Google since I wanted to y add comments to my selections to bring up during therapy. Likely won't be accepting PRs unless you have a recommendation where I could get some non-AI generated icons.

---

# Value Card Sort

[Open the app](https://www.seanfitzgerald.dev/ValueCardSort/)

Explore what matters to you by sorting 83 illustrated value cards into three groups: **Very important to me**, **Important to me**, and **Not important to me**. Each card includes a short description and space to explain your choice.

## Sort your cards

1. Drag a card into a column. On a touch screen, drag by the six dots. You can also click a card or focus it and press **Enter** to choose a placement.
2. Select the speech bubble to add or edit a comment. Comments stay with the card when you move it.
3. Use the arrows to browse the deck, **Shuffle** to mix the remaining cards, or **Add value** to write your own.

There's no limit on how many cards go in each column. You can move a card back to the unsorted deck if you're not sure yet.

## Save your results

The app saves your sort and comments in your browser's local storage. It doesn't send them to a server or sync them across devices. Clearing site data or choosing **Reset** removes your saved work, including custom values.

To keep a copy, select **Export PDF** → **Print / Save PDF** → **Save as PDF**. The report includes one table per category, with each card's icon, name, description, and comments. **Unsorted cards and their comments are omitted.**

## Run locally

Download or clone the repository and open `index.html` in a browser. No installation or build step is required. The fonts and illustrations are bundled, so the app also works offline.

To serve the app locally with Python, run this from the repository root:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). The local and hosted versions keep separate saved sorts.

## Credits

The cards and descriptions come from the public-domain [Personal Values Card Sort](https://www.motivationalinterviewing.org/sites/default/files/valuescardsort_0.pdf) by W. R. Miller, J. C'de Baca, D. B. Matthews, and P. L. Wilbourne (University of New Mexico, 2001).

The app uses original SVG illustrations and two fonts distributed under the SIL Open Font License: [DM Sans](dm-sans-LICENSE.txt) and [Fraunces](fraunces-LICENSE.txt).
