window.BENCHMARK_DATA = {
  "lastUpdate": 1798716750658,
  "repoUrl": "https://github.com/comunica/comunica",
  "entries": {
    "Benchmarks ingestion results": [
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
        "date": 1795795347235,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9809,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 363419 triples/s; Runs: [9789,9809,9658,10002,10096]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 784,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [783,784,784,785,796]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1456,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 257494 triples/s; Runs: [1470,1456,1447,1456,1446]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 242,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 677 bytes; Runs: [241,243,243,242,238]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15003,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 268514 triples/s; Runs: [14951,15124,14921,15003,15098]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 800,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [799,838,790,836,800]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1604,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 681430 triples/s; Runs: [1471,1622,1604,1661,1545]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 266,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 255 bytes; Runs: [265,262,269,266,267]; Heap used: [53,53,53,53,55]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,100,103]"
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
        "date": 1795879451323,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9724,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 366595 triples/s; Runs: [9716,9901,9724,9700,9810]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 786,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [788,786,784,770,787]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1396,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 268561 triples/s; Runs: [1391,1396,1387,1405,1406]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 242,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 677 bytes; Runs: [244,242,236,240,244]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12177,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 330830 triples/s; Runs: [11986,12126,12177,12215,12218]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 811,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 211 bytes; Runs: [839,785,839,786,811]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2717,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 402287 triples/s; Runs: [2717,2708,2738,2882,2689]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [267,262,266,268,268]; Heap used: [55,53,53,53,55]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [103,100,100,100,103]"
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
        "date": 1795896174482,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 7683,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 463982 triples/s; Runs: [7683,7612,7716,7543,7866]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 777,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 229 bytes; Runs: [777,773,787,767,787]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1095,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 342384 triples/s; Runs: [1095,1096,1078,1099,1084]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [247,239,237,243,245]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12459,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 323342 triples/s; Runs: [12391,12343,12459,12627,12904]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 787,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 205 bytes; Runs: [781,788,787,847,778]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1622,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 673868 triples/s; Runs: [1616,1639,1622,1580,1716]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 266,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 255 bytes; Runs: [266,270,267,263,266]; Heap used: [53,55,53,53,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,103,100,100,100]"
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
          "id": "1f1e5aeeae49355ef56f8598f1418d0a85ea495a",
          "message": "Fix batched bind joins not being able to cross multiple sources (#1982)\n\nThis lead to many optimizations not taking effect.",
          "timestamp": "2026-11-29T08:25:40+01:00",
          "tree_id": "11e080a19a92cc65cc576a416b5a8c1d478036df",
          "url": "https://github.com/comunica/comunica/commit/1f1e5aeeae49355ef56f8598f1418d0a85ea495a"
        },
        "date": 1795939572615,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9695,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 367692 triples/s; Runs: [9549,9537,9857,9908,9695]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 783,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [775,783,793,792,781]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1131,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 331486 triples/s; Runs: [1131,1121,1151,1117,1131]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 239,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 668 bytes; Runs: [242,241,235,233,239]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12005,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 335570 triples/s; Runs: [12186,11309,12005,11845,12438]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 792,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 206 bytes; Runs: [792,779,768,825,800]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2682,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 407537 triples/s; Runs: [2653,2662,2682,2746,2695]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [262,267,269,268,262]; Heap used: [53,53,55,53,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,103,100,100]"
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
          "id": "5061287d94370a842718cd5872a4e90a9f516cf7",
          "message": "Reuse results of identical bound operations in bind joins (#1983)\n\nThis reduces the number of (identical) HTTP requests in federated queries.",
          "timestamp": "2026-11-29T17:32:42+01:00",
          "tree_id": "ee690e7d85abfacef920110587dfc5289dc32969",
          "url": "https://github.com/comunica/comunica/commit/5061287d94370a842718cd5872a4e90a9f516cf7"
        },
        "date": 1795971343079,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12592,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 283098 triples/s; Runs: [12827,12592,12649,12504,12492]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 782,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [782,776,782,784,780]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1016,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 369007 triples/s; Runs: [1005,1020,1020,1016,1006]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 247,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 691 bytes; Runs: [247,240,249,248,243]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 14856,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 271171 triples/s; Runs: [15149,14686,14828,15137,14856]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 798,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [787,796,798,798,798]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2762,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 395733 triples/s; Runs: [2751,2771,2740,2762,2786]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [267,264,267,268,262]; Heap used: [53,53,53,55,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,103,100]"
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
          "id": "1f66533ed4429bd32bf5601e0274ebbd54529844",
          "message": "Set default block size of bound join to 25 (#1987)\n\nIn practise this leads to better performance than 16.",
          "timestamp": "2026-11-29T18:03:23+01:00",
          "tree_id": "bd44ecc1ebc032f7a37266cffb281b3efc60461b",
          "url": "https://github.com/comunica/comunica/commit/1f66533ed4429bd32bf5601e0274ebbd54529844"
        },
        "date": 1795972874321,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 11593,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 307494 triples/s; Runs: [11428,11535,11593,11683,11645]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 746,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 219 bytes; Runs: [743,746,745,746,747]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1448,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 258916 triples/s; Runs: [1443,1471,1479,1448,1425]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 242,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 677 bytes; Runs: [239,242,247,238,243]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 11783,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 341892 triples/s; Runs: [11783,11689,12016,11948,11734]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 775,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 202 bytes; Runs: [775,780,774,770,787]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2208,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 495024 triples/s; Runs: [2191,2235,2208,2174,2271]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [267,266,267,268,264]; Heap used: [53,53,53,55,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,103,100]"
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
          "id": "a974ee02a6b117be29aad6b442bd8a1258d6bfe7",
          "message": "Abort SPARQL requests when results are not fully consumed (#1996)",
          "timestamp": "2026-11-29T18:59:13+01:00",
          "tree_id": "3cdc8860dd6ddc025094073eec09543e4de5adc5",
          "url": "https://github.com/comunica/comunica/commit/a974ee02a6b117be29aad6b442bd8a1258d6bfe7"
        },
        "date": 1795981465419,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9972,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 357478 triples/s; Runs: [9876,10187,10150,9972,9854]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 783,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [780,782,788,784,783]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 848,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 442112 triples/s; Runs: [845,848,888,860,844]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [243,246,243,244,236]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 14411,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 279544 triples/s; Runs: [14509,14380,14411,14529,14398]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 802,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 209 bytes; Runs: [821,792,792,842,802]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2341,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 466900 triples/s; Runs: [2395,2341,2329,2308,2409]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [266,264,267,267,268]; Heap used: [53,55,53,53,55]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,103,100,100,103]"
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
          "id": "8cb60eac5e6b37b1523c61d0ed19a090239f1d6f",
          "message": "Join bound values inside filters and BINDs to SPARQL endpoints (#1990)\n\nWhen passing bindings as VALUES to SPARQL endpoints,\nbindings would be passed in a separate outer join operation,\noutside of FILTERS and BINDs.\nSince many engines do not optimize such joins, we push the\nVALUES deeper where possible so they are executed more\nefficiently.",
          "timestamp": "2026-11-30T19:24:07+01:00",
          "tree_id": "843bd6a4fffbdc03eca15c0775d27a97e4d22409",
          "url": "https://github.com/comunica/comunica/commit/8cb60eac5e6b37b1523c61d0ed19a090239f1d6f"
        },
        "date": 1796064113833,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9319,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 382527 triples/s; Runs: [9319,9297,9440,9400,9311]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 778,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 229 bytes; Runs: [778,778,779,794,776]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1037,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 361534 triples/s; Runs: [1011,1058,1049,1037,1019]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 240,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 671 bytes; Runs: [244,236,240,240,237]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12101,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 332907 triples/s; Runs: [11990,12217,12305,12101,11974]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 796,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 207 bytes; Runs: [796,783,814,838,793]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2959,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 369386 triples/s; Runs: [2938,2975,2991,2959,2896]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 264,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 253 bytes; Runs: [263,267,263,267,264]; Heap used: [58,58,58,55,55]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 106,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 102 bytes; Runs: [106,106,106,103,103]"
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
          "id": "31cf98a71ca3b6183800a20cd73cf65d5ec59eea",
          "message": "Fix filters being pushed down incorrectly for undef variables (#2072)",
          "timestamp": "2026-11-30T20:07:15+01:00",
          "tree_id": "6da856992b559b3c20ea5f206c44c3e9b8bc5e72",
          "url": "https://github.com/comunica/comunica/commit/31cf98a71ca3b6183800a20cd73cf65d5ec59eea"
        },
        "date": 1796069019072,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12275,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 290409 triples/s; Runs: [12324,12428,12275,12217,12195]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 784,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [780,788,784,783,785]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 855,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 438492 triples/s; Runs: [824,859,855,843,860]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 238,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 666 bytes; Runs: [243,236,247,238,238]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12395,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 325011 triples/s; Runs: [12517,12242,12395,12482,12331]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 785,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 204 bytes; Runs: [785,788,781,778,832]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2932,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 372788 triples/s; Runs: [2921,2932,2974,2868,2947]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [269,264,268,262,267]; Heap used: [55,55,55,58,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [103,103,103,106,100]"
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
          "id": "5cdcb2b0aeeeef7be0db5af1ab98c1ab0f9b665f",
          "message": "Avoid flow-mode for streams within EXISTS (#2019)\n\nWe now only read the first binding, instead of eagerly starting\nthe full internal bindingsstream.",
          "timestamp": "2026-12-02T21:02:22+01:00",
          "tree_id": "558d5e73348d3937e40c2fe5e8b4742d6b4fa378",
          "url": "https://github.com/comunica/comunica/commit/5cdcb2b0aeeeef7be0db5af1ab98c1ab0f9b665f"
        },
        "date": 1796246756100,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 11293,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 315662 triples/s; Runs: [11191,11276,11401,11293,11309]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 744,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 219 bytes; Runs: [743,744,744,743,744]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1425,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 263095 triples/s; Runs: [1416,1448,1435,1425,1407]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [243,243,245,239,243]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 16343,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 246498 triples/s; Runs: [16308,16377,16343,16261,16559]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 799,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [797,799,844,789,821]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2074,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 527008 triples/s; Runs: [2108,2074,2091,2029,1991]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 265,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 254 bytes; Runs: [265,269,265,265,269]; Heap used: [58,55,58,58,58]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 106,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 102 bytes; Runs: [106,103,106,106,106]"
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
          "id": "d959f2887caed424c2b6e3e38cb28ab57f1097ae",
          "message": "Also fully emit VoID metadata for the default graph (#2016)",
          "timestamp": "2026-12-03T16:32:42+01:00",
          "tree_id": "6d5c7861784891a23062b9a33c957804c69ded66",
          "url": "https://github.com/comunica/comunica/commit/d959f2887caed424c2b6e3e38cb28ab57f1097ae"
        },
        "date": 1796312869906,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9132,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 390361 triples/s; Runs: [9069,9033,9132,9185,9162]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 784,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [772,768,784,790,789]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 970,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 386506 triples/s; Runs: [958,970,978,978,970]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 244,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 682 bytes; Runs: [245,250,238,238,244]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 11936,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 337509 triples/s; Runs: [11942,12007,11815,11936,11748]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 767,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 200 bytes; Runs: [765,765,767,772,768]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2097,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 521227 triples/s; Runs: [2048,2180,2141,2097,2097]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 266,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 255 bytes; Runs: [262,266,269,269,265]; Heap used: [58,53,55,55,58]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [106,100,103,103,106]"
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
          "id": "11976a1ff6344a30fa3f29244d6754f861366a83",
          "message": "Also run LargeRDFBench with ASK and VoID in CI (#2020)",
          "timestamp": "2026-12-03T17:23:39+01:00",
          "tree_id": "e2e6cb019edd00b6ab7b73b20124984cca7a8f9b",
          "url": "https://github.com/comunica/comunica/commit/11976a1ff6344a30fa3f29244d6754f861366a83"
        },
        "date": 1796318056709,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9616,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 370713 triples/s; Runs: [9688,9470,9451,9616,9695]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 783,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [786,785,783,781,783]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1386,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 270499 triples/s; Runs: [1383,1400,1386,1385,1393]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 240,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 671 bytes; Runs: [238,240,244,244,240]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 10184,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 395573 triples/s; Runs: [10184,10115,10231,9879,10317]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 800,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [801,797,800,812,795]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2066,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 529048 triples/s; Runs: [2076,2066,2100,2050,2058]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [267,267,270,266,270]; Heap used: [53,53,55,53,55]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,103,100,103]"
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
          "id": "f691861630363a0affb95d993d0a4385a2a73e0d",
          "message": "Add an optional bound join that sends optional bindings in blocks to sources (#1988)\n\nThis significantly improves the performance of OPTIONALs in federated queries.",
          "timestamp": "2026-12-04T16:16:58+01:00",
          "tree_id": "2ee8ff5358c2a4bc15c9c59167f05bc734c76ae7",
          "url": "https://github.com/comunica/comunica/commit/f691861630363a0affb95d993d0a4385a2a73e0d"
        },
        "date": 1796398494077,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12687,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 280978 triples/s; Runs: [12687,12688,12507,12614,12784]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 782,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [782,785,786,770,766]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1022,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 366841 triples/s; Runs: [1022,1042,998,1024,1019]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 244,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 682 bytes; Runs: [244,237,246,244,243]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 14431,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 279157 triples/s; Runs: [14587,14516,14203,14431,14238]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 800,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [821,792,800,800,798]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2788,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 392042 triples/s; Runs: [2770,2788,2767,2793,2795]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 268,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 257 bytes; Runs: [269,267,267,268,269]; Heap used: [53,53,53,53,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,100,100]"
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
          "id": "a9f666437ff6e4dabf675deae5596da1942f2cb0",
          "message": "Add Filter Equality Join optimize actor (#2002)\n\nWhen join entries are implicitly joined through FILTER\nexpressions such as `FILTER(STR(?x) = STR(?y))`,\nthis optimize actor now adds explicit variables to both\njoin entries so that our join optimizers can produce better\nquery plans.",
          "timestamp": "2026-12-04T17:52:14+01:00",
          "tree_id": "465bc9e39cd118c8eea4b5f3f9d50aa9a4c7b802",
          "url": "https://github.com/comunica/comunica/commit/a9f666437ff6e4dabf675deae5596da1942f2cb0"
        },
        "date": 1796404227033,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12560,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 283820 triples/s; Runs: [12855,12427,12686,12560,12525]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 779,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 229 bytes; Runs: [783,772,787,779,778]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1397,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 268369 triples/s; Runs: [1398,1384,1402,1375,1397]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 242,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 677 bytes; Runs: [242,242,237,245,240]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12160,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 331292 triples/s; Runs: [12106,12154,12160,12212,12233]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 796,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 207 bytes; Runs: [796,837,767,771,839]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2640,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 414020 triples/s; Runs: [2677,2640,2592,2724,2598]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 263,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 252 bytes; Runs: [269,263,263,263,269]; Heap used: [53,55,58,53,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,103,106,100,100]"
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
          "id": "9d3e341ea576932f7ff215abf51965c3013c3617",
          "message": "Enable cardinalityEstimateConstruction by default (#2018)\n\nWe now have empirical proof that overall federation performance\nimproves if we estimate cardinalities of non-triple-patterns\ninstead of sending COUNT queries for those more complex queries.\nSo the estimations are accurate enough.",
          "timestamp": "2026-12-04T18:35:34+01:00",
          "tree_id": "cb088ab98fcde1303f934da7737d8435e654518b",
          "url": "https://github.com/comunica/comunica/commit/9d3e341ea576932f7ff215abf51965c3013c3617"
        },
        "date": 1796415452376,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12925,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 275804 triples/s; Runs: [12909,12959,12886,12925,12939]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 781,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [780,785,782,769,781]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1024,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 366124 triples/s; Runs: [1034,999,991,1025,1024]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 244,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 682 bytes; Runs: [242,246,245,244,239]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 8987,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 448260 triples/s; Runs: [8876,8730,9193,9155,8987]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 795,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 207 bytes; Runs: [798,791,793,799,795]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2668,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 409675 triples/s; Runs: [2668,2702,2642,2711,2631]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [269,264,267,269,263]; Heap used: [56,55,53,55,56]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [103,103,100,103,103]"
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
          "id": "8621b86ef4fd6e5aca893b62544112f83fb1937f",
          "message": "Only pass relevant variables in bind-source joins (#2011)\n\nThe bind-source join passed all variables of its left bindings to the source,\neven if they were not necessary, which produced unnecessary overhead.",
          "timestamp": "2026-12-05T10:17:26+01:00",
          "tree_id": "41cbad2edcfdca18afebd8214ead8cb00a71c05a",
          "url": "https://github.com/comunica/comunica/commit/8621b86ef4fd6e5aca893b62544112f83fb1937f"
        },
        "date": 1796465118023,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12125,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 294002 triples/s; Runs: [12031,12090,12247,12125,12148]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 788,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 232 bytes; Runs: [782,788,790,788,788]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1474,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 254349 triples/s; Runs: [1461,1480,1527,1452,1474]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 244,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 682 bytes; Runs: [244,238,247,238,244]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 11727,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 343525 triples/s; Runs: [11531,11727,11759,11739,11447]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 765,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 199 bytes; Runs: [778,779,759,764,765]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2014,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 542708 triples/s; Runs: [1895,1947,2035,2014,2038]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 268,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 257 bytes; Runs: [270,268,268,265,266]; Heap used: [58,55,53,56,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [106,103,100,103,100]"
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
          "id": "3b281cdc561fe223498943addd56e9a37cd3cfb4",
          "message": "Use different variables for each batched ASK query (#2035)\n\nThis should not be necessary, but some endpoints, such as\nBeeld en Geluid (https://cat.apis.beeldengeluid.nl/sparql) will\nincorrectly correlate variables over independent EXISTS blocks.",
          "timestamp": "2026-12-05T14:22:41+01:00",
          "tree_id": "56eb9f2a7997037e3ec9a9ace120bafa43906143",
          "url": "https://github.com/comunica/comunica/commit/3b281cdc561fe223498943addd56e9a37cd3cfb4"
        },
        "date": 1796481543966,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9835,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 362458 triples/s; Runs: [9892,10007,9835,9740,9734]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 785,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [786,785,783,785,773]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1396,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 268561 triples/s; Runs: [1411,1388,1409,1387,1396]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [248,245,238,243,242]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12028,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 334928 triples/s; Runs: [12028,12300,11978,11920,12213]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 779,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 203 bytes; Runs: [779,776,786,765,786]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2843,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 384458 triples/s; Runs: [2836,2843,2909,2824,2914]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 268,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 257 bytes; Runs: [267,269,263,269,268]; Heap used: [53,56,55,56,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [100,103,103,103,100]"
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
          "id": "57cffee911cec936968add07d5510c2b0fb05fa4",
          "message": "Fix timeout of COUNT queries starting too early (#2040)\n\nThe timeout starting counting before the actual request was\nbeing sent, which for example caused things such as rate limits\nto be taken into account as well.",
          "timestamp": "2026-12-05T19:13:26+01:00",
          "tree_id": "dc8480e29abc740752ae3f2f6a7fb6c86c9871cd",
          "url": "https://github.com/comunica/comunica/commit/57cffee911cec936968add07d5510c2b0fb05fa4"
        },
        "date": 1796495385486,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9916,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 359497 triples/s; Runs: [9864,9891,10036,9916,9922]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 785,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [777,785,784,786,787]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1023,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 366482 triples/s; Runs: [1049,984,985,1042,1023]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 246,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 688 bytes; Runs: [244,246,247,246,243]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15204,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 264964 triples/s; Runs: [15118,15404,15168,15705,15204]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 799,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [800,841,798,798,799]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2729,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 400518 triples/s; Runs: [2781,2715,2679,2746,2729]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 268,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 257 bytes; Runs: [264,268,267,268,271]; Heap used: [53,53,53,53,56]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,100,103]"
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
          "id": "3c735bd9df94e8a4899a13042b391db2ee7c3a0e",
          "message": "Use the default engine config for the VoID mode of LargeRDFBench in CI (#2089)",
          "timestamp": "2026-12-05T20:04:37+01:00",
          "tree_id": "8d685ab820ddfb1d23853ba43b78e791480bfbf1",
          "url": "https://github.com/comunica/comunica/commit/3c735bd9df94e8a4899a13042b391db2ee7c3a0e"
        },
        "date": 1796499152039,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12041,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 296053 triples/s; Runs: [12067,11943,12041,11932,12064]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 787,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [789,742,789,740,787]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1001,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 374536 triples/s; Runs: [1010,1025,986,1001,976]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [240,245,243,242,243]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15041,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 267835 triples/s; Runs: [14806,14923,15126,15042,15041]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 789,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 205 bytes; Runs: [796,789,788,790,782]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2719,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 401991 triples/s; Runs: [2719,2678,2737,2685,2746]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 265,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 254 bytes; Runs: [264,265,267,265,266]; Heap used: [58,55,55,55,58]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [106,103,103,103,106]"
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
          "id": "152995c9c059161da241cd4d9da7186980129c67",
          "message": "Fix optional bind-source join not handling OPTIONAL over multiple sources (#2041)\n\nThis now mirrors our normal bind-source join actor more closely.",
          "timestamp": "2026-12-06T07:55:25+01:00",
          "tree_id": "6cbbf97469b604a439db9ff2cbf38a018aa0cc7b",
          "url": "https://github.com/comunica/comunica/commit/152995c9c059161da241cd4d9da7186980129c67"
        },
        "date": 1796542515384,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9905,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 359896 triples/s; Runs: [9905,9789,9918,9968,9690]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 783,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [785,781,783,785,764]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1321,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 283808 triples/s; Runs: [1276,1341,1321,1320,1325]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 244,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 682 bytes; Runs: [244,244,241,241,245]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15188,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 265243 triples/s; Runs: [15220,15188,15167,15085,15282]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 799,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [798,843,798,799,801]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2683,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 407385 triples/s; Runs: [2686,2641,2683,2653,2882]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 266,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 255 bytes; Runs: [268,265,269,266,263]; Heap used: [53,55,56,53,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,103,103,100,100]"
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
          "id": "b9788352e1d03f36675a3e13e636c453ed2e8c4a",
          "message": "Fix HTTP timeouts keeping process alive after responses are done (#2094)",
          "timestamp": "2026-12-06T11:08:04+01:00",
          "tree_id": "9a8b8d4ba9a274d0b97deca8cd5e44e5e793fb08",
          "url": "https://github.com/comunica/comunica/commit/b9788352e1d03f36675a3e13e636c453ed2e8c4a"
        },
        "date": 1796556839026,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9950,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 358269 triples/s; Runs: [10252,10110,9769,9851,9950]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 785,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [785,785,782,775,786]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1408,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 266272 triples/s; Runs: [1408,1412,1405,1408,1412]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 244,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 682 bytes; Runs: [240,244,238,244,248]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 11640,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 346092 triples/s; Runs: [11640,11776,11702,11619,11631]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 767,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 200 bytes; Runs: [763,773,767,778,763]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1738,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 628892 triples/s; Runs: [1738,1619,1714,1851,1842]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [266,268,267,267,266]; Heap used: [53,53,55,53,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,103,100,100]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "noreply@anthropic.com",
            "name": "Claude",
            "username": "claude"
          },
          "committer": {
            "email": "noreply@anthropic.com",
            "name": "Claude",
            "username": "claude"
          },
          "distinct": true,
          "id": "ea258e3220d17e2aaaa19d06479908ac99c5a6cd",
          "message": "Merge branch 'master' into next/minor\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01UeSuG7KMZqu8K8iVp6RZXs",
          "timestamp": "2026-12-06T13:13:21Z",
          "tree_id": "487947ebb8b1996941f4080f0ce82c60a0f94b93",
          "url": "https://github.com/comunica/comunica/commit/ea258e3220d17e2aaaa19d06479908ac99c5a6cd"
        },
        "date": 1796569030938,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9936,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 358773 triples/s; Runs: [9936,9973,9855,9902,9983]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 786,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [779,787,786,786,784]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1392,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 269333 triples/s; Runs: [1392,1404,1411,1380,1382]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [243,247,246,240,243]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 8882,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 453559 triples/s; Runs: [8788,8937,8882,8928,8758]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 799,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [799,796,856,822,794]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2091,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 522723 triples/s; Runs: [2055,2091,2088,2148,2150]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 266,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 255 bytes; Runs: [266,264,266,263,269]; Heap used: [56,55,53,58,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [103,103,100,106,100]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "noreply@anthropic.com",
            "name": "Claude",
            "username": "claude"
          },
          "committer": {
            "email": "noreply@anthropic.com",
            "name": "Claude",
            "username": "claude"
          },
          "distinct": true,
          "id": "2daef6739e19fe56b9a9290cf0d9ac50745aa2a0",
          "message": "Fix missing ArrayIterator import in QuerySourceSparql\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01UeSuG7KMZqu8K8iVp6RZXs",
          "timestamp": "2026-12-06T15:40:39Z",
          "tree_id": "4e2bb347da568ded313970710064c5996339df4d",
          "url": "https://github.com/comunica/comunica/commit/2daef6739e19fe56b9a9290cf0d9ac50745aa2a0"
        },
        "date": 1796572860064,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9796,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 363901 triples/s; Runs: [9694,9902,9733,9796,9808]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 780,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 229 bytes; Runs: [778,780,786,778,780]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1087,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 344904 triples/s; Runs: [1100,1080,1084,1087,1088]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 244,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 682 bytes; Runs: [244,243,244,245,235]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15096,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 266860 triples/s; Runs: [15096,14933,15217,15093,15212]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 796,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 207 bytes; Runs: [809,798,784,784,796]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2869,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 380974 triples/s; Runs: [2845,2869,2916,2869,2851]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 266,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 255 bytes; Runs: [270,266,264,263,268]; Heap used: [56,58,56,56,56]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [103,106,103,103,103]"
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
          "id": "be81488b86ede6c2759fbdc4a156396147561511",
          "message": "Retry rate-limited requests by default (#2034)\n\nThe http-retry actor would only work if explicitly enabled\nin the context. Now, it will also work when 429 or 503 responses\nare encountered, with or without Retry-After header.",
          "timestamp": "2026-12-06T20:05:02+01:00",
          "tree_id": "d5ff13dd4d0062b38118519c0cd828ac70e0194e",
          "url": "https://github.com/comunica/comunica/commit/be81488b86ede6c2759fbdc4a156396147561511"
        },
        "date": 1796585282889,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12908,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 276168 triples/s; Runs: [12703,12908,12945,12728,12954]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 783,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [786,783,781,786,782]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 985,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 380620 triples/s; Runs: [992,977,985,970,992]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 246,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 688 bytes; Runs: [246,247,244,249,246]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15262,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 263957 triples/s; Runs: [15262,15421,15464,15132,15088]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 792,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 206 bytes; Runs: [799,792,783,800,791]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2109,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 518262 triples/s; Runs: [2194,2109,2151,2095,2109]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [265,268,267,268,266]; Heap used: [53,56,53,53,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,103,100,100,100]"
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
          "id": "5df0af188cccff51fe615b643c210d00c7dd2c57",
          "message": "Keep track of BOUND variables in FLTERs, to enable hash-def joins (#2104)",
          "timestamp": "2026-12-07T17:21:54+01:00",
          "tree_id": "4893b2eab98bdad12597f05904a718a76a3f72aa",
          "url": "https://github.com/comunica/comunica/commit/5df0af188cccff51fe615b643c210d00c7dd2c57"
        },
        "date": 1796662138306,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12582,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 283323 triples/s; Runs: [12450,12658,12582,12598,12404]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 784,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [773,785,783,784,787]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1127,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 332663 triples/s; Runs: [1127,1114,1112,1171,1137]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 242,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 677 bytes; Runs: [241,242,242,236,242]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15082,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 267107 triples/s; Runs: [14906,15252,15082,15029,15221]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 798,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [800,798,800,796,786]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2710,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 403326 triples/s; Runs: [2710,2745,2693,2716,2677]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 268,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 257 bytes; Runs: [268,266,261,270,270]; Heap used: [56,53,53,53,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [103,100,100,100,100]"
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
          "id": "95c4dd5d7610b355d523f3a9c99bea8947761514",
          "message": "Improve join selectivity accuracy by counting per-source copies of a pattern once (#2106)",
          "timestamp": "2026-12-07T18:58:58+01:00",
          "tree_id": "d11dfb6e71c06220a3eeda48ffcf14aba99c7aa7",
          "url": "https://github.com/comunica/comunica/commit/95c4dd5d7610b355d523f3a9c99bea8947761514"
        },
        "date": 1796667441979,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12814,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 278194 triples/s; Runs: [12860,12814,12616,12760,12893]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 786,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [787,786,787,785,778]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1129,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 332074 triples/s; Runs: [1117,1127,1129,1137,1158]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 239,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 668 bytes; Runs: [237,239,245,239,238]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 10880,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 370268 triples/s; Runs: [10902,10676,10828,10901,10880]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 797,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 207 bytes; Runs: [781,811,797,781,858]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2248,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 486216 triples/s; Runs: [2292,2248,2248,2216,2248]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 268,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 257 bytes; Runs: [268,268,268,268,268]; Heap used: [53,53,53,53,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,100,100]"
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
          "id": "dc7284c0d65ef4a5d8024c63143eea7df1b9e1fa",
          "message": "Do not rate-limit hosts after a lost connection (#2114)",
          "timestamp": "2026-12-08T18:04:08+01:00",
          "tree_id": "34ba8b7ec81f678e10cc68374d246ef89a88e0ce",
          "url": "https://github.com/comunica/comunica/commit/dc7284c0d65ef4a5d8024c63143eea7df1b9e1fa"
        },
        "date": 1796750601304,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 8889,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 401032 triples/s; Runs: [8995,8839,8889,8926,8815]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 782,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [792,776,782,792,775]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1103,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 339901 triples/s; Runs: [1124,1086,1085,1130,1103]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 240,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 671 bytes; Runs: [241,240,236,238,248]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12430,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 324096 triples/s; Runs: [12170,12565,12430,12396,12485]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 811,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 211 bytes; Runs: [787,834,787,835,811]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1987,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 550083 triples/s; Runs: [1952,2058,1981,1987,2089]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 264,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 253 bytes; Runs: [264,267,264,263,265]; Heap used: [58,58,58,55,56]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 106,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 102 bytes; Runs: [106,106,106,103,103]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "35114273+jitsedesmet@users.noreply.github.com",
            "name": "Jitse De Smet",
            "username": "jitsedesmet"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ecb02c77d6af641a036bf31c8d6586bc72b2fbe3",
          "message": "Reuse SPARQL generator across serialize actions (#2111)",
          "timestamp": "2026-12-08T19:03:34+01:00",
          "tree_id": "3af5f1e8f49751804b1984a31a92f00194b4f7b7",
          "url": "https://github.com/comunica/comunica/commit/ecb02c77d6af641a036bf31c8d6586bc72b2fbe3"
        },
        "date": 1796754011391,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 10081,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 353613 triples/s; Runs: [10081,10141,10056,10101,9816]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 785,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [786,783,785,785,782]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1387,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 270304 triples/s; Runs: [1387,1388,1406,1357,1380]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 245,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 685 bytes; Runs: [247,235,245,245,238]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 9893,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 407208 triples/s; Runs: [9870,10205,10275,9884,9893]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 793,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 206 bytes; Runs: [793,797,791,793,800]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2973,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 367647 triples/s; Runs: [2973,2941,2973,2992,2904]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 266,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 255 bytes; Runs: [264,267,268,264,266]; Heap used: [56,53,56,55,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [103,100,103,103,100]"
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
          "id": "eee830a6d648949fbcf7ea3d51f4c1e969206560",
          "message": "Update asynciterator to 3.12.0 and asyncjoin to 2.1.0 (#2117)",
          "timestamp": "2026-12-09T08:08:39+01:00",
          "tree_id": "4ae38e0793b7b85fd9de6d7d68985ede2ee1f4b7",
          "url": "https://github.com/comunica/comunica/commit/eee830a6d648949fbcf7ea3d51f4c1e969206560"
        },
        "date": 1796801278045,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9089,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 392207 triples/s; Runs: [9089,9237,9150,9009,8842]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 776,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 228 bytes; Runs: [771,782,776,789,775]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1463,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 256262 triples/s; Runs: [1437,1466,1544,1463,1459]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 242,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 677 bytes; Runs: [237,242,242,243,243]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15634,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 257676 triples/s; Runs: [15657,15634,15583,15145,15827]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 800,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [785,840,800,784,847]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1588,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 688296 triples/s; Runs: [1557,1588,1588,1610,1646]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [264,267,267,267,271]; Heap used: [53,53,53,53,55]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,100,103]"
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
          "id": "1b530980728f11462d012e5e441c1cd514ee112f",
          "message": "Page results of SPARQL endpoints that silently limit their results (#2037)\n\nSome endpoints silently return at most a fixed number of results per\nquery, such as 10,000, which we now detect and page over using OFFSETs.\n\nRelated to #606",
          "timestamp": "2026-12-09T09:26:46+01:00",
          "tree_id": "cd1f9376af14bff6ddc5c938b6af08a9b6788e57",
          "url": "https://github.com/comunica/comunica/commit/1b530980728f11462d012e5e441c1cd514ee112f"
        },
        "date": 1796806031474,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12703,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 280624 triples/s; Runs: [12510,12646,12703,12744,12895]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 782,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [780,784,784,782,781]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1115,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 336243 triples/s; Runs: [1115,1141,1126,1105,1103]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 241,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 674 bytes; Runs: [237,242,244,239,241]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12197,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 330287 triples/s; Runs: [12197,12157,12043,12210,12399]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 790,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 206 bytes; Runs: [839,840,784,790,787]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2155,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 507199 triples/s; Runs: [2151,2192,2141,2155,2169]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [270,268,267,263,266]; Heap used: [58,56,55,55,55]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [106,103,103,103,103]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "35114273+jitsedesmet@users.noreply.github.com",
            "name": "Jitse De Smet",
            "username": "jitsedesmet"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "48c20812d4565c29b9ce63ab4c8870d41a96af20",
          "message": "Support distinct over more than 2^23 solutions using big-collections (#2062)",
          "timestamp": "2026-12-09T11:00:47+01:00",
          "tree_id": "549fe6a61755e186c90921c452efcaa536c31d74",
          "url": "https://github.com/comunica/comunica/commit/48c20812d4565c29b9ce63ab4c8870d41a96af20"
        },
        "date": 1796811610759,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 10341,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 344722 triples/s; Runs: [10405,10341,10259,10329,10349]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 785,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [784,785,780,785,785]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1374,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 272861 triples/s; Runs: [1374,1370,1383,1393,1374]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 241,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 674 bytes; Runs: [241,240,246,244,239]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 14659,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 274815 triples/s; Runs: [14659,14691,14658,14573,14803]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 818,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 213 bytes; Runs: [836,818,837,801,804]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2296,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 476051 triples/s; Runs: [2296,2398,2331,2242,2295]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 270,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 259 bytes; Runs: [265,271,270,269,270]; Heap used: [53,53,56,56,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,103,103,100]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "35114273+jitsedesmet@users.noreply.github.com",
            "name": "Jitse De Smet",
            "username": "jitsedesmet"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f0d37c8356a1d1d9d39eedc1a9fc01fca8949dff",
          "message": "Make compact binding strings unambiguous (#2122)\n\nbindingsToCompactString concatenated term strings without separators\nwhich could cause clashes.",
          "timestamp": "2026-12-11T09:30:21+01:00",
          "tree_id": "1530e7e370ba2ec00768da7906300483c137b994",
          "url": "https://github.com/comunica/comunica/commit/f0d37c8356a1d1d9d39eedc1a9fc01fca8949dff"
        },
        "date": 1796978688168,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 8094,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 440422 triples/s; Runs: [8238,8331,8001,8072,8094]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 772,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 227 bytes; Runs: [772,773,771,766,773]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1426,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 262911 triples/s; Runs: [1402,1426,1449,1453,1422]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 242,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 677 bytes; Runs: [239,248,246,242,239]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15304,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 263233 triples/s; Runs: [15238,15219,15465,15341,15304]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 796,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 207 bytes; Runs: [799,796,791,801,781]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2268,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 481929 triples/s; Runs: [2249,2268,2364,2316,2202]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 268,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 257 bytes; Runs: [262,269,268,268,261]; Heap used: [53,53,53,53,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,100,100]"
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
          "distinct": false,
          "id": "6ec6833e9d719304b525b90e838f9629545e9fdf",
          "message": "Fix SELECT DISTINCT over a triple pattern ignoring parts of some patterns (#2157)\n\nThis caused problems with repeated variables, GRAPH,\nunionDefaultGraph, and nested patterns.",
          "timestamp": "2026-12-23T20:39:09+01:00",
          "tree_id": "c0e93693fc633f3e755f5e7221eaea8fbde72b7a",
          "url": "https://github.com/comunica/comunica/commit/6ec6833e9d719304b525b90e838f9629545e9fdf"
        },
        "date": 1798057881603,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9193,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 387770 triples/s; Runs: [9193,9157,9345,9210,9019]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 786,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [796,798,784,786,781]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1392,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 269333 triples/s; Runs: [1392,1400,1401,1379,1389]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 244,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 682 bytes; Runs: [244,249,243,244,247]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 11595,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 347435 triples/s; Runs: [11595,11653,11450,11346,11603]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 782,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 204 bytes; Runs: [786,782,782,784,782]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 4323,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 459941 triples/s; Runs: [4336,4309,4323,4341,4317]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 467,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 246 bytes; Runs: [475,467,468,466,463]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2090,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 522973 triples/s; Runs: [2090,2240,2065,2039,2230]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 269,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 258 bytes; Runs: [269,269,270,272,268]; Heap used: [54,59,54,54,59]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,106,100,100,106]"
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
          "id": "1e99bc0ddad023109970094034e1fc011a56c46a",
          "message": "Count the cost of sub-queries in the optional bind join (#2164)\n\nThis adds the same `subQueryCost` option as we already have for inner multi-bind.",
          "timestamp": "2026-12-24T03:59:00+01:00",
          "tree_id": "5a3ac35ebb62a648620e776e746bda9e8b74676b",
          "url": "https://github.com/comunica/comunica/commit/1e99bc0ddad023109970094034e1fc011a56c46a"
        },
        "date": 1798082268695,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12458,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 286143 triples/s; Runs: [12553,12381,12699,12458,12445]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 785,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [785,788,795,780,781]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1012,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 370465 triples/s; Runs: [997,1024,1012,1019,997]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 247,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 691 bytes; Runs: [239,252,249,247,241]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15582,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 258536 triples/s; Runs: [15775,15560,15309,15582,15618]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 805,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 210 bytes; Runs: [805,844,805,801,842]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 4823,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 412259 triples/s; Runs: [4823,4810,4918,4830,4799]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 466,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 246 bytes; Runs: [466,467,468,465,465]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1988,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 549806 triples/s; Runs: [1988,2023,1990,1973,1959]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 272,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 261 bytes; Runs: [271,271,272,273,273]; Heap used: [54,54,54,54,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,100,100]"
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
          "id": "5b0ec947841552fca459514911c0c955021778c3",
          "message": "Aggregate bindings without a promise per solution (#2158)\n\nThe group actor started asynchronous work for every solution of its input\nwithout waiting for it, so the promises of all solutions piled up in memory.\n\nAggregates over a variable or term are now evaluated synchronously, and at\nmost 256 solutions are aggregated concurrently otherwise.",
          "timestamp": "2026-12-24T04:26:42+01:00",
          "tree_id": "a2b223b5d69daabf651dc1c87cadac113a3eb0d4",
          "url": "https://github.com/comunica/comunica/commit/5b0ec947841552fca459514911c0c955021778c3"
        },
        "date": 1798083820279,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 8895,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 400761 triples/s; Runs: [8895,8953,8917,8797,8700]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 796,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 234 bytes; Runs: [796,781,780,796,797]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1381,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 271478 triples/s; Runs: [1377,1380,1383,1386,1381]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 244,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 682 bytes; Runs: [248,242,252,244,242]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 13619,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 295801 triples/s; Runs: [13569,13635,13915,13619,13463]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 806,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 210 bytes; Runs: [804,818,817,800,806]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 5082,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 391248 triples/s; Runs: [5026,5062,5139,5122,5082]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 466,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 246 bytes; Runs: [460,467,466,464,467]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2667,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 409829 triples/s; Runs: [2855,2615,2667,2613,2702]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 269,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 258 bytes; Runs: [267,268,272,269,270]; Heap used: [54,60,54,60,57]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [100,106,100,106,103]"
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
          "id": "60f2bb25a53319b766a2936f8baf1924513be898",
          "message": "Evaluate filter expressions without promises when possible (#2005)\n\nThe filter actor awaited evaluateAsEBV for every binding, in an async\ntransform. Most filter expressions only use term functions (comparisons,\narithmetic, string and type functions) and the logical operators, which\nneed no I/O, so the promises and microtask hops per binding were pure\noverhead.",
          "timestamp": "2026-12-24T05:17:29+01:00",
          "tree_id": "7afda235a0173914dbe737c9e46ce749111fdd7e",
          "url": "https://github.com/comunica/comunica/commit/60f2bb25a53319b766a2936f8baf1924513be898"
        },
        "date": 1798087244645,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9014,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 395471 triples/s; Runs: [8891,9037,8953,9014,9032]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 790,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 232 bytes; Runs: [790,797,799,785,774]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1086,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 345222 triples/s; Runs: [1086,1074,1099,1086,1103]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 247,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 691 bytes; Runs: [253,245,245,247,247]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15099,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 266807 triples/s; Runs: [15099,15069,14825,15424,15371]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 795,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 207 bytes; Runs: [795,795,803,789,794]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 4961,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 400791 triples/s; Runs: [5064,4937,4904,5027,4961]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 468,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 247 bytes; Runs: [467,471,468,466,470]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2044,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 534743 triples/s; Runs: [2044,2070,2093,1984,1996]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 271,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 260 bytes; Runs: [271,272,270,270,272]; Heap used: [54,54,54,54,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,100,100]"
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
          "id": "ed55166d1ffc74b2af4d2e2c395900068aa57226",
          "message": "Fix joins of negated property sets when var equals internal var ?b (#2167)",
          "timestamp": "2026-12-24T05:45:18+01:00",
          "tree_id": "9eca054c04c11db5c38e8293bb6a1f3ea5ca70ea",
          "url": "https://github.com/comunica/comunica/commit/ed55166d1ffc74b2af4d2e2c395900068aa57226"
        },
        "date": 1798088442283,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12291,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 290031 triples/s; Runs: [12291,12299,12276,12261,12323]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 787,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [771,787,788,789,770]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1378,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 272069 triples/s; Runs: [1367,1373,1378,1392,1401]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 247,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 691 bytes; Runs: [247,246,247,242,248]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 10618,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 379404 triples/s; Runs: [10537,10685,10700,10618,10602]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 862,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 224 bytes; Runs: [815,870,862,876,839]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 6052,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 328540 triples/s; Runs: [6053,6052,6044,6036,6125]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 465,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 245 bytes; Runs: [463,465,465,469,467]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2101,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 520235 triples/s; Runs: [2149,2151,2065,2058,2101]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 272,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 261 bytes; Runs: [269,275,270,274,272]; Heap used: [57,54,60,54,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [103,100,106,100,100]"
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
          "id": "4bab32ebb87d30281e26a80457ed34ffa182ca23",
          "message": "Initialize aggregators once per query instead of once per group (#2162)\n\nEvery group mediated and compiled its own aggregators,\nwhich was expensive for queries with many groups.",
          "timestamp": "2026-12-24T07:08:00+01:00",
          "tree_id": "dfae800a225e0061560ca1db10de760e073870f8",
          "url": "https://github.com/comunica/comunica/commit/4bab32ebb87d30281e26a80457ed34ffa182ca23"
        },
        "date": 1798093358197,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 11925,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 298933 triples/s; Runs: [11953,12061,11821,11925,11886]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 793,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 233 bytes; Runs: [793,797,749,795,746]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 846,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 443157 triples/s; Runs: [827,846,848,868,840]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [249,239,241,248,243]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 14882,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 270697 triples/s; Runs: [14991,14763,14882,14987,14841]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 807,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 210 bytes; Runs: [824,807,791,794,847]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 6278,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 316713 triples/s; Runs: [6193,6282,6330,6244,6278]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 467,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 246 bytes; Runs: [468,464,462,468,467]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1920,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 569278 triples/s; Runs: [1895,1920,1951,1898,1928]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 273,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 262 bytes; Runs: [273,272,273,274,274]; Heap used: [54,54,54,54,57]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,100,103]"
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
          "id": "3a409a0b9c802eeb618f788496a1e356a55ce83b",
          "message": "Fix the WHERE clause not being executed before DELETE/INSERT (#2046)",
          "timestamp": "2026-12-24T08:06:22+01:00",
          "tree_id": "2c8c396f656fa4dc86e9de247cd64607be130c30",
          "url": "https://github.com/comunica/comunica/commit/3a409a0b9c802eeb618f788496a1e356a55ce83b"
        },
        "date": 1798096866951,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12488,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 285456 triples/s; Runs: [12140,12391,12637,12488,12597]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 790,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 232 bytes; Runs: [790,789,790,794,789]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 997,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 376039 triples/s; Runs: [1012,997,992,1022,989]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 246,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 688 bytes; Runs: [250,248,245,246,241]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15020,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 268210 triples/s; Runs: [14891,15020,15166,14918,15060]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 803,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 209 bytes; Runs: [803,787,803,804,804]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 3871,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 513646 triples/s; Runs: [3871,3911,3866,3884,3862]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 466,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 246 bytes; Runs: [465,468,467,463,466]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2670,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 409369 triples/s; Runs: [2692,2670,2639,2699,2624]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 271,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 260 bytes; Runs: [274,270,271,273,270]; Heap used: [54,54,54,54,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,100,100]"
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
          "id": "f759cb6c85204de533d09892568de775f249b871",
          "message": "Decorrelate EXISTS filters into semi-joins and anti-joins (#2159)\n\nWhen the EXISTS pattern is simple enough and the estimate says it is cheaper,\nwe evaluate it once and join it with the filtered bindings (an inner join for EXISTS,\na MINUS for NOT EXISTS) instead of evaluating it again for every binding.",
          "timestamp": "2026-12-24T08:27:27+01:00",
          "tree_id": "029bcf948f95aae388ec1bc12b6a10d11f76a49c",
          "url": "https://github.com/comunica/comunica/commit/f759cb6c85204de533d09892568de775f249b871"
        },
        "date": 1798098235153,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12580,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 283368 triples/s; Runs: [12580,12950,12386,12507,12677]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 788,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 232 bytes; Runs: [788,788,774,792,791]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1380,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 271675 triples/s; Runs: [1368,1380,1345,1410,1380]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 247,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 691 bytes; Runs: [243,242,247,248,253]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 11990,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 335989 triples/s; Runs: [11750,11990,11982,12089,12089]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 780,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 203 bytes; Runs: [789,780,778,781,771]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 4858,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 409288 triples/s; Runs: [4858,4803,5195,4854,5010]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 464,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 245 bytes; Runs: [472,464,463,463,473]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2059,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 530847 triples/s; Runs: [2060,2058,2007,2059,2063]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 272,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 261 bytes; Runs: [272,272,274,273,271]; Heap used: [54,54,60,54,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,106,100,100]"
          }
        ]
      },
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
          "id": "093b62898e2ec0b72ff066f7f59d1adad19515ec",
          "message": "Merge branch 'master' into next/minor",
          "timestamp": "2026-12-24T16:43:22+01:00",
          "tree_id": "d5e82ef5f2b001e5b181317a40988cbc36ad3b1a",
          "url": "https://github.com/comunica/comunica/commit/093b62898e2ec0b72ff066f7f59d1adad19515ec"
        },
        "date": 1798130809702,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 11946,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 298407 triples/s; Runs: [11946,11976,11912,11993,11916]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 791,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 233 bytes; Runs: [795,793,749,791,752]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1451,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 258381 triples/s; Runs: [1433,1465,1460,1418,1451]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 246,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 688 bytes; Runs: [251,246,243,246,253]; Heap used: [74,74,74,74,72]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,62]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15715,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 256348 triples/s; Runs: [15702,15772,15676,15722,15715]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 800,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [797,808,810,800,796]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 3654,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 544150 triples/s; Runs: [3653,3642,3709,3654,3673]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 467,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 246 bytes; Runs: [472,466,469,464,467]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2123,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 514844 triples/s; Runs: [2132,2025,2100,2136,2123]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 272,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 261 bytes; Runs: [271,273,272,269,272]; Heap used: [54,54,54,54,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,100,100]"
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
          "id": "688dfbece0bd17b2da206c8d8d1c0c0c27a30fc6",
          "message": "Allow RDF/JS sources to indicate whether their counts are exact (#2136)\n\nSources can now implement countQuadsCardinality,\nwhich allows them to flag their cardinality as exact or estimate.\nThe countQuads method is assumed to always be exact.",
          "timestamp": "2026-12-25T16:51:45+01:00",
          "tree_id": "50b2d45e08d184f3d83aa5b12a1a29ea1def591f",
          "url": "https://github.com/comunica/comunica/commit/688dfbece0bd17b2da206c8d8d1c0c0c27a30fc6"
        },
        "date": 1798215032158,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9646,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 369560 triples/s; Runs: [9638,9629,9646,9860,9691]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 790,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 232 bytes; Runs: [790,782,790,791,787]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1426,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 262911 triples/s; Runs: [1402,1376,1432,1426,1447]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 248,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 694 bytes; Runs: [243,248,250,247,251]; Heap used: [74,74,72,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,62,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15431,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 261066 triples/s; Runs: [15279,15468,15075,15449,15431]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 839,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 218 bytes; Runs: [840,839,811,843,798]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 4809,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 413459 triples/s; Runs: [4731,4769,4809,5151,4851]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 470,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 248 bytes; Runs: [471,463,470,466,470]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2104,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 519493 triples/s; Runs: [2128,2123,2077,2104,2084]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 272,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 261 bytes; Runs: [272,266,273,271,273]; Heap used: [54,54,54,54,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,100,100]"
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
          "id": "6d4d0c2a573f0ead858739e14d3cf4af69abc34b",
          "message": "Apply filters over joins inside index nested-loop joins (#2007)\n\nThis allows some filters to be applied before they propagate up in the join tree.",
          "timestamp": "2026-12-26T11:47:06+01:00",
          "tree_id": "9389b415ec0c48e3724e90d64fb3958e21be8be2",
          "url": "https://github.com/comunica/comunica/commit/6d4d0c2a573f0ead858739e14d3cf4af69abc34b"
        },
        "date": 1798283481831,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12017,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 296644 triples/s; Runs: [12030,12017,11962,11947,12161]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 793,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 233 bytes; Runs: [796,793,794,788,793]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1366,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 274459 triples/s; Runs: [1348,1366,1365,1427,1412]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 696 bytes; Runs: [246,253,247,250,249]; Heap used: [74,74,72,72,72]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 62,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 173 bytes; Runs: [64,64,62,62,62]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 14215,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 283399 triples/s; Runs: [14412,14215,14451,14189,14040]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 808,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 210 bytes; Runs: [808,844,815,805,806]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 3717,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 534927 triples/s; Runs: [3699,3717,3713,3733,3779]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 468,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 247 bytes; Runs: [470,467,468,465,469]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2813,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 388558 triples/s; Runs: [2832,2828,2809,2813,2792]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 271,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 260 bytes; Runs: [271,266,267,274,272]; Heap used: [54,54,54,54,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,100,100]"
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
          "id": "2389693dc543802919bf54601468a383ab55975f",
          "message": "Bind across sources only if the bound operation has many more results (#2171)",
          "timestamp": "2026-12-26T14:50:48+01:00",
          "tree_id": "04f8a692b04e4711d60e02b0f70eb10745d0dae3",
          "url": "https://github.com/comunica/comunica/commit/2389693dc543802919bf54601468a383ab55975f"
        },
        "date": 1798293933417,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9687,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 367996 triples/s; Runs: [9738,9687,9790,9620,9661]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 786,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [786,788,782,788,786]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1077,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 348107 triples/s; Runs: [1077,1077,1087,1061,1093]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 247,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 691 bytes; Runs: [247,247,247,248,248]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 14340,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 280928 triples/s; Runs: [14541,14238,14340,14128,14389]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 805,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 210 bytes; Runs: [794,805,808,863,799]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 4475,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 444318 triples/s; Runs: [4453,4475,4455,4542,4558]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 466,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 246 bytes; Runs: [462,466,472,462,470]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2305,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 474193 triples/s; Runs: [2305,2299,2262,2341,2336]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 272,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 261 bytes; Runs: [273,272,274,271,270]; Heap used: [54,54,54,54,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,100,100]"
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
          "id": "8c5dd0f2cbec799bca0a62d586370a36874b0cb1",
          "message": "Ignore failing SPARQL endpoints in lenient mode (#2178)",
          "timestamp": "2026-12-26T15:11:04+01:00",
          "tree_id": "db4e21c728b0a3cafd7383ce03f4584e3915ab29",
          "url": "https://github.com/comunica/comunica/commit/8c5dd0f2cbec799bca0a62d586370a36874b0cb1"
        },
        "date": 1798295103165,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9531,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 374019 triples/s; Runs: [9418,9557,9531,9574,9371]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 796,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 234 bytes; Runs: [796,778,772,796,801]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 790,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 474571 triples/s; Runs: [789,790,797,799,783]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 250,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 699 bytes; Runs: [250,244,250,249,254]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12254,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 328751 triples/s; Runs: [12125,12300,12161,12257,12254]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 791,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 206 bytes; Runs: [837,788,791,792,789]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 4879,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 407527 triples/s; Runs: [4900,4879,4904,4841,4861]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 465,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 245 bytes; Runs: [467,463,464,465,467]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1513,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 722415 triples/s; Runs: [1523,1513,1551,1440,1485]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 273,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 262 bytes; Runs: [273,268,273,267,273]; Heap used: [57,54,54,54,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [103,100,100,100,100]"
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
          "id": "65f9771cc38d21df31842c5512414559a6a95c5c",
          "message": "Fix max-len lint error in KeyedChunkedIterator (#2180)",
          "timestamp": "2026-12-26T20:48:38+01:00",
          "tree_id": "a61138aefcf973917e7a8b9decd568459de95c4c",
          "url": "https://github.com/comunica/comunica/commit/65f9771cc38d21df31842c5512414559a6a95c5c"
        },
        "date": 1798315474169,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9665,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 368833 triples/s; Runs: [9548,9697,9665,9666,9611]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 790,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 232 bytes; Runs: [790,790,790,788,790]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1022,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 366841 triples/s; Runs: [1016,1037,1022,1019,1030]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 696 bytes; Runs: [249,249,249,247,245]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12315,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 327122 triples/s; Runs: [12487,12277,12165,12374,12315]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 814,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 212 bytes; Runs: [832,814,790,843,788]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 5371,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 370196 triples/s; Runs: [5362,5323,5719,5371,5765]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 463,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 244 bytes; Runs: [464,463,461,468,463]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2288,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 477716 triples/s; Runs: [2303,2255,2273,2288,2328]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 271,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 260 bytes; Runs: [271,271,273,271,267]; Heap used: [54,54,57,54,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,103,100,100]"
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
          "id": "d627c34d1d710b2b9f17e6ebf0dffcd094e6d7a0",
          "message": "Support batched bindings lookups in index nested-loop joins (#2181)\n\nThis is mainly useful for remote sources that support index NLJs,\nsuch as HDT documents over range requests.",
          "timestamp": "2026-12-27T08:43:03+01:00",
          "tree_id": "9c5665f3b7dae4b9efae953f4f588df1838300af",
          "url": "https://github.com/comunica/comunica/commit/d627c34d1d710b2b9f17e6ebf0dffcd094e6d7a0"
        },
        "date": 1798358297324,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9020,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 395208 triples/s; Runs: [8476,8987,9020,9039,9091]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 797,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 234 bytes; Runs: [797,799,782,798,783]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1433,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 261627 triples/s; Runs: [1433,1411,1495,1414,1437]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 247,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 691 bytes; Runs: [245,247,252,251,245]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 10122,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 397996 triples/s; Runs: [10593,10405,9845,10006,10122]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 803,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 209 bytes; Runs: [803,805,797,803,803]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 6084,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 326812 triples/s; Runs: [6043,6099,6049,6084,6089]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 466,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 246 bytes; Runs: [467,466,464,467,465]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1664,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 656859 triples/s; Runs: [1621,1664,1641,1665,1664]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 272,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 261 bytes; Runs: [273,269,271,274,272]; Heap used: [54,57,54,54,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,103,100,100,100]"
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
          "id": "f479fc55035037300f390d1fa8b5c0740e3920fc",
          "message": "Allow bind joins into BIND operations that do not conflict (#2179)",
          "timestamp": "2026-12-27T11:53:58+01:00",
          "tree_id": "918c59bd590f0d2416b427bd4dbdea483ec39b23",
          "url": "https://github.com/comunica/comunica/commit/f479fc55035037300f390d1fa8b5c0740e3920fc"
        },
        "date": 1798370185349,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9978,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 357263 triples/s; Runs: [10095,9978,10091,9919,9853]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 789,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 232 bytes; Runs: [789,789,790,792,784]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1081,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 346819 triples/s; Runs: [1053,1081,1105,1089,1064]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 245,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 685 bytes; Runs: [254,244,248,243,245]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 9873,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 408033 triples/s; Runs: [9873,9851,9791,10081,10314]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 803,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 209 bytes; Runs: [805,796,803,803,801]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 6429,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 309274 triples/s; Runs: [6415,6424,6429,6444,6515]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 470,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 248 bytes; Runs: [471,466,471,464,470]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2002,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 545961 triples/s; Runs: [2040,2061,1998,1971,2002]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 272,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 261 bytes; Runs: [271,272,274,271,272]; Heap used: [54,54,54,54,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,100,100]"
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
          "id": "99c58f6ffe2c9a07fc8f0db7ee1cf1682a0fa575",
          "message": "Enable joins over dictionary-encoded terms (#2182)\n\nFor sources such as HDT in which dictionary requires disk access,\nit is often cheaper to work with dict-encoded terms.\nIn many cases (such as joins), operations are possible without decoding\nthese terms.\nThis is especially beneficial for remote HDT files, where dictionary\naccess requires HTTP requests.",
          "timestamp": "2026-12-28T14:38:22+01:00",
          "tree_id": "26cde531d204cbe70e46e6fb9281280926df58c8",
          "url": "https://github.com/comunica/comunica/commit/99c58f6ffe2c9a07fc8f0db7ee1cf1682a0fa575"
        },
        "date": 1798466094805,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12214,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 291860 triples/s; Runs: [12417,12143,12214,11997,12452]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 776,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 228 bytes; Runs: [787,776,786,758,771]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1139,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 329158 triples/s; Runs: [1162,1139,1139,1108,1114]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [237,245,247,242,243]; Heap used: [74,74,74,75,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15620,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 257907 triples/s; Runs: [15620,15615,15704,15608,15903]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 792,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 206 bytes; Runs: [791,788,802,792,802]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 5090,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 390633 triples/s; Runs: [5090,5026,5139,5100,5021]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 466,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 246 bytes; Runs: [466,465,467,467,466]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2111,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 517771 triples/s; Runs: [2077,2164,2111,2144,2077]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 271,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 260 bytes; Runs: [272,271,274,268,271]; Heap used: [54,54,54,54,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,100,100]"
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
          "id": "04b601dffd5f0925a4c841cea46d60a72a81fb20",
          "message": "Add HDT query engine for querying remote and local HDT files (#2190)\n\nThis moves the HDT actor and engine from comunica-feature-hdt into this\nrepository, and replaces the native hdt package with hdt-js, which is\nsignificantly faster than hdt-node, and works across operating systems,\nand also in browser environments.",
          "timestamp": "2026-12-28T19:48:57+01:00",
          "tree_id": "91dfed68a602ef4b0ad6cf8414d7b9a9f11d8348",
          "url": "https://github.com/comunica/comunica/commit/04b601dffd5f0925a4c841cea46d60a72a81fb20"
        },
        "date": 1798484994396,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9846,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 362053 triples/s; Runs: [9805,9937,9903,9846,9837]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 790,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 232 bytes; Runs: [777,789,792,790,791]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 816,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 459450 triples/s; Runs: [846,816,816,816,841]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [241,242,245,247,243]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 10375,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 388290 triples/s; Runs: [10462,10375,10416,10320,10353]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 851,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 222 bytes; Runs: [825,811,863,861,851]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 4653,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 427321 triples/s; Runs: [4625,4653,4653,4586,4717]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 470,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 248 bytes; Runs: [473,464,466,470,470]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2184,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 500464 triples/s; Runs: [2223,2190,2164,2184,2140]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 272,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 261 bytes; Runs: [267,273,272,266,272]; Heap used: [54,54,54,54,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,100,100]"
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
          "id": "0da8a1ba91cd9fab5603f4cb5e8169ee9be5e151",
          "message": "Merge pull request #2192 from comunica/claude/merge-master-v5.6.2-17985415024108\n\nMerge master (v5.6.2) into next/minor",
          "timestamp": "2026-12-29T12:38:09+01:00",
          "tree_id": "cbdb9aca0c2d7853b42626a577eba0a5ff8108b0",
          "url": "https://github.com/comunica/comunica/commit/0da8a1ba91cd9fab5603f4cb5e8169ee9be5e151"
        },
        "date": 1798545610584,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12525,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 284613 triples/s; Runs: [12525,12714,12477,12602,12330]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 783,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [788,783,777,779,790]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1403,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 267221 triples/s; Runs: [1413,1385,1418,1403,1385]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 247,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 691 bytes; Runs: [247,248,246,249,246]; Heap used: [74,75,74,72,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,62,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 9996,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 403013 triples/s; Runs: [9788,10045,9785,9996,10061]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 803,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 209 bytes; Runs: [859,797,803,803,797]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 3708,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 536225 triples/s; Runs: [3609,3708,3773,3710,3566]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 466,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 246 bytes; Runs: [464,469,466,464,468]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2724,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 401253 triples/s; Runs: [2853,2705,2722,2724,2793]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 271,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 260 bytes; Runs: [271,273,271,269,272]; Heap used: [54,54,54,54,55]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,100,100]"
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
          "id": "361e8e70b2f17afc9705a9b138c050cc57fc7805",
          "message": "Compile the HDT engine to a bun executable (#2191)",
          "timestamp": "2026-12-29T13:18:37+01:00",
          "tree_id": "4a5c87aa06d4dc3c49bf788ac7ed51c5e2e1e1fd",
          "url": "https://github.com/comunica/comunica/commit/361e8e70b2f17afc9705a9b138c050cc57fc7805"
        },
        "date": 1798548231923,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12456,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 286189 triples/s; Runs: [12316,12462,12452,12477,12456]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 788,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 232 bytes; Runs: [769,789,774,810,788]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1196,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 313471 triples/s; Runs: [1207,1249,1192,1191,1196]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 247,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 691 bytes; Runs: [247,244,248,247,248]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15199,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 265051 triples/s; Runs: [15199,14992,15329,15468,15015]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 794,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 207 bytes; Runs: [805,789,789,794,803]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 3988,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 498576 triples/s; Runs: [4011,3988,3962,3954,4005]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 467,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 246 bytes; Runs: [468,466,451,467,467]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2014,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 542708 triples/s; Runs: [2009,2095,2042,2009,2014]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 271,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 260 bytes; Runs: [269,271,272,273,267]; Heap used: [54,54,57,54,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,103,100,100]"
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
          "id": "f458bc87597f7fff5bd506edcac5ed916c217047",
          "message": "Update rdf-stores to count distinct objects in file sources again (#2204)",
          "timestamp": "2026-12-30T14:08:00+01:00",
          "tree_id": "0ddde5a5b754d61782fd3331694afd6d16ad437b",
          "url": "https://github.com/comunica/comunica/commit/f458bc87597f7fff5bd506edcac5ed916c217047"
        },
        "date": 1798637411722,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 10008,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 356192 triples/s; Runs: [10056,10008,10042,9939,9944]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 788,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 232 bytes; Runs: [790,773,788,788,783]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1441,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 260174 triples/s; Runs: [1450,1440,1414,1441,1572]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 696 bytes; Runs: [249,251,249,247,248]; Heap used: [74,75,74,74,75]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 11618,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 346748 triples/s; Runs: [11417,11732,11618,11754,11347]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 781,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 203 bytes; Runs: [783,781,770,782,771]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 6216,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 319872 triples/s; Runs: [6122,6285,6132,6306,6216]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 468,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 247 bytes; Runs: [466,468,468,468,463]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2098,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 520979 triples/s; Runs: [2057,2116,2126,2098,2072]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 273,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 262 bytes; Runs: [273,271,273,273,271]; Heap used: [57,54,54,54,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [103,100,100,100,100]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "35114273+jitsedesmet@users.noreply.github.com",
            "name": "Jitse De Smet",
            "username": "jitsedesmet"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c38f82fb09d9350e005968891b20aef867961fce",
          "message": "Fix bindings not being materialized in FILTERs over variables and functions (#2200)",
          "timestamp": "2026-12-30T14:43:48+01:00",
          "tree_id": "7d2c04a882316d8d1fbf5b4ffbbe2ea49eac6089",
          "url": "https://github.com/comunica/comunica/commit/c38f82fb09d9350e005968891b20aef867961fce"
        },
        "date": 1798639524519,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 10002,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 356406 triples/s; Runs: [9940,10231,9966,10002,10037]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 786,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [792,795,776,786,780]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1103,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 339901 triples/s; Runs: [1122,1096,1146,1100,1103]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 696 bytes; Runs: [246,249,249,253,242]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15409,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 261439 triples/s; Runs: [15409,15256,15413,15509,15206]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 802,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 209 bytes; Runs: [804,799,803,788,802]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 5151,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 386007 triples/s; Runs: [5027,5025,5151,5242,5252]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 468,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 247 bytes; Runs: [469,463,468,467,469]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1618,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 675534 triples/s; Runs: [1588,1618,1670,1736,1535]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 273,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 262 bytes; Runs: [274,268,274,273,272]; Heap used: [57,57,54,54,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [103,103,100,100,100]"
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
          "id": "a9067062aa8f7f80d97e0f30bff224d1b7835efb",
          "message": "Fix index nested-loop joins ending before they are read (#2201)",
          "timestamp": "2026-12-30T15:16:29+01:00",
          "tree_id": "7ac6c3bbb446676479c08036e355e619ee69bdb8",
          "url": "https://github.com/comunica/comunica/commit/a9067062aa8f7f80d97e0f30bff224d1b7835efb"
        },
        "date": 1798641505189,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 7952,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 448286 triples/s; Runs: [8049,8402,7952,7828,7852]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 783,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [778,793,784,773,783]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 935,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 400974 triples/s; Runs: [935,952,923,945,912]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 242,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 677 bytes; Runs: [246,240,242,245,242]; Heap used: [74,74,75,75,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 9487,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 424635 triples/s; Runs: [9322,9487,9577,9408,9517]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 802,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 209 bytes; Runs: [802,799,796,827,859]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 6155,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 323042 triples/s; Runs: [6153,6155,6224,6111,6247]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 464,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 245 bytes; Runs: [459,464,465,464,463]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2441,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 447773 triples/s; Runs: [2441,2452,2424,2449,2437]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 271,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 260 bytes; Runs: [270,272,268,271,274]; Heap used: [54,54,57,54,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,103,100,100]"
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
          "id": "3e255ccf4fe2d8646b1e066dfa2c0e1933c9c73a",
          "message": "Update hdt-js to 0.2.0 (#2207)",
          "timestamp": "2026-12-31T10:40:44+01:00",
          "tree_id": "9a62ad24187ae1a20ad418510efff1145bd6ef3f",
          "url": "https://github.com/comunica/comunica/commit/3e255ccf4fe2d8646b1e066dfa2c0e1933c9c73a"
        },
        "date": 1798710948541,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9960,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 357909 triples/s; Runs: [9955,9920,10033,9960,10032]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 789,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 232 bytes; Runs: [788,790,789,790,789]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1413,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 265330 triples/s; Runs: [1426,1413,1433,1396,1413]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 247,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 691 bytes; Runs: [247,242,250,248,245]; Heap used: [72,74,72,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [62,64,62,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 11159,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 361010 triples/s; Runs: [11456,11399,11111,11159,11018]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 773,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 201 bytes; Runs: [773,771,775,783,762]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 3916,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 507743 triples/s; Runs: [3916,3954,3853,4068,3893]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 468,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 247 bytes; Runs: [475,467,467,468,469]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2883,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 379124 triples/s; Runs: [2883,2896,2871,2831,2906]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 273,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 262 bytes; Runs: [273,272,268,273,273]; Heap used: [57,54,57,57,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [103,100,103,103,100]"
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
          "id": "7a8e80507ced4e04a3ad4119b704c211c4250909",
          "message": "Merge pull request #2209 from comunica/claude/project-thread-ps62tu",
          "timestamp": "2026-12-31T12:14:39+01:00",
          "tree_id": "5701d1ef3e96eb34a604085888512cbb9c25d671",
          "url": "https://github.com/comunica/comunica/commit/7a8e80507ced4e04a3ad4119b704c211c4250909"
        },
        "date": 1798716749126,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 11654,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 305884 triples/s; Runs: [11541,11654,11525,11723,11709]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 751,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 221 bytes; Runs: [753,751,746,750,752]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1420,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 264022 triples/s; Runs: [1451,1394,1417,1437,1420]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 247,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 691 bytes; Runs: [255,246,247,242,248]; Heap used: [74,75,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15677,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 256970 triples/s; Runs: [15677,15905,15471,15861,15554]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 802,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 209 bytes; Runs: [802,805,800,822,800]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 5820,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 341636 triples/s; Runs: [5930,5947,5770,5680,5820]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 464,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 245 bytes; Runs: [463,461,466,464,465]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1455,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 751212 triples/s; Runs: [1447,1462,1455,1436,1483]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 272,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 261 bytes; Runs: [269,272,273,275,259]; Heap used: [57,57,54,57,55]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [103,103,100,103,100]"
          }
        ]
      }
    ]
  }
}