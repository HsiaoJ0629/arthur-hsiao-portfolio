# Arthur Hsiao — Full Stack Developer

**Live site:** https://hsiaoj0629.github.io/arthur-hsiao-portfolio/home

[![Portfolio home page](public/og-image.png)](https://hsiaoj0629.github.io/arthur-hsiao-portfolio/home)

My portfolio: experience, skills and two demos you can try in the browser. It is an Angular 19 app, prerendered to static HTML and hosted on GitHub Pages.

## The demos

### MFA (TOTP) — [try it](https://hsiaoj0629.github.io/arthur-hsiao-portfolio/mfa-demo)

Time-based one-time passwords (RFC 6238) written from scratch on the Web Crypto API, with no OTP library.

- An authenticator and a server-side verifier, side by side
- SHA-1, SHA-256 and SHA-512, with 6 or 8 digits
- The verifier handles clock drift (±1 step), replay protection, lockout after 5 failures and constant-time comparison
- Unit tests check the official RFC 4226, RFC 6238 and RFC 4648 test vectors

Code: [src/app/service/totp/](src/app/service/totp/)

### Product management — [try it](https://hsiaoj0629.github.io/arthur-hsiao-portfolio/demo)

A product table backed by the public [DummyJSON](https://dummyjson.com/) REST API.

- Server-side search and pagination, client-side sorting
- Add and edit products in a dialog, with success and error notifications
- DummyJSON simulates writes, so changes are not saved

Code: [src/app/components/demo/](src/app/components/demo/)

## Tech

| Area | Technology |
|---|---|
| Framework | Angular 19 (standalone components) |
| UI | Angular Material, Bootstrap 5, SCSS with light and dark themes |
| Data | `HttpClient` and RxJS |
| Rendering | Every route prerendered to static HTML |
| Tests | Karma and Jasmine |
| Deploy | GitHub Actions to GitHub Pages on every push to `master` |

## Run it locally

Needs Node 20.

```bash
npm install
npm start            # dev server at http://localhost:4200/
npm test             # unit tests
npm run build:ghpages   # static build, as deployed
```

## Contact

- Email: arthurh@ahdevstudio.com
- LinkedIn: https://www.linkedin.com/in/arthur-hsiao-2874bb172/
- Guides on building with Claude Code: https://ahdevstudio.com
