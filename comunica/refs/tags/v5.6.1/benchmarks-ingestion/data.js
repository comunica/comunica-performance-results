window.BENCHMARK_DATA = {
  "lastUpdate": 1797682181450,
  "repoUrl": "https://github.com/comunica/comunica",
  "entries": {
    "Benchmarks ingestion results": [
      {
        "commit": {
          "author": {
            "email": "ruben.taelman@ugent.be",
            "name": "Ruben Taelman",
            "username": "rubensworks"
          },
          "committer": {
            "email": "ruben.taelman@ugent.be",
            "name": "Ruben Taelman",
            "username": "rubensworks"
          },
          "distinct": true,
          "id": "866ecffdf42369f63803592d664681e119efb353",
          "message": "Bump to release version v5.6.1",
          "timestamp": "2026-12-19T12:43:17+01:00",
          "tree_id": "88c3f051e5600efd23787c883f1c976f3e6f96b1",
          "url": "https://github.com/comunica/comunica/commit/866ecffdf42369f63803592d664681e119efb353"
        },
        "date": 1797682180329,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12279,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 290315 triples/s; Runs: [12247,12344,12200,12470,12279]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 780,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 229 bytes; Runs: [773,780,784,787,771]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 871,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 430437 triples/s; Runs: [871,863,872,877,864]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 246,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 688 bytes; Runs: [246,246,241,246,239]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 9253,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 435374 triples/s; Runs: [9126,9088,9253,9441,9712]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 800,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [795,803,800,808,799]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1965,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 556241 triples/s; Runs: [1917,2014,1965,1893,1969]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 272,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 261 bytes; Runs: [271,267,272,273,272]; Heap used: [59,56,53,56,56]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [106,103,100,103,103]"
          }
        ]
      }
    ]
  }
}