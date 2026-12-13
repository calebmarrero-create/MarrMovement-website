# MarrMovement-website

Static site for [marrmovement.com](https://marrmovement.com), served by GitHub Pages (`CNAME` = marrmovement.com).

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Main MARR Movement site (clinic, services, contact) plus the "MARR Labs · For athletes" section |
| `research.html` | Athlete research hub: evidence summaries with PubMed links |
| `tempo.html` | Music-paced exercise prescription product page |
| `athlete.css` | Shared styles for `research.html` and `tempo.html` |

Contact email used across the site: caleb@marrmovement.com

## Renaming "MARR Tempo"

"MARR Tempo" is a placeholder product name. To rename it everywhere (example: Rhythm Rx):

```sh
grep -l "MARR Tempo" *.html | xargs sed -i 's/MARR Tempo/Rhythm Rx/g'
```

The page file can stay `tempo.html`; if you rename it, also update the `tempo.html` links in `index.html` and `research.html`.
