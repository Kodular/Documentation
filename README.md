[![Website](https://img.shields.io/website-up-down-green-red/http/shields.io.svg?label=docs.kodular.io&style=for-the-badge)](https://docs.kodular.io)

---

# Kodular Docs


The documentation source for [Kodular](https://www.kodular.io) lives is here.

The documentation is built with Zensical, themed after Kodular Creator from `kodular_theme/`.
`kodular_theme/partials/nav.html` is a copy of a Zensical UI partial; re-sync it whenever `zensical-ui` changes it.

## Setting up
1. Zensical needs Python 3.11 or newer. Install the dependencies using `pip`, ideally into a virtual environment (`python -m venv .venv`):
```
pip install -r requirements.txt
```

Alternatively, let `mise.toml` create a `.venv` for you.

2. Preview the docs locally using the command:
```
zensical serve
```
and open `http://127.0.0.1:8008`.

3. Build the docs using the command:
```
zensical build
```
