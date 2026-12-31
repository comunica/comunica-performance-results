window.BENCHMARK_DATA = {
  "lastUpdate": 1798716746559,
  "repoUrl": "https://github.com/comunica/comunica",
  "entries": {
    "Benchmarks total results": [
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
        "date": 1795795344914,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 147.79999999999998,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 14491.666666666668,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 48.291,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 73.32100000000001,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1475.939,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 17527,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 255723,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 94474,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 146981.66666666666,
            "unit": "ms"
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
        "date": 1795879446647,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 220.4,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 23918.666666666668,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 42.70199999999999,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 74.56300000000002,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1164.453,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 14223.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 160435,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 85086,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 255692.66666666666,
            "unit": "ms"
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
        "date": 1795896170061,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 152.2,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 15296.999999999996,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 34.787000000000006,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 58.047,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1358.5359999999998,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 14730.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 281634,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 74195,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 208102.33333333326,
            "unit": "ms"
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
        "date": 1795939568900,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 223.20000000000002,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 14282.000000000002,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 36.154999999999994,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 67.134,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1175.3159999999998,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 12888,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 217951,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 40591,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 180053.6666666667,
            "unit": "ms"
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
        "date": 1795971339360,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 221.99999999999997,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 18525.666666666664,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 31.935,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 99.65199999999999,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1103.892,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 17205,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 216115,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 44141,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 215609.66666666663,
            "unit": "ms"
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
        "date": 1795972870630,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 168.39999999999995,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 14213.333333333336,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 47.857,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 84.327,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1588.1880000000003,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 11933,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 231031,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 44961,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 218154.00000000006,
            "unit": "ms"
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
        "date": 1795981460908,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 198.20000000000002,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 24040.666666666675,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 27.827,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 76.34800000000001,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1536.7,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 15203,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 197288,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 18712,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 221862.6666666667,
            "unit": "ms"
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
        "date": 1796064108761,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 234.99999999999997,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 24700.666666666664,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 32.569,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 68.201,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1411.2890000000002,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 13756.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 323365,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 15078,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 190006.33333333328,
            "unit": "ms"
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
        "date": 1796069014727,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 236.19999999999993,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 20402,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 27.026,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 92.99099999999999,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1169.837,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 14890.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 255074,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 21715,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 134108.66666666666,
            "unit": "ms"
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
        "date": 1796246749523,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 159.79999999999995,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 16601.66666666666,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 44.847,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 86.14000000000003,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1212.0230000000001,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 19029,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 206495,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 19274,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 264495.3333333333,
            "unit": "ms"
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
        "date": 1796312863944,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 151.79999999999995,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 25062.666666666668,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 30.638999999999996,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 66.843,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1574.481,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 13469.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 265265,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 15307,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 155701,
            "unit": "ms"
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
        "date": 1796318051937,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 174.39999999999998,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 18239,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 44.75000000000001,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 74.04099999999998,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1091.2040000000002,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 11509,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 271910,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 15978,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 276503,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 20968,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 231052,
            "unit": "ms"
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
        "date": 1796398488863,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 230.99999999999997,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 13693,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 33.01,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 96.27800000000002,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1457.794,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 15035.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 267976,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 18614,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 393832,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 16982,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 214825.00000000006,
            "unit": "ms"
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
        "date": 1796404221260,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 222.59999999999997,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 22663.000000000004,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 43.75399999999999,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 99.414,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1588.864,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 14021,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 217895,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 11417,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 362383,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 13824,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 158390.33333333326,
            "unit": "ms"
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
        "date": 1796415447987,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 221.4,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 22316.000000000004,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 32.948,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 100.82400000000001,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1015.326,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 9639.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 211565,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 9144,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 375911,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 16083,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 155629.6666666667,
            "unit": "ms"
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
        "date": 1796465112509,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 145.20000000000005,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 24367.333333333336,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 54.147999999999996,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 94.241,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1565.623,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 11079.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 249758,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 13274,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 323566,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 14288,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 207631.6666666667,
            "unit": "ms"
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
        "date": 1796481538602,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 229.40000000000003,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 17770,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 48.41300000000001,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 74.21399999999998,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1157.661,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 13833.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 199812,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 10844,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 250651,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 16524,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 238335.33333333334,
            "unit": "ms"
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
        "date": 1796495381444,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 221.8,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 15255.000000000002,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 32.465999999999994,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 77.4,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1515.78,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 17168,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 200397,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 16414,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 240163,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 11191,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 173749.66666666666,
            "unit": "ms"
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
        "date": 1796499148583,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 199.39999999999995,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 19146.666666666668,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 32.045,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 89.90599999999999,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1225.66,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 16803.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 252306,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 11754,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 303795,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 12333,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 149727,
            "unit": "ms"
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
        "date": 1796542512197,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 220.59999999999994,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 13691.666666666666,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 44.395999999999994,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 73.783,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1426.9370000000004,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 17446,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 208610,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 9487,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 21530,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 17006,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 190055.33333333326,
            "unit": "ms"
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
        "date": 1796556835500,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 148.00000000000003,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 18948.66666666667,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 45.952000000000005,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 75.012,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1559.491,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 11735.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 262660,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 11429,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 13706,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 13082,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 147797.33333333337,
            "unit": "ms"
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
        "date": 1796569027265,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 159,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 24345.666666666664,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 43.900000000000006,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 75.01100000000001,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1173.5060000000003,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 9950,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 216880,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 13410,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 18248,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 12825,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 185440.00000000003,
            "unit": "ms"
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
        "date": 1796572855259,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 220.4,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 27577.333333333336,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 35.29900000000001,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 80.21900000000001,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1183.8250000000003,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 16892.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 286970,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 16252,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 19222,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 11001,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 151046.00000000006,
            "unit": "ms"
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
        "date": 1796585278820,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 178,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 24185,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 32.357,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 99.43599999999999,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1134.454,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 17426.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 220239,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 10201,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 18019,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 9881,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 212690.99999999997,
            "unit": "ms"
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
        "date": 1796662134804,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 220.79999999999998,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 18962.333333333336,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 38.751999999999995,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 99.95499999999998,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1147.9879999999998,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 18156.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 256385,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 15153,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 13869,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 10919,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 146402.66666666666,
            "unit": "ms"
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
        "date": 1796667436662,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 185.40000000000003,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 18170.999999999993,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 43.072,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 106.20299999999999,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1255.0680000000002,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 10989.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 276110,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 15170,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 15464,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 9992,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 224517.33333333334,
            "unit": "ms"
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
        "date": 1796750596532,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 159.00000000000003,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 24130.666666666668,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 37.34799999999999,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 69.1,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1124.686,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 14793,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 229018,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 15348,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 15327,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 14953,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 161156.33333333328,
            "unit": "ms"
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
        "date": 1796754005781,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 250.4,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 24419.000000000004,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 46.647,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 87.57499999999999,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1159.8920000000003,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 11434,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 268945,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 14837,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 15491,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 9678,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 157204.66666666666,
            "unit": "ms"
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
        "date": 1796801273777,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 147.4,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 20204.00000000001,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 51.251999999999995,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 64.60799999999999,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1357.1719999999998,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 17256.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 276596,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 7737,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 19228,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 13877,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 229284,
            "unit": "ms"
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
        "date": 1796806026980,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 186,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 21743.666666666664,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 39.481,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 97.43700000000001,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1474.629,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 14052.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 224978,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 13170,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12842,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 8788,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 253641.66666666666,
            "unit": "ms"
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
        "date": 1796811606154,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 200.19999999999996,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 22820.999999999996,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 43.08,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 89.337,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 988.752,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 15335.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 208392,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 13782,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 21452,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 14415,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 223026.6666666667,
            "unit": "ms"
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
        "date": 1796978684486,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 190.00000000000003,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 22841,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 46.758,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 71.871,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1282.5549999999998,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 17371.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 232323,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 10761,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 16749,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 11713,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 147092.66666666666,
            "unit": "ms"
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
        "date": 1798057877426,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 150.4,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 18608.666666666664,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 43.032,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 67.64099999999999,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1313.2489999999996,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 11411.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 206047,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 235477,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 7834,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 19738,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 9645,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 193882.00000000003,
            "unit": "ms"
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
        "date": 1798082264539,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 150.8,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 27238.333333333336,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 30.616000000000003,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 94.358,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 994.717,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 16843.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 321457,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 312130,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 12164,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 14489,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 12723,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 191590.66666666663,
            "unit": "ms"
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
        "date": 1798083816116,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 210.59999999999994,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 20124.000000000004,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 43.053,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 63.56099999999999,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1559.3439999999998,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 12994,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 184918,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 124770,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 13686,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12816,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 12807,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 207885.33333333328,
            "unit": "ms"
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
        "date": 1798087240250,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 160,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 13360.333333333334,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 35.486999999999995,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 53.304,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1349.282,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 15016,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 205390,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 109910,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 10627,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 15005,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 10670,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 232551.33333333334,
            "unit": "ms"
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
        "date": 1798088437976,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 154.6,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 25792.666666666668,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 42.699999999999996,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 80.46899999999998,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1314.4789999999998,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 9490.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 252809,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 142041,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 9103,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 18992,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 9454,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 147709,
            "unit": "ms"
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
        "date": 1798093354347,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 143.60000000000002,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 19172.66666666666,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 28.945999999999998,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 78.94599999999998,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1167.8909999999998,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 13702.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 175241,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 146749,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 11365,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 15078,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 8240,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 145915.66666666663,
            "unit": "ms"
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
        "date": 1798096862989,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 230.40000000000003,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 21558.333333333343,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 31.521,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 78.67099999999998,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1095.55,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 14924,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 184250,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 76363,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 7929,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 13495,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 12851,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 153303.66666666663,
            "unit": "ms"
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
        "date": 1798098231241,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 150.2,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 26021.66666666667,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 42.93599999999999,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 88.079,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1461.7549999999999,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 10594.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 220982,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 38104,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 10477,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 19418,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 8347,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 198153.33333333334,
            "unit": "ms"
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
        "date": 1798130805855,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 152.8,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 14940,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 50.330000000000005,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 76.182,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1425.6249999999998,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 13737,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 195787,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 31349,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 13125,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 20690,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 14058,
            "unit": "ms"
          },
          {
            "name": "FedShop-File",
            "value": 7085,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 231647.66666666663,
            "unit": "ms"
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
        "date": 1798215028664,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 181.20000000000002,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 18162.333333333343,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 42.940000000000005,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 63.068,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1017.246,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 14411.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 277057,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 38071,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 10811,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 17711,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 11732,
            "unit": "ms"
          },
          {
            "name": "FedShop-File",
            "value": 5583,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 231996,
            "unit": "ms"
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
        "date": 1798283478439,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 227.59999999999997,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 16752.999999999996,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 39.196000000000005,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 70.937,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1134.9149999999997,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 13224.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 288023,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 32124,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 13685,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 15366,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 8941,
            "unit": "ms"
          },
          {
            "name": "FedShop-File",
            "value": 5870,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 203203.6666666667,
            "unit": "ms"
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
        "date": 1798293929547,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 180.39999999999998,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 23556.666666666664,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 33.641999999999996,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 57.995999999999995,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1373.5890000000002,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 13345.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 247112,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 33298,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 7524,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 16570,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 11631,
            "unit": "ms"
          },
          {
            "name": "FedShop-File",
            "value": 5354,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 148945,
            "unit": "ms"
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
        "date": 1798295099299,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 151,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 17062.666666666668,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 25.139999999999997,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 53.4,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1682.9170000000001,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 12124,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 194302,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 43180,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 7823,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 15075,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 11073,
            "unit": "ms"
          },
          {
            "name": "FedShop-File",
            "value": 6769,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 160265.99999999994,
            "unit": "ms"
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
        "date": 1798315469980,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 178.20000000000005,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 25032.999999999996,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 31.771000000000004,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 58.467000000000006,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1065.904,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 11997.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 167994,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 48704,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 5862,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 8237,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 8579,
            "unit": "ms"
          },
          {
            "name": "FedShop-File",
            "value": 8083,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 165085.3333333333,
            "unit": "ms"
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
        "date": 1798358293509,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 140.4,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 25009.666666666664,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 46.982,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 55.415000000000006,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 920.902,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 10184.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 322780,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 50223,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 6016,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 5918,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 6299,
            "unit": "ms"
          },
          {
            "name": "FedShop-File",
            "value": 8267,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 145503,
            "unit": "ms"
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
        "date": 1798370181663,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 165.60000000000005,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 22763.333333333343,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 33.325,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 63.191,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 992.3299999999999,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 9123,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 187407,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 50478,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 8659,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 8074,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 8122,
            "unit": "ms"
          },
          {
            "name": "FedShop-File",
            "value": 5050,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 241592.3333333333,
            "unit": "ms"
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
        "date": 1798466079126,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 190.4,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 24952.999999999993,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 40.783,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 71.84799999999998,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1614.4279999999999,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 14473.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 296511,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 43753,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 8703,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 7126,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 7892,
            "unit": "ms"
          },
          {
            "name": "FedShop-File",
            "value": 8029,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 193767.3333333333,
            "unit": "ms"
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
        "date": 1798484990788,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 187.00000000000003,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 17666.33333333334,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 27.875,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 59.217999999999996,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1432.1889999999999,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 8611,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 316793,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 35096,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 6054,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 6447,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 8644,
            "unit": "ms"
          },
          {
            "name": "FedShop-File",
            "value": 5608,
            "unit": "ms"
          },
          {
            "name": "WatDiv-HDT-100",
            "value": 1328.6666666666667,
            "unit": "ms"
          },
          {
            "name": "WatDiv-HDT-100-HTTP",
            "value": 5123.333333333334,
            "unit": "ms"
          },
          {
            "name": "BSBM-HDT-10k",
            "value": 61.522,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 197455.33333333326,
            "unit": "ms"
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
        "date": 1798545605907,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 243.4,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 24540.333333333332,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 44.248,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 75.24700000000001,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 944.161,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 9204.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 321199,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 31596,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 6028,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 6957,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 9405,
            "unit": "ms"
          },
          {
            "name": "FedShop-File",
            "value": 5540,
            "unit": "ms"
          },
          {
            "name": "WatDiv-HDT-100",
            "value": 870.6666666666669,
            "unit": "ms"
          },
          {
            "name": "WatDiv-HDT-100-HTTP",
            "value": 7021.666666666666,
            "unit": "ms"
          },
          {
            "name": "BSBM-HDT-10k",
            "value": 74.67599999999999,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 247371.66666666666,
            "unit": "ms"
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
        "date": 1798548226932,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 157.6,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 18371.666666666668,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 39.028,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 79.13700000000001,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1571.1870000000001,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 13589,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 223004,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 35222,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 8872,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 5613,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 7848,
            "unit": "ms"
          },
          {
            "name": "FedShop-File",
            "value": 5215,
            "unit": "ms"
          },
          {
            "name": "WatDiv-HDT-100",
            "value": 878.6666666666667,
            "unit": "ms"
          },
          {
            "name": "WatDiv-HDT-100-HTTP",
            "value": 5845.666666666666,
            "unit": "ms"
          },
          {
            "name": "BSBM-HDT-10k",
            "value": 95.758,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 248588.66666666666,
            "unit": "ms"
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
        "date": 1798637407154,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 185.99999999999994,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 17368.666666666675,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 46.09700000000001,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 64.54899999999999,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1619.212,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 8281,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 213502,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 54696,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 5480,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 6894,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 6314,
            "unit": "ms"
          },
          {
            "name": "FedShop-File",
            "value": 5953,
            "unit": "ms"
          },
          {
            "name": "WatDiv-HDT-100",
            "value": 1111.6666666666665,
            "unit": "ms"
          },
          {
            "name": "WatDiv-HDT-100-HTTP",
            "value": 6782.333333333333,
            "unit": "ms"
          },
          {
            "name": "BSBM-HDT-10k",
            "value": 66.18299999999999,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 192346,
            "unit": "ms"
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
        "date": 1798639519115,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 138,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 16233.333333333334,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 34.571,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 64.344,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1158.1580000000001,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 12098.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 182703,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 47264,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 6451,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 7376,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 7884,
            "unit": "ms"
          },
          {
            "name": "FedShop-File",
            "value": 4316,
            "unit": "ms"
          },
          {
            "name": "WatDiv-HDT-100",
            "value": 1479.9999999999993,
            "unit": "ms"
          },
          {
            "name": "WatDiv-HDT-100-HTTP",
            "value": 5928.000000000001,
            "unit": "ms"
          },
          {
            "name": "BSBM-HDT-10k",
            "value": 55.243,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 225694.66666666666,
            "unit": "ms"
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
        "date": 1798641500886,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 172.2,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 16344.33333333333,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 38.447,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 53.085,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1529.6960000000006,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 7187,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 240700,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 51831,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 8667,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 5466,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 6383,
            "unit": "ms"
          },
          {
            "name": "FedShop-File",
            "value": 5209,
            "unit": "ms"
          },
          {
            "name": "WatDiv-HDT-100",
            "value": 862.6666666666667,
            "unit": "ms"
          },
          {
            "name": "WatDiv-HDT-100-HTTP",
            "value": 6673.333333333333,
            "unit": "ms"
          },
          {
            "name": "BSBM-HDT-10k",
            "value": 67.882,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 182104.33333333328,
            "unit": "ms"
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
        "date": 1798710944382,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 220.2,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 15468.333333333334,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 43.65000000000001,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 64.37500000000001,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1261.517,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 8243.5,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 351122,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 34517,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 5949,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 8401,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 5480,
            "unit": "ms"
          },
          {
            "name": "FedShop-File",
            "value": 7363,
            "unit": "ms"
          },
          {
            "name": "WatDiv-HDT-100",
            "value": 924.6666666666669,
            "unit": "ms"
          },
          {
            "name": "WatDiv-HDT-100-HTTP",
            "value": 6612.000000000001,
            "unit": "ms"
          },
          {
            "name": "BSBM-HDT-10k",
            "value": 92.886,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 146910.33333333334,
            "unit": "ms"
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
        "date": 1798716744891,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "WatDiv-File",
            "value": 134.4,
            "unit": "ms"
          },
          {
            "name": "WatDiv-TPF",
            "value": 16194.333333333332,
            "unit": "ms"
          },
          {
            "name": "BSBM-File",
            "value": 44.264999999999986,
            "unit": "ms"
          },
          {
            "name": "BSBM-File-10k",
            "value": 73.42399999999999,
            "unit": "ms"
          },
          {
            "name": "BSBM-TPF",
            "value": 1275.2299999999998,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-File",
            "value": 12505,
            "unit": "ms"
          },
          {
            "name": "LDBC-SNB-BI-File",
            "value": 276538,
            "unit": "ms"
          },
          {
            "name": "Sparqloscope-File",
            "value": 49163,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File",
            "value": 8288,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 6595,
            "unit": "ms"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 6129,
            "unit": "ms"
          },
          {
            "name": "FedShop-File",
            "value": 4850,
            "unit": "ms"
          },
          {
            "name": "WatDiv-HDT-100",
            "value": 1181.6666666666665,
            "unit": "ms"
          },
          {
            "name": "WatDiv-HDT-100-HTTP",
            "value": 5673.333333333335,
            "unit": "ms"
          },
          {
            "name": "BSBM-HDT-10k",
            "value": 60.922000000000004,
            "unit": "ms"
          },
          {
            "name": "Web",
            "value": 184654.3333333333,
            "unit": "ms"
          }
        ]
      }
    ]
  }
}