window.BENCHMARK_DATA = {
  "lastUpdate": 1798871472240,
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
          "id": "cc775f18fa045adc5c291c5dbea43ecff80bdcc4",
          "message": "Prefer SPARQL JSON results over our custom JSON format in content negotiation (#1986)",
          "timestamp": "2026-11-22T09:39:12+01:00",
          "tree_id": "b75b7e9ccd24146aca9759957d8893af9d354a91",
          "url": "https://github.com/comunica/comunica/commit/cc775f18fa045adc5c291c5dbea43ecff80bdcc4"
        },
        "date": 1795338316060,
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
            "value": 58075,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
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
        "date": 1795530037875,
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
            "value": 58103,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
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
        "date": 1795532818759,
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
            "value": 58079,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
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
        "date": 1795615258539,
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
            "value": 58066,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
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
        "date": 1795618437607,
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
            "value": 58082,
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
          "id": "7327c03d113733a69887b9b3c094bc5bb4b4fd9d",
          "message": "Replace deprecated url.parse in SPARQL endpoint (#2050)",
          "timestamp": "2026-11-27T11:57:06+01:00",
          "tree_id": "dbc52a339e9cbc69b727a2c0819df373ed56a571",
          "url": "https://github.com/comunica/comunica/commit/7327c03d113733a69887b9b3c094bc5bb4b4fd9d"
        },
        "date": 1795778653141,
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
            "value": 58062,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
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
        "date": 1795783628461,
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
            "value": 58042,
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
          "id": "417ff3eb23f970cb97427d2e1c5d4939e31d26ef",
          "message": "Fix failing stageRelease test on Windows (#2054)",
          "timestamp": "2026-11-27T15:17:11+01:00",
          "tree_id": "1f0f20a2eaec3f0c8fe5ec512210abf50c020977",
          "url": "https://github.com/comunica/comunica/commit/417ff3eb23f970cb97427d2e1c5d4939e31d26ef"
        },
        "date": 1795795404953,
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
            "value": 58082,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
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
        "date": 1795869750801,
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
            "value": 58118,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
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
        "date": 1795872331613,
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
            "value": 58081,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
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
        "date": 1796057805546,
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
            "value": 58096,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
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
        "date": 1796204361919,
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
            "value": 58035,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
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
        "date": 1796312064843,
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
            "value": 58070,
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
          "id": "dc8c6895b1942c9d5e04af6923a8885afbebc3a5",
          "message": "Mention queries with significant performance changes in PR comments (#2081)",
          "timestamp": "2026-12-03T19:58:16+01:00",
          "tree_id": "998e1c20bb2be77ff18f158fbc8773677ec45a9d",
          "url": "https://github.com/comunica/comunica/commit/dc8c6895b1942c9d5e04af6923a8885afbebc3a5"
        },
        "date": 1796326257153,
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
            "value": 58113,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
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
        "date": 1796390754673,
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
            "value": 58084,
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
          "id": "434a3a352c78113fee659903891a49304cff3bc2",
          "message": "Fix large integers and decimals being serialized in exponential notation (#2085)\n\ntoFixed falls back to exponential notation from 1e21 on, so e.g.\n\"100000000000000000000\"^^xsd:integer * 10 produced \"1e+21\"^^xsd:integer,\nand the decimal equivalent \"1e+21.0\"^^xsd:decimal, which are not valid\nlexical forms.",
          "timestamp": "2026-12-04T14:55:44+01:00",
          "tree_id": "81d3354f92f75a5fd3b15638b840e8cdcbcb2e58",
          "url": "https://github.com/comunica/comunica/commit/434a3a352c78113fee659903891a49304cff3bc2"
        },
        "date": 1796394445253,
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
            "value": 58064,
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
          "id": "2104efd52e3fe73071aa0e6db255aba69df46a82",
          "message": "Fix isNumeric and arithmetic accepting invalid numeric lexical forms (#1976)\n\nNumeric literals were parsed with Number(), which accepts forms outside\nthe XSD lexical spaces (e.g. \"1.5\"^^xsd:integer).\n\nCloses #1973",
          "timestamp": "2026-12-04T20:38:30+01:00",
          "tree_id": "0f60f5db9ab23296c2deda861c7dbdff9496c600",
          "url": "https://github.com/comunica/comunica/commit/2104efd52e3fe73071aa0e6db255aba69df46a82"
        },
        "date": 1796418158517,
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
            "value": 58077,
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
          "id": "096191730d95f43a9d77c4cbc763756152e6f668",
          "message": "Reduce macOS runner usage for PRs (#2088)\n\nGitHub limits their use, which delays CI workflows from\nstarting when we have many parallel PRs.",
          "timestamp": "2026-12-05T15:58:34+01:00",
          "tree_id": "9dd185698feb26e259ff9e0dcd0ebd9455fb378d",
          "url": "https://github.com/comunica/comunica/commit/096191730d95f43a9d77c4cbc763756152e6f668"
        },
        "date": 1796484203595,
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
            "value": 59925,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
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
        "date": 1796800457083,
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
            "value": 62275,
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
          "id": "a3fa0a9d0e538a34f171cb9b15bad806180045aa",
          "message": "Fix triple term patterns not supported in variable-length property path endpoints (#2124)\n\nPaths like `?s :p+ <<( ?x :p ?y )>>` considered the triple term\nas a constant, so its inner variables were not bound to.",
          "timestamp": "2026-12-10T19:03:31+01:00",
          "tree_id": "48968b0a42279ffb39c96c9c9fbf64d61bda58d5",
          "url": "https://github.com/comunica/comunica/commit/a3fa0a9d0e538a34f171cb9b15bad806180045aa"
        },
        "date": 1796928052195,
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
            "value": 58048,
            "unit": "requests",
            "extra": "Queries: 19; Excluded: []"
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
        "date": 1796983630343,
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
            "value": 12170,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2568,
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
          "id": "50df20db768a7eb3232d980576844b52d55cd30f",
          "message": "Bump to release version v5.6.0",
          "timestamp": "2026-12-11T13:07:31+01:00",
          "tree_id": "9f49f400c66f84da9b4d089e79ae557624053f5b",
          "url": "https://github.com/comunica/comunica/commit/50df20db768a7eb3232d980576844b52d55cd30f"
        },
        "date": 1796995571243,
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
            "value": 3812,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12157,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2594,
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
          "id": "ac2c3565a014d47ac7cab0d77b292d9027c40169",
          "message": "Emphasize performance and use rdf-stores in READMEs (#2129)",
          "timestamp": "2026-12-11T14:41:05+01:00",
          "tree_id": "d8f82e8cbcc87695d5067fea42fd19e7cafe011f",
          "url": "https://github.com/comunica/comunica/commit/ac2c3565a014d47ac7cab0d77b292d9027c40169"
        },
        "date": 1796997482007,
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
            "value": 3815,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12236,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2556,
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
          "id": "7d23e1f0b9998937e4edcb9499a9b35c44bde852",
          "message": "Avoid an iterator per binding in CONSTRUCT and DELETE/INSERT with FlatMappingIterator (#2133)\n\nThe main benefit is for CONSTRUCT: queries producing many quads become 2.3–2.9x faster",
          "timestamp": "2026-12-15T14:41:09+01:00",
          "tree_id": "bb77cbe73f2e262ad05578eca6aefc86e4718c76",
          "url": "https://github.com/comunica/comunica/commit/7d23e1f0b9998937e4edcb9499a9b35c44bde852"
        },
        "date": 1797344155618,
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
            "value": 3866,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12200,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2587,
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
          "id": "d29801d0ba80ac6de62a19d7dbb127f9feede0b4",
          "message": "Avoid an iterator per binding in the blocking hash joins with FlatMappingIterator (#2138)",
          "timestamp": "2026-12-15T15:28:37+01:00",
          "tree_id": "7d4652815c7c3bac0941f95061a354032f04a980",
          "url": "https://github.com/comunica/comunica/commit/d29801d0ba80ac6de62a19d7dbb127f9feede0b4"
        },
        "date": 1797346511514,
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
            "value": 3823,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12215,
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
        "date": 1797602005026,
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
            "value": 12205,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2592,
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
          "id": "ddbed61990fc87a3f937df7e857d30a182ed5086",
          "message": "Enhance issue comment messages for bug labels",
          "timestamp": "2026-12-19T11:32:37+01:00",
          "tree_id": "2d069feb6aad837cb93b379963f6352624b27320",
          "url": "https://github.com/comunica/comunica/commit/ddbed61990fc87a3f937df7e857d30a182ed5086"
        },
        "date": 1797678165960,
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
            "value": 12226,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2605,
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
          "id": "92fd6e100855b86d24cf8a3fd37350e9ca66e4bf",
          "message": "Fix broken backwards-compatibility on the SPARQL source actor (#2148)\n\nCloses #2147",
          "timestamp": "2026-12-19T12:17:00+01:00",
          "tree_id": "c2fb1b2d6ce4f49bf14918b659fdd38228b1d4ae",
          "url": "https://github.com/comunica/comunica/commit/92fd6e100855b86d24cf8a3fd37350e9ca66e4bf"
        },
        "date": 1797680555151,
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
            "value": 12307,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2608,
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
          "id": "866ecffdf42369f63803592d664681e119efb353",
          "message": "Bump to release version v5.6.1",
          "timestamp": "2026-12-19T12:43:17+01:00",
          "tree_id": "88c3f051e5600efd23787c883f1c976f3e6f96b1",
          "url": "https://github.com/comunica/comunica/commit/866ecffdf42369f63803592d664681e119efb353"
        },
        "date": 1797682368584,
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
            "value": 3814,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12226,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2564,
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
          "id": "f4673cb7edcda32bd72f790a708ad0ce21347239",
          "message": "Add CI check for previously published engine backwards-compat (#2149)\n\nThis should avoid issues like #2147 in the future.",
          "timestamp": "2026-12-19T13:49:20+01:00",
          "tree_id": "c836609898d7c81c4fd0c61dc810abe87c727ffd",
          "url": "https://github.com/comunica/comunica/commit/f4673cb7edcda32bd72f790a708ad0ce21347239"
        },
        "date": 1797685938799,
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
            "value": 3895,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12211,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2601,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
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
        "date": 1797855342894,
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
            "value": 3877,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12210,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2605,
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
          "id": "a8aea4adc73879b2104aecd1b724af6572017c50",
          "message": "Fix joins with property paths losing solutions over ordered sources (#2152)",
          "timestamp": "2026-12-22T16:26:47+01:00",
          "tree_id": "d9ae3a4f784b29ff7b25abd788959c280dd6751a",
          "url": "https://github.com/comunica/comunica/commit/a8aea4adc73879b2104aecd1b724af6572017c50"
        },
        "date": 1797954869856,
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
            "value": 12211,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2606,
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
          "id": "0b0e51d522b879df061948a311bcde9e4b179345",
          "message": "Add Sparqloscope benchmark to CI (#2154)",
          "timestamp": "2026-12-23T09:37:39+01:00",
          "tree_id": "a7e14ff0773bd80a39cce0bde6f426a08a3d19ed",
          "url": "https://github.com/comunica/comunica/commit/0b0e51d522b879df061948a311bcde9e4b179345"
        },
        "date": 1798016383360,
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
            "value": 3875,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12235,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2557,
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
          "id": "569b2f0f8546b8cc4b75861ddbbae1c6dcc83882",
          "message": "Use the unique term keys of rdf-string (#2166)",
          "timestamp": "2026-12-23T19:27:22+01:00",
          "tree_id": "864890a1ef1391fed5b36cd50df99b97f7a733f1",
          "url": "https://github.com/comunica/comunica/commit/569b2f0f8546b8cc4b75861ddbbae1c6dcc83882"
        },
        "date": 1798051719560,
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
            "value": 3836,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12278,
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
        "date": 1798056698944,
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
            "value": 12252,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2568,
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
          "id": "e4d82c1a73f34aa46195dd01786dcd0ac8f3789b",
          "message": "Fix crash when CLI output is piped (#2169)",
          "timestamp": "2026-12-24T06:55:33+01:00",
          "tree_id": "ea2d2f0952ad8c716d87028ab9f99a89af779b27",
          "url": "https://github.com/comunica/comunica/commit/e4d82c1a73f34aa46195dd01786dcd0ac8f3789b"
        },
        "date": 1798092530211,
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
            "value": 3903,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12251,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2564,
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
          "id": "adcca8cb4f574416df3525b407fe18d8efad085d",
          "message": "Fix filter pushdown creating cartesian products in joins (#2173)",
          "timestamp": "2026-12-24T11:23:17+01:00",
          "tree_id": "cbd5b4d9f10237729ae1b89b818542c497de98cb",
          "url": "https://github.com/comunica/comunica/commit/adcca8cb4f574416df3525b407fe18d8efad085d"
        },
        "date": 1798108929123,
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
            "value": 12180,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2563,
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
          "id": "0d4d75f203124dd34217a0aecdf9a0ae9e30285a",
          "message": "Add FedShop federated benchmark to CI (#2175)",
          "timestamp": "2026-12-24T16:42:16+01:00",
          "tree_id": "8bc9660a8a442a3acf8e510503bdc178a2e0e46d",
          "url": "https://github.com/comunica/comunica/commit/0d4d75f203124dd34217a0aecdf9a0ae9e30285a"
        },
        "date": 1798128858301,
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
            "value": 12236,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2563,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 46315,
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
          "id": "0e3aa0e4d016d10f84851c0cfc42787e3616c0a4",
          "message": "Also split nested conjunctive filters for filter pushdown (#2176)\n\nPreviously, we would only split the top level,\nwhich missed opportunities for pushdown.",
          "timestamp": "2026-12-24T19:50:45+01:00",
          "tree_id": "7cec34c940d1bdefcbcc0cb87acff7de6adf9b26",
          "url": "https://github.com/comunica/comunica/commit/0e3aa0e4d016d10f84851c0cfc42787e3616c0a4"
        },
        "date": 1798139225977,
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
            "value": 3849,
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
            "value": 2584,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 44275,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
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
        "date": 1798188725686,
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
            "value": 3814,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12276,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2574,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 44310,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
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
        "date": 1798461021637,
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
            "value": 3832,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12266,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2565,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 44235,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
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
        "date": 1798525280492,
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
            "value": 3857,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12202,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2598,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 44295,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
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
        "date": 1798636613709,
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
            "value": 3822,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12194,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2555,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 44295,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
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
        "date": 1798702641413,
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
            "value": 3832,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12241,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2559,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 44235,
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
          "id": "c8ccdc6f65130b4ee57f3c9102bf3e1b79e695c5",
          "message": "Post performance and bundle size comparisons as one PR comment (#2208)",
          "timestamp": "2026-12-31T11:40:46+01:00",
          "tree_id": "7f2ef0badddfe3afea1073bdca44935570a85835",
          "url": "https://github.com/comunica/comunica/commit/c8ccdc6f65130b4ee57f3c9102bf3e1b79e695c5"
        },
        "date": 1798714651290,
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
            "value": 3861,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-ASK",
            "value": 12256,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2598,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 44235,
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
          "id": "2cef17f41db23625a83b269d993cfa0437210f65",
          "message": "Bump jsonld-streaming-parser to fix JSON with `@context` not being parsed (#2213)",
          "timestamp": "2027-01-02T07:09:40+01:00",
          "tree_id": "429da958baae9f2d591164f668895fbb6b13359c",
          "url": "https://github.com/comunica/comunica/commit/2cef17f41db23625a83b269d993cfa0437210f65"
        },
        "date": 1798871470352,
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
            "value": 12216,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "LargeRDFBench-File-VoID",
            "value": 2607,
            "unit": "requests",
            "extra": "Queries: 23; Excluded: []"
          },
          {
            "name": "FedShop-File",
            "value": 44275,
            "unit": "requests",
            "extra": "Queries: 12; Excluded: []"
          }
        ]
      }
    ]
  }
}