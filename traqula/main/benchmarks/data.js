window.BENCHMARK_DATA = {
  "lastUpdate": 1796724883291,
  "repoUrl": "https://github.com/comunica/traqula",
  "entries": {
    "Benchmarks": [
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
          "id": "9990d63cae4a813dfa0c2037e7fe9f7938a090c3",
          "message": "Store benchmark ratios to a reference release in the history (#271)\n\n* Store benchmark ratios to a reference release in the history\n\nCI runners differ more than twice in speed, so durations that the main branch\nmeasured on different runners were not comparable: a commit that only changed\nthe README appeared twice as slow.\n\nEach regression benchmark now declares a reference release, which the main\nbranch measures right after it on the same runner, and the history stores the\nratio of both durations, named with the reference version so that moving to a\nnewer reference starts a new series. References are only Traqula packages at\nrelease versions, installed from npm without lifecycle scripts and with their\ndependencies as they were at the end of the release, and loaded with Node's\nrequire so that vitest's aliases cannot replace them by the sources.\n\nPull requests keep comparing with their base commit, without references.\n\n* Harden the benchmark references and the performance workflows\n\n- Accept only versions as npm stores them, and fail unless npm reports a\n  valid publication time, as npm accepts variants such as 01.5.0 for 1.5.0\n  and then ignored the --before that pins the dependencies of the reference.\n- Also request the version from npm view, which otherwise returns only the\n  time of a release without dependencies, such as one with @traqula/chevrotain.\n- Fail when npm installs another version than the reference, or when the\n  reference loads a module from outside its installation, such as the\n  packages of the workspace above it.\n- Install references from the registry that Traqula is published to.\n- Run each reference benchmark once on pull requests, so an invalid\n  reference fails before it is merged instead of on the main branch.\n- Do not persist the checkout token in the benchmark job, and extract the\n  artifact of the comment workflow outside its workspace.\n\n* Check the whole module graph of benchmark references\n\n- Follow the modules that a reference requires, rather than the newly loaded\n  ones, as a module missing in the installation fell back to the copy in the\n  workspace without notice when the current sources had loaded it before.\n- Also set the registry of the @traqula scope, as configuration of a scoped\n  registry took precedence over the registry.\n\n* Simplify the benchmark references\n\nPrepare parsers and parsed workloads once per implementation, as before the references,\nwalk dependencies with one set, trim the documentation,\nand fail benchmark runs in which no benchmark ran.\n\n* Accept every SemVer prerelease as benchmark reference\n\n* Keep the benchmark history at its existing location",
          "timestamp": "2026-12-08T11:05:49+01:00",
          "tree_id": "fd70d257f8a8db02f6a3ebabacdb79b0001314ce",
          "url": "https://github.com/comunica/traqula/commit/9990d63cae4a813dfa0c2037e7fe9f7938a090c3"
        },
        "date": 1796724881976,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.0697220927065094,
            "range": "±7.6%",
            "unit": "ratio to reference",
            "extra": "Current: 1.88 ms ±3.6%, 1.5.0: 1.76 ms ±4.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.159236098206373,
            "range": "±6.1%",
            "unit": "ratio to reference",
            "extra": "Current: 2.36 ms ±3.2%, 1.5.0: 2.04 ms ±2.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 1.0319355284591627,
            "range": "±8.7%",
            "unit": "ratio to reference",
            "extra": "Current: 13.3 ms ±4.5%, 1.5.0: 12.9 ms ±4.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 1.1120528295996788,
            "range": "±6.3%",
            "unit": "ratio to reference",
            "extra": "Current: 15.5 ms ±4.2%, 1.5.0: 14 ms ±2.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 1.1085284768780594,
            "range": "±2.7%",
            "unit": "ratio to reference",
            "extra": "Current: 1.6 ms ±1.4%, 1.5.0: 1.44 ms ±1.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 1.0107306942500087,
            "range": "±12.9%",
            "unit": "ratio to reference",
            "extra": "Current: 0.538 ms ±6.5%, 1.5.0: 0.532 ms ±6.4%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 1.0238954325512746,
            "range": "±4.0%",
            "unit": "ratio to reference",
            "extra": "Current: 18.1 ms ±1.8%, 1.5.0: 17.7 ms ±2.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 1.078687815429433,
            "range": "±5.0%",
            "unit": "ratio to reference",
            "extra": "Current: 29 ms ±0.9%, 1.5.0: 26.9 ms ±4.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.1843355771740531,
            "range": "±6.6%",
            "unit": "ratio to reference",
            "extra": "Current: 2.15 ms ±3.2%, 1.5.0: 1.82 ms ±3.4%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.0346520014839597,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 2.35 ms ±2.9%, 1.5.0: 2.27 ms ±3.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 1.1300475597456965,
            "range": "±6.6%",
            "unit": "ratio to reference",
            "extra": "Current: 14.4 ms ±5.3%, 1.5.0: 12.7 ms ±1.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 1.061652062862045,
            "range": "±5.5%",
            "unit": "ratio to reference",
            "extra": "Current: 16.1 ms ±2.2%, 1.5.0: 15.1 ms ±3.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 1.1067929341519076,
            "range": "±2.3%",
            "unit": "ratio to reference",
            "extra": "Current: 1.82 ms ±1.1%, 1.5.0: 1.64 ms ±1.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 1.1406580005233804,
            "range": "±13.2%",
            "unit": "ratio to reference",
            "extra": "Current: 0.742 ms ±6.9%, 1.5.0: 0.651 ms ±6.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 1.061358422828742,
            "range": "±3.1%",
            "unit": "ratio to reference",
            "extra": "Current: 19.5 ms ±1.5%, 1.5.0: 18.3 ms ±1.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 1.0687941636914737,
            "range": "±5.2%",
            "unit": "ratio to reference",
            "extra": "Current: 30.7 ms ±1.4%, 1.5.0: 28.7 ms ±3.9%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.0048372921951938,
            "range": "±4.8%",
            "unit": "ratio to reference",
            "extra": "Current: 3.33 ms ±2.3%, 1.5.0: 3.31 ms ±2.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.044684996180821,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 2.19 ms ±1.2%, 1.5.0: 2.09 ms ±1.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 1.1150066083022365,
            "range": "±4.1%",
            "unit": "ratio to reference",
            "extra": "Current: 23.1 ms ±2.1%, 1.5.0: 20.8 ms ±2.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.0144325256684577,
            "range": "±1.8%",
            "unit": "ratio to reference",
            "extra": "Current: 15 ms ±0.8%, 1.5.0: 14.8 ms ±1.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 1.0135475567301906,
            "range": "±2.8%",
            "unit": "ratio to reference",
            "extra": "Current: 4.31 ms ±2.1%, 1.5.0: 4.25 ms ±0.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.9816290729591715,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 2.96 ms ±2.0%, 1.5.0: 3.02 ms ±0.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.9990260868111123,
            "range": "±3.0%",
            "unit": "ratio to reference",
            "extra": "Current: 31.2 ms ±1.3%, 1.5.0: 31.3 ms ±1.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.048848275751191,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 26.4 ms ±1.0%, 1.5.0: 25.2 ms ±0.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.06355543261167,
            "range": "±5.0%",
            "unit": "ratio to reference",
            "extra": "Current: 3.63 ms ±2.7%, 1.5.0: 3.41 ms ±2.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.0885818728845589,
            "range": "±3.1%",
            "unit": "ratio to reference",
            "extra": "Current: 2.49 ms ±1.8%, 1.5.0: 2.29 ms ±1.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.9666666731845033,
            "range": "±7.1%",
            "unit": "ratio to reference",
            "extra": "Current: 23.1 ms ±2.3%, 1.5.0: 23.9 ms ±4.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.086133245940441,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 18.5 ms ±0.8%, 1.5.0: 17.1 ms ±0.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 1.0762088194858943,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 5.23 ms ±0.5%, 1.5.0: 4.86 ms ±1.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.069673503651037,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 3.66 ms ±0.5%, 1.5.0: 3.42 ms ±0.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 1.0195193602367092,
            "range": "±2.8%",
            "unit": "ratio to reference",
            "extra": "Current: 33 ms ±1.4%, 1.5.0: 32.3 ms ±1.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.0963627348119516,
            "range": "±2.4%",
            "unit": "ratio to reference",
            "extra": "Current: 28.3 ms ±1.1%, 1.5.0: 25.8 ms ±1.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.1183367233144417,
            "range": "±6.4%",
            "unit": "ratio to reference",
            "extra": "Current: 3.88 ms ±3.3%, 1.5.0: 3.47 ms ±3.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.1147502084380336,
            "range": "±7.4%",
            "unit": "ratio to reference",
            "extra": "Current: 5.36 ms ±4.3%, 1.5.0: 4.81 ms ±3.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.1072359803345504,
            "range": "±7.5%",
            "unit": "ratio to reference",
            "extra": "Current: 25 ms ±3.4%, 1.5.0: 22.6 ms ±4.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.085857894129522,
            "range": "±4.1%",
            "unit": "ratio to reference",
            "extra": "Current: 28 ms ±1.5%, 1.5.0: 25.8 ms ±2.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.0981309149699647,
            "range": "±1.1%",
            "unit": "ratio to reference",
            "extra": "Current: 3.52 ms ±0.6%, 1.5.0: 3.2 ms ±0.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.1148110314796666,
            "range": "±2.0%",
            "unit": "ratio to reference",
            "extra": "Current: 4.41 ms ±1.4%, 1.5.0: 3.95 ms ±0.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.1059724438027227,
            "range": "±3.2%",
            "unit": "ratio to reference",
            "extra": "Current: 36.9 ms ±0.9%, 1.5.0: 33.4 ms ±2.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.0932803995281986,
            "range": "±3.2%",
            "unit": "ratio to reference",
            "extra": "Current: 42.9 ms ±1.5%, 1.5.0: 39.2 ms ±1.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser vs 1.5.0",
            "value": 1.0760155551362793,
            "range": "±6.8%",
            "unit": "ratio to reference",
            "extra": "Current: 13.9 ms ±4.2%, 1.5.0: 13 ms ±2.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.1513617855420066,
            "range": "±6.6%",
            "unit": "ratio to reference",
            "extra": "Current: 4.15 ms ±3.4%, 1.5.0: 3.6 ms ±3.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.0759384383535886,
            "range": "±7.6%",
            "unit": "ratio to reference",
            "extra": "Current: 5.56 ms ±3.4%, 1.5.0: 5.17 ms ±4.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.0275217931006089,
            "range": "±8.2%",
            "unit": "ratio to reference",
            "extra": "Current: 26.2 ms ±2.4%, 1.5.0: 25.5 ms ±5.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.1385239811576797,
            "range": "±3.9%",
            "unit": "ratio to reference",
            "extra": "Current: 30.4 ms ±2.2%, 1.5.0: 26.7 ms ±1.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.0354325110383416,
            "range": "±3.5%",
            "unit": "ratio to reference",
            "extra": "Current: 4.23 ms ±1.1%, 1.5.0: 4.08 ms ±2.4%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.1421859300360362,
            "range": "±3.7%",
            "unit": "ratio to reference",
            "extra": "Current: 5.42 ms ±3.1%, 1.5.0: 4.74 ms ±0.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.1004544149339694,
            "range": "±3.3%",
            "unit": "ratio to reference",
            "extra": "Current: 41.3 ms ±1.4%, 1.5.0: 37.5 ms ±1.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.1513655240118819,
            "range": "±3.9%",
            "unit": "ratio to reference",
            "extra": "Current: 49.6 ms ±2.7%, 1.5.0: 43 ms ±1.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser vs 1.5.0",
            "value": 1.0978201072254654,
            "range": "±6.0%",
            "unit": "ratio to reference",
            "extra": "Current: 16.9 ms ±3.1%, 1.5.0: 15.4 ms ±2.9%\nMachine: AMD EPYC 9V45 96-Core Processor"
          }
        ]
      }
    ]
  }
}