# marrmovement.com

The MARR Movement website. GitHub Pages rebuilds it with Jekyll every time something is saved to `main`, usually within a couple of minutes.

## Add or edit something (phone or computer)

1. Go to [app.pagescms.org](https://app.pagescms.org) and sign in with the GitHub account that owns this repository. The first time, install the Pages CMS app on it.
2. Open `marrmovement-website`, then pick what you want to change.
3. Press **New entry**, fill in the form and press **Save**. That publishes it.

| To | Open |
| --- | --- |
| Write a daily post | Blog posts |
| Add a video | Videos, then paste the YouTube link |
| Add a podcast episode | Podcast episodes, then paste the Spotify or Apple link |
| Add a short study summary | Research briefs |
| Change services, launch prices, client stories or books | Clients and products |
| Put a message across the top of every page | Site settings, then Announcement bar |
| Add a MARR Squad video | Videos, and turn on Made for kids |

Turn **Show on the site** off to keep something as a draft. This repository is public, so drafts can still be seen on GitHub. Never put client details, health information or anything private in one.

Every save is kept in the repository's history, so any change can be undone.

## Where things live

| Folder or file | What it is |
| --- | --- |
| `_posts`, `_videos`, `_episodes`, `_briefs` | One file per post, video, episode or brief |
| `_posts/originals` | The first long posts, written in HTML with charts |
| `_services`, `_books`, `_stories` | What's offered, and what clients said |
| `_data/site.yml`, `_data/doors.yml`, `_data/nav.yml` | Site settings, home page doors, menu |
| `assets/site.css` | The look. Colours are at the top |
| `assets/uploads` | Pictures added from the editor |
| `.pages.yml` | The editing forms |

GitHub Pages doesn't allow a store on the site itself, so buy buttons link to a store page elsewhere.

## Preview on a computer

`bundle install`, then `bundle exec jekyll serve`.
