# Chef Judd Ellis - Private Chef Site

Marketing site for Chef Judd Ellis, a private chef offering in home dining and small event experiences in the Central Florida area.

The site is a single page with sections for hero, about, services, sample menus, testimonials, and a contact form. It is built with plain HTML, CSS, and JavaScript so that it can be hosted directly on GitHub Pages at `ChefJuddEllis.github.io`. The site was lovingly crafted by Michael Ellis, Community Manager and Founder of Commit Confidential - a firm offering idependent audit of open source and developer communities. 

## Project structure

```text
.
├── index.html
├── css
│   └── styles.css
├── js
│   └── main.js
└── assets
    └── images
        └── (image files go here)
```

## Images

Place the following image files in `assets/images`:

- `chef-tools-hero.jpg` - hero banner featuring chef tools
- `chef-judd-headshot-1.jpg` - primary headshot for the About section
- `chef-judd-headshot-2.jpg` - optional alternate headshot if you want to swap it later

The current HTML and CSS reference these filenames so you can drop in your preferred versions with matching names.

## Running locally

No build step is required.

1. Download or clone the repository.
2. Ensure the image files listed above are present in `assets/images`.
3. Open `index.html` directly in your browser, or run a simple static server, for example:

```bash
# Python 3
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

## Deployment to GitHub Pages

1. Create the repository `ChefJuddEllis.github.io` on GitHub.
2. Place all project files at the root of the repository.
3. Commit and push to the `main` branch.
4. Enable GitHub Pages for the repository if it is not enabled by default.
5. The site will be served at `https://ChefJuddEllis.github.io`.

## JavaScript features

- Smooth scrolling for navigation and hero call to action links.
- A click to reveal contact email button that builds the address from separate pieces in JavaScript, which helps reduce automatic scraping.
- Simple scroll reveal animation for sections using `IntersectionObserver`.
- Contact form validation using built in browser validation and a friendly confirmation message. The form does not send data anywhere yet and is ready to be wired to an email or form service later.

The contact email is configured inside `js/main.js`. It is not written in full in the HTML so that it stays slightly more private from basic crawlers.

## Accessibility and best practices

- Semantic HTML structure with `header`, `main`, `section`, and `footer` elements.
- Clear heading hierarchy and descriptive section headings.
- High contrast color palette and visible focus states for interactive elements.
- Skip link to jump directly to the main content for keyboard and screen reader users.
