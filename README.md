# pr-screenshots-demo

A coupon box with eight cases. One command tests every case on desktop and phone, takes 16 screenshots and opens a pull request with all of them in the description.

```bash
npm install
npx playwright install chromium
git switch -c my-change
# change something, commit, push
npm run pr -- "Title of the pull request"
```

- `tests/cases.js`: the list of cases. A new case is one more entry.
- `tests/coupon.spec.js`: runs each case and takes its picture.
- `open-pr.js`: writes the table and calls `gh pr create --attach`.

The whole change is in [pull request 1](https://github.com/A-RYAN-1/pr-screenshots-demo/pull/1).

Needs GitHub CLI 2.99.0 or newer, and push access to the repository.
