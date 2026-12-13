# Manitas Fácil

<p align="center">
  <a href="https://cafeconfenix.github.io/ManitasFacil/"><img alt="Abrir aplicación" src="https://img.shields.io/badge/abrir-app-176b5b"></a>
  <img alt="Licencia MIT" src="https://img.shields.io/badge/licencia-MIT-blue">
  <img alt="Estrellas" src="https://img.shields.io/github/stars/CafeConFenix/ManitasFacil?style=flat&label=estrellas">
</p>

**A practical, installable guide to everyday DIY and home repairs.** Browse tutorials by category and difficulty, follow clear step-by-step instructions, and keep track of your progress.

🌐 **[Open Manitas Fácil](https://cafeconfenix.github.io/ManitasFacil/)**

Manitas Fácil is a static web app built with HTML, CSS and JavaScript. It needs no account, backend or build step, and it can work offline after it has been loaded.

## Features

- Search tutorials and filter them by category or difficulty.
- Save favourites and track progress through tutorial steps.
- Use a distraction-free, full-screen step-by-step mode.
- Copy shopping lists, share tutorials and print instructions.
- Create your own tutorials.
- Install it as an app on supported devices.
- Use it offline after the app has been cached.

## Try it locally

No dependencies or build tools are required.

```bash
python -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

You can also use `npx serve .` if you have Node.js installed.

## Deployment

The project is published with GitHub Pages using GitHub Actions:

**https://cafeconfenix.github.io/ManitasFacil/**

To deploy changes, push them to the repository's configured publishing branch. Check **Settings → Pages** if you need to review the publishing source.

## Technology

- HTML, CSS and vanilla JavaScript.
- Static hosting; no application server or database.
- Relative asset paths for portable deployment.
- Custom vector illustrations in `js/ilustraciones.js`; no third-party photo library or API keys are required.

## Language

The application content is currently in Spanish. This README starts with an English overview so the project is easier to discover internationally.

## License

This project is released under the [MIT License](LICENSE). The application and its vector illustrations are original project content.

## Feedback and contributions

Found an issue or have an idea for a useful tutorial? Please open an issue in this repository.

---

*Small repairs, clear instructions, more confidence doing things yourself.*
