# Calculus II Practice Problems (PreTeXt)

99 problems converted from two sets of Calculus II exams (Exams 1–4 in each set), grouped by topic.
The probability problems (Exam 2 #8 in set 1; Exam 2 #8 and #9 in set 2) were left out.
Two typos in set 2 were corrected: Exam 3 #2(a) now starts at 1/2 (it read "1 + 1/4 + ..."),
and Exam 3 #7 now starts at n = 2 (its first term was undefined at n = 1).

Every problem (and every part of a multi-part problem) has a worked solution, written for a
Calculus II course with many engineering majors. On the website each solution is a collapsible
"Solution" link under the problem; the PDF shows each solution right after its problem.

## The website

- **Random practice page** (`external/practice/index.html`, linked from the front page and from
  each topic page): shows one problem at a time, with a topic menu and a **New problem** button.
  Problems don't repeat until every problem in the chosen topic has been shown. Each problem's
  address ends in `#problem-id`, so a link to a specific problem can be shared.
- **Topic pages**: every problem in a topic, with collapsible solutions.

The random page reads its problems straight from the built topic pages, so there is nothing
extra to update: add or edit an `<exercise>` in `source/sec-*.ptx`, rebuild, and it appears in
the random rotation. A new topic file is picked up automatically once it is included in
`source/main.ptx`.

## Layout

- `source/main.ptx` – the document; it includes one file per topic
- `source/sec-*.ptx` – the problems and solutions. Each `<exercise>` has an `xml:id` and a
  `<!-- Source: ... -->` comment naming the original exam and problem number
- `assets/images/` – figures used by the problems (`.svg` for the web, `.pdf` for print)
- `assets/practice/` – the random practice page (`index.html`, `practice.js`, `practice.css`)
- `publication/publication.ptx` – website settings
- `publication/review.ptx` – PDF settings (solutions shown after each problem)
- `.github/workflows/deploy.yml` – builds and publishes the site to GitHub Pages
- `.devcontainer/devcontainer.json` – sets up GitHub Codespaces with PreTeXt installed

## Publishing on GitHub Pages

1. Create a GitHub repository and push this folder to its `main` branch.
2. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` now rebuilds and publishes the site (see the **Actions** tab).
   The site address is shown in **Settings > Pages**, usually
   `https://<your-username>.github.io/<repository-name>/`.

(Alternatively, `pretext deploy` builds and pushes the site to a `gh-pages` branch;
then set Pages to deploy from that branch instead.)

## Building and previewing (for example in GitHub Codespaces)

```
pip install -r requirements.txt   # Codespaces does this for you
pretext build web                 # website, in output/web
pretext view web                  # serve it; open the forwarded port from the Ports tab
pretext build print               # PDF with solutions, in output/print (needs LaTeX)
```

The random page loads problems with JavaScript, so open the site through `pretext view`
(or GitHub Pages) rather than double-clicking the HTML file.

The `preview` target builds the site without contacting Runestone Academy's servers,
for machines with no outside network access. Use `web` everywhere else.

## Problem map

| # | Topic | Source | xml:id |
|---|---|---|---|
| 1.1 | Techniques of Integration | Exam 1, #1 | `int-equivalent-integral` |
| 1.2 | Techniques of Integration | Exam 1, #2 | `int-trig-sub-tan` |
| 1.3 | Techniques of Integration | Exam 1, #3 | `int-pfd-form` |
| 1.4 | Techniques of Integration | Exam 1, #4 | `int-first-step` |
| 1.5 | Techniques of Integration | Exam 1, #5 | `int-eval-pfd-1` |
| 1.6 | Techniques of Integration | Exam 1, #6 | `int-eval-parts-1` |
| 1.7 | Techniques of Integration | Exam 1, #7 | `int-eval-trig-power` |
| 1.8 | Techniques of Integration | Exam 1, #8 | `int-eval-parts-cyclic` |
| 1.9 | Techniques of Integration | Exam 1, #9 | `int-eval-trig-sub-1` |
| 1.10 | Techniques of Integration | Exam 1, #10 | `int-eval-long-division` |
| 1.11 | Techniques of Integration | Exam 1 (set 2), #1 | `int2-first-step` |
| 1.12 | Techniques of Integration | Exam 1 (set 2), #2 | `int2-sqrt-ln` |
| 1.13 | Techniques of Integration | Exam 1 (set 2), #3 | `int2-trig-sub-cube` |
| 1.14 | Techniques of Integration | Exam 1 (set 2), #4 | `int2-sec3-tan3` |
| 1.15 | Techniques of Integration | Exam 1 (set 2), #5 | `int2-arctan` |
| 1.16 | Techniques of Integration | Exam 1 (set 2), #6 | `int2-pfd-repeated` |
| 1.17 | Techniques of Integration | Exam 1 (set 2), #7 | `int2-simplify-trig` |
| 2.1 | L'Hospital's Rule and Improper Integrals | Exam 1, #11a | `lim-lhospital-1` |
| 2.2 | L'Hospital's Rule and Improper Integrals | Exam 1, #11b | `lim-lhospital-2` |
| 2.3 | L'Hospital's Rule and Improper Integrals | Exam 1, #12 | `imp-integral-1` |
| 2.4 | L'Hospital's Rule and Improper Integrals | Exam 1 (set 2), #8a | `lim2-ln-squared` |
| 2.5 | L'Hospital's Rule and Improper Integrals | Exam 1 (set 2), #8b | `lim2-sin-quadratic` |
| 2.6 | L'Hospital's Rule and Improper Integrals | Exam 1 (set 2), #9 | `imp2-exponential` |
| 3.1 | Applications of Integration | Exam 2, #1 | `app-area-sine` |
| 3.2 | Applications of Integration | Exam 2, #2 | `app-area-cube-root` |
| 3.3 | Applications of Integration | Exam 2, #3 | `app-volume-sqrt` |
| 3.4 | Applications of Integration | Exam 2, #4 | `app-volume-two-regions` |
| 3.5 | Applications of Integration | Exam 2, #5 | `app-average-value` |
| 3.6 | Applications of Integration | Exam 2, #6 | `app-arc-length` |
| 3.7 | Applications of Integration | Exam 2, #7 | `app-work-spring-1` |
| 3.8 | Applications of Integration | Exam 2 (set 2), #1 | `app2-area-cubic` |
| 3.9 | Applications of Integration | Exam 2 (set 2), #2 | `app2-area-find-c` |
| 3.10 | Applications of Integration | Exam 2 (set 2), #3 | `app2-volume-sqrt-line` |
| 3.11 | Applications of Integration | Exam 2 (set 2), #4 | `app2-volume-ln` |
| 3.12 | Applications of Integration | Exam 2 (set 2), #5 | `app2-average-value` |
| 3.13 | Applications of Integration | Exam 2 (set 2), #6 | `app2-arc-length` |
| 3.14 | Applications of Integration | Exam 2 (set 2), #7 | `app2-work-spring` |
| 4.1 | Sequences | Exam 2, #9 | `seq-general-term` |
| 4.2 | Sequences | Exam 2, #10 | `seq-increasing-bounded` |
| 4.3 | Sequences | Exam 2, #11a | `seq-factorial-ratio` |
| 4.4 | Sequences | Exam 2, #11b | `seq-log-denominator` |
| 4.5 | Sequences | Exam 3, #1 | `seq-rational` |
| 4.6 | Sequences | Exam 2 (set 2), #10 | `seq2-general-term` |
| 4.7 | Sequences | Exam 2 (set 2), #11 | `seq2-true-false` |
| 4.8 | Sequences | Exam 2 (set 2), #12a | `seq2-exp-rational` |
| 4.9 | Sequences | Exam 2 (set 2), #12b | `seq2-ln-over-n` |
| 5.1 | Infinite Series | Exam 3, #2 | `ser-divergence-test` |
| 5.2 | Infinite Series | Exam 3, #3 | `ser-root-test` |
| 5.3 | Infinite Series | Exam 3, #4 | `ser-direct-comparison-choice` |
| 5.4 | Infinite Series | Exam 3, #5 | `ser-ratio-inconclusive` |
| 5.5 | Infinite Series | Exam 3, #6 | `ser-reindex` |
| 5.6 | Infinite Series | Exam 3, #7 | `ser-ln-n-over-n` |
| 5.7 | Infinite Series | Exam 3, #8a | `ser-geometric-1` |
| 5.8 | Infinite Series | Exam 3, #8b | `ser-geometric-2` |
| 5.9 | Infinite Series | Exam 3, #9 | `ser-telescoping` |
| 5.10 | Infinite Series | Exam 3, #10a | `ser-ratio-test` |
| 5.11 | Infinite Series | Exam 3, #10b | `ser-limit-comparison` |
| 5.12 | Infinite Series | Exam 3, #11 | `ser-alternating-sqrt` |
| 5.13 | Infinite Series | Exam 3, #12 | `ser-alternating-error` |
| 5.14 | Infinite Series | Exam 3, #13 | `ser-cos-n-pi` |
| 5.15 | Infinite Series | Exam 3, #14 | `ser-integral-test` |
| 5.16 | Infinite Series | Exam 3 (set 2), #1 | `ser2-comparison-statements` |
| 5.17 | Infinite Series | Exam 3 (set 2), #2 (first term corrected from 1 to 1/2) | `ser2-misleading-terms` |
| 5.18 | Infinite Series | Exam 3 (set 2), #3 | `ser2-repeating-decimal` |
| 5.19 | Infinite Series | Exam 3 (set 2), #4 | `ser2-telescoping` |
| 5.20 | Infinite Series | Exam 3 (set 2), #5 | `ser2-find-formula` |
| 5.21 | Infinite Series | Exam 3 (set 2), #6a | `ser2-geometric-diverge` |
| 5.22 | Infinite Series | Exam 3 (set 2), #6b | `ser2-ln-over-n5` |
| 5.23 | Infinite Series | Exam 3 (set 2), #6c | `ser2-arctan-power` |
| 5.24 | Infinite Series | Exam 3 (set 2), #6d | `ser2-limit-comparison` |
| 5.25 | Infinite Series | Exam 3 (set 2), #6e | `ser2-ratio-test` |
| 5.26 | Infinite Series | Exam 3 (set 2), #6f | `ser2-sum-of-two` |
| 5.27 | Infinite Series | Exam 3 (set 2), #7 (starting index corrected from n = 1 to n = 2) | `ser2-alternating-cube-root` |
| 5.28 | Infinite Series | Exam 3 (set 2), #8 | `ser2-integral-test` |
| 6.1 | Power Series and Taylor Series | Exam 4, #1 | `ps-interval-1` |
| 6.2 | Power Series and Taylor Series | Exam 4, #2 | `ps-representation` |
| 6.3 | Power Series and Taylor Series | Exam 4, #3 | `ps-exponential` |
| 6.4 | Power Series and Taylor Series | Exam 4, #4 | `ps-integral` |
| 6.5 | Power Series and Taylor Series | Exam 4, #5a | `ps-sum-cos` |
| 6.6 | Power Series and Taylor Series | Exam 4, #5b | `ps-sum-arctan` |
| 6.7 | Power Series and Taylor Series | Exam 4, #6 | `ps-taylor-sin` |
| 6.8 | Power Series and Taylor Series | Exam 4 (set 2), #1a | `ps2-interval-sqrt` |
| 6.9 | Power Series and Taylor Series | Exam 4 (set 2), #1b | `ps2-interval-n-to-n` |
| 6.10 | Power Series and Taylor Series | Exam 4 (set 2), #2 | `ps2-differentiate` |
| 6.11 | Power Series and Taylor Series | Exam 4 (set 2), #3 | `ps2-integrate-ln` |
| 6.12 | Power Series and Taylor Series | Exam 4 (set 2), #4 | `ps2-match-maclaurin` |
| 6.13 | Power Series and Taylor Series | Exam 4 (set 2), #5 | `ps2-taylor-reciprocal` |
| 7.1 | Parametric Equations and Polar Coordinates | Exam 4, #7 | `pol-cartesian-to-polar` |
| 7.2 | Parametric Equations and Polar Coordinates | Exam 4, #8 | `pol-polar-point` |
| 7.3 | Parametric Equations and Polar Coordinates | Exam 4, #9 | `pol-circle` |
| 7.4 | Parametric Equations and Polar Coordinates | Exam 4, #10 | `pol-rose-cos` |
| 7.5 | Parametric Equations and Polar Coordinates | Exam 4, #11 | `par-curve-1` |
| 7.6 | Parametric Equations and Polar Coordinates | Exam 4 (set 2), #6 | `par2-exponential` |
| 7.7 | Parametric Equations and Polar Coordinates | Exam 4 (set 2), #7 | `par2-parabola` |
| 7.8 | Parametric Equations and Polar Coordinates | Exam 4 (set 2), #8 | `pol2-polar-point` |
| 7.9 | Parametric Equations and Polar Coordinates | Exam 4 (set 2), #9 | `pol2-hyperbola-to-polar` |
| 7.10 | Parametric Equations and Polar Coordinates | Exam 4 (set 2), #10 | `pol2-vertical-line` |
| 7.11 | Parametric Equations and Polar Coordinates | Exam 4 (set 2), #11 | `pol2-match-graphs` |
| 7.12 | Parametric Equations and Polar Coordinates | Exam 4 (set 2), #12 | `pol2-rose-three` |
