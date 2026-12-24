# Comunica Performance Results

This repository contains continuous performance measurements for different benchmarks within comunica projects.

**Dashboard:** https://comunica.github.io/comunica-performance-results/

* [Comunica](https://comunica.github.io/comunica-performance-results/comunica/master/benchmarks-total/) ([detailed](https://comunica.github.io/comunica-performance-results/comunica/master/benchmarks-detail/))
* [Comunica HDT](https://comunica.github.io/comunica-performance-results/comunica-feature-hdt/master/benchmarks-total/) ([detailed](https://comunica.github.io/comunica-performance-results/comunica-feature-hdt/master/benchmarks-detail/))
* [Comunica Link Traversal](https://comunica.github.io/comunica-performance-results/comunica-feature-link-traversal/master/benchmarks-total/) ([detailed](https://comunica.github.io/comunica-performance-results/comunica-feature-link-traversal/master/benchmarks-detail/))
* [Traqula](https://comunica.github.io/comunica-performance-results/traqula/main/benchmarks/)

## How the site is built

The benchmark workflows of the projects above push their results here with [github-action-benchmark](https://github.com/benchmark-action/github-action-benchmark), as `<project>/<ref>/<kind>/data.js`.
On every push to `master`, [`.github/workflows/pages.yml`](.github/workflows/pages.yml) runs `tools/build-site.js`, which gives every results directory the dashboard page (from `dashboard/assets/`) as its `index.html`, and deploys the result to GitHub Pages.
The page that github-action-benchmark writes stays available as `classic.html`, and nothing is committed back to this repository.

To preview the site locally:

```bash
node tools/build-site.js _site
python3 -m http.server -d _site
```
