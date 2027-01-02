window.BENCHMARK_DATA = {
  "lastUpdate": 1798871468469,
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
          "id": "77a43a329aa4c510e2d8c190d24706ed08be3833",
          "message": "Track ingestion time and memory usage in CI benchmarks (#1957)",
          "timestamp": "2026-11-07T21:25:45+01:00",
          "tree_id": "e1e9124df767ed7719d533dc7ffcdf0f86799b6d",
          "url": "https://github.com/comunica/comunica/commit/77a43a329aa4c510e2d8c190d24706ed08be3833"
        },
        "date": 1794084141935,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 17839,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 199830 triples/s; Runs: [17798,18066,18246,17255,17839]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 2752,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 809 bytes; Runs: [2751,2753,2752,2752,2757]; Heap used: [1303,1303,1303,1303,1303]; External: [240,240,240,240,240]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1698,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 220796 triples/s; Runs: [1663,1703,1691,1698,1733]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 467,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 1306 bytes; Runs: [461,476,466,467,469]; Heap used: [174,174,174,174,174]; External: [31,31,31,31,31]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 17099,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 235599 triples/s; Runs: [17068,17179,17099,17024,17314]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 3150,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 820 bytes; Runs: [3148,3150,3152,3152,3148]; Heap used: [1601,1601,1601,1601,1601]; External: [269,269,269,269,269]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 4899,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 223110 triples/s; Runs: [4899,5010,4996,4896,4886]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 752,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 721 bytes; Runs: [752,754,746,749,753]; Heap used: [72,72,72,72,72]; External: [87,87,87,87,87]"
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
          "id": "3d87f6f5c566641cc4999defdaaaaeccad28f6d9",
          "message": "Report the store size after ingestion in CI benchmarks (#1967)",
          "timestamp": "2026-11-08T18:35:57+01:00",
          "tree_id": "6126fb49d2bcbf51cc9cb2e7086704204ce1c9cf",
          "url": "https://github.com/comunica/comunica/commit/3d87f6f5c566641cc4999defdaaaaeccad28f6d9"
        },
        "date": 1794160537588,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 17579,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 202786 triples/s; Runs: [17617,17086,18170,16747,17579]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 2749,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 809 bytes; Runs: [2745,2753,2749,2747,2752]; Heap used: [1303,1303,1303,1303,1303]; External: [240,240,240,240,240]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 1502,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 442 bytes; Runs: [1502,1502,1502,1502,1502]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 2092,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 179212 triples/s; Runs: [2117,2022,2103,2063,2092]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 466,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 1303 bytes; Runs: [465,473,468,466,464]; Heap used: [174,174,174,174,174]; External: [31,31,31,31,31]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 164,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 459 bytes; Runs: [164,164,164,164,164]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 19307,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 208656 triples/s; Runs: [20281,19710,18914,19307,18877]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 3236,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 842 bytes; Runs: [3229,3236,3240,3242,3236]; Heap used: [1601,1601,1601,1601,1601]; External: [269,269,269,269,269]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 1829,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 476 bytes; Runs: [1829,1829,1829,1829,1829]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 4460,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 245070 triples/s; Runs: [4520,4296,4460,4505,4369]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 748,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 718 bytes; Runs: [749,746,748,748,754]; Heap used: [70,72,72,70,72]; External: [87,87,87,87,87]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 118,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 113 bytes; Runs: [116,118,118,116,118]"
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
          "id": "55c690b2ce5e48e44daa184e0aa6b34cbd133108",
          "message": "Fix one-or-more paths with equal variables not considering multi-hops (#1963)\n\nThey would only consider single predicates if subject and object were equal,\nbut not if they would be connected by multiple predicates.\n\nCloses #1961",
          "timestamp": "2026-11-10T16:45:57+01:00",
          "tree_id": "8f04b12c766ad762ac1075695c7a2ae1ddbe63c6",
          "url": "https://github.com/comunica/comunica/commit/55c690b2ce5e48e44daa184e0aa6b34cbd133108"
        },
        "date": 1794326840789,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 13753,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 259200 triples/s; Runs: [13899,13405,14028,13753,13659]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 2701,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 794 bytes; Runs: [2700,2702,2711,2701,2701]; Heap used: [1303,1303,1303,1303,1303]; External: [240,240,240,240,240]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 1502,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 442 bytes; Runs: [1502,1502,1502,1502,1502]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 2519,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 148833 triples/s; Runs: [2720,2540,2466,2519,2466]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 465,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 1301 bytes; Runs: [466,468,465,464,465]; Heap used: [174,174,174,174,174]; External: [31,31,31,31,31]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 164,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 459 bytes; Runs: [164,164,164,164,164]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 29142,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 138237 triples/s; Runs: [29286,29147,28461,29142,28936]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 3140,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 817 bytes; Runs: [3141,3139,3140,3140,3138]; Heap used: [1601,1601,1601,1601,1601]; External: [269,269,269,269,269]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 1829,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 476 bytes; Runs: [1829,1829,1829,1829,1829]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 4891,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 223475 triples/s; Runs: [4782,4891,4866,4925,4979]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 754,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 723 bytes; Runs: [755,755,754,749,748]; Heap used: [72,72,72,72,72]; External: [87,87,87,87,87]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 118,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 113 bytes; Runs: [118,118,118,118,118]"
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
          "id": "2b91acc3e41c26152401db6c2a0d4c6041d0bdff",
          "message": "Skip metadata extraction for forced file sources (#1965)\n\nThis avoids buffering, which leads to significantly faster ingestion\nand lower memory requirements during file source loading.",
          "timestamp": "2026-11-10T19:37:16+01:00",
          "tree_id": "3a545ea59d190f75db026124b2432d74864fb3ee",
          "url": "https://github.com/comunica/comunica/commit/2b91acc3e41c26152401db6c2a0d4c6041d0bdff"
        },
        "date": 1794336767985,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 15766,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 226105 triples/s; Runs: [15766,15542,16329,15641,16055]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 1796,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 528 bytes; Runs: [1796,1797,1798,1795,1795]; Heap used: [1298,1298,1298,1298,1298]; External: [240,240,240,240,240]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 1497,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 440 bytes; Runs: [1497,1497,1497,1497,1497]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1580,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 237285 triples/s; Runs: [1568,1580,1580,1538,1601]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 348,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 973 bytes; Runs: [346,349,348,348,349]; Heap used: [173,173,173,173,173]; External: [31,31,31,31,31]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 163,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 456 bytes; Runs: [163,163,163,163,163]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 21230,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 189756 triples/s; Runs: [21392,21490,21228,21230,20923]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 2143,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 558 bytes; Runs: [2141,2157,2144,2133,2143]; Heap used: [1600,1600,1600,1600,1600]; External: [269,269,269,269,269]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 1828,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 476 bytes; Runs: [1828,1828,1828,1828,1828]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 3453,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 316540 triples/s; Runs: [3566,3453,3549,3334,3445]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 287,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 275 bytes; Runs: [287,285,286,287,290]; Heap used: [70,72,70,70,72]; External: [87,87,87,87,87]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 116,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 111 bytes; Runs: [116,118,116,116,118]"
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
          "id": "4f0decec6bbf97acff3067d2e453e126dd676d90",
          "message": "Update process-sparql-benchmark-results to 1.4.1 (#1968)",
          "timestamp": "2026-11-11T15:16:40+01:00",
          "tree_id": "73243e3a174a589aa13e44d457d458f770742492",
          "url": "https://github.com/comunica/comunica/commit/4f0decec6bbf97acff3067d2e453e126dd676d90"
        },
        "date": 1794416526900,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 7559,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 471593 triples/s; Runs: [7557,7602,7570,7532,7559]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 794,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 234 bytes; Runs: [795,789,794,792,804]; Heap used: [371,371,371,371,371]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 577,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 170 bytes; Runs: [577,577,577,577,577]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1395,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 268753 triples/s; Runs: [1402,1385,1395,1425,1365]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 245,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 685 bytes; Runs: [245,242,250,246,243]; Heap used: [76,76,76,76,76]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 67,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 187 bytes; Runs: [67,67,67,67,67]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 9812,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 410570 triples/s; Runs: [9640,9848,9812,9624,9932]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 863,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 225 bytes; Runs: [832,895,836,896,863]; Heap used: [370,370,370,370,370]; External: [283,283,283,283,283]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 613,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 160 bytes; Runs: [613,613,613,613,613]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1583,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 690470 triples/s; Runs: [1609,1512,1522,1583,1595]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 269,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 258 bytes; Runs: [264,274,269,270,267]; Heap used: [56,58,56,58,56]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [103,105,103,105,103]"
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
          "id": "9f6369dc8cdccea4780e9c1a5691e334ddba645e",
          "message": "Also discover SPARQL service descriptions via service-desc Link headers (#1970)\n\nThis is a new feature in SPARQL 1.2.",
          "timestamp": "2026-11-12T11:44:59+01:00",
          "tree_id": "1d38c03cd838064ae6fe5c99dd4593c3ed7ae72e",
          "url": "https://github.com/comunica/comunica/commit/9f6369dc8cdccea4780e9c1a5691e334ddba645e"
        },
        "date": 1794481353522,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12428,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 286834 triples/s; Runs: [12428,12507,12458,12370,12359]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 800,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 235 bytes; Runs: [805,805,785,790,800]; Heap used: [371,371,371,371,371]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 577,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 170 bytes; Runs: [577,577,577,577,577]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 945,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 396731 triples/s; Runs: [945,986,916,898,950]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 244,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 682 bytes; Runs: [244,249,240,251,244]; Heap used: [76,76,76,76,76]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 67,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 187 bytes; Runs: [67,67,67,67,67]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12757,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 315788 triples/s; Runs: [12838,12942,12757,12649,12674]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 829,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 216 bytes; Runs: [861,827,829,856,826]; Heap used: [370,370,370,370,370]; External: [283,283,283,283,283]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 613,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 160 bytes; Runs: [613,613,613,613,613]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1495,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 731113 triples/s; Runs: [1486,1537,1498,1479,1495]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 268,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 257 bytes; Runs: [267,268,262,271,272]; Heap used: [56,56,56,58,58]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [103,103,103,105,105]"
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
          "id": "6680b1d3dd3676716b1f0c403501c3f70400fb0d",
          "message": "Improve planner accuracy of bind over local sources (#1971)\n\nThe new `localCost` is now used instead of `subQueryCost`\nfor local sources, which resolves performance regressions over HDT.",
          "timestamp": "2026-11-13T05:51:27+01:00",
          "tree_id": "fc8b695d4ce6746ff4402f9dda1a6c6b3be32018",
          "url": "https://github.com/comunica/comunica/commit/6680b1d3dd3676716b1f0c403501c3f70400fb0d"
        },
        "date": 1794546798961,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12467,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 285937 triples/s; Runs: [12581,12693,12442,12467,12400]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 803,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 236 bytes; Runs: [803,800,799,804,808]; Heap used: [371,371,371,371,371]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 577,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 170 bytes; Runs: [577,577,577,577,577]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1395,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 268753 triples/s; Runs: [1395,1407,1366,1394,1428]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 244,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 682 bytes; Runs: [244,244,243,246,248]; Heap used: [76,76,76,76,76]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 67,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 187 bytes; Runs: [67,67,67,67,67]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12310,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 327255 triples/s; Runs: [12449,12147,12345,12310,12299]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 824,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 214 bytes; Runs: [874,818,814,832,824]; Heap used: [370,370,370,370,370]; External: [283,283,283,283,283]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 613,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 160 bytes; Runs: [613,613,613,613,613]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2070,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 528026 triples/s; Runs: [2014,2120,2095,2070,2030]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 269,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 258 bytes; Runs: [269,271,267,265,273]; Heap used: [61,58,56,58,61]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 105,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 101 bytes; Runs: [108,105,103,105,108]"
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
          "id": "f752c58624df1233de616fa0f35a37e29c4cc204",
          "message": "Add Node.js versions badge to READMEs (#1972)\n\nCloses #1969",
          "timestamp": "2026-11-13T08:05:16+01:00",
          "tree_id": "d703e8e7861ca3e9a26ed595c357ca5e1a3b0735",
          "url": "https://github.com/comunica/comunica/commit/f752c58624df1233de616fa0f35a37e29c4cc204"
        },
        "date": 1794554314940,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9464,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 376667 triples/s; Runs: [9464,9426,9466,9506,9424]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 809,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 238 bytes; Runs: [814,809,795,813,808]; Heap used: [371,371,371,371,371]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 577,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 170 bytes; Runs: [577,577,577,577,577]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1453,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 258025 triples/s; Runs: [1449,1453,1454,1458,1432]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 244,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 682 bytes; Runs: [244,245,247,241,243]; Heap used: [76,76,76,76,76]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 67,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 187 bytes; Runs: [67,67,67,67,67]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 9995,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 403053 triples/s; Runs: [10068,9545,9995,10112,9789]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 839,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 218 bytes; Runs: [843,839,839,833,837]; Heap used: [370,370,370,370,370]; External: [283,283,283,283,283]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 613,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 160 bytes; Runs: [613,613,613,613,613]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2903,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 376512 triples/s; Runs: [2961,2909,2837,2878,2903]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 271,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 260 bytes; Runs: [274,268,272,269,271]; Heap used: [58,56,58,56,58]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 105,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 101 bytes; Runs: [105,103,105,103,105]"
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
          "id": "84657dfaa90f4eec4777879ced1270680d922bd6",
          "message": "Fix crash when HTTP invalidating non-URLs (#1977)",
          "timestamp": "2026-11-14T11:01:55+01:00",
          "tree_id": "486c9e668d3b0ecc20d700fa491e6ccb33899f46",
          "url": "https://github.com/comunica/comunica/commit/84657dfaa90f4eec4777879ced1270680d922bd6"
        },
        "date": 1794652319949,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12665,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 281466 triples/s; Runs: [12665,12717,12568,12840,12630]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 810,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 238 bytes; Runs: [811,810,806,811,810]; Heap used: [371,371,371,371,371]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 577,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 170 bytes; Runs: [577,577,577,577,577]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1465,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 255912 triples/s; Runs: [1465,1459,1476,1500,1434]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 245,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 685 bytes; Runs: [245,247,244,251,245]; Heap used: [76,76,76,76,76]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 67,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 187 bytes; Runs: [67,67,67,67,67]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12402,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 324828 triples/s; Runs: [12629,12402,12227,12263,12477]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 832,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 217 bytes; Runs: [833,832,832,830,877]; Heap used: [370,370,370,370,370]; External: [283,283,283,283,283]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 613,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 160 bytes; Runs: [613,613,613,613,613]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1430,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 764345 triples/s; Runs: [1401,1436,1490,1430,1413]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 266,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 255 bytes; Runs: [270,266,266,271,263]; Heap used: [56,56,58,56,58]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [103,103,105,103,105]"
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
          "id": "6be20b6d64fc8c8d0c8398847c2f802efc710737",
          "message": "Only fetch distinct objects from sources that efficiently support them (#1981)",
          "timestamp": "2026-11-15T13:56:32+01:00",
          "tree_id": "fd5b88d8a9666d37dbe459cd56fdce8fc8e44bcd",
          "url": "https://github.com/comunica/comunica/commit/6be20b6d64fc8c8d0c8398847c2f802efc710737"
        },
        "date": 1794749119996,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 14136,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 252177 triples/s; Runs: [14242,14209,13847,14136,13991]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 801,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 236 bytes; Runs: [803,801,799,798,806]; Heap used: [371,371,371,371,371]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 577,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 170 bytes; Runs: [577,577,577,577,577]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 855,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 438492 triples/s; Runs: [886,835,853,865,855]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [237,254,243,246,240]; Heap used: [76,76,76,76,76]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 67,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 187 bytes; Runs: [67,67,67,67,67]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 13016,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 309505 triples/s; Runs: [12952,12916,13058,13016,13208]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 830,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 216 bytes; Runs: [829,829,857,888,830]; Heap used: [370,370,370,370,370]; External: [283,283,283,283,283]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 613,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 160 bytes; Runs: [613,613,613,613,613]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1496,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 730624 triples/s; Runs: [1478,1472,1551,1548,1496]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 264,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 253 bytes; Runs: [267,264,262,273,263]; Heap used: [56,56,56,58,56]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [103,103,103,105,103]"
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
          "id": "b1f161e6150ef1234fb99b462349916a7240315f",
          "message": "Update rdf-stores to 2.10.3 (#2013)\n\nThis allows larger datasets to be stored in memory.\nThis slightly reduces storage sizes and improves execution times.",
          "timestamp": "2026-11-16T10:55:42+01:00",
          "tree_id": "6f4e8ba64e7897e818d81b88244c8e6f842daaf5",
          "url": "https://github.com/comunica/comunica/commit/b1f161e6150ef1234fb99b462349916a7240315f"
        },
        "date": 1794824201048,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9161,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 389125 triples/s; Runs: [8970,9286,9241,9161,9121]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 791,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 233 bytes; Runs: [791,793,794,776,778]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1081,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 346819 triples/s; Runs: [1081,1073,1079,1083,1081]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [243,244,244,243,233]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 16119,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 249923 triples/s; Runs: [16119,16065,16139,16006,16269]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 798,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [787,795,798,799,800]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2648,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 412770 triples/s; Runs: [2630,2642,2779,2648,2670]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [267,263,269,266,268]; Heap used: [53,56,53,53,53]; External: [88,88,88,88,88]"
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
          "id": "3b80bbc0451fb2fadac9f82ddb1bce85261e1b2e",
          "message": "Fix adding yearMonthDurations not considering proper month ends (#1974)\n\nRelated to #1973",
          "timestamp": "2026-11-17T15:53:34+01:00",
          "tree_id": "a4b937707604eabb5f49e8b7b0e4e90bdf614ee8",
          "url": "https://github.com/comunica/comunica/commit/3b80bbc0451fb2fadac9f82ddb1bce85261e1b2e"
        },
        "date": 1794928138281,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 13189,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 270284 triples/s; Runs: [13023,13317,13594,13189,12861]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 784,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [784,784,784,775,781]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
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
            "extra": "Triples: 374911; Throughput: 342384 triples/s; Runs: [1075,1099,1095,1110,1091]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 241,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 674 bytes; Runs: [238,245,239,241,248]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 17502,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 230174 triples/s; Runs: [16892,16624,17502,17504,18383]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 799,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [792,799,789,800,801]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1479,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 739022 triples/s; Runs: [1528,1414,1480,1479,1462]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 269,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 258 bytes; Runs: [269,269,269,270,269]; Heap used: [53,56,56,53,53]; External: [88,88,88,88,88]"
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
          "id": "57c668c39143e135c3c5cd077ec12804590ca649",
          "message": "Fix string = and < not using codepoint collation (#1975)\n\nRelated to #1973",
          "timestamp": "2026-11-17T16:22:48+01:00",
          "tree_id": "416f574c95c539c3976cf80c9d1f2fbe6b307881",
          "url": "https://github.com/comunica/comunica/commit/57c668c39143e135c3c5cd077ec12804590ca649"
        },
        "date": 1794930368010,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9719,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 366784 triples/s; Runs: [9719,9851,9646,9747,9700]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 785,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [785,781,784,785,785]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 831,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 451156 triples/s; Runs: [822,878,830,831,833]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 240,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 671 bytes; Runs: [240,245,236,238,245]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 14898,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 270406 triples/s; Runs: [14903,14898,14870,14924,14855]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 791,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 206 bytes; Runs: [802,786,791,786,818]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2107,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 518754 triples/s; Runs: [2116,2118,2089,2088,2107]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 268,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 257 bytes; Runs: [265,268,269,263,268]; Heap used: [53,53,53,53,56]; External: [88,88,88,88,88]"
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
          "id": "5397d161c6ae97534df527af21b54a997c8e3d0b",
          "message": "Fix release builds and images not being deployed anymore (#2022)",
          "timestamp": "2026-11-21T07:46:35+01:00",
          "tree_id": "df0498b7917dcfdc8e37e47da336e7b40831e8cf",
          "url": "https://github.com/comunica/comunica/commit/5397d161c6ae97534df527af21b54a997c8e3d0b"
        },
        "date": 1795244762557,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12767,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 279218 triples/s; Runs: [12503,12889,12767,13157,12634]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 782,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [786,780,782,784,771]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1109,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 338062 triples/s; Runs: [1112,1109,1114,1100,1092]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 241,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 674 bytes; Runs: [231,248,241,241,244]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 14716,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 273751 triples/s; Runs: [14716,14882,14907,14711,14657]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 798,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [795,800,801,798,782]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1746,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 626010 triples/s; Runs: [1676,1746,1774,1717,1762]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [262,269,267,262,268]; Heap used: [53,53,53,53,53]; External: [88,88,88,88,88]"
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
          "id": "aef4a4c12e287935ac4c0870bc236f155fec3758",
          "message": "Build and deploy web clients for development branches and releases (#2023)",
          "timestamp": "2026-11-21T11:47:54+01:00",
          "tree_id": "9bd08cb740b64f546d55edd0e0ba47b345a8cf87",
          "url": "https://github.com/comunica/comunica/commit/aef4a4c12e287935ac4c0870bc236f155fec3758"
        },
        "date": 1795259280619,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12386,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 287807 triples/s; Runs: [12494,12470,12228,12386,12231]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 773,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 227 bytes; Runs: [784,773,770,774,773]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1394,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 268946 triples/s; Runs: [1386,1394,1394,1378,1394]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [243,245,247,243,242]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 9585,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 420293 triples/s; Runs: [9585,9511,9608,9498,9804]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 796,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 207 bytes; Runs: [802,796,796,796,829]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2204,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 495923 triples/s; Runs: [2242,2196,2204,2250,2202]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 268,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 257 bytes; Runs: [264,268,269,270,264]; Heap used: [56,56,56,56,59]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [103,103,103,103,106]"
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
          "id": "5dac5bca42aa481e7a5a63088b536db0707a296e",
          "message": "Replace uuid with a minimal UUID v4 implementation (#2026)\n\nThe uuid package contained many things we did not need,\nwhich made our bundle size unnecessarily large.",
          "timestamp": "2026-11-21T13:16:30+01:00",
          "tree_id": "167ced7738d13d485c4e9d7996417cf9d9fd87e7",
          "url": "https://github.com/comunica/comunica/commit/5dac5bca42aa481e7a5a63088b536db0707a296e"
        },
        "date": 1795264855388,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 8951,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 398254 triples/s; Runs: [8979,8951,9171,8869,8844]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 781,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [783,780,789,774,781]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 788,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 475775 triples/s; Runs: [782,798,789,788,779]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 237,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 663 bytes; Runs: [246,237,245,236,237]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15152,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 265873 triples/s; Runs: [15123,15117,15293,15152,15491]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 798,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [798,798,784,800,789]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2243,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 487300 triples/s; Runs: [2323,2243,2218,2233,2259]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 269,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 258 bytes; Runs: [271,270,265,269,268]; Heap used: [53,53,53,56,56]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,103,103]"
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
          "id": "005f4fab42a026562f1834de03fdb448c7ed95a2",
          "message": "Remove duplicate packages from browser bundles (#2025)",
          "timestamp": "2026-11-21T13:51:29+01:00",
          "tree_id": "b069bc47b9a310739682c8579ecadfe2dc8ce4e0",
          "url": "https://github.com/comunica/comunica/commit/005f4fab42a026562f1834de03fdb448c7ed95a2"
        },
        "date": 1795266635781,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12242,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 291192 triples/s; Runs: [12328,12185,12113,12447,12242]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 783,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [783,784,779,785,768]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1098,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 341449 triples/s; Runs: [1103,1095,1101,1090,1098]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 241,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 674 bytes; Runs: [237,241,242,249,241]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12239,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 329154 triples/s; Runs: [12239,12121,12219,12260,12245]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 817,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 213 bytes; Runs: [836,764,817,804,839]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2163,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 505323 triples/s; Runs: [2111,2223,2247,2163,2162]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 268,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 257 bytes; Runs: [269,270,268,264,263]; Heap used: [58,53,55,58,55]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [106,100,103,106,103]"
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
          "id": "34468d93a12831569bb595cb7a6c7f404babc94c",
          "message": "Fix REPLACE not following fn:replace replacement string rules (#2021)\n\nHandles new spec tests from w3c/rdf-tests#414",
          "timestamp": "2026-11-21T15:06:31+01:00",
          "tree_id": "8a42f55844cd62551288513e925eaf828e1b6f69",
          "url": "https://github.com/comunica/comunica/commit/34468d93a12831569bb595cb7a6c7f404babc94c"
        },
        "date": 1795271931430,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 10248,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 347851 triples/s; Runs: [10357,10203,10248,10366,10184]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 785,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [787,785,788,784,785]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1398,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 268177 triples/s; Runs: [1453,1390,1382,1398,1408]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [239,243,239,244,244]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 11882,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 339043 triples/s; Runs: [11882,11765,11768,12080,12014]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 765,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 199 bytes; Runs: [762,766,765,762,780]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1981,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 551749 triples/s; Runs: [1995,1974,1931,2011,1981]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [263,267,268,269,265]; Heap used: [53,53,53,53,53]; External: [88,88,88,88,88]"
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
          "id": "6af4888a9660c56ed21b72f2215f204f06c38f9b",
          "message": "Add LargeRDFBench federated benchmark to CI (#1979)",
          "timestamp": "2026-11-21T21:51:42+01:00",
          "tree_id": "bbefd7a7e81baae028fc19bc7057a8a9ed112546",
          "url": "https://github.com/comunica/comunica/commit/6af4888a9660c56ed21b72f2215f204f06c38f9b"
        },
        "date": 1795303655966,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12399,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 287505 triples/s; Runs: [12626,12666,12394,12399,12388]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 784,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [785,784,782,782,784]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1419,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 264208 triples/s; Runs: [1439,1422,1407,1404,1419]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 245,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 685 bytes; Runs: [240,242,245,245,246]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 10561,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 381452 triples/s; Runs: [10095,10561,10588,10773,10082]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 798,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [803,803,798,797,797]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2661,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 410753 triples/s; Runs: [2661,2692,2699,2633,2626]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 265,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 254 bytes; Runs: [269,262,265,262,267]; Heap used: [53,53,53,53,53]; External: [88,88,88,88,88]"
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
          "id": "b58d5faed2396b698c801e3fb59fe9976ec89e12",
          "message": "Fix SPARQL XML serializer not escaping all illegal characters (#1985)\n\nCharacters such as U+0003 and U+0019 are now replaced by U+FFFD.",
          "timestamp": "2026-11-22T07:55:44+01:00",
          "tree_id": "beb92191ea84c236d7e3232de631dbff5f64d9e9",
          "url": "https://github.com/comunica/comunica/commit/b58d5faed2396b698c801e3fb59fe9976ec89e12"
        },
        "date": 1795331701739,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 13358,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 266864 triples/s; Runs: [13310,13141,13372,13358,13488]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 789,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 232 bytes; Runs: [785,789,792,786,789]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1393,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 269139 triples/s; Runs: [1393,1403,1507,1380,1390]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [238,246,241,247,243]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15379,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 261949 triples/s; Runs: [15438,15379,15322,15259,15474]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 789,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 205 bytes; Runs: [841,789,789,798,783]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2206,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 495473 triples/s; Runs: [2196,2379,2206,2181,2209]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 266,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 255 bytes; Runs: [266,269,268,264,266]; Heap used: [53,55,55,53,53]; External: [88,88,88,88,88]"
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
          "id": "cc775f18fa045adc5c291c5dbea43ecff80bdcc4",
          "message": "Prefer SPARQL JSON results over our custom JSON format in content negotiation (#1986)",
          "timestamp": "2026-11-22T09:39:12+01:00",
          "tree_id": "b75b7e9ccd24146aca9759957d8893af9d354a91",
          "url": "https://github.com/comunica/comunica/commit/cc775f18fa045adc5c291c5dbea43ecff80bdcc4"
        },
        "date": 1795338312813,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12012,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 296768 triples/s; Runs: [12012,11986,11785,12185,12107]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 784,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [755,791,741,785,784]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1102,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 340210 triples/s; Runs: [1096,1090,1132,1102,1124]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 240,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 671 bytes; Runs: [240,241,236,240,243]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 9549,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 421878 triples/s; Runs: [9549,9382,9488,9709,9593]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 802,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 209 bytes; Runs: [802,796,799,831,802]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2126,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 514118 triples/s; Runs: [2088,2096,2126,2217,2142]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [268,270,263,267,267]; Heap used: [53,55,53,53,53]; External: [88,88,88,88,88]"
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
          "id": "636002a5734943d222fb63f21eecf68f735b7cdc",
          "message": "Add support for extension aggregators (#1889)\n\nThese can be passed using the `extensionAggregators` context key.\n\nCloses #1584",
          "timestamp": "2026-11-24T15:00:40+01:00",
          "tree_id": "468782e663dc81f67c40a7fd6b56f9652f8f9831",
          "url": "https://github.com/comunica/comunica/commit/636002a5734943d222fb63f21eecf68f735b7cdc"
        },
        "date": 1795530034270,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12684,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 281045 triples/s; Runs: [12487,12563,12684,12824,12731]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 783,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [784,783,783,779,785]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 873,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 429451 triples/s; Runs: [852,858,873,941,876]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 239,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 668 bytes; Runs: [238,239,236,241,249]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12097,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 333018 triples/s; Runs: [11916,12097,12062,12140,12312]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 778,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 203 bytes; Runs: [765,834,762,814,778]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1507,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 725291 triples/s; Runs: [1434,1521,1507,1419,1522]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [264,268,267,268,262]; Heap used: [53,55,53,53,53]; External: [88,88,88,88,88]"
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
          "id": "3a258e018a9c5f0b03f531b30ee1cdc659b5b7c9",
          "message": "Bump to release version v5.5.0",
          "timestamp": "2026-11-24T15:44:07+01:00",
          "tree_id": "b4afd4ccd90802f4f93bb626cab510e98cd04a0e",
          "url": "https://github.com/comunica/comunica/commit/3a258e018a9c5f0b03f531b30ee1cdc659b5b7c9"
        },
        "date": 1795532814081,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9958,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 357981 triples/s; Runs: [9764,10052,9936,9958,10038]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 784,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [783,784,784,777,784]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1418,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 264394 triples/s; Runs: [1410,1429,1400,1446,1418]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [242,243,243,243,244]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 11669,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 345232 triples/s; Runs: [11692,11506,11799,11669,11636]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 762,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 198 bytes; Runs: [779,762,780,762,762]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2161,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 505791 triples/s; Runs: [2161,2196,2175,2101,2079]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 266,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 255 bytes; Runs: [270,266,264,266,265]; Heap used: [58,53,58,58,58]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 106,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 102 bytes; Runs: [106,100,106,106,106]"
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
          "id": "2ef1acd7ea9c0046ba328cc3083027536a144014",
          "message": "Enable spec tests fixed by Traqula 1.5.0 (#2044)\n\nTraqula 1.5.0 fixes the parser bugs for which these spec tests were\nskipped, so they now pass:\n\n- SPARQL 1.1: bindings#values-group-by-(projection|select-expression)\n  and syntax-query#test_group_by_values_scope_0[123]\n- SPARQL 1.2: syntax#duplicated-values-variable and\n  syntax#group-by-scope-bad-[123] (reverts #1898)\n\nThe remaining skips concern query evaluation, not parsing, and still fail.",
          "timestamp": "2026-11-25T14:41:32+01:00",
          "tree_id": "040d4cbca9a344f9cfbd3a37dde82070fc17a54a",
          "url": "https://github.com/comunica/comunica/commit/2ef1acd7ea9c0046ba328cc3083027536a144014"
        },
        "date": 1795615253607,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12403,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 287412 triples/s; Runs: [12490,12403,12370,12512,12392]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 785,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [794,785,767,786,782]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1039,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 360838 triples/s; Runs: [1048,1039,1030,1035,1049]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 242,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 677 bytes; Runs: [245,239,242,244,240]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15350,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 262444 triples/s; Runs: [15350,15275,15356,15274,15492]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 788,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 205 bytes; Runs: [783,798,790,781,788]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2089,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 523224 triples/s; Runs: [2060,2089,2102,2091,2077]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [267,267,269,268,267]; Heap used: [55,53,53,55,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [103,100,100,103,100]"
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
          "id": "02d4ceba8cd9482ca7ae3906c65efeaca39ea4a5",
          "message": "Fix missing support for extension aggregates in the standalone expression engine (#2043)",
          "timestamp": "2026-11-25T15:32:36+01:00",
          "tree_id": "2b9262bb31b4ffa5ebc5bd3457e805f6077facad",
          "url": "https://github.com/comunica/comunica/commit/02d4ceba8cd9482ca7ae3906c65efeaca39ea4a5"
        },
        "date": 1795618432167,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12466,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 285960 triples/s; Runs: [12491,12350,12576,12466,12354]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 783,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [784,778,783,776,784]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1395,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 268753 triples/s; Runs: [1395,1391,1383,1407,1408]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 240,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 671 bytes; Runs: [238,243,245,240,238]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12424,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 324252 triples/s; Runs: [12585,12300,12286,12549,12424]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 837,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 218 bytes; Runs: [802,841,837,841,787]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2997,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 364703 triples/s; Runs: [3056,3012,2936,2997,2967]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 268,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 257 bytes; Runs: [266,268,268,269,267]; Heap used: [53,53,53,55,53]; External: [88,88,88,88,88]"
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
          "id": "7327c03d113733a69887b9b3c094bc5bb4b4fd9d",
          "message": "Replace deprecated url.parse in SPARQL endpoint (#2050)",
          "timestamp": "2026-11-27T11:57:06+01:00",
          "tree_id": "dbc52a339e9cbc69b727a2c0819df373ed56a571",
          "url": "https://github.com/comunica/comunica/commit/7327c03d113733a69887b9b3c094bc5bb4b4fd9d"
        },
        "date": 1795778649420,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9978,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 357263 triples/s; Runs: [9978,9811,10022,10200,9765]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 780,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 229 bytes; Runs: [765,780,769,784,781]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1077,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 348107 triples/s; Runs: [1073,1077,1061,1077,1079]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 241,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 674 bytes; Runs: [232,238,243,247,241]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 11854,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 339844 triples/s; Runs: [11770,11768,11983,11913,11854]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 768,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 200 bytes; Runs: [767,760,819,772,768]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2854,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 382976 triples/s; Runs: [2956,2774,2854,2889,2800]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 269,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 258 bytes; Runs: [268,270,269,270,264]; Heap used: [53,55,55,55,55]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [100,103,103,103,103]"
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
          "id": "78f4fbb0ecdbd005ae04e1004b912dcb2dc33a6a",
          "message": "Bump to release version v5.5.1",
          "timestamp": "2026-11-27T13:21:33+01:00",
          "tree_id": "bdfffa6dc7e2760b064cf44643a4fe3d16f7049e",
          "url": "https://github.com/comunica/comunica/commit/78f4fbb0ecdbd005ae04e1004b912dcb2dc33a6a"
        },
        "date": 1795783624805,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 10118,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 352320 triples/s; Runs: [10118,10226,9968,10019,10168]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 784,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [785,784,775,784,785]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 794,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 472180 triples/s; Runs: [795,790,794,789,794]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 240,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 671 bytes; Runs: [239,237,240,244,243]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12839,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 313772 triples/s; Runs: [12584,12839,12547,13146,12955]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 785,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 204 bytes; Runs: [785,783,781,836,831]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2714,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 402732 triples/s; Runs: [2637,2763,2656,2723,2714]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [267,265,268,264,267]; Heap used: [58,55,55,55,55]; External: [88,88,88,88,88]"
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
        "date": 1795795399959,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12872,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 276940 triples/s; Runs: [12872,12913,12844,12965,12804]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 781,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [776,782,767,783,781]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1441,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 260174 triples/s; Runs: [1434,1496,1453,1441,1434]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [243,247,240,238,245]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15586,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 258470 triples/s; Runs: [15586,15903,16210,15554,15505]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 802,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 209 bytes; Runs: [799,844,836,800,802]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2021,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 540828 triples/s; Runs: [2020,2009,2021,2089,2050]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 265,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 254 bytes; Runs: [268,268,261,265,264]; Heap used: [55,55,53,53,53]; External: [88,88,88,88,88]"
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
          "id": "14288e2ff90514200ffb2debeb51d1bb20ae7aba",
          "message": "Skip computing log data for disabled log levels (#2059)",
          "timestamp": "2026-11-28T13:24:37+01:00",
          "tree_id": "249147f8279fc4f84d19e84477bd96447e176a9f",
          "url": "https://github.com/comunica/comunica/commit/14288e2ff90514200ffb2debeb51d1bb20ae7aba"
        },
        "date": 1795869746337,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 10364,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 343957 triples/s; Runs: [10396,10334,10364,10361,10413]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 785,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [770,784,785,786,786]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 903,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 415184 triples/s; Runs: [878,939,875,960,903]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 241,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 674 bytes; Runs: [243,241,239,250,236]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 11959,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 336860 triples/s; Runs: [11959,11896,12050,11952,12176]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 771,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 201 bytes; Runs: [766,771,828,768,803]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2708,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 403624 triples/s; Runs: [2702,2709,2794,2708,2657]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [266,269,267,263,270]; Heap used: [53,55,53,53,53]; External: [88,88,88,88,88]"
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
          "id": "4d9faa8a2f0f6c8c0c390a764e2ef633b2b5e919",
          "message": "Fix Nodes actor returning duplicate nodes and helper variables (#2055)",
          "timestamp": "2026-11-28T14:09:34+01:00",
          "tree_id": "89559560bf98f6265953c155025206b70c8b7cab",
          "url": "https://github.com/comunica/comunica/commit/4d9faa8a2f0f6c8c0c390a764e2ef633b2b5e919"
        },
        "date": 1795872328232,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9743,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 365880 triples/s; Runs: [9768,9743,9783,9715,9735]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 783,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [783,783,783,779,781]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1070,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 350384 triples/s; Runs: [1076,1066,1084,1070,1057]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 240,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 671 bytes; Runs: [249,243,235,239,240]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 11386,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 353813 triples/s; Runs: [11279,11285,11433,11406,11386]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 764,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 199 bytes; Runs: [764,778,777,762,762]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2666,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 409983 triples/s; Runs: [2670,2655,2666,2696,2602]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [267,266,267,269,269]; Heap used: [53,53,53,53,55]; External: [88,88,88,88,88]"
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
          "id": "8426a1f2d71b84f13b449a9ede740433d4c9ab04",
          "message": "Fix Extend reporting its bound variable as never undefined (#2066)\n\nThis could go wrong, as expression evaluation errors lead to undefs.",
          "timestamp": "2026-11-30T17:15:49+01:00",
          "tree_id": "ec9900faee5ab2e046171e5a42f1a712c0baec88",
          "url": "https://github.com/comunica/comunica/commit/8426a1f2d71b84f13b449a9ede740433d4c9ab04"
        },
        "date": 1796057800857,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9774,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 364720 triples/s; Runs: [9811,9747,9757,9830,9774]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 784,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [784,780,782,784,784]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 803,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 466888 triples/s; Runs: [783,808,809,803,779]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [246,248,242,239,243]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 9542,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 422187 triples/s; Runs: [9514,9514,9697,9542,10081]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 797,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 207 bytes; Runs: [795,797,797,794,852]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2896,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 377422 triples/s; Runs: [2942,2862,2933,2820,2896]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 268,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 257 bytes; Runs: [265,268,270,269,265]; Heap used: [53,53,55,55,53]; External: [88,88,88,88,88]"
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
          "id": "e527f011eba82e82f62e2c8c4132788e02344e7c",
          "message": "Run the XPath test suite as spec tests (#1866)",
          "timestamp": "2026-12-02T10:23:11+01:00",
          "tree_id": "e2f4845ce648ebb6bbe665916a583cc0a5699841",
          "url": "https://github.com/comunica/comunica/commit/e527f011eba82e82f62e2c8c4132788e02344e7c"
        },
        "date": 1796204356438,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12230,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 291478 triples/s; Runs: [12164,12254,12252,12230,12212]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 790,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 232 bytes; Runs: [788,790,790,790,788]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1427,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 262727 triples/s; Runs: [1402,1427,1462,1430,1417]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [244,239,236,243,245]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 11082,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 363519 triples/s; Runs: [11060,10838,11082,11309,11206]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 778,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 203 bytes; Runs: [760,794,761,780,778]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1958,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 558230 triples/s; Runs: [2048,1950,1958,1967,1955]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 264,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 253 bytes; Runs: [264,265,263,267,264]; Heap used: [55,55,55,53,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [103,103,103,100,100]"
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
          "id": "33a0302f8f3230488acc041f05426f399a80fae7",
          "message": "Fix SPARQL sources marking unbound projected variables with canBeUndef: false (#2070)",
          "timestamp": "2026-12-03T16:00:52+01:00",
          "tree_id": "58dce5eb7bad6af29dbb2cbc3b276c32f72261c0",
          "url": "https://github.com/comunica/comunica/commit/33a0302f8f3230488acc041f05426f399a80fae7"
        },
        "date": 1796312058520,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 10471,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 340442 triples/s; Runs: [10269,10461,10576,10471,10670]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 783,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [775,784,783,780,783]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 984,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 381007 triples/s; Runs: [992,964,980,984,1001]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [243,240,244,236,243]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15755,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 255697 triples/s; Runs: [16120,15514,15662,15961,15755]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 797,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 207 bytes; Runs: [785,797,798,800,796]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2043,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 535004 triples/s; Runs: [2063,2028,2012,2064,2043]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [263,268,267,268,267]; Heap used: [53,53,53,53,53]; External: [88,88,88,88,88]"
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
          "id": "dc8c6895b1942c9d5e04af6923a8885afbebc3a5",
          "message": "Mention queries with significant performance changes in PR comments (#2081)",
          "timestamp": "2026-12-03T19:58:16+01:00",
          "tree_id": "998e1c20bb2be77ff18f158fbc8773677ec45a9d",
          "url": "https://github.com/comunica/comunica/commit/dc8c6895b1942c9d5e04af6923a8885afbebc3a5"
        },
        "date": 1796326250864,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9516,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 374608 triples/s; Runs: [9516,9496,9269,9567,9539]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 780,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 229 bytes; Runs: [777,787,780,792,780]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1421,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 263836 triples/s; Runs: [1450,1427,1421,1402,1413]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 244,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 682 bytes; Runs: [244,239,249,250,240]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 16041,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 251139 triples/s; Runs: [16502,16507,16041,15890,15973]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 796,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 207 bytes; Runs: [799,792,796,789,801]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2691,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 406174 triples/s; Runs: [2707,2688,2703,2691,2647]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 266,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 255 bytes; Runs: [266,269,267,264,261]; Heap used: [53,53,53,55,53]; External: [88,88,88,88,88]"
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
          "id": "59120d701904ce4f5ba3fb2a42ce12e58e970c70",
          "message": "Fix blank nodes localization sometimes producing clashing labels (#2065)\n\nFor example, per-solution blank nodes in CONSTRUCT queries\nthat were localized as <label><counter> could clash when\nfor example we had _:a in solution 11 and _:a1 in solution 1.",
          "timestamp": "2026-12-04T13:51:45+01:00",
          "tree_id": "9ef2db8d8929df02201ca031d425a995b63b0417",
          "url": "https://github.com/comunica/comunica/commit/59120d701904ce4f5ba3fb2a42ce12e58e970c70"
        },
        "date": 1796390749034,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12722,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 280205 triples/s; Runs: [12776,12503,12722,12513,12781]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 780,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 229 bytes; Runs: [782,772,786,772,780]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1084,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 345859 triples/s; Runs: [1089,1068,1065,1084,1097]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 241,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 674 bytes; Runs: [241,242,245,238,239]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12199,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 330233 triples/s; Runs: [12231,12286,12103,11959,12199]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 787,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 205 bytes; Runs: [836,787,787,769,787]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1950,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 560520 triples/s; Runs: [1926,1942,1978,1950,1951]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 265,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 254 bytes; Runs: [263,265,265,266,269]; Heap used: [55,55,53,53,55]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [103,103,100,100,103]"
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
          "id": "434a3a352c78113fee659903891a49304cff3bc2",
          "message": "Fix large integers and decimals being serialized in exponential notation (#2085)\n\ntoFixed falls back to exponential notation from 1e21 on, so e.g.\n\"100000000000000000000\"^^xsd:integer * 10 produced \"1e+21\"^^xsd:integer,\nand the decimal equivalent \"1e+21.0\"^^xsd:decimal, which are not valid\nlexical forms.",
          "timestamp": "2026-12-04T14:55:44+01:00",
          "tree_id": "81d3354f92f75a5fd3b15638b840e8cdcbcb2e58",
          "url": "https://github.com/comunica/comunica/commit/434a3a352c78113fee659903891a49304cff3bc2"
        },
        "date": 1796394439767,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 13092,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 272286 triples/s; Runs: [13092,13088,13194,13069,13271]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 788,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 232 bytes; Runs: [771,792,788,785,788]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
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
            "extra": "Triples: 374911; Throughput: 380620 triples/s; Runs: [1012,995,964,967,985]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 245,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 685 bytes; Runs: [249,236,239,246,245]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 14020,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 287340 triples/s; Runs: [14020,13924,14140,14251,13951]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 802,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 209 bytes; Runs: [793,802,786,818,806]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2605,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 419583 triples/s; Runs: [2712,2605,2580,2564,2616]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 266,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 255 bytes; Runs: [268,266,265,266,263]; Heap used: [55,55,58,58,58]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 106,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 102 bytes; Runs: [103,103,106,106,106]"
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
          "id": "2104efd52e3fe73071aa0e6db255aba69df46a82",
          "message": "Fix isNumeric and arithmetic accepting invalid numeric lexical forms (#1976)\n\nNumeric literals were parsed with Number(), which accepts forms outside\nthe XSD lexical spaces (e.g. \"1.5\"^^xsd:integer).\n\nCloses #1973",
          "timestamp": "2026-12-04T20:38:30+01:00",
          "tree_id": "0f60f5db9ab23296c2deda861c7dbdff9496c600",
          "url": "https://github.com/comunica/comunica/commit/2104efd52e3fe73071aa0e6db255aba69df46a82"
        },
        "date": 1796418154786,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12782,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 278890 triples/s; Runs: [12805,12750,12866,12782,12659]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 790,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 232 bytes; Runs: [788,790,790,791,790]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1096,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 342072 triples/s; Runs: [1080,1101,1080,1096,1106]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 240,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 671 bytes; Runs: [237,241,237,240,243]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12026,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 334984 triples/s; Runs: [11822,12126,12026,12011,12279]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 769,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 200 bytes; Runs: [763,825,763,828,769]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2623,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 416704 triples/s; Runs: [2555,2684,2591,2630,2623]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 268,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 257 bytes; Runs: [267,268,265,268,268]; Heap used: [53,53,53,55,53]; External: [88,88,88,88,88]"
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
          "id": "096191730d95f43a9d77c4cbc763756152e6f668",
          "message": "Reduce macOS runner usage for PRs (#2088)\n\nGitHub limits their use, which delays CI workflows from\nstarting when we have many parallel PRs.",
          "timestamp": "2026-12-05T15:58:34+01:00",
          "tree_id": "9dd185698feb26e259ff9e0dcd0ebd9455fb378d",
          "url": "https://github.com/comunica/comunica/commit/096191730d95f43a9d77c4cbc763756152e6f668"
        },
        "date": 1796484199860,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9908,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 359787 triples/s; Runs: [9830,9825,9933,10017,9908]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 784,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [782,784,786,785,778]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1358,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 276076 triples/s; Runs: [1365,1358,1363,1331,1344]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 242,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 677 bytes; Runs: [248,242,241,243,240]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 9823,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 410110 triples/s; Runs: [9946,9740,9823,9714,9883]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 795,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 207 bytes; Runs: [795,795,797,794,798]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1480,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 738523 triples/s; Runs: [1456,1480,1488,1489,1452]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 260,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 249 bytes; Runs: [260,266,255,262,257]; Heap used: [55,53,55,53,58]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [103,100,103,100,106]"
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
          "id": "4708b1cb001aba6de12cfc1d18ba11f4bf7a6c2d",
          "message": "Fix COUNT not ignoring all expression errors (#2116)",
          "timestamp": "2026-12-09T07:54:43+01:00",
          "tree_id": "28e5dee71eda9131a6d71ada6f6513cb6469f7a4",
          "url": "https://github.com/comunica/comunica/commit/4708b1cb001aba6de12cfc1d18ba11f4bf7a6c2d"
        },
        "date": 1796800453029,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12138,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 293687 triples/s; Runs: [12264,12138,12112,12093,12145]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 782,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [769,782,782,752,783]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 868,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 431925 triples/s; Runs: [859,879,868,847,886]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 240,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 671 bytes; Runs: [238,243,237,240,243]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 9959,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 404510 triples/s; Runs: [10080,9871,9931,10007,9959]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 795,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 207 bytes; Runs: [790,795,797,796,794]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2251,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 485568 triples/s; Runs: [2268,2253,2251,2202,2231]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 264,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 253 bytes; Runs: [265,264,263,264,265]; Heap used: [55,58,58,58,58]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 106,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 102 bytes; Runs: [103,106,106,106,106]"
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
          "id": "a3fa0a9d0e538a34f171cb9b15bad806180045aa",
          "message": "Fix triple term patterns not supported in variable-length property path endpoints (#2124)\n\nPaths like `?s :p+ <<( ?x :p ?y )>>` considered the triple term\nas a constant, so its inner variables were not bound to.",
          "timestamp": "2026-12-10T19:03:31+01:00",
          "tree_id": "48968b0a42279ffb39c96c9c9fbf64d61bda58d5",
          "url": "https://github.com/comunica/comunica/commit/a3fa0a9d0e538a34f171cb9b15bad806180045aa"
        },
        "date": 1796928047020,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 7978,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 446825 triples/s; Runs: [7985,7888,7750,8030,7978]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 777,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 229 bytes; Runs: [771,788,789,777,767]; Heap used: [350,350,350,350,350]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1349,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 277918 triples/s; Runs: [1349,1337,1391,1344,1349]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 245,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 685 bytes; Runs: [247,246,243,245,240]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12396,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 324985 triples/s; Runs: [12438,12272,12396,12254,12408]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 782,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 204 bytes; Runs: [778,782,810,779,791]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2639,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 414177 triples/s; Runs: [2637,2679,2586,2658,2639]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [268,264,264,267,267]; Heap used: [55,58,53,53,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [103,106,100,100,100]"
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
          "id": "842c8c639e4c79f7747ce36565365f315516fbfa",
          "message": "Merge remote-tracking branch 'origin/next/minor'",
          "timestamp": "2026-12-11T10:43:53+01:00",
          "tree_id": "30e2f5c18d83bf381eb2ed08efdc14113ca15778",
          "url": "https://github.com/comunica/comunica/commit/842c8c639e4c79f7747ce36565365f315516fbfa"
        },
        "date": 1796983626118,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12533,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 284431 triples/s; Runs: [12466,12558,12455,12533,12642]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 785,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [785,785,773,785,780]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 964,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 388912 triples/s; Runs: [1000,964,978,950,956]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 241,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 674 bytes; Runs: [236,238,245,241,242]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 9790,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 411493 triples/s; Runs: [9819,9704,9775,9790,9809]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 794,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 207 bytes; Runs: [798,793,792,794,856]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2362,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 462749 triples/s; Runs: [2173,2188,2398,2362,2473]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 268,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 257 bytes; Runs: [268,269,264,271,263]; Heap used: [53,53,53,53,53]; External: [88,88,88,88,88]"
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
        "date": 1796995566709,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 10255,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 347613 triples/s; Runs: [10120,10053,10255,10322,10266]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 785,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [785,787,778,787,784]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1454,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 257848 triples/s; Runs: [1435,1427,1463,1457,1454]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 242,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 677 bytes; Runs: [246,240,242,241,246]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12173,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 330938 triples/s; Runs: [12163,12279,12268,12065,12173]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 795,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 207 bytes; Runs: [775,795,807,840,779]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2658,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 411217 triples/s; Runs: [2658,2671,2633,2674,2648]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 266,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 255 bytes; Runs: [266,268,265,267,265]; Heap used: [56,56,58,53,56]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [103,103,106,100,103]"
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
          "id": "ac2c3565a014d47ac7cab0d77b292d9027c40169",
          "message": "Emphasize performance and use rdf-stores in READMEs (#2129)",
          "timestamp": "2026-12-11T14:41:05+01:00",
          "tree_id": "d8f82e8cbcc87695d5067fea42fd19e7cafe011f",
          "url": "https://github.com/comunica/comunica/commit/ac2c3565a014d47ac7cab0d77b292d9027c40169"
        },
        "date": 1796997478081,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9875,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 360990 triples/s; Runs: [9875,9868,9849,10067,10058]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 784,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [771,786,784,783,785]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1466,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 255737 triples/s; Runs: [1501,1410,1466,1569,1455]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 245,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 685 bytes; Runs: [245,245,244,242,246]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 13781,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 292324 triples/s; Runs: [13804,13766,13788,13781,13521]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 803,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 209 bytes; Runs: [811,841,802,793,803]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2390,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 457328 triples/s; Runs: [2356,2409,2390,2374,2454]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 268,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 257 bytes; Runs: [265,268,268,264,270]; Heap used: [58,58,53,56,58]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 106,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 102 bytes; Runs: [106,106,100,103,106]"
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
          "id": "7d23e1f0b9998937e4edcb9499a9b35c44bde852",
          "message": "Avoid an iterator per binding in CONSTRUCT and DELETE/INSERT with FlatMappingIterator (#2133)\n\nThe main benefit is for CONSTRUCT: queries producing many quads become 2.3–2.9x faster",
          "timestamp": "2026-12-15T14:41:09+01:00",
          "tree_id": "bb77cbe73f2e262ad05578eca6aefc86e4718c76",
          "url": "https://github.com/comunica/comunica/commit/7d23e1f0b9998937e4edcb9499a9b35c44bde852"
        },
        "date": 1797344150295,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 8563,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 416300 triples/s; Runs: [8566,8563,8540,8686,8489]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 783,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [773,790,783,788,771]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1107,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 338673 triples/s; Runs: [1144,1109,1092,1098,1107]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [243,243,244,247,241]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15212,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 264825 triples/s; Runs: [15194,15212,15160,15530,15421]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 797,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 207 bytes; Runs: [797,801,797,803,791]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2073,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 527262 triples/s; Runs: [2111,2042,2073,2081,2040]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 266,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 255 bytes; Runs: [265,266,269,265,267]; Heap used: [53,53,53,53,53]; External: [88,88,88,88,88]"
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
          "id": "d29801d0ba80ac6de62a19d7dbb127f9feede0b4",
          "message": "Avoid an iterator per binding in the blocking hash joins with FlatMappingIterator (#2138)",
          "timestamp": "2026-12-15T15:28:37+01:00",
          "tree_id": "7d4652815c7c3bac0941f95061a354032f04a980",
          "url": "https://github.com/comunica/comunica/commit/d29801d0ba80ac6de62a19d7dbb127f9feede0b4"
        },
        "date": 1797346506714,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 8942,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 398655 triples/s; Runs: [8842,8942,9164,9076,8825]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 793,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 233 bytes; Runs: [796,776,793,793,781]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1146,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 327147 triples/s; Runs: [1206,1134,1146,1150,1129]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 241,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 674 bytes; Runs: [244,241,241,239,242]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15274,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 263750 triples/s; Runs: [15205,15327,15274,15369,15274]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 798,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [798,790,800,797,799]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2152,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 507906 triples/s; Runs: [2133,2152,2187,2176,2143]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 266,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 255 bytes; Runs: [267,265,267,266,264]; Heap used: [59,59,59,56,59]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 106,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 102 bytes; Runs: [106,106,106,103,106]"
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
          "id": "08f869e93ea42b85cb7f347fdba6f777009427f3",
          "message": "Make STR maintain the original lexical form of date, time and duration literals (#2141)",
          "timestamp": "2026-12-18T13:49:10+01:00",
          "tree_id": "e0a93af8523d8d4cdc997b015634ffbfbd0a761e",
          "url": "https://github.com/comunica/comunica/commit/08f869e93ea42b85cb7f347fdba6f777009427f3"
        },
        "date": 1797602000574,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 10306,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 345893 triples/s; Runs: [10038,10657,10279,10306,10341]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 789,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 232 bytes; Runs: [791,787,790,773,789]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1112,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 337150 triples/s; Runs: [1157,1125,1112,1089,1092]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 240,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 671 bytes; Runs: [247,235,247,240,240]; Heap used: [73,73,73,73,73]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12084,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 333376 triples/s; Runs: [12084,12125,11917,12067,12256]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 809,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 211 bytes; Runs: [809,833,772,791,839]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2928,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 373297 triples/s; Runs: [2877,2963,2922,2965,2928]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 267,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 256 bytes; Runs: [264,267,269,269,265]; Heap used: [59,53,53,56,56]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [106,100,100,103,103]"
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
          "id": "ddbed61990fc87a3f937df7e857d30a182ed5086",
          "message": "Enhance issue comment messages for bug labels",
          "timestamp": "2026-12-19T11:32:37+01:00",
          "tree_id": "2d069feb6aad837cb93b379963f6352624b27320",
          "url": "https://github.com/comunica/comunica/commit/ddbed61990fc87a3f937df7e857d30a182ed5086"
        },
        "date": 1797678162471,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9995,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 356656 triples/s; Runs: [9974,10019,10046,9857,9995]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 787,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [791,784,786,787,791]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1481,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 253147 triples/s; Runs: [1451,1458,1481,1488,1487]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 246,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 688 bytes; Runs: [246,242,242,247,246]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12018,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 335207 triples/s; Runs: [11919,12117,12133,12018,11754]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 780,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 203 bytes; Runs: [780,821,770,830,775]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2702,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 404520 triples/s; Runs: [2751,2702,2691,2757,2655]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 273,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 262 bytes; Runs: [272,273,273,272,273]; Heap used: [56,53,56,53,53]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [103,100,103,100,100]"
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
          "id": "92fd6e100855b86d24cf8a3fd37350e9ca66e4bf",
          "message": "Fix broken backwards-compatibility on the SPARQL source actor (#2148)\n\nCloses #2147",
          "timestamp": "2026-12-19T12:17:00+01:00",
          "tree_id": "c2fb1b2d6ce4f49bf14918b659fdd38228b1d4ae",
          "url": "https://github.com/comunica/comunica/commit/92fd6e100855b86d24cf8a3fd37350e9ca66e4bf"
        },
        "date": 1797680551235,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9691,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 367844 triples/s; Runs: [9515,9741,9647,9853,9691]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 782,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [786,775,787,771,782]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,557,557,557,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 879,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 426520 triples/s; Runs: [846,855,895,892,879]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 243,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 680 bytes; Runs: [243,240,244,242,247]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 16667,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 241706 triples/s; Runs: [16667,16832,16839,16594,16490]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 800,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [810,794,796,800,808]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2133,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 512430 triples/s; Runs: [2133,2173,2121,2105,2191]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 272,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 261 bytes; Runs: [272,274,272,273,271]; Heap used: [56,53,53,53,53]; External: [88,88,88,88,88]"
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
        "date": 1797682365109,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9713,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 367011 triples/s; Runs: [10118,9533,9559,9713,9719]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 795,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 234 bytes; Runs: [795,782,795,795,788]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1100,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 340828 triples/s; Runs: [1100,1165,1187,1085,1078]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 247,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 691 bytes; Runs: [245,244,251,247,252]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 10501,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 383631 triples/s; Runs: [10881,10501,10087,10730,10045]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 801,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [767,804,801,837,800]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2025,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 539760 triples/s; Runs: [2025,2055,2034,1973,1976]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 270,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 259 bytes; Runs: [271,270,272,268,268]; Heap used: [59,59,53,59,59]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 106,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 102 bytes; Runs: [106,106,100,106,106]"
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
          "id": "f4673cb7edcda32bd72f790a708ad0ce21347239",
          "message": "Add CI check for previously published engine backwards-compat (#2149)\n\nThis should avoid issues like #2147 in the future.",
          "timestamp": "2026-12-19T13:49:20+01:00",
          "tree_id": "c836609898d7c81c4fd0c61dc810abe87c727ffd",
          "url": "https://github.com/comunica/comunica/commit/f4673cb7edcda32bd72f790a708ad0ce21347239"
        },
        "date": 1797685935557,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9651,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 369368 triples/s; Runs: [9554,9651,9636,9725,9761]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 785,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [790,787,785,785,780]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,557,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1080,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 347140 triples/s; Runs: [1074,1082,1063,1119,1080]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 246,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 688 bytes; Runs: [246,247,246,247,244]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12477,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 322875 triples/s; Runs: [13003,12637,12477,12357,11827]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 831,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 216 bytes; Runs: [848,786,834,789,831]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2629,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 415753 triples/s; Runs: [2626,2649,2639,2629,2605]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 268,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 257 bytes; Runs: [267,268,268,268,270]; Heap used: [56,56,56,59,59]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [103,103,103,106,106]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "98ac757f0c3833e31a0eaeb7191d022b978643b1",
          "message": "Update dependency bun to v1.5.0",
          "timestamp": "2026-12-21T01:07:31Z",
          "tree_id": "cbcaf622ae362a5ce77f0a9a33675c40ad691612",
          "url": "https://github.com/comunica/comunica/commit/98ac757f0c3833e31a0eaeb7191d022b978643b1"
        },
        "date": 1797855338653,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 8852,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 402708 triples/s; Runs: [9024,8867,8662,8852,8808]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 781,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 230 bytes; Runs: [793,782,780,781,779]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1069,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 350712 triples/s; Runs: [1059,1076,1069,1089,1057]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 245,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 685 bytes; Runs: [246,244,245,248,242]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 16124,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 249846 triples/s; Runs: [16124,15921,16070,16290,16179]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 798,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [792,799,798,798,798]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2880,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 379519 triples/s; Runs: [2760,2880,2908,2887,2833]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 272,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 261 bytes; Runs: [271,272,271,274,274]; Heap used: [53,53,53,56,56]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,103,103]"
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
          "id": "a8aea4adc73879b2104aecd1b724af6572017c50",
          "message": "Fix joins with property paths losing solutions over ordered sources (#2152)",
          "timestamp": "2026-12-22T16:26:47+01:00",
          "tree_id": "d9ae3a4f784b29ff7b25abd788959c280dd6751a",
          "url": "https://github.com/comunica/comunica/commit/a8aea4adc73879b2104aecd1b724af6572017c50"
        },
        "date": 1797954865088,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 8241,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 432566 triples/s; Runs: [8464,8062,8154,8461,8241]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 790,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 232 bytes; Runs: [790,777,792,793,786]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [558,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1410,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 265894 triples/s; Runs: [1428,1405,1672,1410,1393]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 696 bytes; Runs: [250,249,245,251,248]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 11354,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 354810 triples/s; Runs: [11354,11162,11792,11473,11245]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 767,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 200 bytes; Runs: [764,765,783,767,783]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2259,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 483849 triples/s; Runs: [2137,2259,2201,2371,2272]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 270,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 259 bytes; Runs: [272,266,271,266,270]; Heap used: [56,53,53,53,53]; External: [88,88,88,88,88]"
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
          "id": "0b0e51d522b879df061948a311bcde9e4b179345",
          "message": "Add Sparqloscope benchmark to CI (#2154)",
          "timestamp": "2026-12-23T09:37:39+01:00",
          "tree_id": "a7e14ff0773bd80a39cce0bde6f426a08a3d19ed",
          "url": "https://github.com/comunica/comunica/commit/0b0e51d522b879df061948a311bcde9e4b179345"
        },
        "date": 1798016379178,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12317,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 289419 triples/s; Runs: [12270,12317,12508,12653,12200]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 785,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [791,781,785,789,773]; Heap used: [351,351,351,351,351]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 558,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,558,558,558,558]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1068,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 351040 triples/s; Runs: [1068,1059,1037,1131,1091]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 247,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 691 bytes; Runs: [244,248,247,245,248]; Heap used: [73,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 10763,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 374293 triples/s; Runs: [11090,10704,10906,10763,10565]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 805,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 210 bytes; Runs: [782,805,784,862,809]; Heap used: [330,330,330,330,330]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 5968,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 333164 triples/s; Runs: [6035,5953,5968,6075,5948]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 463,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 244 bytes; Runs: [465,462,463,466,463]; Heap used: [148,148,148,148,148]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 250,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 132 bytes; Runs: [250,250,250,250,250]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2233,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 489482 triples/s; Runs: [2239,2209,2233,2304,2136]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 268,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 257 bytes; Runs: [268,268,271,270,268]; Heap used: [56,56,59,53,59]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [103,103,106,100,106]"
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
          "id": "569b2f0f8546b8cc4b75861ddbbae1c6dcc83882",
          "message": "Use the unique term keys of rdf-string (#2166)",
          "timestamp": "2026-12-23T19:27:22+01:00",
          "tree_id": "864890a1ef1391fed5b36cd50df99b97f7a733f1",
          "url": "https://github.com/comunica/comunica/commit/569b2f0f8546b8cc4b75861ddbbae1c6dcc83882"
        },
        "date": 1798051714920,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9398,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 379312 triples/s; Runs: [9398,9390,9383,9474,9403]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 795,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 234 bytes; Runs: [777,785,798,795,801]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 886,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 423150 triples/s; Runs: [867,893,867,886,892]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 245,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 685 bytes; Runs: [249,245,240,240,248]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12691,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 317431 triples/s; Runs: [12336,12691,12740,12895,12679]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 814,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 212 bytes; Runs: [787,821,842,814,787]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 4198,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 473636 triples/s; Runs: [4198,4307,4206,4139,4050]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 467,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 246 bytes; Runs: [476,470,465,467,457]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2026,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 539494 triples/s; Runs: [1994,2059,2069,2026,2017]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 272,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 261 bytes; Runs: [269,273,273,267,272]; Heap used: [54,54,54,59,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,100,100,106,100]"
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
          "id": "6ec6833e9d719304b525b90e838f9629545e9fdf",
          "message": "Fix SELECT DISTINCT over a triple pattern ignoring parts of some patterns (#2157)\n\nThis caused problems with repeated variables, GRAPH,\nunionDefaultGraph, and nested patterns.",
          "timestamp": "2026-12-23T20:39:09+01:00",
          "tree_id": "c0e93693fc633f3e755f5e7221eaea8fbde72b7a",
          "url": "https://github.com/comunica/comunica/commit/6ec6833e9d719304b525b90e838f9629545e9fdf"
        },
        "date": 1798056694856,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12398,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 287528 triples/s; Runs: [12460,12449,12398,12294,12350]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 787,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [781,787,790,787,786]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1096,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 342072 triples/s; Runs: [1101,1092,1092,1096,1116]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 244,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 682 bytes; Runs: [249,244,248,243,236]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12027,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 334956 triples/s; Runs: [12027,12002,12160,12010,12220]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 788,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 205 bytes; Runs: [791,788,844,785,768]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 5606,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 354678 triples/s; Runs: [5659,5577,5648,5606,5570]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 468,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 247 bytes; Runs: [468,468,464,468,461]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,250,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2056,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 531622 triples/s; Runs: [2063,2049,2041,2110,2056]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 272,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 261 bytes; Runs: [272,272,269,273,273]; Heap used: [54,54,57,57,57]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [100,100,103,103,103]"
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
          "id": "e4d82c1a73f34aa46195dd01786dcd0ac8f3789b",
          "message": "Fix crash when CLI output is piped (#2169)",
          "timestamp": "2026-12-24T06:55:33+01:00",
          "tree_id": "ea2d2f0952ad8c716d87028ab9f99a89af779b27",
          "url": "https://github.com/comunica/comunica/commit/e4d82c1a73f34aa46195dd01786dcd0ac8f3789b"
        },
        "date": 1798092525876,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12219,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 291740 triples/s; Runs: [12083,12279,12394,12139,12219]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 787,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [788,783,787,789,786]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1455,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 257671 triples/s; Runs: [1436,1454,1466,1489,1455]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 248,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 694 bytes; Runs: [250,252,248,246,247]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 11956,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 336945 triples/s; Runs: [11990,11956,11903,11690,11998]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 776,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 202 bytes; Runs: [768,790,777,776,766]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 4605,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 431775 triples/s; Runs: [4613,4586,4572,4742,4605]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 468,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 247 bytes; Runs: [471,460,468,473,466]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2627,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 416069 triples/s; Runs: [2675,2627,2657,2627,2619]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 273,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 262 bytes; Runs: [273,273,272,272,273]; Heap used: [54,57,54,57,54]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 100,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 96 bytes; Runs: [100,103,100,103,100]"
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
          "id": "adcca8cb4f574416df3525b407fe18d8efad085d",
          "message": "Fix filter pushdown creating cartesian products in joins (#2173)",
          "timestamp": "2026-12-24T11:23:17+01:00",
          "tree_id": "cbd5b4d9f10237729ae1b89b818542c497de98cb",
          "url": "https://github.com/comunica/comunica/commit/adcca8cb4f574416df3525b407fe18d8efad085d"
        },
        "date": 1798108925263,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12415,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 287134 triples/s; Runs: [12244,12471,12269,12419,12415]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 788,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 232 bytes; Runs: [790,788,786,788,788]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1137,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 329737 triples/s; Runs: [1118,1130,1241,1139,1137]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 246,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 688 bytes; Runs: [251,248,246,244,245]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15311,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 263112 triples/s; Runs: [15311,15446,15363,15125,15305]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 802,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 209 bytes; Runs: [787,786,803,803,802]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 5145,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 386457 triples/s; Runs: [4993,5145,5225,5031,5156]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 471,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 248 bytes; Runs: [471,490,470,472,465]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2831,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 386088 triples/s; Runs: [2790,2843,2782,2859,2831]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 271,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 260 bytes; Runs: [273,271,270,273,271]; Heap used: [57,57,54,54,54]; External: [88,88,88,88,88]"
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
          "id": "0d4d75f203124dd34217a0aecdf9a0ae9e30285a",
          "message": "Add FedShop federated benchmark to CI (#2175)",
          "timestamp": "2026-12-24T16:42:16+01:00",
          "tree_id": "8bc9660a8a442a3acf8e510503bdc178a2e0e46d",
          "url": "https://github.com/comunica/comunica/commit/0d4d75f203124dd34217a0aecdf9a0ae9e30285a"
        },
        "date": 1798128854129,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 10051,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 354668 triples/s; Runs: [10051,10193,10057,9944,9661]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 797,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 234 bytes; Runs: [803,799,797,789,796]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 853,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 439521 triples/s; Runs: [853,860,862,847,848]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 245,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 685 bytes; Runs: [245,243,243,247,249]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 15422,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 261219 triples/s; Runs: [15244,15364,15422,15805,15465]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 799,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [786,799,788,800,804]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 4716,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 421612 triples/s; Runs: [4799,4794,4714,4716,4716]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 471,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 248 bytes; Runs: [473,467,475,471,466]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2127,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 513876 triples/s; Runs: [2138,2127,2100,2086,2138]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 272,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 261 bytes; Runs: [272,273,270,271,273]; Heap used: [54,54,54,54,54]; External: [88,88,88,88,88]"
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
          "id": "0e3aa0e4d016d10f84851c0cfc42787e3616c0a4",
          "message": "Also split nested conjunctive filters for filter pushdown (#2176)\n\nPreviously, we would only split the top level,\nwhich missed opportunities for pushdown.",
          "timestamp": "2026-12-24T19:50:45+01:00",
          "tree_id": "7cec34c940d1bdefcbcc0cb87acff7de6adf9b26",
          "url": "https://github.com/comunica/comunica/commit/0e3aa0e4d016d10f84851c0cfc42787e3616c0a4"
        },
        "date": 1798139221738,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 10074,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 353859 triples/s; Runs: [9863,10148,10074,10224,9845]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 791,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 233 bytes; Runs: [795,791,788,792,791]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1105,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 339286 triples/s; Runs: [1105,1099,1115,1134,1102]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 245,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 685 bytes; Runs: [246,245,250,244,245]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 10942,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 368170 triples/s; Runs: [11114,11021,10776,10796,10942]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 783,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 204 bytes; Runs: [771,783,805,863,763]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 6152,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 323199 triples/s; Runs: [6099,6380,6179,6101,6152]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 465,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 245 bytes; Runs: [465,465,466,464,465]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2847,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 383918 triples/s; Runs: [2940,2847,2749,2722,2848]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 272,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 261 bytes; Runs: [273,272,268,272,272]; Heap used: [54,54,57,54,54]; External: [88,88,88,88,88]"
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
          "id": "5276fbddbd46b9d89bfd8e045466564d2418bf86",
          "message": "Fix equality of directional language-tagged strings (#2174)",
          "timestamp": "2026-12-25T09:36:24+01:00",
          "tree_id": "f6da04bcf7cc6fb5987476eb9f1d5a57baa61205",
          "url": "https://github.com/comunica/comunica/commit/5276fbddbd46b9d89bfd8e045466564d2418bf86"
        },
        "date": 1798188721983,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12084,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 294999 triples/s; Runs: [12127,12071,12101,12071,12084]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 794,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 234 bytes; Runs: [791,794,794,794,795]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 971,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 386108 triples/s; Runs: [982,959,971,977,942]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 246,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 688 bytes; Runs: [246,248,240,247,243]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 10020,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 402047 triples/s; Runs: [10327,9881,9911,10148,10020]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 797,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 207 bytes; Runs: [831,796,798,797,797]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 6367,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 312286 triples/s; Runs: [6352,6367,6400,6481,6282]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 464,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 245 bytes; Runs: [467,464,463,468,463]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1857,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 588591 triples/s; Runs: [1830,1853,1857,1942,1973]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 272,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 261 bytes; Runs: [275,272,272,270,273]; Heap used: [54,54,54,54,54]; External: [88,88,88,88,88]"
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
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "e6b71019bfca6b5e90139826f579c56e6e4adbd5",
          "message": "Update dependency webpack-cli to v8",
          "timestamp": "2026-12-28T05:57:50Z",
          "tree_id": "129cb688df381acd98591911fe23b6dad748cc2d",
          "url": "https://github.com/comunica/comunica/commit/e6b71019bfca6b5e90139826f579c56e6e4adbd5"
        },
        "date": 1798461017075,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 9624,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 370405 triples/s; Runs: [9878,9526,9588,9701,9624]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 788,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 232 bytes; Runs: [790,788,790,780,785]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1140,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 328869 triples/s; Runs: [1138,1140,1138,1148,1150]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 245,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 685 bytes; Runs: [247,245,243,243,247]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 12113,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 332578 triples/s; Runs: [12040,12080,12113,12399,12167]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 781,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 203 bytes; Runs: [783,781,775,813,773]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 4836,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 411150 triples/s; Runs: [4859,4834,4918,4804,4836]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 465,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 245 bytes; Runs: [464,471,464,467,465]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2750,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 397460 triples/s; Runs: [2726,2783,2750,2750,2692]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 272,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 261 bytes; Runs: [271,272,272,268,274]; Heap used: [54,54,54,54,57]; External: [88,88,88,88,88]"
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
          "id": "305c31afa5adf939589ff191342f1a6fe965a79f",
          "message": "Bump to release version v5.6.2",
          "timestamp": "2026-12-29T06:50:09+01:00",
          "tree_id": "0b976ad5c8cd6792900cd89ee6f9ae5e16157b69",
          "url": "https://github.com/comunica/comunica/commit/305c31afa5adf939589ff191342f1a6fe965a79f"
        },
        "date": 1798525276222,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 11057,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 322400 triples/s; Runs: [11057,11259,11000,10990,11247]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 748,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 220 bytes; Runs: [749,749,748,747,746]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1500,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 249941 triples/s; Runs: [1519,1482,1525,1472,1500]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 696 bytes; Runs: [249,249,247,248,250]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 14443,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 278925 triples/s; Runs: [14462,14443,14281,14447,14246]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 807,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 210 bytes; Runs: [792,845,838,807,804]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 4518,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 440089 triples/s; Runs: [4647,4567,4518,4409,4348]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 467,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 246 bytes; Runs: [469,465,465,468,467]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2759,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 396163 triples/s; Runs: [2739,2759,2780,2735,2773]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 273,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 262 bytes; Runs: [273,274,274,267,273]; Heap used: [54,54,54,54,54]; External: [88,88,88,88,88]"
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
          "id": "876562a11cd4a7082dded617bc41f60a33d52cc5",
          "message": "Fix REDUCED and distinct aggregates confusing different terms (#2205)",
          "timestamp": "2026-12-30T13:52:52+01:00",
          "tree_id": "06ce20be587daf801a50af8111112037ea879d02",
          "url": "https://github.com/comunica/comunica/commit/876562a11cd4a7082dded617bc41f60a33d52cc5"
        },
        "date": 1798636609775,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12799,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 278520 triples/s; Runs: [12943,12691,12689,12799,13303]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 786,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [774,788,786,786,787]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1448,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 258916 triples/s; Runs: [1438,1455,1466,1435,1448]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 246,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 688 bytes; Runs: [246,249,243,251,245]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 9599,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 419680 triples/s; Runs: [9207,9507,9708,9599,9705]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 829,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 216 bytes; Runs: [800,804,829,859,861]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 5472,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 363363 triples/s; Runs: [5417,5505,5472,5535,5461]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 466,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 246 bytes; Runs: [466,463,468,464,470]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,250,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2064,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 529561 triples/s; Runs: [2125,2064,2033,2087,2017]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 273,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 262 bytes; Runs: [274,274,269,272,273]; Heap used: [54,54,54,54,54]; External: [88,88,88,88,88]"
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
          "id": "29fb39228aaea77c10c94114d8f2392ac838116c",
          "message": "Optimize SELECT DISTINCT queries with FROM (#2196)",
          "timestamp": "2026-12-31T08:13:47+01:00",
          "tree_id": "63a8285dacf53c2d85b17ca8b64caa4a5591543d",
          "url": "https://github.com/comunica/comunica/commit/29fb39228aaea77c10c94114d8f2392ac838116c"
        },
        "date": 1798702637583,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 10525,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 338696 triples/s; Runs: [10961,10894,10335,10525,10513]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 798,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 235 bytes; Runs: [749,751,801,798,798]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1026,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 365410 triples/s; Runs: [1026,1029,1049,1019,999]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 247,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 691 bytes; Runs: [247,242,248,248,246]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 10417,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 386725 triples/s; Runs: [10584,10417,10390,10348,10604]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 844,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 220 bytes; Runs: [844,861,806,864,809]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 5234,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 379886 triples/s; Runs: [5310,5076,5240,5234,5207]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 465,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 245 bytes; Runs: [468,465,475,464,465]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2172,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 503229 triples/s; Runs: [2210,2172,2164,2187,2125]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 273,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 262 bytes; Runs: [273,274,271,273,272]; Heap used: [54,54,54,54,54]; External: [88,88,88,88,88]"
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
          "id": "c8ccdc6f65130b4ee57f3c9102bf3e1b79e695c5",
          "message": "Post performance and bundle size comparisons as one PR comment (#2208)",
          "timestamp": "2026-12-31T11:40:46+01:00",
          "tree_id": "7f2ef0badddfe3afea1073bdca44935570a85835",
          "url": "https://github.com/comunica/comunica/commit/c8ccdc6f65130b4ee57f3c9102bf3e1b79e695c5"
        },
        "date": 1798714647249,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 11979,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 297585 triples/s; Runs: [11979,12003,12088,11942,11828]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 787,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 231 bytes; Runs: [790,787,786,788,787]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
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
            "extra": "Triples: 374911; Throughput: 400974 triples/s; Runs: [935,984,911,939,899]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 246,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 688 bytes; Runs: [247,241,240,246,246]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 14811,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 271995 triples/s; Runs: [14736,14983,14811,14766,14865]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 800,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 208 bytes; Runs: [800,832,794,792,808]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 6290,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 316109 triples/s; Runs: [6153,6301,6290,6230,6323]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 463,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 244 bytes; Runs: [463,462,464,463,467]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,249]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 2494,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 438257 triples/s; Runs: [2531,2494,2495,2453,2462]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 271,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 260 bytes; Runs: [267,271,272,269,272]; Heap used: [57,54,54,54,57]; External: [88,88,88,88,88]"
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
          "id": "2cef17f41db23625a83b269d993cfa0437210f65",
          "message": "Bump jsonld-streaming-parser to fix JSON with `@context` not being parsed (#2213)",
          "timestamp": "2027-01-02T07:09:40+01:00",
          "tree_id": "429da958baae9f2d591164f668895fbb6b13359c",
          "url": "https://github.com/comunica/comunica/commit/2cef17f41db23625a83b269d993cfa0437210f65"
        },
        "date": 1798871466561,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bsbm-file-10k - ingestion time",
            "value": 12571,
            "unit": "ms",
            "extra": "Triples: 3564773; Throughput: 283571 triples/s; Runs: [12362,12611,12571,12414,12715]"
          },
          {
            "name": "bsbm-file-10k - memory after ingestion",
            "value": 790,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 232 bytes; Runs: [790,790,790,791,790]; Heap used: [352,352,352,352,352]; External: [248,248,248,248,248]"
          },
          {
            "name": "bsbm-file-10k - store size after ingestion",
            "value": 557,
            "unit": "MiB",
            "extra": "Triples: 3564773; Per triple: 164 bytes; Runs: [557,557,557,557,557]"
          },
          {
            "name": "bsbm-file - ingestion time",
            "value": 1127,
            "unit": "ms",
            "extra": "Triples: 374911; Throughput: 332663 triples/s; Runs: [1132,1096,1130,1103,1127]"
          },
          {
            "name": "bsbm-file - memory after ingestion",
            "value": 246,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 688 bytes; Runs: [246,247,248,245,243]; Heap used: [74,74,74,74,74]; External: [32,32,32,32,32]"
          },
          {
            "name": "bsbm-file - store size after ingestion",
            "value": 64,
            "unit": "MiB",
            "extra": "Triples: 374911; Per triple: 179 bytes; Runs: [64,64,64,64,64]"
          },
          {
            "name": "ldbc-snb-file - ingestion time",
            "value": 11503,
            "unit": "ms",
            "extra": "Triples: 4028513; Throughput: 350214 triples/s; Runs: [11499,11503,11544,11596,11497]"
          },
          {
            "name": "ldbc-snb-file - memory after ingestion",
            "value": 782,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 204 bytes; Runs: [782,783,771,782,767]; Heap used: [331,331,331,331,331]; External: [284,284,284,284,284]"
          },
          {
            "name": "ldbc-snb-file - store size after ingestion",
            "value": 573,
            "unit": "MiB",
            "extra": "Triples: 4028513; Per triple: 149 bytes; Runs: [573,573,573,573,573]"
          },
          {
            "name": "sparqloscope-file - ingestion time",
            "value": 6775,
            "unit": "ms",
            "extra": "Triples: 1988323; Throughput: 293479 triples/s; Runs: [6775,6676,6805,6708,6804]"
          },
          {
            "name": "sparqloscope-file - memory after ingestion",
            "value": 467,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 246 bytes; Runs: [466,462,467,469,470]; Heap used: [149,149,149,149,149]; External: [142,142,142,142,142]"
          },
          {
            "name": "sparqloscope-file - store size after ingestion",
            "value": 249,
            "unit": "MiB",
            "extra": "Triples: 1988323; Per triple: 131 bytes; Runs: [249,249,249,249,250]"
          },
          {
            "name": "watdiv-file - ingestion time",
            "value": 1489,
            "unit": "ms",
            "extra": "Triples: 1093014; Throughput: 734059 triples/s; Runs: [1480,1750,1489,1441,1706]"
          },
          {
            "name": "watdiv-file - memory after ingestion",
            "value": 272,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 261 bytes; Runs: [269,270,272,273,272]; Heap used: [57,57,54,54,57]; External: [88,88,88,88,88]"
          },
          {
            "name": "watdiv-file - store size after ingestion",
            "value": 103,
            "unit": "MiB",
            "extra": "Triples: 1093014; Per triple: 99 bytes; Runs: [103,103,100,100,103]"
          }
        ]
      }
    ]
  }
}