window.BENCHMARK_DATA = {
  "lastUpdate": 1796995985831,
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
          "id": "50df20db768a7eb3232d980576844b52d55cd30f",
          "message": "Bump to release version v5.6.0",
          "timestamp": "2026-12-11T13:07:31+01:00",
          "tree_id": "9f49f400c66f84da9b4d089e79ae557624053f5b",
          "url": "https://github.com/comunica/comunica/commit/50df20db768a7eb3232d980576844b52d55cd30f"
        },
        "date": 1796995984471,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 11294,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 315634 triples/s; Runs: [11266,11174,11327,11344,11294]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 744,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 219 bytes; Runs: [744,744,743,745,744]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1328,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 282313 triples/s; Runs: [1321,1328,1333,1309,1330]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [243,245,244,240,242]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15844,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 254261 triples/s; Runs: [15758,15921,15844,15454,16098]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 798,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [793,803,798,800,791]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2137,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 511471 triples/s; Runs: [2134,2221,2137,2194,2089]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 269,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 258 bytes; Runs: [269,268,268,270,269]; Heap used: [53,53,53,53,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,100,100]"
          }
        ]
      }
    ]
  }
}