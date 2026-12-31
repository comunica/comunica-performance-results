window.BENCHMARK_DATA = {
  "lastUpdate": 1798716754724,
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
        "date": 1795939577296,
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
            "value": 15772,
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
          "id": "5061287d94370a842718cd5872a4e90a9f516cf7",
          "message": "Reuse results of identical bound operations in bind joins (#1983)\n\nThis reduces the number of (identical) HTTP requests in federated queries.",
          "timestamp": "2026-11-29T17:32:42+01:00",
          "tree_id": "ee690e7d85abfacef920110587dfc5289dc32969",
          "url": "https://github.com/comunica/comunica/commit/5061287d94370a842718cd5872a4e90a9f516cf7"
        },
        "date": 1795971346412,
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
            "value": 5651,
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
          "id": "1f66533ed4429bd32bf5601e0274ebbd54529844",
          "message": "Set default block size of bound join to 25 (#1987)\n\nIn practise this leads to better performance than 16.",
          "timestamp": "2026-11-29T18:03:23+01:00",
          "tree_id": "bd44ecc1ebc032f7a37266cffb281b3efc60461b",
          "url": "https://github.com/comunica/comunica/commit/1f66533ed4429bd32bf5601e0274ebbd54529844"
        },
        "date": 1795972878791,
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
            "value": 4883,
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
          "id": "a974ee02a6b117be29aad6b442bd8a1258d6bfe7",
          "message": "Abort SPARQL requests when results are not fully consumed (#1996)",
          "timestamp": "2026-11-29T18:59:13+01:00",
          "tree_id": "3cdc8860dd6ddc025094073eec09543e4de5adc5",
          "url": "https://github.com/comunica/comunica/commit/a974ee02a6b117be29aad6b442bd8a1258d6bfe7"
        },
        "date": 1795981469004,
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
            "value": 4837,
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
          "id": "8cb60eac5e6b37b1523c61d0ed19a090239f1d6f",
          "message": "Join bound values inside filters and BINDs to SPARQL endpoints (#1990)\n\nWhen passing bindings as VALUES to SPARQL endpoints,\nbindings would be passed in a separate outer join operation,\noutside of FILTERS and BINDs.\nSince many engines do not optimize such joins, we push the\nVALUES deeper where possible so they are executed more\nefficiently.",
          "timestamp": "2026-11-30T19:24:07+01:00",
          "tree_id": "843bd6a4fffbdc03eca15c0775d27a97e4d22409",
          "url": "https://github.com/comunica/comunica/commit/8cb60eac5e6b37b1523c61d0ed19a090239f1d6f"
        },
        "date": 1796064117986,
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
            "value": 4798,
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
          "id": "31cf98a71ca3b6183800a20cd73cf65d5ec59eea",
          "message": "Fix filters being pushed down incorrectly for undef variables (#2072)",
          "timestamp": "2026-11-30T20:07:15+01:00",
          "tree_id": "6da856992b559b3c20ea5f206c44c3e9b8bc5e72",
          "url": "https://github.com/comunica/comunica/commit/31cf98a71ca3b6183800a20cd73cf65d5ec59eea"
        },
        "date": 1796069024596,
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
            "value": 4785,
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
          "id": "5cdcb2b0aeeeef7be0db5af1ab98c1ab0f9b665f",
          "message": "Avoid flow-mode for streams within EXISTS (#2019)\n\nWe now only read the first binding, instead of eagerly starting\nthe full internal bindingsstream.",
          "timestamp": "2026-12-02T21:02:22+01:00",
          "tree_id": "558d5e73348d3937e40c2fe5e8b4742d6b4fa378",
          "url": "https://github.com/comunica/comunica/commit/5cdcb2b0aeeeef7be0db5af1ab98c1ab0f9b665f"
        },
        "date": 1796246767359,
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
            "value": 4786,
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
          "id": "d959f2887caed424c2b6e3e38cb28ab57f1097ae",
          "message": "Also fully emit VoID metadata for the default graph (#2016)",
          "timestamp": "2026-12-03T16:32:42+01:00",
          "tree_id": "6d5c7861784891a23062b9a33c957804c69ded66",
          "url": "https://github.com/comunica/comunica/commit/d959f2887caed424c2b6e3e38cb28ab57f1097ae"
        },
        "date": 1796312875088,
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
            "value": 4783,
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
          "id": "11976a1ff6344a30fa3f29244d6754f861366a83",
          "message": "Also run LargeRDFBench with ASK and VoID in CI (#2020)",
          "timestamp": "2026-12-03T17:23:39+01:00",
          "tree_id": "e2e6cb019edd00b6ab7b73b20124984cca7a8f9b",
          "url": "https://github.com/comunica/comunica/commit/11976a1ff6344a30fa3f29244d6754f861366a83"
        },
        "date": 1796318062345,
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
            "value": 4807,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 217958,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2661,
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
          "id": "f691861630363a0affb95d993d0a4385a2a73e0d",
          "message": "Add an optional bound join that sends optional bindings in blocks to sources (#1988)\n\nThis significantly improves the performance of OPTIONALs in federated queries.",
          "timestamp": "2026-12-04T16:16:58+01:00",
          "tree_id": "2ee8ff5358c2a4bc15c9c59167f05bc734c76ae7",
          "url": "https://github.com/comunica/comunica/commit/f691861630363a0affb95d993d0a4385a2a73e0d"
        },
        "date": 1796398500223,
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
            "value": 3948,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 218640,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2819,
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
          "id": "a9f666437ff6e4dabf675deae5596da1942f2cb0",
          "message": "Add Filter Equality Join optimize actor (#2002)\n\nWhen join entries are implicitly joined through FILTER\nexpressions such as `FILTER(STR(?x) = STR(?y))`,\nthis optimize actor now adds explicit variables to both\njoin entries so that our join optimizers can produce better\nquery plans.",
          "timestamp": "2026-12-04T17:52:14+01:00",
          "tree_id": "465bc9e39cd118c8eea4b5f3f9d50aa9a4c7b802",
          "url": "https://github.com/comunica/comunica/commit/a9f666437ff6e4dabf675deae5596da1942f2cb0"
        },
        "date": 1796404233637,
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
            "value": 3952,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 218696,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2828,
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
          "id": "9d3e341ea576932f7ff215abf51965c3013c3617",
          "message": "Enable cardinalityEstimateConstruction by default (#2018)\n\nWe now have empirical proof that overall federation performance\nimproves if we estimate cardinalities of non-triple-patterns\ninstead of sending COUNT queries for those more complex queries.\nSo the estimations are accurate enough.",
          "timestamp": "2026-12-04T18:35:34+01:00",
          "tree_id": "cb088ab98fcde1303f934da7737d8435e654518b",
          "url": "https://github.com/comunica/comunica/commit/9d3e341ea576932f7ff215abf51965c3013c3617"
        },
        "date": 1796415456651,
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
            "value": 4001,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 218679,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2264,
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
          "id": "8621b86ef4fd6e5aca893b62544112f83fb1937f",
          "message": "Only pass relevant variables in bind-source joins (#2011)\n\nThe bind-source join passed all variables of its left bindings to the source,\neven if they were not necessary, which produced unnecessary overhead.",
          "timestamp": "2026-12-05T10:17:26+01:00",
          "tree_id": "41cbad2edcfdca18afebd8214ead8cb00a71c05a",
          "url": "https://github.com/comunica/comunica/commit/8621b86ef4fd6e5aca893b62544112f83fb1937f"
        },
        "date": 1796465123372,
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
            "value": 4044,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 218675,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2262,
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
          "id": "3b281cdc561fe223498943addd56e9a37cd3cfb4",
          "message": "Use different variables for each batched ASK query (#2035)\n\nThis should not be necessary, but some endpoints, such as\nBeeld en Geluid (https://cat.apis.beeldengeluid.nl/sparql) will\nincorrectly correlate variables over independent EXISTS blocks.",
          "timestamp": "2026-12-05T14:22:41+01:00",
          "tree_id": "56eb9f2a7997037e3ec9a9ace120bafa43906143",
          "url": "https://github.com/comunica/comunica/commit/3b281cdc561fe223498943addd56e9a37cd3cfb4"
        },
        "date": 1796481549501,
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
            "value": 4498,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 218628,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: [C2]"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2701,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1796495389184,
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
            "value": 4525,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 218625,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: [C2]"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2669,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1796499155502,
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
            "value": 4497,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 218630,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: [C2]"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2664,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1796542518988,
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
            "value": 3826,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12068,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2531,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1796556842751,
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
            "value": 3827,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12106,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2526,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1796569034437,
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
            "value": 3828,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12054,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2532,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1796572864238,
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
            "value": 3833,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12036,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2538,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1796585287578,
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
            "value": 3821,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12043,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2536,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1796662143017,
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
            "value": 3834,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12055,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2530,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1796667446163,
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
            "value": 3821,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12052,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2535,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1796750605820,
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
            "value": 3779,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12060,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2533,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1796754017610,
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
            "value": 3783,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12031,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2531,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1796801282361,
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
            "value": 3844,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12146,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2562,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1796806035688,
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
            "value": 3819,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12137,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2574,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1796811615473,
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
            "value": 3824,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12186,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2560,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1796978692213,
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
            "value": 3820,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12162,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2596,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1798057885953,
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
            "value": 3856,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12204,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2558,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1798082272829,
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
            "value": 3871,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12221,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2550,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1798083824255,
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
            "value": 3844,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12286,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2565,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1798087248731,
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
            "value": 3863,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12169,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2584,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1798088446742,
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
            "value": 3811,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12162,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2583,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1798093362399,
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
            "value": 3854,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12166,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2577,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1798096871004,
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
            "value": 3843,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12223,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2566,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1798098239791,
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
            "value": 3816,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12192,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2576,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1798130813557,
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
            "value": 3860,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12231,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2610,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 46295,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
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
        "date": 1798215036475,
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
            "value": 3876,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12181,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2572,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 46235,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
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
        "date": 1798283485825,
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
            "value": 3858,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12216,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2603,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 46275,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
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
        "date": 1798293937507,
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
            "value": 4306,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12203,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 3000,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 44075,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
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
        "date": 1798295107082,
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
            "value": 4333,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12223,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 3073,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 44055,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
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
        "date": 1798315478199,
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
            "value": 2262,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 2164,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 1017,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 40635,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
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
        "date": 1798358301282,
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
            "value": 2255,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 2145,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 1013,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 40635,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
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
        "date": 1798370188840,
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
            "value": 2263,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 2180,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 1014,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 40635,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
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
        "date": 1798466098279,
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
            "value": 2257,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 2155,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 1015,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 40635,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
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
        "date": 1798484997892,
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
            "value": 2264,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 2170,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 1007,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 40635,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
          },
          {
            "name": "WatDiv-HDT-100-HTTP",
            "value": 14360,
            "unit": "requests",
            "extra": "Queries: 20; Excluded: []"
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
        "date": 1798545615153,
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
            "value": 2261,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 2159,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 1008,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 40535,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
          },
          {
            "name": "WatDiv-HDT-100-HTTP",
            "value": 14366,
            "unit": "requests",
            "extra": "Queries: 20; Excluded: []"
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
        "date": 1798548236818,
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
            "value": 2277,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 2140,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 1012,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 40535,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
          },
          {
            "name": "WatDiv-HDT-100-HTTP",
            "value": 14374,
            "unit": "requests",
            "extra": "Queries: 20; Excluded: []"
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
        "date": 1798637416253,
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
            "value": 2266,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 2165,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 1016,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 40535,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
          },
          {
            "name": "WatDiv-HDT-100-HTTP",
            "value": 14368,
            "unit": "requests",
            "extra": "Queries: 20; Excluded: []"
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
        "date": 1798639531012,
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
            "value": 2249,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 2156,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 1014,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 40535,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
          },
          {
            "name": "WatDiv-HDT-100-HTTP",
            "value": 14363,
            "unit": "requests",
            "extra": "Queries: 20; Excluded: []"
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
        "date": 1798641509825,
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
            "value": 2261,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 2145,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 1016,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 40535,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
          },
          {
            "name": "WatDiv-HDT-100-HTTP",
            "value": 14374,
            "unit": "requests",
            "extra": "Queries: 20; Excluded: []"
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
        "date": 1798710953520,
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
            "value": 2261,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 2160,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 1018,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 40535,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
          },
          {
            "name": "WatDiv-HDT-100-HTTP",
            "value": 14368,
            "unit": "requests",
            "extra": "Queries: 20; Excluded: []"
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
        "date": 1798716753170,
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
            "value": 2258,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 2157,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 1017,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 40535,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
          },
          {
            "name": "WatDiv-HDT-100-HTTP",
            "value": 14374,
            "unit": "requests",
            "extra": "Queries: 20; Excluded: []"
          }
        ]
      }
    ]
  }
}