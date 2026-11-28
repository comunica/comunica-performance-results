window.BENCHMARK_DATA = {
  "lastUpdate": 1795896178866,
  "repoUrl": "https://github.com/comunica/comunica",
  "entries": {
    "Benchmarks HTTP request total results": [
      {
        "commit": {
          "author": {
            "email": "rubensworks@users.noreply.github.com",
            "name": "Ruben Taelman",
            "username": "rubensworks"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "417ff3eb23f970cb97427d2e1c5d4939e31d26ef",
          "message": "Fix failing stageRelease test on Windows (#2054)",
          "timestamp": "2026-11-27T15:17:11+01:00",
          "tree_id": "1f0f20a2eaec3f0c8fe5ec512210abf50c020977",
          "url": "https://github.com/comunica/comunica/commit/417ff3eb23f970cb97427d2e1c5d4939e31d26ef"
        },
        "date": 1795795349798,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-TPF",
            "value": 128843,
            "unit": "requests",
            "extra": "Queries: 20; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 62195,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "rubensworks@users.noreply.github.com",
            "name": "Ruben Taelman",
            "username": "rubensworks"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "620670788ef9a01b3ce98dae7fe677bae1f463d7",
          "message": "Determine SPARQL source metadata lazily (#1980)\n\nThis avoid unnecessary COUNT queries to endpoints.",
          "timestamp": "2026-11-28T16:01:40+01:00",
          "tree_id": "2a7ef6479de6be3eab59c806ce68f15cf58554f3",
          "url": "https://github.com/comunica/comunica/commit/620670788ef9a01b3ce98dae7fe677bae1f463d7"
        },
        "date": 1795879455827,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-TPF",
            "value": 128843,
            "unit": "requests",
            "extra": "Queries: 20; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 54393,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "rubensworks@users.noreply.github.com",
            "name": "Ruben Taelman",
            "username": "rubensworks"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9f3ee51f97f3b19ca3162115dd86ea5f92a089b3",
          "message": "Do not pass blank nodes to sources in bind-source joins (#2063)\n\nThis fixes SPARQL endpoint errors when intermediary results\ncontain blank nodes, as they are not allowed in VALUES blocks.",
          "timestamp": "2026-11-28T20:38:04+01:00",
          "tree_id": "a8d14fe46f93c6f3465d823ec7a1ffbdf6169cb4",
          "url": "https://github.com/comunica/comunica/commit/9f3ee51f97f3b19ca3162115dd86ea5f92a089b3"
        },
        "date": 1795896177890,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-TPF",
            "value": 128843,
            "unit": "requests",
            "extra": "Queries: 20; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 54387,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
          }
        ]
      }
    ]
  }
}