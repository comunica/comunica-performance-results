window.BENCHMARK_DATA = {
  "lastUpdate": 1798025592912,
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
          "id": "3e30946107820bde2133c27904bb85b702da16c9",
          "message": "Speed up algebra-to-AST translation and generation (#270)\n\n* Create rule implementations once per built generator and transformer\n\nThe generator and indirection runtimes called gImpl/fun on every rule\ncall, allocating the implementation (and, for the generator, an object of\neleven helpers) per AST node. Like the parser already does, create each\nimplementation once in the constructor. The SPARQL 1.2 rules that delegate\nto their SPARQL 1.1 counterpart now also create that delegate once.\n\n* Avoid redundant work when translating algebra to AST and generating\n\n- Build the algebra transformers once instead of per call: a built\n  transformer only keeps the context of the call in progress.\n- Check the operation type to translate updates in toAst, instead of\n  translating every query as an update first and catching the error,\n  which also hid errors from translating actual updates.\n- Skip removing quads when no pattern or path lies in a named graph,\n  instead of copying the whole operation.\n- Check for auto-generated nodes first in handleLoc, the common case.\n\n* Simplify the generation pipeline changes\n\n- Restore the context of the caller after an indirection call, so a\n  shared transformer supports nested calls and keeps no stale context.\n- Switch on the source location type in handleLoc.\n- Share the default AST transformer of the algebra contexts.\n- Keep the update types in sync with the Algebra.Update union.\n- Share the graph helper and the DELETE_INSERT callback between the\n  named graph check and the quad removal.\n- Drop the unused rules fields and fix the indentation of the 1.2 rules.\n\n* Address review of the generation pipeline changes\n\n- Only skip removing quads when it cannot change the operation, also\n  when an operation occurs in several places, which it copies apart.\n- Route updates through a patchable isUpdateOperation rule, so a patch\n  adding an update type is reached from algToSparql.\n- Keep the context of an outermost indirection call, which asynchronous\n  rules still use after it returns.\n- Share the default AST transformer of the SPARQL 1.2 contexts.\n- Document that a built transformer keeps the definitions registered\n  when it was built.\n\n* Reset the handled inlined source per generate call\n\nGenerating the same source tracked AST again returned an empty string, as its inlined source counted as already handled.\n\n* Create rule implementations on their first use\n\nBuilding a generator or transformer created the implementation of every rule up front, making a generator built per call slower than before. Create each on its first use instead, so building stays cheap.\n\n* Address review of the generation pipeline changes\n\n- Check the known update types in algToSparql instead of a separate\n  rule, and fall back to translating an operation that is no query as\n  an update, so a patch adding an update type is still reached.\n- Move skipping the quad removal to its own change.\n- Create the rule implementations when building again: building now\n  rarely happens.\n\n* Drop restoring the context of nested indirection calls\n\nNothing calls a shared transformer from within one of its own rules, so keep the call wrapper as simple as before.",
          "timestamp": "2026-12-08T13:39:48+01:00",
          "tree_id": "6e6837cf7873268e889e060d9fa34d725c9e6649",
          "url": "https://github.com/comunica/traqula/commit/3e30946107820bde2133c27904bb85b702da16c9"
        },
        "date": 1796734093358,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.8093517222726696,
            "range": "±6.6%",
            "unit": "ratio to reference",
            "extra": "Current: 2.18 ms ±3.5%, 1.5.0: 2.7 ms ±3.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.7028241359470841,
            "range": "±6.8%",
            "unit": "ratio to reference",
            "extra": "Current: 2.36 ms ±3.7%, 1.5.0: 3.36 ms ±3.1%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.7946567307910188,
            "range": "±6.5%",
            "unit": "ratio to reference",
            "extra": "Current: 12.8 ms ±4.8%, 1.5.0: 16.1 ms ±1.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.604807581040932,
            "range": "±8.8%",
            "unit": "ratio to reference",
            "extra": "Current: 12.9 ms ±2.9%, 1.5.0: 21.3 ms ±5.9%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.9132321479864178,
            "range": "±2.2%",
            "unit": "ratio to reference",
            "extra": "Current: 2.26 ms ±1.1%, 1.5.0: 2.47 ms ±1.1%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.7555724585936975,
            "range": "±14.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.558 ms ±8.3%, 1.5.0: 0.738 ms ±6.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.7175775788442078,
            "range": "±4.1%",
            "unit": "ratio to reference",
            "extra": "Current: 16.9 ms ±2.7%, 1.5.0: 23.6 ms ±1.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.624245997544215,
            "range": "±5.6%",
            "unit": "ratio to reference",
            "extra": "Current: 24.9 ms ±4.9%, 1.5.0: 39.8 ms ±0.7%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.8083417905301442,
            "range": "±6.3%",
            "unit": "ratio to reference",
            "extra": "Current: 2.24 ms ±3.3%, 1.5.0: 2.77 ms ±3.0%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.7047651426443889,
            "range": "±7.3%",
            "unit": "ratio to reference",
            "extra": "Current: 2.53 ms ±4.1%, 1.5.0: 3.59 ms ±3.3%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.7614049948515368,
            "range": "±6.9%",
            "unit": "ratio to reference",
            "extra": "Current: 13.2 ms ±4.8%, 1.5.0: 17.4 ms ±2.1%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.6407846334231557,
            "range": "±6.6%",
            "unit": "ratio to reference",
            "extra": "Current: 13.9 ms ±4.6%, 1.5.0: 21.7 ms ±2.0%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.8894531264159936,
            "range": "±2.4%",
            "unit": "ratio to reference",
            "extra": "Current: 2.38 ms ±1.2%, 1.5.0: 2.68 ms ±1.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.657227666710162,
            "range": "±15.8%",
            "unit": "ratio to reference",
            "extra": "Current: 0.638 ms ±9.3%, 1.5.0: 0.97 ms ±6.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.7035687143890864,
            "range": "±4.2%",
            "unit": "ratio to reference",
            "extra": "Current: 17.5 ms ±2.7%, 1.5.0: 24.9 ms ±1.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.6037712513696932,
            "range": "±4.3%",
            "unit": "ratio to reference",
            "extra": "Current: 25.4 ms ±2.1%, 1.5.0: 42.1 ms ±2.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.7363811876658857,
            "range": "±5.7%",
            "unit": "ratio to reference",
            "extra": "Current: 3.43 ms ±2.7%, 1.5.0: 4.66 ms ±3.0%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.6011718534873751,
            "range": "±2.9%",
            "unit": "ratio to reference",
            "extra": "Current: 1.81 ms ±1.4%, 1.5.0: 3.02 ms ±1.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.7096798030983719,
            "range": "±3.7%",
            "unit": "ratio to reference",
            "extra": "Current: 19.6 ms ±1.6%, 1.5.0: 27.6 ms ±2.1%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.6094598873918525,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 11.8 ms ±0.8%, 1.5.0: 19.3 ms ±0.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.6484142836749972,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 3.9 ms ±0.7%, 1.5.0: 6.02 ms ±0.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.6162183008067751,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 2.63 ms ±0.6%, 1.5.0: 4.28 ms ±0.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.7167149420579709,
            "range": "±3.9%",
            "unit": "ratio to reference",
            "extra": "Current: 29.9 ms ±2.5%, 1.5.0: 41.7 ms ±1.4%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.622531060021413,
            "range": "±2.2%",
            "unit": "ratio to reference",
            "extra": "Current: 18.8 ms ±1.2%, 1.5.0: 30.1 ms ±1.1%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.7195925761878038,
            "range": "±5.9%",
            "unit": "ratio to reference",
            "extra": "Current: 3.54 ms ±2.9%, 1.5.0: 4.92 ms ±2.9%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.5953897262840884,
            "range": "±3.3%",
            "unit": "ratio to reference",
            "extra": "Current: 1.95 ms ±1.5%, 1.5.0: 3.27 ms ±1.9%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.7051179860432151,
            "range": "±3.8%",
            "unit": "ratio to reference",
            "extra": "Current: 20.4 ms ±1.9%, 1.5.0: 28.9 ms ±2.0%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.610722550570549,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 12.8 ms ±0.5%, 1.5.0: 21 ms ±0.7%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.6181287485672121,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 4.23 ms ±0.6%, 1.5.0: 6.85 ms ±0.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.5551439580425868,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 2.92 ms ±0.6%, 1.5.0: 5.26 ms ±0.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.7108805598772681,
            "range": "±2.3%",
            "unit": "ratio to reference",
            "extra": "Current: 29.9 ms ±0.9%, 1.5.0: 42.1 ms ±1.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.6468425872541288,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 20.3 ms ±0.7%, 1.5.0: 31.5 ms ±0.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.106631674088251,
            "range": "±7.6%",
            "unit": "ratio to reference",
            "extra": "Current: 6.35 ms ±3.8%, 1.5.0: 5.73 ms ±3.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.0846467214133133,
            "range": "±8.1%",
            "unit": "ratio to reference",
            "extra": "Current: 8.16 ms ±4.3%, 1.5.0: 7.52 ms ±3.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.1051969319794972,
            "range": "±3.2%",
            "unit": "ratio to reference",
            "extra": "Current: 36.7 ms ±1.5%, 1.5.0: 33.2 ms ±1.7%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.0771290344979358,
            "range": "±2.8%",
            "unit": "ratio to reference",
            "extra": "Current: 41.5 ms ±1.2%, 1.5.0: 38.5 ms ±1.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.0978909924737097,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 5.12 ms ±1.1%, 1.5.0: 4.66 ms ±0.7%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.0568663814550865,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 5.99 ms ±0.8%, 1.5.0: 5.67 ms ±0.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.0714117434581083,
            "range": "±3.7%",
            "unit": "ratio to reference",
            "extra": "Current: 56.5 ms ±1.5%, 1.5.0: 52.8 ms ±2.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.0970175527120543,
            "range": "±1.8%",
            "unit": "ratio to reference",
            "extra": "Current: 64.6 ms ±1.3%, 1.5.0: 58.9 ms ±0.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser vs 1.5.0",
            "value": 1.0566458144850148,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 19.5 ms ±3.6%, 1.5.0: 18.4 ms ±3.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.1575873618910615,
            "range": "±8.7%",
            "unit": "ratio to reference",
            "extra": "Current: 7.26 ms ±4.5%, 1.5.0: 6.27 ms ±4.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.113249131406653,
            "range": "±8.3%",
            "unit": "ratio to reference",
            "extra": "Current: 8.88 ms ±4.4%, 1.5.0: 7.98 ms ±3.9%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.0901872417694458,
            "range": "±5.6%",
            "unit": "ratio to reference",
            "extra": "Current: 40.6 ms ±2.2%, 1.5.0: 37.2 ms ±3.4%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.104513313514416,
            "range": "±2.3%",
            "unit": "ratio to reference",
            "extra": "Current: 45.2 ms ±1.2%, 1.5.0: 40.9 ms ±1.0%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.108830496170686,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 5.74 ms ±0.7%, 1.5.0: 5.17 ms ±0.7%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.0980953545939398,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 6.79 ms ±1.0%, 1.5.0: 6.18 ms ±0.7%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.1264527702681406,
            "range": "±2.8%",
            "unit": "ratio to reference",
            "extra": "Current: 63 ms ±1.7%, 1.5.0: 55.9 ms ±1.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.1043073963697383,
            "range": "±2.8%",
            "unit": "ratio to reference",
            "extra": "Current: 71.6 ms ±1.4%, 1.5.0: 64.9 ms ±1.3%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser vs 1.5.0",
            "value": 1.0747095473756814,
            "range": "±5.6%",
            "unit": "ratio to reference",
            "extra": "Current: 23 ms ±3.1%, 1.5.0: 21.4 ms ±2.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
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
          "id": "1a50123cadc2676cf87b9bd7d5cc0a166cab9ebc",
          "message": "Skip removing quads when it cannot change the operation (#272)\n\n* Skip removing quads when it cannot change the operation\n\nremoveAlgQuads copied the whole operation on every toAst call, also when\nno pattern or path lies in a named graph. First check whether removing\nthe quads can change the operation: when a pattern or path lies in a\nnamed graph, or when an operation occurs in several places, since the\nremoval copies those apart.\n\n* Drop the check for operations occurring in several places\n\nThe parser never produces such input, and tracking every visited node cost\nabout 10% of toAst. It also sent algebra that shares an expression between\nbranches, as Comunica's filter pushdown produces, through the full pass.\n\n* Translate a group in an EXISTS in a subquery, also when it is the query's\n\nA query recognises its own group by identity, so an EXISTS in its HAVING,\nSELECT or ORDER BY holding that same group object read it as the group of\nthe query: `GROUP BY ?x ?x`, with the EXISTS losing its subquery. The\npattern of an EXISTS is never part of the query holding it.",
          "timestamp": "2026-12-08T14:25:52+01:00",
          "tree_id": "c5d3db3bb4fab2d96563c5993e93507d68dc9f09",
          "url": "https://github.com/comunica/traqula/commit/1a50123cadc2676cf87b9bd7d5cc0a166cab9ebc"
        },
        "date": 1796737363746,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.8191495527206639,
            "range": "±5.6%",
            "unit": "ratio to reference",
            "extra": "Current: 1.82 ms ±2.9%, 1.5.0: 2.22 ms ±2.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.4293877195974091,
            "range": "±5.4%",
            "unit": "ratio to reference",
            "extra": "Current: 1.19 ms ±3.0%, 1.5.0: 2.78 ms ±2.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.810875493684366,
            "range": "±7.3%",
            "unit": "ratio to reference",
            "extra": "Current: 10.7 ms ±4.0%, 1.5.0: 13.2 ms ±3.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.3809965794706296,
            "range": "±5.3%",
            "unit": "ratio to reference",
            "extra": "Current: 6.57 ms ±3.1%, 1.5.0: 17.2 ms ±2.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.9810966406622259,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 1.84 ms ±0.9%, 1.5.0: 1.87 ms ±0.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.7642708098407723,
            "range": "±13.1%",
            "unit": "ratio to reference",
            "extra": "Current: 0.485 ms ±7.1%, 1.5.0: 0.635 ms ±6.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.7408621406911254,
            "range": "±5.6%",
            "unit": "ratio to reference",
            "extra": "Current: 14.7 ms ±3.0%, 1.5.0: 19.8 ms ±2.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.3474221575795011,
            "range": "±7.0%",
            "unit": "ratio to reference",
            "extra": "Current: 11.9 ms ±3.4%, 1.5.0: 34.4 ms ±3.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.8133762182792267,
            "range": "±5.2%",
            "unit": "ratio to reference",
            "extra": "Current: 1.9 ms ±2.6%, 1.5.0: 2.33 ms ±2.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.43699157466819094,
            "range": "±6.1%",
            "unit": "ratio to reference",
            "extra": "Current: 1.27 ms ±3.7%, 1.5.0: 2.9 ms ±2.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.784614061714644,
            "range": "±4.3%",
            "unit": "ratio to reference",
            "extra": "Current: 11.2 ms ±2.7%, 1.5.0: 14.2 ms ±1.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.38776951175782676,
            "range": "±4.6%",
            "unit": "ratio to reference",
            "extra": "Current: 7 ms ±3.4%, 1.5.0: 18 ms ±1.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.9680231408460439,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 1.94 ms ±0.8%, 1.5.0: 2.01 ms ±0.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6945336936204098,
            "range": "±13.9%",
            "unit": "ratio to reference",
            "extra": "Current: 0.541 ms ±7.9%, 1.5.0: 0.779 ms ±6.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.7225690784117387,
            "range": "±3.4%",
            "unit": "ratio to reference",
            "extra": "Current: 15 ms ±2.0%, 1.5.0: 20.8 ms ±1.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.36192821975161144,
            "range": "±3.9%",
            "unit": "ratio to reference",
            "extra": "Current: 12.6 ms ±3.2%, 1.5.0: 34.9 ms ±0.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.6969554400908982,
            "range": "±4.8%",
            "unit": "ratio to reference",
            "extra": "Current: 2.96 ms ±2.3%, 1.5.0: 4.24 ms ±2.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.5721399651999945,
            "range": "±2.4%",
            "unit": "ratio to reference",
            "extra": "Current: 1.53 ms ±1.1%, 1.5.0: 2.68 ms ±1.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.6715933883499204,
            "range": "±3.4%",
            "unit": "ratio to reference",
            "extra": "Current: 17.3 ms ±1.9%, 1.5.0: 25.8 ms ±1.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.569802869023217,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 10 ms ±0.7%, 1.5.0: 17.6 ms ±0.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.6145907109015056,
            "range": "±0.9%",
            "unit": "ratio to reference",
            "extra": "Current: 3.47 ms ±0.6%, 1.5.0: 5.65 ms ±0.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.5465408017983386,
            "range": "±0.9%",
            "unit": "ratio to reference",
            "extra": "Current: 2.08 ms ±0.4%, 1.5.0: 3.8 ms ±0.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.6735404747770641,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 26.4 ms ±1.3%, 1.5.0: 39.1 ms ±1.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.5667017525704059,
            "range": "±0.8%",
            "unit": "ratio to reference",
            "extra": "Current: 15.7 ms ±0.5%, 1.5.0: 27.6 ms ±0.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.6857032304026011,
            "range": "±4.5%",
            "unit": "ratio to reference",
            "extra": "Current: 3.03 ms ±2.2%, 1.5.0: 4.42 ms ±2.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.5650112909936893,
            "range": "±2.2%",
            "unit": "ratio to reference",
            "extra": "Current: 1.63 ms ±1.0%, 1.5.0: 2.89 ms ±1.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.6604142044806485,
            "range": "±3.3%",
            "unit": "ratio to reference",
            "extra": "Current: 18 ms ±1.6%, 1.5.0: 27.3 ms ±1.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.5729437884233629,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 11.1 ms ±0.5%, 1.5.0: 19.3 ms ±0.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.5738303653455792,
            "range": "±0.7%",
            "unit": "ratio to reference",
            "extra": "Current: 3.7 ms ±0.4%, 1.5.0: 6.44 ms ±0.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.5168402069127157,
            "range": "±0.7%",
            "unit": "ratio to reference",
            "extra": "Current: 2.4 ms ±0.4%, 1.5.0: 4.64 ms ±0.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.6654272004677104,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 27.1 ms ±0.3%, 1.5.0: 40.7 ms ±1.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.5676046318696341,
            "range": "±0.8%",
            "unit": "ratio to reference",
            "extra": "Current: 16.8 ms ±0.3%, 1.5.0: 29.7 ms ±0.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.1010983262096037,
            "range": "±6.5%",
            "unit": "ratio to reference",
            "extra": "Current: 5.2 ms ±3.3%, 1.5.0: 4.72 ms ±3.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.1069792998205459,
            "range": "±5.9%",
            "unit": "ratio to reference",
            "extra": "Current: 6.73 ms ±3.1%, 1.5.0: 6.08 ms ±2.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.088123878545383,
            "range": "±3.6%",
            "unit": "ratio to reference",
            "extra": "Current: 31.5 ms ±1.5%, 1.5.0: 28.9 ms ±2.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.1080767569668415,
            "range": "±2.2%",
            "unit": "ratio to reference",
            "extra": "Current: 36.2 ms ±1.1%, 1.5.0: 32.7 ms ±1.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.1015543804040566,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 4.29 ms ±0.6%, 1.5.0: 3.9 ms ±0.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.0930336971327161,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 5.16 ms ±0.8%, 1.5.0: 4.72 ms ±0.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.104336026285106,
            "range": "±3.4%",
            "unit": "ratio to reference",
            "extra": "Current: 49.5 ms ±1.6%, 1.5.0: 44.8 ms ±1.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.0930966999625915,
            "range": "±0.9%",
            "unit": "ratio to reference",
            "extra": "Current: 55.7 ms ±0.5%, 1.5.0: 51 ms ±0.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser vs 1.5.0",
            "value": 1.0471472037254523,
            "range": "±6.2%",
            "unit": "ratio to reference",
            "extra": "Current: 14.7 ms ±3.4%, 1.5.0: 14.1 ms ±2.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.1612615886629263,
            "range": "±6.5%",
            "unit": "ratio to reference",
            "extra": "Current: 5.79 ms ±3.3%, 1.5.0: 4.99 ms ±3.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.1183478280415395,
            "range": "±7.0%",
            "unit": "ratio to reference",
            "extra": "Current: 7.41 ms ±3.9%, 1.5.0: 6.63 ms ±3.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.147064015001637,
            "range": "±4.3%",
            "unit": "ratio to reference",
            "extra": "Current: 34.8 ms ±2.3%, 1.5.0: 30.3 ms ±2.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.117340988100828,
            "range": "±3.2%",
            "unit": "ratio to reference",
            "extra": "Current: 39.7 ms ±2.0%, 1.5.0: 35.5 ms ±1.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.1290580781424897,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 5.12 ms ±0.6%, 1.5.0: 4.53 ms ±0.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.1059004933563592,
            "range": "±1.1%",
            "unit": "ratio to reference",
            "extra": "Current: 6.01 ms ±0.5%, 1.5.0: 5.44 ms ±0.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.1542098906332452,
            "range": "±3.3%",
            "unit": "ratio to reference",
            "extra": "Current: 54.9 ms ±1.7%, 1.5.0: 47.6 ms ±1.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.0850404637039492,
            "range": "±2.2%",
            "unit": "ratio to reference",
            "extra": "Current: 62 ms ±0.4%, 1.5.0: 57.1 ms ±1.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser vs 1.5.0",
            "value": 1.0817779797618947,
            "range": "±5.9%",
            "unit": "ratio to reference",
            "extra": "Current: 18 ms ±2.8%, 1.5.0: 16.6 ms ±3.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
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
          "id": "615b70b78b957a44b6092c8181ebfa62dda0d31c",
          "message": "Keep outer aggregates out of EXISTS patterns in toAst (#273)\n\n* Keep outer aggregates out of EXISTS patterns in toAst\n\nreplaceAlgAggregatorVariables descended into EXISTS patterns, so a subquery there\nthat binds an aggregate to the same variable as the outer query got the outer\naggregate after its AS. It now skips EXISTS patterns, like toAlgebra's mapAggregate.\n\n* Simplify replaceAlgAggregatorVariables\n\nFold the EXISTS check into the object branch, use descriptive names and state why\nEXISTS patterns are skipped.\n\n* Test NOT EXISTS in ORDER BY reusing an aggregate variable\n\n* Test an EXISTS that reads the reused aggregate variable\n\nWithout the fix, the FILTER in the EXISTS gets the outer aggregate, which is invalid\nSPARQL, instead of only a wrongly named projection.",
          "timestamp": "2026-12-08T15:26:30+01:00",
          "tree_id": "0346cefe8e07f1da2b7dd950eb72bedac9bbf4ab",
          "url": "https://github.com/comunica/traqula/commit/615b70b78b957a44b6092c8181ebfa62dda0d31c"
        },
        "date": 1796740786855,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.805439746152555,
            "range": "±6.5%",
            "unit": "ratio to reference",
            "extra": "Current: 1.86 ms ±3.3%, 1.5.0: 2.3 ms ±3.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.42403370178186245,
            "range": "±7.0%",
            "unit": "ratio to reference",
            "extra": "Current: 1.28 ms ±4.0%, 1.5.0: 3.01 ms ±3.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.8092014468372887,
            "range": "±6.8%",
            "unit": "ratio to reference",
            "extra": "Current: 12.3 ms ±4.6%, 1.5.0: 15.2 ms ±2.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.38828446967577024,
            "range": "±6.1%",
            "unit": "ratio to reference",
            "extra": "Current: 7.16 ms ±3.9%, 1.5.0: 18.4 ms ±2.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.9166723665310409,
            "range": "±3.6%",
            "unit": "ratio to reference",
            "extra": "Current: 1.87 ms ±1.1%, 1.5.0: 2.04 ms ±2.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.7074271290647183,
            "range": "±14.9%",
            "unit": "ratio to reference",
            "extra": "Current: 0.489 ms ±7.9%, 1.5.0: 0.691 ms ±7.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.7788800624351887,
            "range": "±4.1%",
            "unit": "ratio to reference",
            "extra": "Current: 17 ms ±2.7%, 1.5.0: 21.8 ms ±1.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.376434743607225,
            "range": "±7.9%",
            "unit": "ratio to reference",
            "extra": "Current: 14 ms ±3.5%, 1.5.0: 37.2 ms ±4.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.7847301763557899,
            "range": "±6.8%",
            "unit": "ratio to reference",
            "extra": "Current: 1.96 ms ±3.5%, 1.5.0: 2.5 ms ±3.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.41779479322936813,
            "range": "±8.3%",
            "unit": "ratio to reference",
            "extra": "Current: 1.35 ms ±4.7%, 1.5.0: 3.24 ms ±3.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.7924886740173576,
            "range": "±7.5%",
            "unit": "ratio to reference",
            "extra": "Current: 12.7 ms ±3.3%, 1.5.0: 16 ms ±4.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.40231924846951267,
            "range": "±6.2%",
            "unit": "ratio to reference",
            "extra": "Current: 7.9 ms ±4.4%, 1.5.0: 19.6 ms ±1.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.9198143854300008,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 1.98 ms ±1.1%, 1.5.0: 2.15 ms ±1.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6140578205215328,
            "range": "±16.9%",
            "unit": "ratio to reference",
            "extra": "Current: 0.564 ms ±9.1%, 1.5.0: 0.919 ms ±7.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.7180935136503209,
            "range": "±6.0%",
            "unit": "ratio to reference",
            "extra": "Current: 16.9 ms ±2.8%, 1.5.0: 23.5 ms ±3.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.37164451810626226,
            "range": "±4.8%",
            "unit": "ratio to reference",
            "extra": "Current: 14.3 ms ±3.4%, 1.5.0: 38.4 ms ±1.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.6958079626295286,
            "range": "±5.0%",
            "unit": "ratio to reference",
            "extra": "Current: 3.11 ms ±2.6%, 1.5.0: 4.47 ms ±2.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.5723301264276331,
            "range": "±2.9%",
            "unit": "ratio to reference",
            "extra": "Current: 1.58 ms ±1.2%, 1.5.0: 2.76 ms ±1.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.6877576926956994,
            "range": "±3.5%",
            "unit": "ratio to reference",
            "extra": "Current: 18.7 ms ±1.5%, 1.5.0: 27.2 ms ±2.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.5872097170432106,
            "range": "±1.8%",
            "unit": "ratio to reference",
            "extra": "Current: 11.3 ms ±0.8%, 1.5.0: 19.3 ms ±1.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.6055825626577046,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 3.7 ms ±0.9%, 1.5.0: 6.1 ms ±0.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.5755218229723471,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 2.24 ms ±0.8%, 1.5.0: 3.9 ms ±0.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.6945277537396489,
            "range": "±2.7%",
            "unit": "ratio to reference",
            "extra": "Current: 29 ms ±1.4%, 1.5.0: 41.7 ms ±1.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.6178892425757492,
            "range": "±1.8%",
            "unit": "ratio to reference",
            "extra": "Current: 18.4 ms ±0.6%, 1.5.0: 29.7 ms ±1.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.6672185287521615,
            "range": "±4.9%",
            "unit": "ratio to reference",
            "extra": "Current: 3.21 ms ±2.4%, 1.5.0: 4.81 ms ±2.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.5674095178949591,
            "range": "±2.8%",
            "unit": "ratio to reference",
            "extra": "Current: 1.74 ms ±1.4%, 1.5.0: 3.07 ms ±1.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.6669931916359116,
            "range": "±2.4%",
            "unit": "ratio to reference",
            "extra": "Current: 19.7 ms ±1.0%, 1.5.0: 29.5 ms ±1.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.5842621133048301,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 12.5 ms ±0.5%, 1.5.0: 21.3 ms ±0.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.5804192779347411,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 4.06 ms ±0.5%, 1.5.0: 6.99 ms ±0.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.5115140124598422,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 2.5 ms ±0.7%, 1.5.0: 4.89 ms ±0.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.6867921097564411,
            "range": "±2.1%",
            "unit": "ratio to reference",
            "extra": "Current: 29.8 ms ±1.0%, 1.5.0: 43.4 ms ±1.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.613915871305692,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 19.7 ms ±0.4%, 1.5.0: 32.2 ms ±0.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.117896872605526,
            "range": "±6.5%",
            "unit": "ratio to reference",
            "extra": "Current: 5.37 ms ±3.3%, 1.5.0: 4.8 ms ±3.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.0892737035660156,
            "range": "±6.1%",
            "unit": "ratio to reference",
            "extra": "Current: 7.02 ms ±3.2%, 1.5.0: 6.44 ms ±2.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.0945757283528874,
            "range": "±3.2%",
            "unit": "ratio to reference",
            "extra": "Current: 32.7 ms ±1.5%, 1.5.0: 29.8 ms ±1.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.121464089783556,
            "range": "±3.8%",
            "unit": "ratio to reference",
            "extra": "Current: 39.3 ms ±2.3%, 1.5.0: 35 ms ±1.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.1084278996856989,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 4.69 ms ±0.6%, 1.5.0: 4.23 ms ±0.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.0561476685680524,
            "range": "±1.8%",
            "unit": "ratio to reference",
            "extra": "Current: 5.62 ms ±0.9%, 1.5.0: 5.32 ms ±0.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.1065524132967093,
            "range": "±2.1%",
            "unit": "ratio to reference",
            "extra": "Current: 50.3 ms ±1.2%, 1.5.0: 45.4 ms ±0.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.0679897131276168,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 58.2 ms ±0.4%, 1.5.0: 54.5 ms ±1.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser vs 1.5.0",
            "value": 1.0648648306913515,
            "range": "±5.9%",
            "unit": "ratio to reference",
            "extra": "Current: 16 ms ±3.1%, 1.5.0: 15.1 ms ±2.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.1845501589465768,
            "range": "±7.1%",
            "unit": "ratio to reference",
            "extra": "Current: 6.16 ms ±3.8%, 1.5.0: 5.2 ms ±3.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.092238653737728,
            "range": "±6.3%",
            "unit": "ratio to reference",
            "extra": "Current: 7.61 ms ±3.2%, 1.5.0: 6.97 ms ±3.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.1556891640130633,
            "range": "±4.4%",
            "unit": "ratio to reference",
            "extra": "Current: 36.8 ms ±1.9%, 1.5.0: 31.8 ms ±2.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.1326296345005569,
            "range": "±3.3%",
            "unit": "ratio to reference",
            "extra": "Current: 41.5 ms ±2.1%, 1.5.0: 36.6 ms ±1.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.1267580210942194,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 5.64 ms ±0.7%, 1.5.0: 5 ms ±0.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.0922604451523972,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 6.64 ms ±0.6%, 1.5.0: 6.08 ms ±0.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.135547912660539,
            "range": "±2.8%",
            "unit": "ratio to reference",
            "extra": "Current: 57.4 ms ±1.5%, 1.5.0: 50.6 ms ±1.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.118595989135363,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 65.4 ms ±0.8%, 1.5.0: 58.5 ms ±0.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser vs 1.5.0",
            "value": 1.0827651161623242,
            "range": "±7.4%",
            "unit": "ratio to reference",
            "extra": "Current: 19.4 ms ±3.6%, 1.5.0: 17.9 ms ±3.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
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
          "id": "4e8433a8534a65e77338d7a0b7b274043e723ae6",
          "message": "Keep aggregates read by EXISTS bound in toAst (#274)\n\n* Keep outer aggregates out of EXISTS patterns in toAst\n\nreplaceAlgAggregatorVariables descended into EXISTS patterns, so a subquery there\nthat binds an aggregate to the same variable as the outer query got the outer\naggregate after its AS. It now skips EXISTS patterns, like toAlgebra's mapAggregate.\n\n* Simplify replaceAlgAggregatorVariables\n\nFold the EXISTS check into the object branch, use descriptive names and state why\nEXISTS patterns are skipped.\n\n* Test NOT EXISTS in ORDER BY reusing an aggregate variable\n\n* Test an EXISTS that reads the reused aggregate variable\n\nWithout the fix, the FILTER in the EXISTS gets the outer aggregate, which is invalid\nSPARQL, instead of only a wrongly named projection.\n\n* Keep aggregates read by EXISTS bound in toAst\n\nAn EXISTS above a group reads its aggregate variables through substitution,\nbut SPARQL text only binds those in SELECT expressions, which HAVING and\nearlier SELECT expressions do not see. toAst emitted such variables free.\n\nSuch a filter is no longer a HAVING condition, so the group moves into a\nsubquery projecting the aggregate. Orderings and extends whose EXISTS reads\nan unprojected aggregate cut the group into a subquery below them, and\nprojected aggregates come first among the SELECT expressions.\n\ncollectAlgVariables moves to core.ts and no longer descends into nested\nsubqueries, which only expose their projection: toAlgebra reuses fresh\naggregate variables across scopes.\n\nThe fixtures of the previous fix also read the outer aggregate variable\nfrom their EXISTS, so their expected output now projects it.\n\n* Simplify the EXISTS aggregate checks in toAst\n\nShare the HAVING rule as isAlgHavingCondition, rename the EXISTS check to\nalgExistsReadsAnyVariable, and let it take a single expression. Only move\naggregates ahead of the SELECT expressions when an EXISTS reads them, so\nother queries keep their column order. Skip variable-free checks early,\nreuse forEveryNodeType overrides for subqueries, and tighten the docs.\n\n* Only move aggregates read by EXISTS ahead in toAst\n\nReplace algExistsReadsAnyVariable by collectAlgExistsVariables, so\nregisterVariables moves only the aggregates an EXISTS reads ahead of the\nextends, keeping the other SELECT expressions in place.\n\nAdd fixtures for an ASK whose extend reads an aggregate, and for a HAVING\ncondition stacked below a filter whose EXISTS reads one.\n\n* Share the aggregates read by EXISTS in toAst\n\nReplace collectAlgExistsVariables by collectAlgAggregatesReadByExists,\nso HAVING, the subquery cut and the SELECT order all ask one rule which\naggregates an EXISTS reads. findAlgGroupBelow skips rechecking the\nHAVING conditions of the query's own group, which avoids quadratic work\nfor stacked filters. Document registerVariables.\n\n* Add no rules for EXISTS reading aggregates in toAst\n\ncollectAlgAggregatesReadByExists becomes a plain helper, like\nmentionsVariable, and isAlgHavingCondition is inlined, so the builder\nregisters the same rules as before.\n\n* Make collectAlgAggregatesReadByExists a rule\n\nIt calls other rules through SUBRULE, so it is registered like them.",
          "timestamp": "2026-12-08T15:52:32+01:00",
          "tree_id": "06adcca445ca6448be221958f7db1f0056fb41d4",
          "url": "https://github.com/comunica/traqula/commit/4e8433a8534a65e77338d7a0b7b274043e723ae6"
        },
        "date": 1796742076730,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.7861260475800105,
            "range": "±5.7%",
            "unit": "ratio to reference",
            "extra": "Current: 1.84 ms ±2.9%, 1.5.0: 2.34 ms ±2.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.48352358099739423,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 1.43 ms ±3.6%, 1.5.0: 2.97 ms ±3.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.8033964196262997,
            "range": "±4.6%",
            "unit": "ratio to reference",
            "extra": "Current: 11.5 ms ±3.1%, 1.5.0: 14.3 ms ±1.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.42551440745677965,
            "range": "±5.4%",
            "unit": "ratio to reference",
            "extra": "Current: 7.74 ms ±3.3%, 1.5.0: 18.2 ms ±2.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.9921104531782793,
            "range": "±2.1%",
            "unit": "ratio to reference",
            "extra": "Current: 1.9 ms ±0.9%, 1.5.0: 1.92 ms ±1.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6974243467577008,
            "range": "±14.9%",
            "unit": "ratio to reference",
            "extra": "Current: 0.484 ms ±8.0%, 1.5.0: 0.694 ms ±6.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.752070625694741,
            "range": "±6.0%",
            "unit": "ratio to reference",
            "extra": "Current: 15.8 ms ±3.1%, 1.5.0: 21 ms ±2.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.3865231659040058,
            "range": "±7.8%",
            "unit": "ratio to reference",
            "extra": "Current: 14.4 ms ±3.3%, 1.5.0: 37.3 ms ±4.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.7808978326016696,
            "range": "±5.2%",
            "unit": "ratio to reference",
            "extra": "Current: 1.9 ms ±2.6%, 1.5.0: 2.44 ms ±2.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.44730811522283026,
            "range": "±9.7%",
            "unit": "ratio to reference",
            "extra": "Current: 1.46 ms ±3.9%, 1.5.0: 3.27 ms ±5.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.7394892772496677,
            "range": "±4.9%",
            "unit": "ratio to reference",
            "extra": "Current: 11.3 ms ±3.0%, 1.5.0: 15.3 ms ±1.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.41685821373209264,
            "range": "±6.0%",
            "unit": "ratio to reference",
            "extra": "Current: 8.05 ms ±3.4%, 1.5.0: 19.3 ms ±2.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.944359088650783,
            "range": "±2.0%",
            "unit": "ratio to reference",
            "extra": "Current: 2.03 ms ±1.2%, 1.5.0: 2.14 ms ±0.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6300091215018041,
            "range": "±15.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.538 ms ±8.6%, 1.5.0: 0.853 ms ±6.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.7314389408816091,
            "range": "±5.3%",
            "unit": "ratio to reference",
            "extra": "Current: 16.9 ms ±3.9%, 1.5.0: 23.1 ms ±1.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.4037115536408185,
            "range": "±7.5%",
            "unit": "ratio to reference",
            "extra": "Current: 15.4 ms ±2.9%, 1.5.0: 38.1 ms ±4.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.7330015596363475,
            "range": "±5.4%",
            "unit": "ratio to reference",
            "extra": "Current: 3.22 ms ±2.9%, 1.5.0: 4.39 ms ±2.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.5840215320615585,
            "range": "±2.5%",
            "unit": "ratio to reference",
            "extra": "Current: 1.65 ms ±1.3%, 1.5.0: 2.83 ms ±1.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.671360517354071,
            "range": "±3.3%",
            "unit": "ratio to reference",
            "extra": "Current: 17.8 ms ±1.6%, 1.5.0: 26.6 ms ±1.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.5771070893669373,
            "range": "±2.1%",
            "unit": "ratio to reference",
            "extra": "Current: 11 ms ±0.8%, 1.5.0: 19.1 ms ±1.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.6086798991567091,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 3.62 ms ±0.7%, 1.5.0: 5.95 ms ±0.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.5659170945208549,
            "range": "±1.1%",
            "unit": "ratio to reference",
            "extra": "Current: 2.25 ms ±0.6%, 1.5.0: 3.98 ms ±0.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.6507437725380352,
            "range": "±4.6%",
            "unit": "ratio to reference",
            "extra": "Current: 26.9 ms ±0.5%, 1.5.0: 41.4 ms ±4.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.6112055337595628,
            "range": "±2.4%",
            "unit": "ratio to reference",
            "extra": "Current: 17.8 ms ±1.0%, 1.5.0: 29.1 ms ±1.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.6994632790229999,
            "range": "±5.2%",
            "unit": "ratio to reference",
            "extra": "Current: 3.29 ms ±2.5%, 1.5.0: 4.7 ms ±2.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.5581744082662208,
            "range": "±2.8%",
            "unit": "ratio to reference",
            "extra": "Current: 1.73 ms ±1.2%, 1.5.0: 3.11 ms ±1.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.6960528420989582,
            "range": "±4.4%",
            "unit": "ratio to reference",
            "extra": "Current: 19.9 ms ±1.9%, 1.5.0: 28.6 ms ±2.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.577451779879167,
            "range": "±2.3%",
            "unit": "ratio to reference",
            "extra": "Current: 11.5 ms ±1.0%, 1.5.0: 19.9 ms ±1.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.5747017805936331,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 3.77 ms ±0.7%, 1.5.0: 6.56 ms ±0.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.5390538973560188,
            "range": "±1.1%",
            "unit": "ratio to reference",
            "extra": "Current: 2.53 ms ±0.6%, 1.5.0: 4.69 ms ±0.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.702067701603923,
            "range": "±5.6%",
            "unit": "ratio to reference",
            "extra": "Current: 28.7 ms ±4.1%, 1.5.0: 40.9 ms ±1.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.6332038699566677,
            "range": "±2.1%",
            "unit": "ratio to reference",
            "extra": "Current: 18.7 ms ±1.6%, 1.5.0: 29.5 ms ±0.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.1045048842006013,
            "range": "±6.4%",
            "unit": "ratio to reference",
            "extra": "Current: 5.29 ms ±3.2%, 1.5.0: 4.79 ms ±3.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.1038669446493976,
            "range": "±6.1%",
            "unit": "ratio to reference",
            "extra": "Current: 7.01 ms ±2.9%, 1.5.0: 6.35 ms ±3.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.1055165079602018,
            "range": "±4.0%",
            "unit": "ratio to reference",
            "extra": "Current: 32.1 ms ±2.2%, 1.5.0: 29 ms ±1.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.092083524736123,
            "range": "±2.8%",
            "unit": "ratio to reference",
            "extra": "Current: 37.3 ms ±1.4%, 1.5.0: 34.1 ms ±1.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.14167933731504,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 4.63 ms ±0.6%, 1.5.0: 4.05 ms ±0.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.0791539066264273,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 5.4 ms ±0.8%, 1.5.0: 5 ms ±0.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.1447894741263456,
            "range": "±3.4%",
            "unit": "ratio to reference",
            "extra": "Current: 51.3 ms ±1.9%, 1.5.0: 44.8 ms ±1.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.0765138876080367,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 58.2 ms ±1.1%, 1.5.0: 54 ms ±1.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser vs 1.5.0",
            "value": 1.1050601712212487,
            "range": "±6.5%",
            "unit": "ratio to reference",
            "extra": "Current: 16.7 ms ±3.4%, 1.5.0: 15.1 ms ±3.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.1422559558309338,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 5.96 ms ±3.5%, 1.5.0: 5.22 ms ±3.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.0727664978288949,
            "range": "±7.5%",
            "unit": "ratio to reference",
            "extra": "Current: 7.59 ms ±3.0%, 1.5.0: 7.08 ms ±4.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.1587560437131565,
            "range": "±4.4%",
            "unit": "ratio to reference",
            "extra": "Current: 36.8 ms ±2.3%, 1.5.0: 31.8 ms ±2.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.1015369607098178,
            "range": "±2.1%",
            "unit": "ratio to reference",
            "extra": "Current: 41 ms ±0.8%, 1.5.0: 37.3 ms ±1.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.1651093000713009,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 5.75 ms ±0.7%, 1.5.0: 4.93 ms ±0.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.1164416771612289,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 6.66 ms ±0.8%, 1.5.0: 5.97 ms ±0.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.139920367990397,
            "range": "±2.0%",
            "unit": "ratio to reference",
            "extra": "Current: 56.8 ms ±0.8%, 1.5.0: 49.8 ms ±1.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.1291738657722816,
            "range": "±1.1%",
            "unit": "ratio to reference",
            "extra": "Current: 65.3 ms ±0.7%, 1.5.0: 57.8 ms ±0.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser vs 1.5.0",
            "value": 1.050488593265498,
            "range": "±6.0%",
            "unit": "ratio to reference",
            "extra": "Current: 19 ms ±3.5%, 1.5.0: 18.1 ms ±2.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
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
          "id": "42015cb34e51537ea838b08b0a22b862e861dfe1",
          "message": "Accept a byte order mark at the start of a query (#264)\n\n* Accept a byte order mark at the start of a query\n\nDecoders such as fs.readFileSync(path, 'utf-8') keep a leading U+FEFF,\nwhich made the lexer reject otherwise valid queries at offset 0.\nA skipped token matching U+FEFF only at offset 0 accepts it while\nkeeping it illegal elsewhere and keeping source locations aligned\nwith the original string.\n\n* Lex the byte order mark with a regex before prefixed names\n\nA start-of-input lookbehind replaces the custom matcher, so the lexer\nkeeps its no-custom-pattern fast path. The token now precedes pNameNs\nand pNameLn, as U+FEFF is a valid PN_CHARS_BASE character and was\notherwise lexed as part of a leading prefixed name.\n\n* Match the byte order mark with a custom matcher again\n\nRegex lookbehind fails to parse in Safari before 16.4, breaking the\nmodule on import. The custom matcher showed no measurable cost and now\ndeclares line_breaks: false.",
          "timestamp": "2026-12-11T11:55:46+01:00",
          "tree_id": "b17b78352a7ad0f62d6703df9f6c66c2037825dc",
          "url": "https://github.com/comunica/traqula/commit/42015cb34e51537ea838b08b0a22b862e861dfe1"
        },
        "date": 1796989418542,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.8418388807762014,
            "range": "±6.9%",
            "unit": "ratio to reference",
            "extra": "Current: 2.48 ms ±3.7%, 1.5.0: 2.94 ms ±3.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.4803998316478069,
            "range": "±7.2%",
            "unit": "ratio to reference",
            "extra": "Current: 1.84 ms ±4.4%, 1.5.0: 3.82 ms ±2.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.8233355421702988,
            "range": "±6.8%",
            "unit": "ratio to reference",
            "extra": "Current: 14.6 ms ±4.7%, 1.5.0: 17.7 ms ±2.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.3968414514166962,
            "range": "±9.2%",
            "unit": "ratio to reference",
            "extra": "Current: 9.47 ms ±4.0%, 1.5.0: 23.9 ms ±5.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.9647947895885673,
            "range": "±2.5%",
            "unit": "ratio to reference",
            "extra": "Current: 2.37 ms ±1.2%, 1.5.0: 2.45 ms ±1.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6835311802966008,
            "range": "±15.9%",
            "unit": "ratio to reference",
            "extra": "Current: 0.592 ms ±8.5%, 1.5.0: 0.867 ms ±7.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.7464082629581628,
            "range": "±4.4%",
            "unit": "ratio to reference",
            "extra": "Current: 19.6 ms ±2.8%, 1.5.0: 26.3 ms ±1.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.37798777948767365,
            "range": "±3.0%",
            "unit": "ratio to reference",
            "extra": "Current: 17 ms ±1.6%, 1.5.0: 45.1 ms ±1.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.8180704138886074,
            "range": "±6.4%",
            "unit": "ratio to reference",
            "extra": "Current: 2.51 ms ±3.7%, 1.5.0: 3.07 ms ±2.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.4563630749632533,
            "range": "±7.5%",
            "unit": "ratio to reference",
            "extra": "Current: 1.85 ms ±4.5%, 1.5.0: 4.05 ms ±3.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.8169090106245647,
            "range": "±7.0%",
            "unit": "ratio to reference",
            "extra": "Current: 14.9 ms ±4.8%, 1.5.0: 18.3 ms ±2.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.4159016786631234,
            "range": "±10.3%",
            "unit": "ratio to reference",
            "extra": "Current: 10.3 ms ±4.4%, 1.5.0: 24.7 ms ±5.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.8989379050615345,
            "range": "±1.9%",
            "unit": "ratio to reference",
            "extra": "Current: 2.46 ms ±0.8%, 1.5.0: 2.73 ms ±1.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6699259705212625,
            "range": "±16.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.687 ms ±9.4%, 1.5.0: 1.03 ms ±7.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.7479146359475852,
            "range": "±4.4%",
            "unit": "ratio to reference",
            "extra": "Current: 20.5 ms ±2.5%, 1.5.0: 27.4 ms ±1.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.4022464583234005,
            "range": "±5.3%",
            "unit": "ratio to reference",
            "extra": "Current: 18.6 ms ±3.7%, 1.5.0: 46.3 ms ±1.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.6905693348135347,
            "range": "±7.3%",
            "unit": "ratio to reference",
            "extra": "Current: 4.02 ms ±2.8%, 1.5.0: 5.83 ms ±4.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.5789286719438115,
            "range": "±2.8%",
            "unit": "ratio to reference",
            "extra": "Current: 2.03 ms ±1.2%, 1.5.0: 3.51 ms ±1.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.6841681179895313,
            "range": "±3.2%",
            "unit": "ratio to reference",
            "extra": "Current: 22.8 ms ±1.9%, 1.5.0: 33.3 ms ±1.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.5834259555605494,
            "range": "±1.8%",
            "unit": "ratio to reference",
            "extra": "Current: 13.9 ms ±1.1%, 1.5.0: 23.7 ms ±0.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.6142062420810468,
            "range": "±1.1%",
            "unit": "ratio to reference",
            "extra": "Current: 4.54 ms ±0.7%, 1.5.0: 7.39 ms ±0.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.5889142721928519,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 2.93 ms ±0.6%, 1.5.0: 4.97 ms ±0.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.6765537075204086,
            "range": "±3.2%",
            "unit": "ratio to reference",
            "extra": "Current: 35.3 ms ±1.7%, 1.5.0: 52.2 ms ±1.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.5963598324033063,
            "range": "±2.4%",
            "unit": "ratio to reference",
            "extra": "Current: 22.6 ms ±1.5%, 1.5.0: 37.9 ms ±0.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.6961557873805386,
            "range": "±5.8%",
            "unit": "ratio to reference",
            "extra": "Current: 4.15 ms ±2.8%, 1.5.0: 5.96 ms ±3.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.5583757543152601,
            "range": "±3.4%",
            "unit": "ratio to reference",
            "extra": "Current: 2.15 ms ±1.7%, 1.5.0: 3.85 ms ±1.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.6753660085481308,
            "range": "±4.4%",
            "unit": "ratio to reference",
            "extra": "Current: 24.4 ms ±2.3%, 1.5.0: 36.2 ms ±2.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.5656023548610197,
            "range": "±0.8%",
            "unit": "ratio to reference",
            "extra": "Current: 14.5 ms ±0.4%, 1.5.0: 25.7 ms ±0.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.5744391405022797,
            "range": "±0.9%",
            "unit": "ratio to reference",
            "extra": "Current: 4.8 ms ±0.5%, 1.5.0: 8.36 ms ±0.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.5193712389038897,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 3.14 ms ±0.7%, 1.5.0: 6.04 ms ±0.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.6775330726503402,
            "range": "±3.2%",
            "unit": "ratio to reference",
            "extra": "Current: 36 ms ±1.6%, 1.5.0: 53.1 ms ±1.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.5686068617516927,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 22.3 ms ±0.4%, 1.5.0: 39.3 ms ±1.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.143013220896017,
            "range": "±7.7%",
            "unit": "ratio to reference",
            "extra": "Current: 7.16 ms ±4.0%, 1.5.0: 6.26 ms ±3.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.1059897972020853,
            "range": "±7.9%",
            "unit": "ratio to reference",
            "extra": "Current: 9.07 ms ±3.9%, 1.5.0: 8.2 ms ±4.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.0855466374323637,
            "range": "±5.3%",
            "unit": "ratio to reference",
            "extra": "Current: 40.7 ms ±2.4%, 1.5.0: 37.5 ms ±2.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.08800330526278,
            "range": "±2.9%",
            "unit": "ratio to reference",
            "extra": "Current: 47 ms ±1.2%, 1.5.0: 43.2 ms ±1.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.1125983112752336,
            "range": "±1.1%",
            "unit": "ratio to reference",
            "extra": "Current: 5.58 ms ±0.5%, 1.5.0: 5.01 ms ±0.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.104883934357901,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 6.82 ms ±0.9%, 1.5.0: 6.17 ms ±0.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.0854030308189804,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 62.1 ms ±1.4%, 1.5.0: 57.2 ms ±1.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.0906833046327986,
            "range": "±3.5%",
            "unit": "ratio to reference",
            "extra": "Current: 73.6 ms ±1.9%, 1.5.0: 67.5 ms ±1.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser vs 1.5.0",
            "value": 1.0417848317528857,
            "range": "±7.2%",
            "unit": "ratio to reference",
            "extra": "Current: 20 ms ±3.2%, 1.5.0: 19.2 ms ±4.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.1529007654892462,
            "range": "±8.8%",
            "unit": "ratio to reference",
            "extra": "Current: 8.03 ms ±4.3%, 1.5.0: 6.96 ms ±4.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.119971627634935,
            "range": "±7.8%",
            "unit": "ratio to reference",
            "extra": "Current: 9.98 ms ±3.7%, 1.5.0: 8.91 ms ±4.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.1411281173490042,
            "range": "±4.6%",
            "unit": "ratio to reference",
            "extra": "Current: 46.4 ms ±2.6%, 1.5.0: 40.7 ms ±2.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.1127933105580026,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 51.7 ms ±0.9%, 1.5.0: 46.4 ms ±0.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.1065564054955943,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 6.8 ms ±0.6%, 1.5.0: 6.14 ms ±0.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.0925118438660424,
            "range": "±2.1%",
            "unit": "ratio to reference",
            "extra": "Current: 8.16 ms ±1.0%, 1.5.0: 7.47 ms ±1.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.146129681666359,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 71.7 ms ±1.0%, 1.5.0: 62.5 ms ±0.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.0905444701909512,
            "range": "±3.8%",
            "unit": "ratio to reference",
            "extra": "Current: 82.8 ms ±1.5%, 1.5.0: 75.9 ms ±2.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser vs 1.5.0",
            "value": 1.017362536546143,
            "range": "±5.4%",
            "unit": "ratio to reference",
            "extra": "Current: 22.4 ms ±2.6%, 1.5.0: 22 ms ±2.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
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
          "id": "496170b7e9fda195d50da7ed283e630dea2383b4",
          "message": "Speed up lexing and fix line numbers of CRLF input (#276)\n\n* Speed up lexing with white space runs and capture-free token patterns\n\nMatch white space as runs instead of one token per character, keeping a\ncarriage return on its own so line and column positions stay the same.\nLex terminals with non-capturing versions of their patterns, as the lexer\nonly needs the match length. The exported patterns stay unchanged.\n\n* Document that withoutCapturingGroups does not support the v flag\n\nThe v flag allows nested character classes, which the source scan does not track.\n\n* Write the lexer patterns without capturing groups\n\nDrop withoutCapturingGroups and write the exported patterns with\nnon-capturing groups directly, so the terminals use them as-is.\nNothing reads their captures, and the matched strings stay the same.\n\n* Count a \\r\\n in white space as one line break\n\nMatch white space runs with wsPattern, carriage returns included. The\nlexer counts a \\r\\n within one match as one line break, as it already\ndid in long string literals and DELETE DATA tokens, where white space\ncounted it as two, so lines in CRLF input were numbered wrong.\n\n* Group wsPattern in the white space run pattern\n\nRepeating wsPattern as a group keeps the run correct should wsPattern\nbecome more than a single character class. Disable require-unicode-regexp\nfor the whole file.",
          "timestamp": "2026-12-11T13:59:53+01:00",
          "tree_id": "06def1ebce2f0d4963de89a37833ed41e66ca228",
          "url": "https://github.com/comunica/traqula/commit/496170b7e9fda195d50da7ed283e630dea2383b4"
        },
        "date": 1796996288909,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.788663852548974,
            "range": "±6.5%",
            "unit": "ratio to reference",
            "extra": "Current: 1.6 ms ±3.2%, 1.5.0: 2.02 ms ±3.4%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.46759239945804043,
            "range": "±6.5%",
            "unit": "ratio to reference",
            "extra": "Current: 1.11 ms ±4.0%, 1.5.0: 2.38 ms ±2.6%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.7720907464395059,
            "range": "±6.8%",
            "unit": "ratio to reference",
            "extra": "Current: 9.47 ms ±3.6%, 1.5.0: 12.3 ms ±3.2%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.3888022012768905,
            "range": "±7.3%",
            "unit": "ratio to reference",
            "extra": "Current: 6.32 ms ±3.8%, 1.5.0: 16.2 ms ±3.4%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.9688791734498182,
            "range": "±1.9%",
            "unit": "ratio to reference",
            "extra": "Current: 1.65 ms ±1.0%, 1.5.0: 1.7 ms ±0.9%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.8024767886739109,
            "range": "±13.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.424 ms ±7.6%, 1.5.0: 0.528 ms ±5.9%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.6913778708092118,
            "range": "±5.1%",
            "unit": "ratio to reference",
            "extra": "Current: 12.5 ms ±3.6%, 1.5.0: 18 ms ±1.5%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.37665498897753413,
            "range": "±4.1%",
            "unit": "ratio to reference",
            "extra": "Current: 11.2 ms ±3.2%, 1.5.0: 29.7 ms ±0.9%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.7956645514649763,
            "range": "±6.3%",
            "unit": "ratio to reference",
            "extra": "Current: 1.64 ms ±3.3%, 1.5.0: 2.06 ms ±3.0%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.46219115532355803,
            "range": "±6.8%",
            "unit": "ratio to reference",
            "extra": "Current: 1.17 ms ±4.0%, 1.5.0: 2.52 ms ±2.8%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.755406267200129,
            "range": "±7.5%",
            "unit": "ratio to reference",
            "extra": "Current: 9.59 ms ±3.7%, 1.5.0: 12.7 ms ±3.8%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.38882070145363395,
            "range": "±7.6%",
            "unit": "ratio to reference",
            "extra": "Current: 6.57 ms ±3.8%, 1.5.0: 16.9 ms ±3.8%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.9224932509447094,
            "range": "±2.1%",
            "unit": "ratio to reference",
            "extra": "Current: 1.71 ms ±1.1%, 1.5.0: 1.85 ms ±1.1%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6466699247873929,
            "range": "±13.8%",
            "unit": "ratio to reference",
            "extra": "Current: 0.434 ms ±7.8%, 1.5.0: 0.671 ms ±6.0%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.7043632646849733,
            "range": "±5.3%",
            "unit": "ratio to reference",
            "extra": "Current: 13.6 ms ±3.8%, 1.5.0: 19.3 ms ±1.5%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.38983246906878255,
            "range": "±7.4%",
            "unit": "ratio to reference",
            "extra": "Current: 12.4 ms ±3.7%, 1.5.0: 31.9 ms ±3.7%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.7250588965109128,
            "range": "±3.7%",
            "unit": "ratio to reference",
            "extra": "Current: 2.33 ms ±1.7%, 1.5.0: 3.21 ms ±2.0%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.6203487201528136,
            "range": "±2.2%",
            "unit": "ratio to reference",
            "extra": "Current: 1.27 ms ±1.0%, 1.5.0: 2.05 ms ±1.2%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.7127015760767583,
            "range": "±3.3%",
            "unit": "ratio to reference",
            "extra": "Current: 13.7 ms ±1.4%, 1.5.0: 19.2 ms ±1.9%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.6257269249696001,
            "range": "±0.6%",
            "unit": "ratio to reference",
            "extra": "Current: 8.24 ms ±0.3%, 1.5.0: 13.2 ms ±0.3%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.6515336135958146,
            "range": "±1.1%",
            "unit": "ratio to reference",
            "extra": "Current: 2.7 ms ±0.6%, 1.5.0: 4.15 ms ±0.5%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.5884881843695595,
            "range": "±0.9%",
            "unit": "ratio to reference",
            "extra": "Current: 1.79 ms ±0.5%, 1.5.0: 3.04 ms ±0.4%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.7535239482676277,
            "range": "±2.0%",
            "unit": "ratio to reference",
            "extra": "Current: 21.3 ms ±0.8%, 1.5.0: 28.2 ms ±1.2%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.6530680832299749,
            "range": "±0.8%",
            "unit": "ratio to reference",
            "extra": "Current: 13.4 ms ±0.3%, 1.5.0: 20.5 ms ±0.5%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.7173094607615633,
            "range": "±3.8%",
            "unit": "ratio to reference",
            "extra": "Current: 2.39 ms ±1.8%, 1.5.0: 3.34 ms ±2.1%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.6138642014565625,
            "range": "±2.5%",
            "unit": "ratio to reference",
            "extra": "Current: 1.39 ms ±1.2%, 1.5.0: 2.26 ms ±1.3%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.7021293191215358,
            "range": "±3.4%",
            "unit": "ratio to reference",
            "extra": "Current: 14.3 ms ±1.6%, 1.5.0: 20.4 ms ±1.8%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.6005172042765262,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 8.83 ms ±0.3%, 1.5.0: 14.7 ms ±0.7%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.6231431092888574,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 2.87 ms ±0.5%, 1.5.0: 4.6 ms ±0.5%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.554406261404875,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 2.05 ms ±0.7%, 1.5.0: 3.7 ms ±0.6%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.6892746873867979,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 21.2 ms ±0.6%, 1.5.0: 30.8 ms ±0.4%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.6970371085938643,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 15.6 ms ±0.8%, 1.5.0: 22.3 ms ±0.8%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.9838341120043597,
            "range": "±6.0%",
            "unit": "ratio to reference",
            "extra": "Current: 3.91 ms ±3.0%, 1.5.0: 3.97 ms ±3.0%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.0249768566943773,
            "range": "±5.1%",
            "unit": "ratio to reference",
            "extra": "Current: 5.21 ms ±2.6%, 1.5.0: 5.09 ms ±2.5%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.006193145148895,
            "range": "±4.2%",
            "unit": "ratio to reference",
            "extra": "Current: 24.7 ms ±2.2%, 1.5.0: 24.5 ms ±2.0%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.0146401941286243,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 28 ms ±0.8%, 1.5.0: 27.6 ms ±0.6%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.0913879559894735,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 3.62 ms ±0.7%, 1.5.0: 3.32 ms ±0.6%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.1002553174009524,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 4.28 ms ±0.8%, 1.5.0: 3.89 ms ±0.8%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.0518047889643787,
            "range": "±2.4%",
            "unit": "ratio to reference",
            "extra": "Current: 39.1 ms ±1.3%, 1.5.0: 37.2 ms ±1.1%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.051892255428985,
            "range": "±2.1%",
            "unit": "ratio to reference",
            "extra": "Current: 44.7 ms ±1.2%, 1.5.0: 42.5 ms ±0.9%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser vs 1.5.0",
            "value": 1.0746484611365106,
            "range": "±6.3%",
            "unit": "ratio to reference",
            "extra": "Current: 14.8 ms ±3.4%, 1.5.0: 13.8 ms ±2.9%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.0398581943015366,
            "range": "±6.2%",
            "unit": "ratio to reference",
            "extra": "Current: 4.43 ms ±3.2%, 1.5.0: 4.26 ms ±3.0%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.0217814808619112,
            "range": "±5.5%",
            "unit": "ratio to reference",
            "extra": "Current: 5.82 ms ±2.7%, 1.5.0: 5.69 ms ±2.8%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.0383951268865168,
            "range": "±4.1%",
            "unit": "ratio to reference",
            "extra": "Current: 27.4 ms ±1.9%, 1.5.0: 26.4 ms ±2.1%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.0331787213123953,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 30.9 ms ±0.7%, 1.5.0: 30 ms ±0.6%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.1272904297904245,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 4.25 ms ±0.6%, 1.5.0: 3.77 ms ±0.6%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.1133505554309289,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 4.99 ms ±0.6%, 1.5.0: 4.48 ms ±0.7%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.0604232413900732,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 43.3 ms ±0.4%, 1.5.0: 40.8 ms ±1.2%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.048441663937367,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 49.5 ms ±0.7%, 1.5.0: 47.2 ms ±0.9%\nMachine: Intel(R) Xeon(R) 6975P-C"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser vs 1.5.0",
            "value": 1.0720530094281695,
            "range": "±5.8%",
            "unit": "ratio to reference",
            "extra": "Current: 17.4 ms ±2.8%, 1.5.0: 16.2 ms ±3.0%\nMachine: Intel(R) Xeon(R) 6975P-C"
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
          "id": "369b83b4ddfc7a717fbd1f0f8adfd0f96fd58dc3",
          "message": "Read object keys and node types once in transformer traversals (#281)\n\n- Read the keys of an object with Object.keys instead of for-in with\n  Object.hasOwn in transformObject, transformObjectPreOrder and\n  visitObject. A traversal no longer starts at null or undefined, which\n  the type of startObject already excludes.\n- Read the type and subType of a node once when TransformerSubTyped finds\n  its callback.",
          "timestamp": "2026-12-11T18:09:11+01:00",
          "tree_id": "238f4031e69cdd2f08fd50c16630e4768fe683cd",
          "url": "https://github.com/comunica/traqula/commit/369b83b4ddfc7a717fbd1f0f8adfd0f96fd58dc3"
        },
        "date": 1797009771634,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.6955515550757166,
            "range": "±7.5%",
            "unit": "ratio to reference",
            "extra": "Current: 2.58 ms ±3.6%, 1.5.0: 3.71 ms ±3.9%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.507051230807553,
            "range": "±8.0%",
            "unit": "ratio to reference",
            "extra": "Current: 2.37 ms ±4.8%, 1.5.0: 4.67 ms ±3.2%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.7235391681756321,
            "range": "±6.0%",
            "unit": "ratio to reference",
            "extra": "Current: 15.5 ms ±3.1%, 1.5.0: 21.4 ms ±2.9%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.3911940684266282,
            "range": "±7.3%",
            "unit": "ratio to reference",
            "extra": "Current: 11.7 ms ±4.7%, 1.5.0: 30 ms ±2.7%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.8978747024785392,
            "range": "±3.0%",
            "unit": "ratio to reference",
            "extra": "Current: 2.55 ms ±1.6%, 1.5.0: 2.84 ms ±1.4%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.7177072081027042,
            "range": "±18.1%",
            "unit": "ratio to reference",
            "extra": "Current: 0.655 ms ±10.5%, 1.5.0: 0.912 ms ±7.6%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.6760896260020461,
            "range": "±7.7%",
            "unit": "ratio to reference",
            "extra": "Current: 21.3 ms ±2.6%, 1.5.0: 31.5 ms ±5.1%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.3503304399873446,
            "range": "±7.5%",
            "unit": "ratio to reference",
            "extra": "Current: 20.5 ms ±1.8%, 1.5.0: 58.6 ms ±5.7%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.7621188251417994,
            "range": "±7.1%",
            "unit": "ratio to reference",
            "extra": "Current: 2.72 ms ±3.6%, 1.5.0: 3.56 ms ±3.4%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.5148889170620634,
            "range": "±8.1%",
            "unit": "ratio to reference",
            "extra": "Current: 2.45 ms ±4.9%, 1.5.0: 4.76 ms ±3.2%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.7180886168088669,
            "range": "±5.0%",
            "unit": "ratio to reference",
            "extra": "Current: 16.1 ms ±2.9%, 1.5.0: 22.4 ms ±2.1%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.38496257654463945,
            "range": "±6.2%",
            "unit": "ratio to reference",
            "extra": "Current: 11.8 ms ±4.0%, 1.5.0: 30.6 ms ±2.2%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.8798894702205573,
            "range": "±2.5%",
            "unit": "ratio to reference",
            "extra": "Current: 2.67 ms ±1.3%, 1.5.0: 3.03 ms ±1.2%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6095132972844449,
            "range": "±18.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.695 ms ±10.5%, 1.5.0: 1.14 ms ±8.0%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.7016805438149186,
            "range": "±6.4%",
            "unit": "ratio to reference",
            "extra": "Current: 22.1 ms ±5.1%, 1.5.0: 31.6 ms ±1.2%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.36218407314853895,
            "range": "±5.1%",
            "unit": "ratio to reference",
            "extra": "Current: 21.2 ms ±3.7%, 1.5.0: 58.5 ms ±1.4%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.43547717945986597,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 2.76 ms ±2.7%, 1.5.0: 6.34 ms ±4.0%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.4229843734643516,
            "range": "±3.9%",
            "unit": "ratio to reference",
            "extra": "Current: 1.61 ms ±1.6%, 1.5.0: 3.8 ms ±2.3%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.4617592046994723,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 17 ms ±2.5%, 1.5.0: 36.8 ms ±4.2%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.42102674119711203,
            "range": "±4.2%",
            "unit": "ratio to reference",
            "extra": "Current: 10.6 ms ±2.3%, 1.5.0: 25.2 ms ±2.0%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.40462837631536624,
            "range": "±1.1%",
            "unit": "ratio to reference",
            "extra": "Current: 3.11 ms ±0.7%, 1.5.0: 7.7 ms ±0.5%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.4019472563656665,
            "range": "±2.2%",
            "unit": "ratio to reference",
            "extra": "Current: 2.09 ms ±1.0%, 1.5.0: 5.2 ms ±1.2%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.461848046600662,
            "range": "±2.3%",
            "unit": "ratio to reference",
            "extra": "Current: 25 ms ±0.8%, 1.5.0: 54.2 ms ±1.5%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.4358248846347782,
            "range": "±2.4%",
            "unit": "ratio to reference",
            "extra": "Current: 17 ms ±1.3%, 1.5.0: 39 ms ±1.1%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.42264118845593546,
            "range": "±6.5%",
            "unit": "ratio to reference",
            "extra": "Current: 2.77 ms ±2.6%, 1.5.0: 6.54 ms ±4.0%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.42068188542039936,
            "range": "±4.1%",
            "unit": "ratio to reference",
            "extra": "Current: 1.76 ms ±2.0%, 1.5.0: 4.19 ms ±2.1%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.4495595107234183,
            "range": "±4.0%",
            "unit": "ratio to reference",
            "extra": "Current: 17.2 ms ±2.2%, 1.5.0: 38.4 ms ±1.8%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.43333876411635086,
            "range": "±2.2%",
            "unit": "ratio to reference",
            "extra": "Current: 11.9 ms ±1.3%, 1.5.0: 27.4 ms ±0.9%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.38785171780630096,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 3.31 ms ±0.7%, 1.5.0: 8.54 ms ±0.6%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.38772337603104806,
            "range": "±2.2%",
            "unit": "ratio to reference",
            "extra": "Current: 2.4 ms ±0.9%, 1.5.0: 6.2 ms ±1.2%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.4589458229367699,
            "range": "±1.9%",
            "unit": "ratio to reference",
            "extra": "Current: 25.8 ms ±0.9%, 1.5.0: 56.2 ms ±1.0%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.4697614989404279,
            "range": "±3.0%",
            "unit": "ratio to reference",
            "extra": "Current: 19.1 ms ±1.8%, 1.5.0: 40.6 ms ±1.2%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.0571463662885756,
            "range": "±8.6%",
            "unit": "ratio to reference",
            "extra": "Current: 7.97 ms ±4.5%, 1.5.0: 7.54 ms ±4.1%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.985789402137205,
            "range": "±9.1%",
            "unit": "ratio to reference",
            "extra": "Current: 10.1 ms ±4.6%, 1.5.0: 10.2 ms ±4.5%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.0025356108987444,
            "range": "±4.9%",
            "unit": "ratio to reference",
            "extra": "Current: 46.5 ms ±2.6%, 1.5.0: 46.4 ms ±2.3%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.9615998617301847,
            "range": "±3.5%",
            "unit": "ratio to reference",
            "extra": "Current: 50.8 ms ±2.6%, 1.5.0: 52.8 ms ±0.9%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.0524535483351245,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 5.57 ms ±0.7%, 1.5.0: 5.29 ms ±0.8%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.9798371563536522,
            "range": "±2.4%",
            "unit": "ratio to reference",
            "extra": "Current: 6.54 ms ±1.0%, 1.5.0: 6.67 ms ±1.4%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 0.9803846555061526,
            "range": "±5.2%",
            "unit": "ratio to reference",
            "extra": "Current: 71.5 ms ±1.8%, 1.5.0: 72.9 ms ±3.4%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.9837432846671097,
            "range": "±4.7%",
            "unit": "ratio to reference",
            "extra": "Current: 81.7 ms ±3.0%, 1.5.0: 83 ms ±1.7%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser vs 1.5.0",
            "value": 1.0576051298356108,
            "range": "±7.5%",
            "unit": "ratio to reference",
            "extra": "Current: 21.6 ms ±3.5%, 1.5.0: 20.4 ms ±4.0%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.0740174402273088,
            "range": "±9.1%",
            "unit": "ratio to reference",
            "extra": "Current: 9.2 ms ±4.4%, 1.5.0: 8.57 ms ±4.7%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.0018361065430017,
            "range": "±8.6%",
            "unit": "ratio to reference",
            "extra": "Current: 10.8 ms ±4.2%, 1.5.0: 10.8 ms ±4.4%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.0806016610615388,
            "range": "±7.6%",
            "unit": "ratio to reference",
            "extra": "Current: 53.3 ms ±3.4%, 1.5.0: 49.4 ms ±4.2%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.0619595190882687,
            "range": "±1.9%",
            "unit": "ratio to reference",
            "extra": "Current: 56.9 ms ±1.3%, 1.5.0: 53.5 ms ±0.6%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.0858474673877165,
            "range": "±2.1%",
            "unit": "ratio to reference",
            "extra": "Current: 6.96 ms ±0.8%, 1.5.0: 6.41 ms ±1.3%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.05567304545478,
            "range": "±2.9%",
            "unit": "ratio to reference",
            "extra": "Current: 8.1 ms ±1.6%, 1.5.0: 7.68 ms ±1.3%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.1322863257816242,
            "range": "±2.7%",
            "unit": "ratio to reference",
            "extra": "Current: 86.5 ms ±1.6%, 1.5.0: 76.4 ms ±1.1%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.029782154953307,
            "range": "±3.1%",
            "unit": "ratio to reference",
            "extra": "Current: 93.8 ms ±0.9%, 1.5.0: 91.1 ms ±2.2%\nMachine: AMD EPYC 7763 64-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser vs 1.5.0",
            "value": 1.0755733814537838,
            "range": "±8.5%",
            "unit": "ratio to reference",
            "extra": "Current: 26.6 ms ±4.3%, 1.5.0: 24.7 ms ±4.2%\nMachine: AMD EPYC 7763 64-Core Processor"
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
          "id": "ec82827cad93360ded15bcd61f5913d241244fdd",
          "message": "Speed up rule dispatch in algebra translation and generation (#279)\n\n* Reduce rule dispatch and traversal overhead in algebra translation\n\n- Read the rule implementations from a closure in DynamicIndirect.subrule,\n  as the built object holds a property per rule in a slow dictionary.\n- Visit objects synchronously in a loop of its own, without the closures\n  that support promises.\n- Read the type and subType of a node once when finding its callback.\n- Skip searching for EXISTS in operations without expressions.\n\nOn the benchmark workloads, toAlgebra is about 18% and toAst about 12% faster.\n\n* Share one visit loop between visitObject and visitObjectAsync\n\n- Run synchronous and asynchronous visits through one loop that keeps its\n  state in an object, instead of a separate copy of the loop for synchronous\n  visits. A synchronous visit still creates no closures.\n- Name the key helper ownEnumerableKeys, as Reflect.ownKeys also returns\n  symbols and non-enumerable keys.\n- Drop the indexed reads of the visit and mapper watermarks and the skip of\n  empty expression lists in toAst: their gain was not measurable.\n\n* Keep the context of indirection rules in a closure\n\nThe built object holds a property per rule, so reading the context from it\nwas a dictionary lookup on every SUBRULE call. Rule calls no longer read\nsetContext and subrule from it either, so a rule can also take those names.\n\n* Drop the shared visit loop and the null guard on object keys\n\n- Visit objects through the previous loop again: sharing one loop between\n  visitObject and visitObjectAsync gained about 5% on toAlgebra for a\n  rewrite of the traversal. Its reads of the keys of an object stay on\n  Object.keys.\n- Read the keys of an object with Object.keys directly. A traversal no\n  longer starts at null or undefined, which the type of startObject\n  already excludes.\n- Drop the tests that guarded the shared loop and the null guard.\n\n* Move the transformer changes to a pull request of their own\n\nThe reads of object keys and node types in the transformers do not depend\non the rule dispatch, so this branch keeps only the latter.\n\n* Keep the rule entry points off the indirect and generator objects\n\nV8 keeps an object with a property per rule in a slow dictionary.\nDynamicIndirect and DynamicGenerator added their entry points to\nthemselves, while every SUBRULE, and in the generator every print, reads\ntheir fields. The builders now put the entry points on an object of\ntheir own, as ParserBuilder already does.\n\nThis replaces the closure in DynamicIndirect, which helped only the\nindirect object.",
          "timestamp": "2026-12-11T18:54:15+01:00",
          "tree_id": "5c1dd16dcf98f25e1231268b822b3a72a306ced4",
          "url": "https://github.com/comunica/traqula/commit/ec82827cad93360ded15bcd61f5913d241244fdd"
        },
        "date": 1797012187793,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.7549150197169122,
            "range": "±7.1%",
            "unit": "ratio to reference",
            "extra": "Current: 1.23 ms ±4.0%, 1.5.0: 1.63 ms ±3.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.42916810066025524,
            "range": "±6.0%",
            "unit": "ratio to reference",
            "extra": "Current: 0.815 ms ±3.5%, 1.5.0: 1.9 ms ±2.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.6327474063342036,
            "range": "±10.2%",
            "unit": "ratio to reference",
            "extra": "Current: 7.25 ms ±3.9%, 1.5.0: 11.5 ms ±6.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.37449486746984995,
            "range": "±5.6%",
            "unit": "ratio to reference",
            "extra": "Current: 4.93 ms ±3.8%, 1.5.0: 13.2 ms ±1.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.8347460667488876,
            "range": "±2.1%",
            "unit": "ratio to reference",
            "extra": "Current: 1.14 ms ±1.1%, 1.5.0: 1.36 ms ±1.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6432391596789911,
            "range": "±14.0%",
            "unit": "ratio to reference",
            "extra": "Current: 0.311 ms ±8.1%, 1.5.0: 0.483 ms ±5.9%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.6044165214918192,
            "range": "±7.9%",
            "unit": "ratio to reference",
            "extra": "Current: 9.72 ms ±5.2%, 1.5.0: 16.1 ms ±2.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.38367336189301415,
            "range": "±6.4%",
            "unit": "ratio to reference",
            "extra": "Current: 10.1 ms ±3.3%, 1.5.0: 26.2 ms ±3.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.719789419474804,
            "range": "±5.7%",
            "unit": "ratio to reference",
            "extra": "Current: 1.19 ms ±3.0%, 1.5.0: 1.65 ms ±2.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.4474140899953343,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 0.897 ms ±4.1%, 1.5.0: 2.01 ms ±2.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.6881852947956825,
            "range": "±5.7%",
            "unit": "ratio to reference",
            "extra": "Current: 7.79 ms ±3.7%, 1.5.0: 11.3 ms ±2.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.3760148716939935,
            "range": "±5.8%",
            "unit": "ratio to reference",
            "extra": "Current: 5.15 ms ±4.0%, 1.5.0: 13.7 ms ±1.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.7840165319147105,
            "range": "±2.1%",
            "unit": "ratio to reference",
            "extra": "Current: 1.2 ms ±1.1%, 1.5.0: 1.53 ms ±1.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6096603948917786,
            "range": "±14.8%",
            "unit": "ratio to reference",
            "extra": "Current: 0.362 ms ±8.8%, 1.5.0: 0.594 ms ±6.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.6039114068906888,
            "range": "±8.0%",
            "unit": "ratio to reference",
            "extra": "Current: 10.4 ms ±3.2%, 1.5.0: 17.2 ms ±4.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.35845907652720554,
            "range": "±7.4%",
            "unit": "ratio to reference",
            "extra": "Current: 9.93 ms ±3.0%, 1.5.0: 27.7 ms ±4.4%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.27673484903544193,
            "range": "±3.7%",
            "unit": "ratio to reference",
            "extra": "Current: 0.86 ms ±1.1%, 1.5.0: 3.11 ms ±2.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.21725905692828126,
            "range": "±1.8%",
            "unit": "ratio to reference",
            "extra": "Current: 0.442 ms ±0.8%, 1.5.0: 2.04 ms ±1.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.26023117557491987,
            "range": "±7.2%",
            "unit": "ratio to reference",
            "extra": "Current: 5.18 ms ±1.2%, 1.5.0: 19.9 ms ±6.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.20387954677816203,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 2.85 ms ±0.7%, 1.5.0: 14 ms ±1.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.2576675063722673,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 1.11 ms ±0.8%, 1.5.0: 4.31 ms ±0.4%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.19616157690647823,
            "range": "±2.1%",
            "unit": "ratio to reference",
            "extra": "Current: 0.562 ms ±1.7%, 1.5.0: 2.86 ms ±0.4%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.2884826368801428,
            "range": "±4.7%",
            "unit": "ratio to reference",
            "extra": "Current: 8.53 ms ±1.7%, 1.5.0: 29.6 ms ±3.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.19964173717431996,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 4.55 ms ±0.8%, 1.5.0: 22.8 ms ±0.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.2647400127270685,
            "range": "±3.9%",
            "unit": "ratio to reference",
            "extra": "Current: 0.912 ms ±1.4%, 1.5.0: 3.45 ms ±2.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.2079635603704882,
            "range": "±2.3%",
            "unit": "ratio to reference",
            "extra": "Current: 0.465 ms ±0.9%, 1.5.0: 2.24 ms ±1.4%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.27773161494550114,
            "range": "±5.0%",
            "unit": "ratio to reference",
            "extra": "Current: 5.81 ms ±3.8%, 1.5.0: 20.9 ms ±1.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.2138019700151551,
            "range": "±2.9%",
            "unit": "ratio to reference",
            "extra": "Current: 3.34 ms ±1.7%, 1.5.0: 15.6 ms ±1.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.24128537157381533,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 1.16 ms ±0.7%, 1.5.0: 4.81 ms ±0.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.1697218997088246,
            "range": "±1.1%",
            "unit": "ratio to reference",
            "extra": "Current: 0.574 ms ±0.6%, 1.5.0: 3.38 ms ±0.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.2810389956635494,
            "range": "±3.1%",
            "unit": "ratio to reference",
            "extra": "Current: 8.96 ms ±1.9%, 1.5.0: 31.9 ms ±1.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.18693491456015326,
            "range": "±1.9%",
            "unit": "ratio to reference",
            "extra": "Current: 4.63 ms ±0.6%, 1.5.0: 24.8 ms ±1.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.9714504030178801,
            "range": "±5.6%",
            "unit": "ratio to reference",
            "extra": "Current: 3.05 ms ±2.8%, 1.5.0: 3.14 ms ±2.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.953077886206961,
            "range": "±5.1%",
            "unit": "ratio to reference",
            "extra": "Current: 4.13 ms ±2.5%, 1.5.0: 4.34 ms ±2.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 0.9866528754959759,
            "range": "±3.3%",
            "unit": "ratio to reference",
            "extra": "Current: 20.8 ms ±1.6%, 1.5.0: 21.1 ms ±1.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.9873417702393301,
            "range": "±2.9%",
            "unit": "ratio to reference",
            "extra": "Current: 23.6 ms ±1.4%, 1.5.0: 23.9 ms ±1.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.080528959202074,
            "range": "±1.8%",
            "unit": "ratio to reference",
            "extra": "Current: 3.19 ms ±1.3%, 1.5.0: 2.95 ms ±0.4%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.0034116750893807,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 3.64 ms ±0.9%, 1.5.0: 3.63 ms ±0.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.019048382408821,
            "range": "±3.6%",
            "unit": "ratio to reference",
            "extra": "Current: 32.9 ms ±1.9%, 1.5.0: 32.3 ms ±1.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.0129904246357935,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 37.3 ms ±1.1%, 1.5.0: 36.8 ms ±1.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser vs 1.5.0",
            "value": 1.0825446226507218,
            "range": "±6.2%",
            "unit": "ratio to reference",
            "extra": "Current: 12.7 ms ±3.3%, 1.5.0: 11.7 ms ±3.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.0351177424076807,
            "range": "±5.9%",
            "unit": "ratio to reference",
            "extra": "Current: 3.59 ms ±3.1%, 1.5.0: 3.47 ms ±2.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.0025444172909896,
            "range": "±5.4%",
            "unit": "ratio to reference",
            "extra": "Current: 4.68 ms ±2.6%, 1.5.0: 4.67 ms ±2.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 0.9977384585640489,
            "range": "±3.8%",
            "unit": "ratio to reference",
            "extra": "Current: 23.2 ms ±2.1%, 1.5.0: 23.2 ms ±1.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.0260290732729218,
            "range": "±2.3%",
            "unit": "ratio to reference",
            "extra": "Current: 26.4 ms ±1.4%, 1.5.0: 25.7 ms ±0.9%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.0175664083381126,
            "range": "±1.1%",
            "unit": "ratio to reference",
            "extra": "Current: 3.93 ms ±0.4%, 1.5.0: 3.86 ms ±0.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.039718571039424,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 4.79 ms ±0.6%, 1.5.0: 4.61 ms ±0.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.0263584730684052,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 38.6 ms ±0.6%, 1.5.0: 37.6 ms ±0.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.9921979861648458,
            "range": "±2.8%",
            "unit": "ratio to reference",
            "extra": "Current: 42.4 ms ±1.4%, 1.5.0: 42.7 ms ±1.4%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser vs 1.5.0",
            "value": 1.1118938033138692,
            "range": "±6.9%",
            "unit": "ratio to reference",
            "extra": "Current: 15.9 ms ±3.6%, 1.5.0: 14.3 ms ±3.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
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
          "id": "0469ca078d42110688a8fbb20d0b5a3ee2790e15",
          "message": "Collect query variables lazily and make fresh variables unique in the whole query (#280)\n\n* Collect the variables of a query in toAlgebra only once they are read\n\ntranslateQuery walked the whole query, and every subquery again, to collect\nthe variables a fresh variable must avoid, though most queries never create\none. The variables of a query are now collected the first time its set is\nread.\n\nOn the benchmark workloads, toAlgebra is about 35% faster, and nested\nsubqueries with an explicit projection no longer take quadratic time.\n\n* Collect the variables of a query in its own context\n\nReading the variables of a query after the transformer translated with another\ncontext collected them in that other context, since SUBRULE calls the rules\nwith the context of the last translation. The default findAllVariables rule\nnow collects them in the context of the query then.\n\nThe pending collection is now a private field, so the set shows no extra\nproperty, the variables of the context are restored when collecting throws,\nand findAllVariables documents that translateQuery calls it lazily.\n\n* Collect query variables through a rule instead of a Set subclass\n\nFresh variables read the query variables through the new queryVariables\nrule, which collects them with findAllVariables the first time. Since the\ncollection now only runs inside a rule call, SUBRULE always uses the\nright context, so translateQuery no longer tracks the last translated\ncontext, and c.variables can stay a plain Set.\n\nBreaking: c.variables is only complete once queryVariables returned it.\n\n* Test query variable collection with static fixtures\n\nReplaces the extra coverage tests with fixtures in which fresh variables\navoid variables later in the query, a subquery avoids its own variables,\nand blank nodes avoid the variables of the query.\n\n* Make fresh variables unique in the whole query\n\nSubqueries replaced the variables and fresh variable count of the\ncontext, so fresh variables, and blank nodes translated to variables,\nafter a subquery could take the name of a variable of the outer query.\nSubqueries now translate through translateQueryBody and share the\nvariables of their query, which the walk of the query already includes.\n\nBlank nodes translated to variables now also avoid each other's names:\nthe names they took were added to a set that was never read.\n\n* Collect query variables for blank nodes only once one is renamed\n\ntranslateBlankNodesToVariables collected the variables of the query as\nsoon as it ran, so blankToVariable walked every query, also those without\nblank nodes. Declares uncollectedVariables in createAlgebraContext, so\nevery context has the same properties.\n\n* Test consistent blank node renaming and composite updates\n\nAdds fixtures in which each blank node keeps one variable throughout a\nbasic graph pattern, and in which a blank node label in two operations of\nan update gets a variable per operation. Notes that the blank nodes take\nnames from the variables of the context.\n\n* cleanup",
          "timestamp": "2026-12-14T13:13:09+01:00",
          "tree_id": "1de3f7fc5cd0ee54d08e832372bc6fe03aa4ce0a",
          "url": "https://github.com/comunica/traqula/commit/0469ca078d42110688a8fbb20d0b5a3ee2790e15"
        },
        "date": 1797250880082,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.5179374602419704,
            "range": "±5.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.76 ms ±3.3%, 1.5.0: 1.47 ms ±2.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.4266956989098102,
            "range": "±5.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.747 ms ±3.0%, 1.5.0: 1.75 ms ±2.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.5250704274928186,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 4.88 ms ±3.8%, 1.5.0: 9.3 ms ±2.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.3808833317220174,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 4.5 ms ±3.6%, 1.5.0: 11.8 ms ±3.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.5092363094067275,
            "range": "±2.2%",
            "unit": "ratio to reference",
            "extra": "Current: 0.635 ms ±1.5%, 1.5.0: 1.25 ms ±0.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6453571910957732,
            "range": "±12.7%",
            "unit": "ratio to reference",
            "extra": "Current: 0.281 ms ±7.5%, 1.5.0: 0.435 ms ±5.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.40279638510689897,
            "range": "±6.4%",
            "unit": "ratio to reference",
            "extra": "Current: 5.75 ms ±3.1%, 1.5.0: 14.3 ms ±3.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.3367713903512633,
            "range": "±3.4%",
            "unit": "ratio to reference",
            "extra": "Current: 7.81 ms ±2.7%, 1.5.0: 23.2 ms ±0.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.2809018331619277,
            "range": "±3.0%",
            "unit": "ratio to reference",
            "extra": "Current: 0.806 ms ±1.1%, 1.5.0: 2.87 ms ±1.9%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.21260968881918862,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 0.403 ms ±0.6%, 1.5.0: 1.9 ms ±1.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.2819435400981915,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 4.82 ms ±1.1%, 1.5.0: 17.1 ms ±1.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.21941832347315002,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 2.75 ms ±0.4%, 1.5.0: 12.6 ms ±2.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.26883469781773595,
            "range": "±0.5%",
            "unit": "ratio to reference",
            "extra": "Current: 1.04 ms ±0.3%, 1.5.0: 3.86 ms ±0.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.1817434340702478,
            "range": "±2.3%",
            "unit": "ratio to reference",
            "extra": "Current: 0.495 ms ±0.3%, 1.5.0: 2.72 ms ±2.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.2679144223085608,
            "range": "±2.3%",
            "unit": "ratio to reference",
            "extra": "Current: 7.15 ms ±0.3%, 1.5.0: 26.7 ms ±2.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.21393788717792134,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 4.16 ms ±0.8%, 1.5.0: 19.4 ms ±0.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.27876114917720735,
            "range": "±2.7%",
            "unit": "ratio to reference",
            "extra": "Current: 0.825 ms ±0.9%, 1.5.0: 2.96 ms ±1.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.21194860446115224,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 0.431 ms ±0.6%, 1.5.0: 2.03 ms ±1.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.27895854189471936,
            "range": "±2.8%",
            "unit": "ratio to reference",
            "extra": "Current: 5.11 ms ±1.0%, 1.5.0: 18.3 ms ±1.9%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.22257097605653042,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 2.91 ms ±0.4%, 1.5.0: 13.1 ms ±0.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.26223626579603115,
            "range": "±0.6%",
            "unit": "ratio to reference",
            "extra": "Current: 1.11 ms ±0.4%, 1.5.0: 4.22 ms ±0.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.17060126012197813,
            "range": "±0.9%",
            "unit": "ratio to reference",
            "extra": "Current: 0.534 ms ±0.7%, 1.5.0: 3.13 ms ±0.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.2718006049986473,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 7.41 ms ±0.9%, 1.5.0: 27.3 ms ±0.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.2062821933141887,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 4.26 ms ±0.6%, 1.5.0: 20.7 ms ±0.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.9882495297098611,
            "range": "±5.7%",
            "unit": "ratio to reference",
            "extra": "Current: 2.87 ms ±3.2%, 1.5.0: 2.9 ms ±2.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.966234709562382,
            "range": "±5.0%",
            "unit": "ratio to reference",
            "extra": "Current: 3.85 ms ±2.5%, 1.5.0: 3.98 ms ±2.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 0.9828106437703735,
            "range": "±3.2%",
            "unit": "ratio to reference",
            "extra": "Current: 18.8 ms ±1.3%, 1.5.0: 19.1 ms ±1.9%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.9465404328584546,
            "range": "±2.1%",
            "unit": "ratio to reference",
            "extra": "Current: 20.8 ms ±1.0%, 1.5.0: 21.9 ms ±1.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.075941108982389,
            "range": "±1.1%",
            "unit": "ratio to reference",
            "extra": "Current: 2.83 ms ±0.6%, 1.5.0: 2.63 ms ±0.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.9539708607442299,
            "range": "±3.7%",
            "unit": "ratio to reference",
            "extra": "Current: 3.27 ms ±0.5%, 1.5.0: 3.43 ms ±3.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 0.996225411783098,
            "range": "±4.1%",
            "unit": "ratio to reference",
            "extra": "Current: 30.3 ms ±1.5%, 1.5.0: 30.4 ms ±2.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.9649419841387369,
            "range": "±2.3%",
            "unit": "ratio to reference",
            "extra": "Current: 33.2 ms ±0.8%, 1.5.0: 34.4 ms ±1.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser vs 1.5.0",
            "value": 1.0551446091851038,
            "range": "±6.1%",
            "unit": "ratio to reference",
            "extra": "Current: 10.9 ms ±3.1%, 1.5.0: 10.4 ms ±3.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.003379222047317,
            "range": "±6.4%",
            "unit": "ratio to reference",
            "extra": "Current: 3.29 ms ±2.9%, 1.5.0: 3.28 ms ±3.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.9894294182773717,
            "range": "±5.4%",
            "unit": "ratio to reference",
            "extra": "Current: 4.45 ms ±2.9%, 1.5.0: 4.5 ms ±2.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 0.9750352619438235,
            "range": "±9.0%",
            "unit": "ratio to reference",
            "extra": "Current: 22.3 ms ±2.3%, 1.5.0: 22.9 ms ±6.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.9448629635726257,
            "range": "±4.0%",
            "unit": "ratio to reference",
            "extra": "Current: 24.3 ms ±1.3%, 1.5.0: 25.7 ms ±2.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.1183177478612347,
            "range": "±2.2%",
            "unit": "ratio to reference",
            "extra": "Current: 3.77 ms ±1.5%, 1.5.0: 3.38 ms ±0.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.0147175808220523,
            "range": "±2.7%",
            "unit": "ratio to reference",
            "extra": "Current: 4.18 ms ±1.2%, 1.5.0: 4.12 ms ±1.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.0472094345220113,
            "range": "±2.9%",
            "unit": "ratio to reference",
            "extra": "Current: 35.9 ms ±1.7%, 1.5.0: 34.3 ms ±1.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.9845284550276256,
            "range": "±1.9%",
            "unit": "ratio to reference",
            "extra": "Current: 37.6 ms ±1.0%, 1.5.0: 38.1 ms ±0.9%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser vs 1.5.0",
            "value": 1.110415975044319,
            "range": "±6.6%",
            "unit": "ratio to reference",
            "extra": "Current: 13.5 ms ±2.8%, 1.5.0: 12.2 ms ±3.9%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.5012677262732456,
            "range": "±5.3%",
            "unit": "ratio to reference",
            "extra": "Current: 0.759 ms ±3.1%, 1.5.0: 1.51 ms ±2.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.41915837680822404,
            "range": "±5.9%",
            "unit": "ratio to reference",
            "extra": "Current: 0.775 ms ±3.1%, 1.5.0: 1.85 ms ±2.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.5256430462292863,
            "range": "±5.8%",
            "unit": "ratio to reference",
            "extra": "Current: 5.1 ms ±3.2%, 1.5.0: 9.7 ms ±2.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.3778646874896394,
            "range": "±6.5%",
            "unit": "ratio to reference",
            "extra": "Current: 4.62 ms ±3.6%, 1.5.0: 12.2 ms ±3.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.43901098352803236,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 0.631 ms ±0.7%, 1.5.0: 1.44 ms ±0.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6443005203067961,
            "range": "±13.7%",
            "unit": "ratio to reference",
            "extra": "Current: 0.341 ms ±8.4%, 1.5.0: 0.529 ms ±5.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.42336165992830854,
            "range": "±7.5%",
            "unit": "ratio to reference",
            "extra": "Current: 6.1 ms ±3.9%, 1.5.0: 14.4 ms ±3.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.33748526257915423,
            "range": "±6.6%",
            "unit": "ratio to reference",
            "extra": "Current: 8.47 ms ±2.9%, 1.5.0: 25.1 ms ±3.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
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
          "id": "dca9047d5712bfe252231c287bd14b96bf60420e",
          "message": "Validate blank node label scopes in linear time (#277)\n\n* Validate blank node label scopes in linear time\n\nvalidateGroupGraphPattern walked the whole subtree of every group graph\npattern, so nested groups were walked once per enclosing group.\ncheckBlankNodeBGPScope now takes an optional map with the labels of the\npattern lists checked before: a nested list is not visited again, its\nlabels are merged into those of the enclosing list, and only a label in\ntwo of the merged sets visits all patterns, to throw the same error.\n\n* Merge blank node labels without an empty special case\n\n* Keep no shared label set and document the blank node scope contract\n\n* Check blank node scopes only from the outermost group graph pattern\n\nThe check of a group graph pattern covers the groups nested in it, so\nchecking each nested group again took time quadratic in the nesting\ndepth. A group graph pattern now only validates outside the new parse\nmode inGroupGraphPattern, which a subquery clears since the check of\nthe group around it skips the subquery.\n\nThis replaces the reuse of the label sets of nested groups. A query\nwith a nested reuse can now name another label, the one reused first\nin the outermost group, and errors later in the query are now reported\nbefore a reuse in a nested group.\n\n* Rely on the static test for blank node scopes in subqueries\n\nThe negative static test bnode-reuse-subquery-union already fails\nwithout the reset of inGroupGraphPattern in subSelect, so only the\nreported label, which static tests do not check, stays a unit test.",
          "timestamp": "2026-12-14T13:56:15+01:00",
          "tree_id": "88fdfad1bb62a04581106991e6054d41c691fcc9",
          "url": "https://github.com/comunica/traqula/commit/dca9047d5712bfe252231c287bd14b96bf60420e"
        },
        "date": 1797255066840,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.5257987456365939,
            "range": "±7.2%",
            "unit": "ratio to reference",
            "extra": "Current: 0.849 ms ±4.4%, 1.5.0: 1.61 ms ±2.9%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.4442820688606928,
            "range": "±6.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.857 ms ±3.9%, 1.5.0: 1.93 ms ±2.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.5036354453675751,
            "range": "±8.1%",
            "unit": "ratio to reference",
            "extra": "Current: 5.88 ms ±5.1%, 1.5.0: 11.7 ms ±3.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.3326685992001335,
            "range": "±11.4%",
            "unit": "ratio to reference",
            "extra": "Current: 5.24 ms ±3.5%, 1.5.0: 15.8 ms ±7.9%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.47667121067218615,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 0.71 ms ±1.2%, 1.5.0: 1.49 ms ±1.4%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6546036239327577,
            "range": "±14.6%",
            "unit": "ratio to reference",
            "extra": "Current: 0.337 ms ±8.4%, 1.5.0: 0.515 ms ±6.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.40728919020821963,
            "range": "±8.2%",
            "unit": "ratio to reference",
            "extra": "Current: 7.04 ms ±4.8%, 1.5.0: 17.3 ms ±3.4%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.3825409552816793,
            "range": "±5.0%",
            "unit": "ratio to reference",
            "extra": "Current: 9.86 ms ±3.8%, 1.5.0: 25.8 ms ±1.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.502637611477033,
            "range": "±6.8%",
            "unit": "ratio to reference",
            "extra": "Current: 0.866 ms ±4.1%, 1.5.0: 1.72 ms ±2.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.4785775317916307,
            "range": "±7.3%",
            "unit": "ratio to reference",
            "extra": "Current: 1 ms ±4.4%, 1.5.0: 2.09 ms ±2.9%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.5412370268481423,
            "range": "±6.2%",
            "unit": "ratio to reference",
            "extra": "Current: 6.65 ms ±4.1%, 1.5.0: 12.3 ms ±2.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.4261346408182738,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 6.23 ms ±4.2%, 1.5.0: 14.6 ms ±2.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.466735797201978,
            "range": "±2.2%",
            "unit": "ratio to reference",
            "extra": "Current: 0.754 ms ±1.1%, 1.5.0: 1.62 ms ±1.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.5888810379283016,
            "range": "±16.4%",
            "unit": "ratio to reference",
            "extra": "Current: 0.386 ms ±9.8%, 1.5.0: 0.655 ms ±6.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.42461329621063654,
            "range": "±8.2%",
            "unit": "ratio to reference",
            "extra": "Current: 8.12 ms ±4.1%, 1.5.0: 19.1 ms ±4.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.4143757950648508,
            "range": "±8.3%",
            "unit": "ratio to reference",
            "extra": "Current: 12 ms ±3.2%, 1.5.0: 29 ms ±5.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.2669410793270068,
            "range": "±4.0%",
            "unit": "ratio to reference",
            "extra": "Current: 0.867 ms ±1.2%, 1.5.0: 3.25 ms ±2.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.22004883771563977,
            "range": "±2.3%",
            "unit": "ratio to reference",
            "extra": "Current: 0.449 ms ±1.0%, 1.5.0: 2.04 ms ±1.4%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.25664803781623635,
            "range": "±2.8%",
            "unit": "ratio to reference",
            "extra": "Current: 5.25 ms ±1.0%, 1.5.0: 20.5 ms ±1.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.219076601829314,
            "range": "±2.2%",
            "unit": "ratio to reference",
            "extra": "Current: 3.16 ms ±0.8%, 1.5.0: 14.4 ms ±1.4%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.2854304089405838,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 1.19 ms ±0.7%, 1.5.0: 4.17 ms ±0.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.2017791345067152,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 0.579 ms ±1.0%, 1.5.0: 2.87 ms ±0.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.29787333519994563,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 9.7 ms ±1.3%, 1.5.0: 32.6 ms ±1.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.21707639653540853,
            "range": "±2.9%",
            "unit": "ratio to reference",
            "extra": "Current: 5.09 ms ±1.8%, 1.5.0: 23.5 ms ±1.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.2696992419257781,
            "range": "±3.4%",
            "unit": "ratio to reference",
            "extra": "Current: 0.909 ms ±1.2%, 1.5.0: 3.37 ms ±2.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.21814494363947884,
            "range": "±2.0%",
            "unit": "ratio to reference",
            "extra": "Current: 0.488 ms ±0.9%, 1.5.0: 2.24 ms ±1.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.26215643410283457,
            "range": "±2.5%",
            "unit": "ratio to reference",
            "extra": "Current: 5.73 ms ±1.1%, 1.5.0: 21.9 ms ±1.4%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.2062313064904299,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 3.27 ms ±0.7%, 1.5.0: 15.8 ms ±1.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.2568987909965043,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 1.26 ms ±0.7%, 1.5.0: 4.91 ms ±0.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.17098422175814462,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 0.58 ms ±0.5%, 1.5.0: 3.39 ms ±0.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.2875204740062358,
            "range": "±2.7%",
            "unit": "ratio to reference",
            "extra": "Current: 8.84 ms ±1.4%, 1.5.0: 30.7 ms ±1.2%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.18968515688722107,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 4.69 ms ±0.5%, 1.5.0: 24.7 ms ±1.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.9574904038907072,
            "range": "±5.8%",
            "unit": "ratio to reference",
            "extra": "Current: 3.17 ms ±3.0%, 1.5.0: 3.31 ms ±2.9%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.9331508225046379,
            "range": "±5.6%",
            "unit": "ratio to reference",
            "extra": "Current: 4.26 ms ±2.7%, 1.5.0: 4.57 ms ±2.9%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 0.94481547817243,
            "range": "±3.1%",
            "unit": "ratio to reference",
            "extra": "Current: 19.6 ms ±1.8%, 1.5.0: 20.8 ms ±1.4%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.8987999395877047,
            "range": "±5.8%",
            "unit": "ratio to reference",
            "extra": "Current: 23.2 ms ±1.3%, 1.5.0: 25.8 ms ±4.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.0869047187019603,
            "range": "±2.4%",
            "unit": "ratio to reference",
            "extra": "Current: 3.4 ms ±1.8%, 1.5.0: 3.13 ms ±0.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.033872168247589,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 4.04 ms ±0.9%, 1.5.0: 3.91 ms ±0.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 0.9560311258601762,
            "range": "±3.6%",
            "unit": "ratio to reference",
            "extra": "Current: 33.8 ms ±2.0%, 1.5.0: 35.4 ms ±1.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.9454922927233845,
            "range": "±3.6%",
            "unit": "ratio to reference",
            "extra": "Current: 39.1 ms ±1.9%, 1.5.0: 41.3 ms ±1.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser vs 1.5.0",
            "value": 1.0937581993682075,
            "range": "±6.1%",
            "unit": "ratio to reference",
            "extra": "Current: 14.7 ms ±3.1%, 1.5.0: 13.4 ms ±3.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.0106213361697987,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 3.84 ms ±3.3%, 1.5.0: 3.8 ms ±3.4%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.9645827158486401,
            "range": "±7.0%",
            "unit": "ratio to reference",
            "extra": "Current: 5.01 ms ±3.1%, 1.5.0: 5.2 ms ±3.9%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.0320359083477144,
            "range": "±5.7%",
            "unit": "ratio to reference",
            "extra": "Current: 25.1 ms ±3.4%, 1.5.0: 24.4 ms ±2.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.9544508699477248,
            "range": "±3.8%",
            "unit": "ratio to reference",
            "extra": "Current: 27.4 ms ±0.8%, 1.5.0: 28.7 ms ±3.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.0894526112592766,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 4.35 ms ±0.6%, 1.5.0: 3.99 ms ±0.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.9768211649024723,
            "range": "±3.5%",
            "unit": "ratio to reference",
            "extra": "Current: 5.13 ms ±0.7%, 1.5.0: 5.25 ms ±2.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 0.9888252148823579,
            "range": "±3.3%",
            "unit": "ratio to reference",
            "extra": "Current: 38.2 ms ±1.6%, 1.5.0: 38.6 ms ±1.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.988876523615262,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 44.1 ms ±0.6%, 1.5.0: 44.6 ms ±1.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser vs 1.5.0",
            "value": 1.0558079441576356,
            "range": "±8.9%",
            "unit": "ratio to reference",
            "extra": "Current: 17 ms ±4.3%, 1.5.0: 16.1 ms ±4.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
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
          "id": "15f059db7846cd03955f3f159a5feda65e80e79f",
          "message": "Translate empty unions and reject empty paths in toAst (#283)\n\n* Translate empty unions to an empty VALUES and reject empty paths in toAst\n\nA union without inputs has no solutions, so toAst now writes it as VALUES () {} instead of crashing.\nAlt and seq paths without inputs have no SPARQL syntax, so toAst throws a clear error for them.\nalgToSparql now reports why a query failed to translate instead of the update fallback's error.\n\n* Guard empty paths in their own rules and keep both errors in algToSparql\n\nMove the empty alt and seq check into translateAlgAlt and translateAlgSeq, so patching either rule reaches it.\nThrow an AggregateError when an operation fails as both a query and an update, so neither error is lost.\nShare one generateFromAlgebra helper across the extra coverage tests.\n\n* Reject empty negated property sets and reset the context before the update fallback in toAst\n\nThrow a clear error for negated property sets without IRIs, also under an inverse path.\nReset the context after a failed query translation so the update translation starts clean.\nInclude the inner error messages in the AggregateError message.\n\n* Test empty unions with static fixtures and prefer statics over extra coverage tests\n\nMove the empty union cases to sparql-1.1-algebra-only fixtures, so both engines run them and check their round-trip.\nNote at the top of each engine's extra coverage tests that static fixtures are preferred.",
          "timestamp": "2026-12-15T10:25:46+01:00",
          "tree_id": "6bf095284091310a593c6124ee4fb24753533887",
          "url": "https://github.com/comunica/traqula/commit/15f059db7846cd03955f3f159a5feda65e80e79f"
        },
        "date": 1797327231047,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.4759670320555066,
            "range": "±6.3%",
            "unit": "ratio to reference",
            "extra": "Current: 1.24 ms ±3.4%, 1.5.0: 2.61 ms ±3.0%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.4232940128111171,
            "range": "±7.0%",
            "unit": "ratio to reference",
            "extra": "Current: 1.34 ms ±4.0%, 1.5.0: 3.17 ms ±3.0%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.533578199570733,
            "range": "±5.5%",
            "unit": "ratio to reference",
            "extra": "Current: 8.16 ms ±4.1%, 1.5.0: 15.3 ms ±1.4%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.37339433509847497,
            "range": "±6.8%",
            "unit": "ratio to reference",
            "extra": "Current: 7.25 ms ±4.6%, 1.5.0: 19.4 ms ±2.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.47893400144714415,
            "range": "±1.8%",
            "unit": "ratio to reference",
            "extra": "Current: 1.12 ms ±1.0%, 1.5.0: 2.34 ms ±0.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.5883859479824403,
            "range": "±15.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.474 ms ±9.6%, 1.5.0: 0.806 ms ±5.9%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.40567573451143446,
            "range": "±8.5%",
            "unit": "ratio to reference",
            "extra": "Current: 9.22 ms ±3.6%, 1.5.0: 22.7 ms ±4.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.3347609823048331,
            "range": "±5.1%",
            "unit": "ratio to reference",
            "extra": "Current: 12.5 ms ±3.9%, 1.5.0: 37.4 ms ±1.1%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.2825692233074775,
            "range": "±4.4%",
            "unit": "ratio to reference",
            "extra": "Current: 1.24 ms ±1.6%, 1.5.0: 4.39 ms ±2.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.22379929040113555,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 0.666 ms ±1.0%, 1.5.0: 2.97 ms ±1.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.29391104652417666,
            "range": "±3.4%",
            "unit": "ratio to reference",
            "extra": "Current: 7.57 ms ±1.2%, 1.5.0: 25.7 ms ±2.3%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.2424893501462094,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 4.52 ms ±0.6%, 1.5.0: 18.7 ms ±0.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.26227375594333435,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 1.54 ms ±0.8%, 1.5.0: 5.89 ms ±0.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.19219679284922842,
            "range": "±0.9%",
            "unit": "ratio to reference",
            "extra": "Current: 0.863 ms ±0.4%, 1.5.0: 4.49 ms ±0.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.2834497512600151,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 10.7 ms ±0.9%, 1.5.0: 37.7 ms ±0.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.2318504673270265,
            "range": "±1.9%",
            "unit": "ratio to reference",
            "extra": "Current: 6.4 ms ±1.0%, 1.5.0: 27.6 ms ±0.9%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.2886419906419269,
            "range": "±4.3%",
            "unit": "ratio to reference",
            "extra": "Current: 1.21 ms ±1.6%, 1.5.0: 4.21 ms ±2.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.22552217561973548,
            "range": "±2.4%",
            "unit": "ratio to reference",
            "extra": "Current: 0.613 ms ±1.0%, 1.5.0: 2.72 ms ±1.4%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.28675578499522303,
            "range": "±3.6%",
            "unit": "ratio to reference",
            "extra": "Current: 7.1 ms ±1.1%, 1.5.0: 24.8 ms ±2.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.2369605915493285,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 4.1 ms ±0.6%, 1.5.0: 17.3 ms ±0.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.2682421176065533,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 1.43 ms ±0.4%, 1.5.0: 5.32 ms ±0.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.19752920875330038,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 0.758 ms ±0.5%, 1.5.0: 3.84 ms ±0.4%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.2831699968308579,
            "range": "±2.4%",
            "unit": "ratio to reference",
            "extra": "Current: 10.3 ms ±1.1%, 1.5.0: 36.3 ms ±1.3%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.23414433744992194,
            "range": "±1.8%",
            "unit": "ratio to reference",
            "extra": "Current: 6.23 ms ±0.6%, 1.5.0: 26.6 ms ±1.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.9217766434947715,
            "range": "±7.5%",
            "unit": "ratio to reference",
            "extra": "Current: 4.81 ms ±3.8%, 1.5.0: 5.22 ms ±3.7%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.9259387805977326,
            "range": "±7.3%",
            "unit": "ratio to reference",
            "extra": "Current: 6.15 ms ±3.5%, 1.5.0: 6.64 ms ±3.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 0.9299272150666582,
            "range": "±4.0%",
            "unit": "ratio to reference",
            "extra": "Current: 27.9 ms ±2.3%, 1.5.0: 30 ms ±1.7%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.8961662666949608,
            "range": "±2.2%",
            "unit": "ratio to reference",
            "extra": "Current: 30.7 ms ±0.8%, 1.5.0: 34.3 ms ±1.4%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.0773202239698694,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 4.12 ms ±0.6%, 1.5.0: 3.82 ms ±0.7%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.0142382678818298,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 4.73 ms ±1.4%, 1.5.0: 4.67 ms ±1.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 0.9535494548613686,
            "range": "±4.4%",
            "unit": "ratio to reference",
            "extra": "Current: 43.8 ms ±2.2%, 1.5.0: 46 ms ±2.1%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.9262748330591579,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 48.4 ms ±0.8%, 1.5.0: 52.2 ms ±1.0%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser vs 1.5.0",
            "value": 1.0678390597206555,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 17.1 ms ±3.6%, 1.5.0: 16 ms ±3.1%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.9708468677052104,
            "range": "±8.3%",
            "unit": "ratio to reference",
            "extra": "Current: 5.51 ms ±4.3%, 1.5.0: 5.67 ms ±4.0%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.9604833686682192,
            "range": "±7.3%",
            "unit": "ratio to reference",
            "extra": "Current: 6.92 ms ±3.7%, 1.5.0: 7.2 ms ±3.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 0.9922784782394218,
            "range": "±3.5%",
            "unit": "ratio to reference",
            "extra": "Current: 31.7 ms ±1.9%, 1.5.0: 32 ms ±1.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.9497268043008594,
            "range": "±4.4%",
            "unit": "ratio to reference",
            "extra": "Current: 36.3 ms ±2.3%, 1.5.0: 38.2 ms ±2.0%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.0715150941377158,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 4.78 ms ±0.7%, 1.5.0: 4.46 ms ±0.7%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.0442785966533095,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 5.57 ms ±0.7%, 1.5.0: 5.34 ms ±0.7%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 0.9866465523958367,
            "range": "±3.2%",
            "unit": "ratio to reference",
            "extra": "Current: 49.4 ms ±1.6%, 1.5.0: 50 ms ±1.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.9704287198450029,
            "range": "±2.3%",
            "unit": "ratio to reference",
            "extra": "Current: 54.8 ms ±1.5%, 1.5.0: 56.5 ms ±0.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser vs 1.5.0",
            "value": 1.0513725411472001,
            "range": "±6.8%",
            "unit": "ratio to reference",
            "extra": "Current: 19.6 ms ±3.4%, 1.5.0: 18.6 ms ±3.3%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.4551575348598801,
            "range": "±6.9%",
            "unit": "ratio to reference",
            "extra": "Current: 1.15 ms ±3.5%, 1.5.0: 2.52 ms ±3.4%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.41902267675898414,
            "range": "±6.4%",
            "unit": "ratio to reference",
            "extra": "Current: 1.26 ms ±3.6%, 1.5.0: 3.01 ms ±2.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.5167568973920191,
            "range": "±7.4%",
            "unit": "ratio to reference",
            "extra": "Current: 7.79 ms ±4.0%, 1.5.0: 15.1 ms ±3.3%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.35640632230081654,
            "range": "±7.0%",
            "unit": "ratio to reference",
            "extra": "Current: 6.66 ms ±3.4%, 1.5.0: 18.7 ms ±3.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.497708589799765,
            "range": "±1.9%",
            "unit": "ratio to reference",
            "extra": "Current: 1.08 ms ±1.1%, 1.5.0: 2.17 ms ±0.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6501215409178596,
            "range": "±14.6%",
            "unit": "ratio to reference",
            "extra": "Current: 0.408 ms ±8.8%, 1.5.0: 0.627 ms ±5.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.403303812743502,
            "range": "±5.3%",
            "unit": "ratio to reference",
            "extra": "Current: 8.59 ms ±3.8%, 1.5.0: 21.3 ms ±1.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.3367476128729352,
            "range": "±4.6%",
            "unit": "ratio to reference",
            "extra": "Current: 11.9 ms ±3.6%, 1.5.0: 35.3 ms ±1.1%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jitse@reedonk8.be",
            "name": "Jitse De Smet",
            "username": "jitsedesmet"
          },
          "committer": {
            "email": "jitse@reedonk8.be",
            "name": "Jitse De Smet",
            "username": "jitsedesmet"
          },
          "distinct": true,
          "id": "54423ff643125a80ea8af91f94de6419cb7d9766",
          "message": "Bump to release version v1.6.0",
          "timestamp": "2026-12-15T14:18:22+01:00",
          "tree_id": "d81b71acb0100219f6a1b712b4359c26498f1cd4",
          "url": "https://github.com/comunica/traqula/commit/54423ff643125a80ea8af91f94de6419cb7d9766"
        },
        "date": 1797342342509,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.4545580735674297,
            "range": "±7.4%",
            "unit": "ratio to reference",
            "extra": "Current: 1.28 ms ±3.8%, 1.5.0: 2.81 ms ±3.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.39567142178334463,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 1.34 ms ±3.6%, 1.5.0: 3.38 ms ±3.1%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.512302415836854,
            "range": "±8.1%",
            "unit": "ratio to reference",
            "extra": "Current: 8.56 ms ±4.3%, 1.5.0: 16.7 ms ±3.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.364065685543699,
            "range": "±6.5%",
            "unit": "ratio to reference",
            "extra": "Current: 7.42 ms ±4.4%, 1.5.0: 20.4 ms ±2.1%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.47100260236742897,
            "range": "±2.3%",
            "unit": "ratio to reference",
            "extra": "Current: 1.17 ms ±1.2%, 1.5.0: 2.49 ms ±1.1%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6465711316859966,
            "range": "±15.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.464 ms ±9.4%, 1.5.0: 0.717 ms ±6.1%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.3975445665095843,
            "range": "±8.8%",
            "unit": "ratio to reference",
            "extra": "Current: 9.71 ms ±4.2%, 1.5.0: 24.4 ms ±4.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.33532155857816304,
            "range": "±4.7%",
            "unit": "ratio to reference",
            "extra": "Current: 13.1 ms ±3.7%, 1.5.0: 39 ms ±1.0%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.4717697662469354,
            "range": "±7.2%",
            "unit": "ratio to reference",
            "extra": "Current: 1.36 ms ±4.0%, 1.5.0: 2.88 ms ±3.3%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.39967307416144715,
            "range": "±8.0%",
            "unit": "ratio to reference",
            "extra": "Current: 1.45 ms ±4.3%, 1.5.0: 3.63 ms ±3.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.5176573168541417,
            "range": "±5.6%",
            "unit": "ratio to reference",
            "extra": "Current: 8.86 ms ±3.6%, 1.5.0: 17.1 ms ±2.0%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.36315927577679197,
            "range": "±8.5%",
            "unit": "ratio to reference",
            "extra": "Current: 7.95 ms ±4.3%, 1.5.0: 21.9 ms ±4.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.4705980596251026,
            "range": "±2.0%",
            "unit": "ratio to reference",
            "extra": "Current: 1.25 ms ±1.1%, 1.5.0: 2.66 ms ±0.9%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.5608908231454797,
            "range": "±16.4%",
            "unit": "ratio to reference",
            "extra": "Current: 0.512 ms ±9.9%, 1.5.0: 0.913 ms ±6.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.41766476029795807,
            "range": "±5.9%",
            "unit": "ratio to reference",
            "extra": "Current: 10.2 ms ±4.6%, 1.5.0: 24.5 ms ±1.3%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.32796154983489484,
            "range": "±2.5%",
            "unit": "ratio to reference",
            "extra": "Current: 13.7 ms ±1.2%, 1.5.0: 41.7 ms ±1.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.2746000919931368,
            "range": "±4.8%",
            "unit": "ratio to reference",
            "extra": "Current: 1.32 ms ±1.7%, 1.5.0: 4.82 ms ±3.1%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.22286612019073987,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 0.674 ms ±1.1%, 1.5.0: 3.03 ms ±1.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.2885287264400341,
            "range": "±3.4%",
            "unit": "ratio to reference",
            "extra": "Current: 7.85 ms ±1.6%, 1.5.0: 27.2 ms ±1.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.23269030848242175,
            "range": "±2.4%",
            "unit": "ratio to reference",
            "extra": "Current: 4.49 ms ±0.8%, 1.5.0: 19.3 ms ±1.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.28202669510810036,
            "range": "±2.0%",
            "unit": "ratio to reference",
            "extra": "Current: 1.72 ms ±0.7%, 1.5.0: 6.09 ms ±1.3%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.20783487090538313,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 0.881 ms ±0.5%, 1.5.0: 4.24 ms ±0.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.2789151768566243,
            "range": "±2.8%",
            "unit": "ratio to reference",
            "extra": "Current: 11.5 ms ±1.3%, 1.5.0: 41.3 ms ±1.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.235215415763694,
            "range": "±2.5%",
            "unit": "ratio to reference",
            "extra": "Current: 7.08 ms ±1.2%, 1.5.0: 30.1 ms ±1.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.2892713972747519,
            "range": "±5.2%",
            "unit": "ratio to reference",
            "extra": "Current: 1.4 ms ±1.7%, 1.5.0: 4.86 ms ±3.4%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.22409708615912027,
            "range": "±3.1%",
            "unit": "ratio to reference",
            "extra": "Current: 0.726 ms ±1.1%, 1.5.0: 3.24 ms ±1.9%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.2859417168452076,
            "range": "±4.1%",
            "unit": "ratio to reference",
            "extra": "Current: 8.18 ms ±1.9%, 1.5.0: 28.6 ms ±2.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.23675795888476678,
            "range": "±1.8%",
            "unit": "ratio to reference",
            "extra": "Current: 4.88 ms ±1.0%, 1.5.0: 20.6 ms ±0.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.27631977192762763,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 1.82 ms ±0.6%, 1.5.0: 6.59 ms ±0.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.17678870324147775,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 0.923 ms ±0.6%, 1.5.0: 5.22 ms ±0.4%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.2811875528842701,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 11.7 ms ±0.9%, 1.5.0: 41.7 ms ±1.7%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.22316838371736733,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 6.94 ms ±0.7%, 1.5.0: 31.1 ms ±0.3%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.9114893878237266,
            "range": "±7.8%",
            "unit": "ratio to reference",
            "extra": "Current: 5.34 ms ±3.9%, 1.5.0: 5.85 ms ±3.9%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.9371785835847158,
            "range": "±7.7%",
            "unit": "ratio to reference",
            "extra": "Current: 7.01 ms ±3.7%, 1.5.0: 7.48 ms ±3.9%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 0.9488471405989357,
            "range": "±4.4%",
            "unit": "ratio to reference",
            "extra": "Current: 31.3 ms ±2.0%, 1.5.0: 32.9 ms ±2.3%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.9327152624041737,
            "range": "±3.7%",
            "unit": "ratio to reference",
            "extra": "Current: 35.2 ms ±2.4%, 1.5.0: 37.8 ms ±1.3%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.035056723191994,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 4.58 ms ±0.8%, 1.5.0: 4.43 ms ±0.9%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.0097399634171496,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 5.41 ms ±1.0%, 1.5.0: 5.35 ms ±1.7%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 0.9199637788366395,
            "range": "±4.1%",
            "unit": "ratio to reference",
            "extra": "Current: 48.5 ms ±1.6%, 1.5.0: 52.8 ms ±2.4%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.9316851193342861,
            "range": "±1.9%",
            "unit": "ratio to reference",
            "extra": "Current: 54.8 ms ±1.2%, 1.5.0: 58.9 ms ±0.7%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser vs 1.5.0",
            "value": 1.0556722445558684,
            "range": "±6.5%",
            "unit": "ratio to reference",
            "extra": "Current: 19.3 ms ±3.2%, 1.5.0: 18.3 ms ±3.3%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.9686086813323566,
            "range": "±9.0%",
            "unit": "ratio to reference",
            "extra": "Current: 6.15 ms ±4.6%, 1.5.0: 6.35 ms ±4.4%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.9381222175509698,
            "range": "±8.6%",
            "unit": "ratio to reference",
            "extra": "Current: 7.54 ms ±4.1%, 1.5.0: 8.04 ms ±4.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 0.9282023244550457,
            "range": "±5.2%",
            "unit": "ratio to reference",
            "extra": "Current: 34.9 ms ±1.5%, 1.5.0: 37.6 ms ±3.7%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.9464783197580938,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 38.5 ms ±1.3%, 1.5.0: 40.7 ms ±1.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.117819065431853,
            "range": "±1.8%",
            "unit": "ratio to reference",
            "extra": "Current: 5.51 ms ±0.9%, 1.5.0: 4.93 ms ±0.9%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.0332875487611757,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 6.09 ms ±0.8%, 1.5.0: 5.89 ms ±0.9%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.0068916482299324,
            "range": "±4.7%",
            "unit": "ratio to reference",
            "extra": "Current: 55.1 ms ±3.2%, 1.5.0: 54.7 ms ±1.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.9479844190888099,
            "range": "±1.8%",
            "unit": "ratio to reference",
            "extra": "Current: 59.2 ms ±0.7%, 1.5.0: 62.5 ms ±1.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser vs 1.5.0",
            "value": 1.0617447697971434,
            "range": "±7.3%",
            "unit": "ratio to reference",
            "extra": "Current: 22.6 ms ±3.7%, 1.5.0: 21.3 ms ±3.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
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
          "id": "6b67dccc3a90809b2eed5cde71a07ce9f075b468",
          "message": "Translate negated property sets with several IRIs per direction in toAst (#285)\n\n* Translate negated property sets with several IRIs per direction in toAst\n\nAn alternative of negated property sets was merged into one negated property set,\nwhich nested an alternative in an alternative when a set had several IRIs,\nand changed the meaning of !a|!b to !(a|b).\nOnly merge the forward and inverse sets SPARQL splits !(a|^b) into.\n\n* Share the unwrapping of negated property sets between toAst and toAlgebra",
          "timestamp": "2026-12-17T15:38:50+01:00",
          "tree_id": "9dae332608511a2e47f6fbc8ad83c6e3d06bf587",
          "url": "https://github.com/comunica/traqula/commit/6b67dccc3a90809b2eed5cde71a07ce9f075b468"
        },
        "date": 1797518921578,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.49962160041254844,
            "range": "±6.8%",
            "unit": "ratio to reference",
            "extra": "Current: 1.11 ms ±3.7%, 1.5.0: 2.22 ms ±3.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.40271631792241147,
            "range": "±6.4%",
            "unit": "ratio to reference",
            "extra": "Current: 1.18 ms ±3.6%, 1.5.0: 2.92 ms ±2.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.5286289214642474,
            "range": "±7.8%",
            "unit": "ratio to reference",
            "extra": "Current: 7.77 ms ±4.0%, 1.5.0: 14.7 ms ±3.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.36664687428368226,
            "range": "±7.8%",
            "unit": "ratio to reference",
            "extra": "Current: 6.93 ms ±4.1%, 1.5.0: 18.9 ms ±3.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.5014412997134402,
            "range": "±3.1%",
            "unit": "ratio to reference",
            "extra": "Current: 0.977 ms ±1.3%, 1.5.0: 1.95 ms ±1.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6060473563177956,
            "range": "±15.2%",
            "unit": "ratio to reference",
            "extra": "Current: 0.41 ms ±8.6%, 1.5.0: 0.676 ms ±6.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.43120606524372296,
            "range": "±7.8%",
            "unit": "ratio to reference",
            "extra": "Current: 9.1 ms ±3.7%, 1.5.0: 21.1 ms ±4.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.34075729520499143,
            "range": "±4.3%",
            "unit": "ratio to reference",
            "extra": "Current: 12.1 ms ±3.1%, 1.5.0: 35.6 ms ±1.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.5108328984328347,
            "range": "±6.6%",
            "unit": "ratio to reference",
            "extra": "Current: 1.19 ms ±3.9%, 1.5.0: 2.32 ms ±2.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.40978569820629457,
            "range": "±6.8%",
            "unit": "ratio to reference",
            "extra": "Current: 1.26 ms ±4.0%, 1.5.0: 3.07 ms ±2.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.5354548708391628,
            "range": "±5.7%",
            "unit": "ratio to reference",
            "extra": "Current: 7.99 ms ±4.1%, 1.5.0: 14.9 ms ±1.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.373848974440469,
            "range": "±5.7%",
            "unit": "ratio to reference",
            "extra": "Current: 7.11 ms ±3.6%, 1.5.0: 19 ms ±2.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.4823453585023398,
            "range": "±2.2%",
            "unit": "ratio to reference",
            "extra": "Current: 1.02 ms ±1.3%, 1.5.0: 2.11 ms ±0.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.5841801755225365,
            "range": "±15.9%",
            "unit": "ratio to reference",
            "extra": "Current: 0.462 ms ±9.7%, 1.5.0: 0.791 ms ±6.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.44992750591717384,
            "range": "±4.9%",
            "unit": "ratio to reference",
            "extra": "Current: 10.1 ms ±3.6%, 1.5.0: 22.4 ms ±1.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.35959709676503243,
            "range": "±7.4%",
            "unit": "ratio to reference",
            "extra": "Current: 13.2 ms ±3.1%, 1.5.0: 36.6 ms ±4.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.27108174534485047,
            "range": "±4.0%",
            "unit": "ratio to reference",
            "extra": "Current: 1.18 ms ±1.4%, 1.5.0: 4.35 ms ±2.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.21204439824883017,
            "range": "±3.8%",
            "unit": "ratio to reference",
            "extra": "Current: 0.6 ms ±1.0%, 1.5.0: 2.83 ms ±2.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.2769579785693917,
            "range": "±3.3%",
            "unit": "ratio to reference",
            "extra": "Current: 7.44 ms ±1.5%, 1.5.0: 26.9 ms ±1.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.22623716297638746,
            "range": "±5.2%",
            "unit": "ratio to reference",
            "extra": "Current: 4.31 ms ±1.2%, 1.5.0: 19.1 ms ±4.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.2557298675372661,
            "range": "±1.1%",
            "unit": "ratio to reference",
            "extra": "Current: 1.48 ms ±0.6%, 1.5.0: 5.8 ms ±0.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.19735116467352515,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 0.763 ms ±0.7%, 1.5.0: 3.87 ms ±0.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.30217493829153175,
            "range": "±2.7%",
            "unit": "ratio to reference",
            "extra": "Current: 12.1 ms ±1.5%, 1.5.0: 40.1 ms ±1.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.23432653585247717,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 6.85 ms ±1.2%, 1.5.0: 29.2 ms ±1.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.2648396395250207,
            "range": "±4.0%",
            "unit": "ratio to reference",
            "extra": "Current: 1.23 ms ±1.5%, 1.5.0: 4.66 ms ±2.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.2122746069265417,
            "range": "±2.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.634 ms ±0.9%, 1.5.0: 2.99 ms ±1.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.27860914356698563,
            "range": "±2.9%",
            "unit": "ratio to reference",
            "extra": "Current: 7.92 ms ±1.4%, 1.5.0: 28.4 ms ±1.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.21665617458614336,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 4.42 ms ±0.8%, 1.5.0: 20.4 ms ±0.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.2429469770217958,
            "range": "±1.1%",
            "unit": "ratio to reference",
            "extra": "Current: 1.6 ms ±0.7%, 1.5.0: 6.59 ms ±0.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.17784560576847208,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 0.831 ms ±0.5%, 1.5.0: 4.67 ms ±0.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.2872426314290824,
            "range": "±2.0%",
            "unit": "ratio to reference",
            "extra": "Current: 12 ms ±0.9%, 1.5.0: 41.9 ms ±1.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.21797547506023734,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 6.52 ms ±0.9%, 1.5.0: 29.9 ms ±0.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.9749523940544081,
            "range": "±7.3%",
            "unit": "ratio to reference",
            "extra": "Current: 4.57 ms ±4.3%, 1.5.0: 4.69 ms ±3.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.9245675783810888,
            "range": "±6.2%",
            "unit": "ratio to reference",
            "extra": "Current: 5.87 ms ±3.1%, 1.5.0: 6.35 ms ±3.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 0.9483172415208166,
            "range": "±2.9%",
            "unit": "ratio to reference",
            "extra": "Current: 27.9 ms ±1.6%, 1.5.0: 29.5 ms ±1.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.9513812997739785,
            "range": "±2.0%",
            "unit": "ratio to reference",
            "extra": "Current: 32.2 ms ±0.9%, 1.5.0: 33.8 ms ±1.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.0641679860480187,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 4.32 ms ±0.6%, 1.5.0: 4.06 ms ±0.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.0243952881903662,
            "range": "±3.0%",
            "unit": "ratio to reference",
            "extra": "Current: 5.05 ms ±1.5%, 1.5.0: 4.93 ms ±1.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 0.9179220640793654,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 44.2 ms ±2.0%, 1.5.0: 48.2 ms ±4.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.9390007520733966,
            "range": "±1.8%",
            "unit": "ratio to reference",
            "extra": "Current: 49.8 ms ±0.6%, 1.5.0: 53 ms ±1.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser vs 1.5.0",
            "value": 1.0340576300219126,
            "range": "±7.8%",
            "unit": "ratio to reference",
            "extra": "Current: 15.3 ms ±3.3%, 1.5.0: 14.8 ms ±4.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.9653296368050693,
            "range": "±6.6%",
            "unit": "ratio to reference",
            "extra": "Current: 5.02 ms ±3.3%, 1.5.0: 5.2 ms ±3.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.9285625914756688,
            "range": "±5.8%",
            "unit": "ratio to reference",
            "extra": "Current: 6.36 ms ±2.7%, 1.5.0: 6.85 ms ±3.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 0.9689779191764402,
            "range": "±4.3%",
            "unit": "ratio to reference",
            "extra": "Current: 31.6 ms ±1.5%, 1.5.0: 32.6 ms ±2.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.947424339080862,
            "range": "±2.5%",
            "unit": "ratio to reference",
            "extra": "Current: 35 ms ±1.4%, 1.5.0: 37 ms ±1.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.0786682629369164,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 5.31 ms ±0.6%, 1.5.0: 4.93 ms ±0.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.051885737030887,
            "range": "±1.8%",
            "unit": "ratio to reference",
            "extra": "Current: 6.12 ms ±0.9%, 1.5.0: 5.82 ms ±1.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 0.9890598952450393,
            "range": "±2.9%",
            "unit": "ratio to reference",
            "extra": "Current: 49.7 ms ±1.1%, 1.5.0: 50.2 ms ±1.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.943441588617002,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 54.8 ms ±0.6%, 1.5.0: 58.1 ms ±0.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser vs 1.5.0",
            "value": 1.0739700333592852,
            "range": "±6.6%",
            "unit": "ratio to reference",
            "extra": "Current: 19.3 ms ±3.7%, 1.5.0: 17.9 ms ±2.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jitse@reedonk8.be",
            "name": "Jitse De Smet",
            "username": "jitsedesmet"
          },
          "committer": {
            "email": "jitse@reedonk8.be",
            "name": "Jitse De Smet",
            "username": "jitsedesmet"
          },
          "distinct": true,
          "id": "a37505be6f8511f994dd7eecae76166d180f1ebb",
          "message": "Bump to release version v1.7.0",
          "timestamp": "2026-12-22T12:41:44+01:00",
          "tree_id": "0654f96515faa814057c96c6f1beb686d9350356",
          "url": "https://github.com/comunica/traqula/commit/a37505be6f8511f994dd7eecae76166d180f1ebb"
        },
        "date": 1797941232427,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.4962987688882854,
            "range": "±7.4%",
            "unit": "ratio to reference",
            "extra": "Current: 1.12 ms ±3.9%, 1.5.0: 2.27 ms ±3.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.3979739985829472,
            "range": "±6.1%",
            "unit": "ratio to reference",
            "extra": "Current: 1.16 ms ±3.4%, 1.5.0: 2.9 ms ±2.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.5324254893601378,
            "range": "±7.4%",
            "unit": "ratio to reference",
            "extra": "Current: 7.39 ms ±3.9%, 1.5.0: 13.9 ms ±3.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.35630296569475317,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 6.47 ms ±3.5%, 1.5.0: 18.2 ms ±3.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.5056181339989431,
            "range": "±2.1%",
            "unit": "ratio to reference",
            "extra": "Current: 0.944 ms ±1.1%, 1.5.0: 1.87 ms ±0.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6008752088710617,
            "range": "±14.7%",
            "unit": "ratio to reference",
            "extra": "Current: 0.4 ms ±8.4%, 1.5.0: 0.665 ms ±6.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.43229930271622,
            "range": "±5.5%",
            "unit": "ratio to reference",
            "extra": "Current: 8.85 ms ±3.5%, 1.5.0: 20.5 ms ±2.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.3416315552280462,
            "range": "±7.2%",
            "unit": "ratio to reference",
            "extra": "Current: 12.1 ms ±3.2%, 1.5.0: 35.4 ms ±4.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.5038970002899431,
            "range": "±7.2%",
            "unit": "ratio to reference",
            "extra": "Current: 1.18 ms ±4.0%, 1.5.0: 2.34 ms ±3.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.4238210116494841,
            "range": "±6.6%",
            "unit": "ratio to reference",
            "extra": "Current: 1.25 ms ±4.0%, 1.5.0: 2.96 ms ±2.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.5235059803703687,
            "range": "±7.2%",
            "unit": "ratio to reference",
            "extra": "Current: 7.83 ms ±4.3%, 1.5.0: 15 ms ±2.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.3585741092448096,
            "range": "±5.3%",
            "unit": "ratio to reference",
            "extra": "Current: 6.71 ms ±3.2%, 1.5.0: 18.7 ms ±2.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.4499972344336213,
            "range": "±2.1%",
            "unit": "ratio to reference",
            "extra": "Current: 0.96 ms ±1.1%, 1.5.0: 2.13 ms ±1.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.5604028950656862,
            "range": "±15.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.449 ms ±9.3%, 1.5.0: 0.801 ms ±6.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.4073965990960491,
            "range": "±7.8%",
            "unit": "ratio to reference",
            "extra": "Current: 9.15 ms ±3.9%, 1.5.0: 22.5 ms ±4.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.35710546552316386,
            "range": "±4.0%",
            "unit": "ratio to reference",
            "extra": "Current: 12.8 ms ±3.2%, 1.5.0: 35.8 ms ±0.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.2752118438642595,
            "range": "±3.8%",
            "unit": "ratio to reference",
            "extra": "Current: 1.18 ms ±1.4%, 1.5.0: 4.28 ms ±2.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.2165416222356488,
            "range": "±2.0%",
            "unit": "ratio to reference",
            "extra": "Current: 0.586 ms ±0.9%, 1.5.0: 2.71 ms ±1.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.27932309161893637,
            "range": "±3.4%",
            "unit": "ratio to reference",
            "extra": "Current: 7.39 ms ±1.4%, 1.5.0: 26.4 ms ±2.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.21451756752180343,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 4.01 ms ±0.6%, 1.5.0: 18.7 ms ±1.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.25212439805636344,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 1.45 ms ±0.5%, 1.5.0: 5.76 ms ±0.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.18726800487901987,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 0.717 ms ±0.6%, 1.5.0: 3.83 ms ±0.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.28430483389770117,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 11.2 ms ±0.8%, 1.5.0: 39.3 ms ±0.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.21261797660371443,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 6.15 ms ±0.7%, 1.5.0: 28.9 ms ±0.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.265790806450483,
            "range": "±3.9%",
            "unit": "ratio to reference",
            "extra": "Current: 1.21 ms ±1.4%, 1.5.0: 4.57 ms ±2.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.21395341448077607,
            "range": "±2.8%",
            "unit": "ratio to reference",
            "extra": "Current: 0.638 ms ±1.0%, 1.5.0: 2.98 ms ±1.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.2763728304356307,
            "range": "±3.5%",
            "unit": "ratio to reference",
            "extra": "Current: 7.79 ms ±1.3%, 1.5.0: 28.2 ms ±2.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.21644287191982342,
            "range": "±1.9%",
            "unit": "ratio to reference",
            "extra": "Current: 4.37 ms ±0.7%, 1.5.0: 20.2 ms ±1.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.2344023101583629,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 1.55 ms ±0.6%, 1.5.0: 6.6 ms ±0.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.173024965047425,
            "range": "±1.1%",
            "unit": "ratio to reference",
            "extra": "Current: 0.823 ms ±0.6%, 1.5.0: 4.76 ms ±0.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.2799190945170802,
            "range": "±2.1%",
            "unit": "ratio to reference",
            "extra": "Current: 11.6 ms ±1.1%, 1.5.0: 41.5 ms ±1.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.21703243821622034,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 6.62 ms ±0.9%, 1.5.0: 30.5 ms ±0.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.0574447743778268,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 5.22 ms ±3.5%, 1.5.0: 4.94 ms ±3.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.007212306467769,
            "range": "±6.4%",
            "unit": "ratio to reference",
            "extra": "Current: 6.5 ms ±2.6%, 1.5.0: 6.45 ms ±3.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.1696357643011326,
            "range": "±5.2%",
            "unit": "ratio to reference",
            "extra": "Current: 33.3 ms ±3.1%, 1.5.0: 28.4 ms ±2.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.095995257413414,
            "range": "±3.0%",
            "unit": "ratio to reference",
            "extra": "Current: 36.2 ms ±1.6%, 1.5.0: 33 ms ±1.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.221407534987119,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 5.21 ms ±0.5%, 1.5.0: 4.27 ms ±0.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.0911119829513598,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 5.79 ms ±0.9%, 1.5.0: 5.31 ms ±0.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.128632963307773,
            "range": "±3.1%",
            "unit": "ratio to reference",
            "extra": "Current: 51 ms ±1.7%, 1.5.0: 45.2 ms ±1.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.082742049435947,
            "range": "±2.3%",
            "unit": "ratio to reference",
            "extra": "Current: 56.8 ms ±1.2%, 1.5.0: 52.5 ms ±1.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser vs 1.5.0",
            "value": 1.1148012531160705,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 19 ms ±3.7%, 1.5.0: 17 ms ±3.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.981539248283776,
            "range": "±6.6%",
            "unit": "ratio to reference",
            "extra": "Current: 4.55 ms ±3.5%, 1.5.0: 4.63 ms ±3.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.9322094535013405,
            "range": "±6.0%",
            "unit": "ratio to reference",
            "extra": "Current: 5.9 ms ±2.9%, 1.5.0: 6.33 ms ±3.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 0.9781839628664687,
            "range": "±3.2%",
            "unit": "ratio to reference",
            "extra": "Current: 28.2 ms ±1.5%, 1.5.0: 28.8 ms ±1.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.956027617944778,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 31.7 ms ±0.8%, 1.5.0: 33.2 ms ±0.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.086301018696154,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 4.3 ms ±0.8%, 1.5.0: 3.96 ms ±0.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.0405830822945477,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 5.1 ms ±0.7%, 1.5.0: 4.9 ms ±0.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.0016704014055033,
            "range": "±2.8%",
            "unit": "ratio to reference",
            "extra": "Current: 44.2 ms ±1.7%, 1.5.0: 44.1 ms ±1.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.9707457403404622,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 50.3 ms ±1.0%, 1.5.0: 51.8 ms ±0.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser vs 1.5.0",
            "value": 1.1582409937805733,
            "range": "±6.2%",
            "unit": "ratio to reference",
            "extra": "Current: 16.7 ms ±3.2%, 1.5.0: 14.4 ms ±3.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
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
          "id": "62a9854bb4e9e2e80756bd83d55b87434c973846",
          "message": "Add a security policy (#287)",
          "timestamp": "2026-12-22T14:25:01+01:00",
          "tree_id": "910149bb0dbaa4ef7d90f772b4a870838c6453c3",
          "url": "https://github.com/comunica/traqula/commit/62a9854bb4e9e2e80756bd83d55b87434c973846"
        },
        "date": 1797947787771,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.52134005911735,
            "range": "±6.6%",
            "unit": "ratio to reference",
            "extra": "Current: 0.795 ms ±3.9%, 1.5.0: 1.52 ms ±2.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.44702726600470893,
            "range": "±6.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.849 ms ±3.8%, 1.5.0: 1.9 ms ±2.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.5257630510911996,
            "range": "±6.4%",
            "unit": "ratio to reference",
            "extra": "Current: 5.33 ms ±3.6%, 1.5.0: 10.1 ms ±2.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.37122740873238047,
            "range": "±5.1%",
            "unit": "ratio to reference",
            "extra": "Current: 4.65 ms ±3.2%, 1.5.0: 12.5 ms ±1.9%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.4617101874915742,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.653 ms ±0.8%, 1.5.0: 1.42 ms ±0.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.618753721593736,
            "range": "±13.2%",
            "unit": "ratio to reference",
            "extra": "Current: 0.293 ms ±7.6%, 1.5.0: 0.474 ms ±5.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.4214427379562537,
            "range": "±8.9%",
            "unit": "ratio to reference",
            "extra": "Current: 6.52 ms ±4.6%, 1.5.0: 15.5 ms ±4.4%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.3779658194394919,
            "range": "±9.1%",
            "unit": "ratio to reference",
            "extra": "Current: 9.42 ms ±6.6%, 1.5.0: 24.9 ms ±2.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.5077800777756406,
            "range": "±6.2%",
            "unit": "ratio to reference",
            "extra": "Current: 0.838 ms ±3.6%, 1.5.0: 1.65 ms ±2.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.4421257424097387,
            "range": "±6.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.87 ms ±3.9%, 1.5.0: 1.97 ms ±2.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.5085567395819744,
            "range": "±5.7%",
            "unit": "ratio to reference",
            "extra": "Current: 5.61 ms ±3.9%, 1.5.0: 11 ms ±1.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.3685178519416886,
            "range": "±7.2%",
            "unit": "ratio to reference",
            "extra": "Current: 5.16 ms ±4.2%, 1.5.0: 14 ms ±3.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.40927356835931955,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.619 ms ±0.7%, 1.5.0: 1.51 ms ±0.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6294022327605979,
            "range": "±14.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.361 ms ±8.7%, 1.5.0: 0.573 ms ±5.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.4216942517674825,
            "range": "±6.6%",
            "unit": "ratio to reference",
            "extra": "Current: 6.75 ms ±3.7%, 1.5.0: 16 ms ±2.9%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.35942837419336926,
            "range": "±4.4%",
            "unit": "ratio to reference",
            "extra": "Current: 9.16 ms ±3.4%, 1.5.0: 25.5 ms ±1.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.26126041750427703,
            "range": "±4.4%",
            "unit": "ratio to reference",
            "extra": "Current: 0.856 ms ±1.0%, 1.5.0: 3.28 ms ±3.4%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.21859718350197335,
            "range": "±1.8%",
            "unit": "ratio to reference",
            "extra": "Current: 0.445 ms ±0.6%, 1.5.0: 2.03 ms ±1.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.26939823533267976,
            "range": "±3.1%",
            "unit": "ratio to reference",
            "extra": "Current: 5.27 ms ±1.5%, 1.5.0: 19.6 ms ±1.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.22985312964228083,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 3.03 ms ±0.7%, 1.5.0: 13.2 ms ±1.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.2725336801900971,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 1.14 ms ±0.4%, 1.5.0: 4.18 ms ±0.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.19380762536108095,
            "range": "±0.9%",
            "unit": "ratio to reference",
            "extra": "Current: 0.539 ms ±0.6%, 1.5.0: 2.78 ms ±0.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.26837455335579136,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 7.75 ms ±0.9%, 1.5.0: 28.9 ms ±0.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.19914621045431594,
            "range": "±8.7%",
            "unit": "ratio to reference",
            "extra": "Current: 4.61 ms ±2.9%, 1.5.0: 23.2 ms ±5.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.27787062852700506,
            "range": "±3.7%",
            "unit": "ratio to reference",
            "extra": "Current: 0.923 ms ±1.3%, 1.5.0: 3.32 ms ±2.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.21972439418816103,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 0.504 ms ±1.1%, 1.5.0: 2.29 ms ±1.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.2630382572578284,
            "range": "±3.4%",
            "unit": "ratio to reference",
            "extra": "Current: 5.49 ms ±1.1%, 1.5.0: 20.9 ms ±2.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.23583962563089525,
            "range": "±4.6%",
            "unit": "ratio to reference",
            "extra": "Current: 3.31 ms ±2.5%, 1.5.0: 14 ms ±2.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.25227214214108784,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 1.17 ms ±1.0%, 1.5.0: 4.64 ms ±0.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.18071792648605703,
            "range": "±1.1%",
            "unit": "ratio to reference",
            "extra": "Current: 0.591 ms ±0.7%, 1.5.0: 3.27 ms ±0.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.2609633856349174,
            "range": "±1.9%",
            "unit": "ratio to reference",
            "extra": "Current: 8.26 ms ±0.8%, 1.5.0: 31.7 ms ±1.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.19900521695021398,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 4.54 ms ±0.6%, 1.5.0: 22.8 ms ±1.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.9702279286867841,
            "range": "±5.6%",
            "unit": "ratio to reference",
            "extra": "Current: 2.97 ms ±2.8%, 1.5.0: 3.06 ms ±2.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.9710022453940365,
            "range": "±5.2%",
            "unit": "ratio to reference",
            "extra": "Current: 4.14 ms ±2.7%, 1.5.0: 4.27 ms ±2.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 0.9568425729956658,
            "range": "±4.2%",
            "unit": "ratio to reference",
            "extra": "Current: 19.6 ms ±1.6%, 1.5.0: 20.5 ms ±2.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.9440073789061485,
            "range": "±5.6%",
            "unit": "ratio to reference",
            "extra": "Current: 22.5 ms ±2.9%, 1.5.0: 23.8 ms ±2.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.0801607797390598,
            "range": "±1.1%",
            "unit": "ratio to reference",
            "extra": "Current: 2.97 ms ±0.6%, 1.5.0: 2.75 ms ±0.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.9309162814058297,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 3.52 ms ±0.6%, 1.5.0: 3.78 ms ±0.8%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 0.9908727678996372,
            "range": "±3.1%",
            "unit": "ratio to reference",
            "extra": "Current: 31.2 ms ±1.5%, 1.5.0: 31.5 ms ±1.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.9109299224003506,
            "range": "±6.2%",
            "unit": "ratio to reference",
            "extra": "Current: 34.7 ms ±3.1%, 1.5.0: 38.1 ms ±3.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser vs 1.5.0",
            "value": 1.085535957691463,
            "range": "±5.3%",
            "unit": "ratio to reference",
            "extra": "Current: 11.8 ms ±2.3%, 1.5.0: 10.9 ms ±3.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.0102976793529204,
            "range": "±5.9%",
            "unit": "ratio to reference",
            "extra": "Current: 3.47 ms ±3.2%, 1.5.0: 3.43 ms ±2.7%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.0020297496460424,
            "range": "±5.6%",
            "unit": "ratio to reference",
            "extra": "Current: 4.56 ms ±2.6%, 1.5.0: 4.55 ms ±3.0%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.034394797313528,
            "range": "±3.0%",
            "unit": "ratio to reference",
            "extra": "Current: 22.3 ms ±1.5%, 1.5.0: 21.5 ms ±1.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.9867938964837126,
            "range": "±2.9%",
            "unit": "ratio to reference",
            "extra": "Current: 25.2 ms ±1.6%, 1.5.0: 25.5 ms ±1.3%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.1233336597295605,
            "range": "±0.8%",
            "unit": "ratio to reference",
            "extra": "Current: 3.89 ms ±0.4%, 1.5.0: 3.46 ms ±0.4%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.0630187625494956,
            "range": "±2.2%",
            "unit": "ratio to reference",
            "extra": "Current: 4.37 ms ±1.6%, 1.5.0: 4.11 ms ±0.5%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.0326393517561738,
            "range": "±3.6%",
            "unit": "ratio to reference",
            "extra": "Current: 34.6 ms ±2.0%, 1.5.0: 33.5 ms ±1.6%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.0328692745454235,
            "range": "±6.6%",
            "unit": "ratio to reference",
            "extra": "Current: 40.4 ms ±5.5%, 1.5.0: 39.1 ms ±1.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser vs 1.5.0",
            "value": 1.0870256709998418,
            "range": "±7.1%",
            "unit": "ratio to reference",
            "extra": "Current: 14.3 ms ±3.0%, 1.5.0: 13.2 ms ±4.1%\nMachine: AMD EPYC 9V45 96-Core Processor"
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
          "id": "7d1021008706ba8f0a84d22f61a36f9e679e1a71",
          "message": "Split chevrotain-free packages out of core and rules (#284)\n\n* Split chevrotain-free core and SPARQL AST into new packages\n\nAdd @traqula/core-ast (AST types, AstCoreFactory, transformers, IndirBuilder\nand GeneratorBuilder) and @traqula/ast-sparql-1-1 / @traqula/ast-sparql-1-2\n(AST types, AstFactory, AstTransformer, validators, utilities and contexts).\nNone of them depend on chevrotain. @traqula/core, @traqula/rules-sparql-1-1 and\n@traqula/rules-sparql-1-2 re-export them, so their API stays the same.\n\n* Split SPARQL 1.1 generator rules into @traqula/generator-rules-sparql-1-1\n\nThe generate code (gImpl) of the SPARQL 1.1 grammar rules now lives in a\nchevrotain-free package. The grammar rules of @traqula/rules-sparql-1-1 reuse\nit, so they keep both their parse and generate code.\n@traqula/generator-sparql-1-1 now builds on the new package and no longer\nloads chevrotain.\n\n* Split SPARQL 1.2 generator rules into @traqula/generator-rules-sparql-1-2\n\nThe generate code of the SPARQL 1.2 grammar rules now lives in a\nchevrotain-free package, which @traqula/rules-sparql-1-2 reuses.\n@traqula/generator-sparql-1-2 now builds on it and no longer loads\nchevrotain. HandledByBase and IArgList move to @traqula/ast-sparql-1-1,\nso declaration files can name them; the gram namespaces still export them.\n\n* Make the algebra packages chevrotain-free and guard it\n\nThe algebra transformations and engines now depend on @traqula/core-ast\nand @traqula/ast-sparql-1-x instead of the chevrotain-backed core and\nrules packages. A test guards that the chevrotain-free packages never\nreach chevrotain through their dependencies or imports.\n\n* Simplify the package split\n\nPass generator rules into the update rule factories instead of exporting\ngenerator factories, name the generator rule imports descriptively, drop\ndead type re-exports, rename ast-sparql-1-2 parserUtils to utils, guard\nevery workspace package against chevrotain except the parser packages,\nand tighten the docs.\n\n* Build parser-sparql-1-2 before generator-sparql-1-2 and widen the import guard\n\nThe generator 1.2 tests import parser-sparql-1-2, so reference it instead of\nparser-sparql-1-1. The chevrotain guard now also catches side-effect,\ndynamic and require imports, and subpath imports of chevrotain.\n\n* Keep existing imports in tests and the parser packages\n\nTests and specs keep importing from @traqula/core and @traqula/rules-sparql-1-x,\nproving the re-exports keep the old API working. The lexer patterns stay in the\nrules lexer, and the parser side keeps importing from @traqula/core.\n\n* Address review: keep type assertion style, describe packages, drop guard test\n\nRestore the angle-bracket assertions in algebra-transformations-1-2, which\nagain imports the SPARQL 1.1 types without declaring them, as before. Describe\nthe new packages by what they contain, and remove the chevrotain guard test.\n\n* Add @traqula/ast-types-sparql and @traqula/algebra-types-sparql\n\nTypes-only packages for the SPARQL 1.1 and 1.2 AST and for the SPARQL algebra,\nso dependents such as @comunica/types can use the types without the AST\nfactory or algebra transformations. The existing packages re-export them.\n\n* Give algebra-types-sparql per-version entry points\n\n* Name algebra-types-sparql files after their subpaths\n\ncomponentsjs-generator resolves a subpath import to a file with that name next\nto the package's types, ignoring exports and typesVersions. Comunica's\ncomponents build therefore failed on @traqula/algebra-types-sparql/sparql-1-2.\n\n* Name ast-types-sparql files after their subpaths\n\nSame naming as algebra-types-sparql, so componentsjs-generator can resolve the\nsubpath imports. Also point the documentation links at the files' new places.\n\n* Make the split packages consistent with each other\n\nGive the SPARQL 1.1 and 1.2 packages the same file layout, and let\nalgebra-transformations-1-2 export the algebra of the SPARQL 1.2 entry point.\nImport the algebra types and the SPARQL 1.1 AST from the packages that define\nthem. Align the package lists, comments, READMEs and documentation.\n\n* Compare generator rules by their gImpl when merging\n\nThe grammar rules and the generator rules are different objects that share\ntheir gImpl, so merging or re-adding a grammar rule to a shipped generator\nbuilder threw a conflict. The dataset clause rules now also share their gImpl.\n\n* Compare rules by their implementation in the parser and indirection builders\n\nSame conflict check as the generator builder: rules with the same name only\nconflict when their impl or fun differs. Tokens keep being compared by\nreference, since the parser only matches the token object a rule consumes.\nAlso remove the use of any from the generator merge tests.\n\n* Correct how the guidelines resolve conflicts when merging IndirBuilders\n\nThe second argument of merge is the list of overriding rules, there is no\nonConflict option.",
          "timestamp": "2026-12-22T18:25:33+01:00",
          "tree_id": "33f8e2267ac2ead7abdda7ff456026592afb2f26",
          "url": "https://github.com/comunica/traqula/commit/7d1021008706ba8f0a84d22f61a36f9e679e1a71"
        },
        "date": 1797964187505,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.4905875635038203,
            "range": "±5.1%",
            "unit": "ratio to reference",
            "extra": "Current: 0.843 ms ±2.9%, 1.5.0: 1.72 ms ±2.2%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.42429783005140576,
            "range": "±5.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.894 ms ±3.3%, 1.5.0: 2.11 ms ±2.3%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.5226463300797016,
            "range": "±4.9%",
            "unit": "ratio to reference",
            "extra": "Current: 5.58 ms ±3.5%, 1.5.0: 10.7 ms ±1.4%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.3571654163123144,
            "range": "±6.6%",
            "unit": "ratio to reference",
            "extra": "Current: 4.95 ms ±3.1%, 1.5.0: 13.9 ms ±3.5%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.48235173709064366,
            "range": "±1.8%",
            "unit": "ratio to reference",
            "extra": "Current: 0.735 ms ±0.9%, 1.5.0: 1.52 ms ±0.9%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6549422237432655,
            "range": "±13.2%",
            "unit": "ratio to reference",
            "extra": "Current: 0.318 ms ±7.9%, 1.5.0: 0.486 ms ±5.3%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.41445759078760186,
            "range": "±7.5%",
            "unit": "ratio to reference",
            "extra": "Current: 6.45 ms ±4.5%, 1.5.0: 15.6 ms ±3.0%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.33899609464530284,
            "range": "±3.4%",
            "unit": "ratio to reference",
            "extra": "Current: 8.81 ms ±2.7%, 1.5.0: 26 ms ±0.6%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.49615140518745543,
            "range": "±4.8%",
            "unit": "ratio to reference",
            "extra": "Current: 0.887 ms ±2.9%, 1.5.0: 1.79 ms ±1.8%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.41934495102674635,
            "range": "±6.0%",
            "unit": "ratio to reference",
            "extra": "Current: 0.944 ms ±3.4%, 1.5.0: 2.25 ms ±2.6%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.5255596049222719,
            "range": "±5.4%",
            "unit": "ratio to reference",
            "extra": "Current: 5.87 ms ±3.3%, 1.5.0: 11.2 ms ±2.1%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.37537576680204804,
            "range": "±4.8%",
            "unit": "ratio to reference",
            "extra": "Current: 5.3 ms ±3.4%, 1.5.0: 14.1 ms ±1.5%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.47177609788896907,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.764 ms ±0.8%, 1.5.0: 1.62 ms ±0.7%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.589416382390048,
            "range": "±14.2%",
            "unit": "ratio to reference",
            "extra": "Current: 0.361 ms ±8.8%, 1.5.0: 0.612 ms ±5.5%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.42815497698678945,
            "range": "±6.2%",
            "unit": "ratio to reference",
            "extra": "Current: 6.83 ms ±3.1%, 1.5.0: 15.9 ms ±3.1%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.3381171853031284,
            "range": "±6.2%",
            "unit": "ratio to reference",
            "extra": "Current: 9.34 ms ±2.8%, 1.5.0: 27.6 ms ±3.4%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.2835950361074543,
            "range": "±2.8%",
            "unit": "ratio to reference",
            "extra": "Current: 0.839 ms ±1.0%, 1.5.0: 2.96 ms ±1.8%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.2297866610769653,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 0.44 ms ±0.7%, 1.5.0: 1.92 ms ±1.0%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.29222058953612057,
            "range": "±2.3%",
            "unit": "ratio to reference",
            "extra": "Current: 5.07 ms ±1.0%, 1.5.0: 17.4 ms ±1.3%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.2425931512986614,
            "range": "±0.7%",
            "unit": "ratio to reference",
            "extra": "Current: 2.95 ms ±0.5%, 1.5.0: 12.1 ms ±0.2%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.26561760774383003,
            "range": "±0.8%",
            "unit": "ratio to reference",
            "extra": "Current: 1 ms ±0.4%, 1.5.0: 3.77 ms ±0.4%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.2042750383539873,
            "range": "±0.8%",
            "unit": "ratio to reference",
            "extra": "Current: 0.545 ms ±0.4%, 1.5.0: 2.67 ms ±0.3%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.28713068663599334,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 7.34 ms ±0.3%, 1.5.0: 25.6 ms ±0.9%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.24895463820294692,
            "range": "±0.9%",
            "unit": "ratio to reference",
            "extra": "Current: 4.58 ms ±0.6%, 1.5.0: 18.4 ms ±0.3%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.2837171002317749,
            "range": "±2.9%",
            "unit": "ratio to reference",
            "extra": "Current: 0.863 ms ±1.0%, 1.5.0: 3.04 ms ±1.9%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.21498191091053237,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 0.465 ms ±0.7%, 1.5.0: 2.16 ms ±0.9%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.28737400695039683,
            "range": "±2.1%",
            "unit": "ratio to reference",
            "extra": "Current: 5.23 ms ±0.8%, 1.5.0: 18.2 ms ±1.3%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.24328403460142373,
            "range": "±0.8%",
            "unit": "ratio to reference",
            "extra": "Current: 3.15 ms ±0.5%, 1.5.0: 12.9 ms ±0.3%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.260738860879866,
            "range": "±0.9%",
            "unit": "ratio to reference",
            "extra": "Current: 1.06 ms ±0.5%, 1.5.0: 4.08 ms ±0.4%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.19196669186374304,
            "range": "±0.8%",
            "unit": "ratio to reference",
            "extra": "Current: 0.598 ms ±0.5%, 1.5.0: 3.11 ms ±0.3%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.2882943678585467,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 7.7 ms ±0.7%, 1.5.0: 26.7 ms ±0.9%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.2502030598925541,
            "range": "±1.1%",
            "unit": "ratio to reference",
            "extra": "Current: 4.84 ms ±0.5%, 1.5.0: 19.3 ms ±0.5%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.9996798741209335,
            "range": "±6.0%",
            "unit": "ratio to reference",
            "extra": "Current: 3.51 ms ±3.4%, 1.5.0: 3.51 ms ±2.6%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.0099989632435762,
            "range": "±5.6%",
            "unit": "ratio to reference",
            "extra": "Current: 4.6 ms ±2.5%, 1.5.0: 4.55 ms ±3.1%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.0701507073083043,
            "range": "±2.8%",
            "unit": "ratio to reference",
            "extra": "Current: 21.8 ms ±1.2%, 1.5.0: 20.4 ms ±1.6%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.038414481323381,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 24.2 ms ±0.3%, 1.5.0: 23.3 ms ±0.9%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.1951575583509262,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 3.09 ms ±0.5%, 1.5.0: 2.58 ms ±0.6%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.1107315170587564,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 3.58 ms ±0.7%, 1.5.0: 3.23 ms ±0.8%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.0851571635131327,
            "range": "±0.5%",
            "unit": "ratio to reference",
            "extra": "Current: 33.4 ms ±0.2%, 1.5.0: 30.8 ms ±0.3%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.0587257568119086,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 38 ms ±1.0%, 1.5.0: 35.9 ms ±0.4%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser vs 1.5.0",
            "value": 1.0921225173975913,
            "range": "±6.0%",
            "unit": "ratio to reference",
            "extra": "Current: 13 ms ±2.7%, 1.5.0: 11.9 ms ±3.2%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.0293692580793643,
            "range": "±5.7%",
            "unit": "ratio to reference",
            "extra": "Current: 3.94 ms ±3.2%, 1.5.0: 3.83 ms ±2.5%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.0151494251355195,
            "range": "±5.5%",
            "unit": "ratio to reference",
            "extra": "Current: 5.04 ms ±2.6%, 1.5.0: 4.97 ms ±2.9%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.1008238578711431,
            "range": "±3.9%",
            "unit": "ratio to reference",
            "extra": "Current: 24.3 ms ±2.0%, 1.5.0: 22.1 ms ±1.9%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.0840033579581918,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 27.3 ms ±0.8%, 1.5.0: 25.1 ms ±0.7%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.1761706405922603,
            "range": "±1.1%",
            "unit": "ratio to reference",
            "extra": "Current: 3.57 ms ±0.6%, 1.5.0: 3.03 ms ±0.6%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.1073155514475166,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 4.12 ms ±0.7%, 1.5.0: 3.73 ms ±0.6%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.1101181435319027,
            "range": "±0.9%",
            "unit": "ratio to reference",
            "extra": "Current: 37.8 ms ±0.6%, 1.5.0: 34 ms ±0.3%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.0768478045019252,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 43 ms ±0.6%, 1.5.0: 39.9 ms ±0.4%\nMachine: Intel(R) Xeon(R) 6973P-C"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser vs 1.5.0",
            "value": 1.124650615352624,
            "range": "±5.7%",
            "unit": "ratio to reference",
            "extra": "Current: 15.3 ms ±3.0%, 1.5.0: 13.6 ms ±2.6%\nMachine: Intel(R) Xeon(R) 6973P-C"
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
          "id": "d8996fa5f49131ce674866376953b560fa39aa4d",
          "message": "Add a contributing guide (#290)\n\nOutside contributors run into a pre-commit hook that runs all checks,\na 100% coverage threshold, a CLA, and fixtures that are partly generated,\nof which only the algebra fixtures were documented.",
          "timestamp": "2026-12-22T20:10:16+01:00",
          "tree_id": "24066219a0188a9ba20e3b00fdaf4e0741d381e3",
          "url": "https://github.com/comunica/traqula/commit/d8996fa5f49131ce674866376953b560fa39aa4d"
        },
        "date": 1797967156533,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.4981889443893093,
            "range": "±7.0%",
            "unit": "ratio to reference",
            "extra": "Current: 1.29 ms ±3.6%, 1.5.0: 2.58 ms ±3.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.3898005280090244,
            "range": "±6.8%",
            "unit": "ratio to reference",
            "extra": "Current: 1.27 ms ±3.8%, 1.5.0: 3.25 ms ±2.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.5381395616359324,
            "range": "±6.1%",
            "unit": "ratio to reference",
            "extra": "Current: 8.27 ms ±4.2%, 1.5.0: 15.4 ms ±1.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.3650713586497493,
            "range": "±5.9%",
            "unit": "ratio to reference",
            "extra": "Current: 7.25 ms ±3.9%, 1.5.0: 19.9 ms ±2.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.5060487093669049,
            "range": "±2.1%",
            "unit": "ratio to reference",
            "extra": "Current: 1.05 ms ±1.1%, 1.5.0: 2.07 ms ±1.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6152541014465358,
            "range": "±15.7%",
            "unit": "ratio to reference",
            "extra": "Current: 0.449 ms ±9.0%, 1.5.0: 0.73 ms ±6.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.4230988752450979,
            "range": "±7.3%",
            "unit": "ratio to reference",
            "extra": "Current: 9.67 ms ±3.8%, 1.5.0: 22.8 ms ±3.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.3420415097462175,
            "range": "±5.6%",
            "unit": "ratio to reference",
            "extra": "Current: 13.5 ms ±4.2%, 1.5.0: 39.5 ms ±1.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.2649003695865147,
            "range": "±4.7%",
            "unit": "ratio to reference",
            "extra": "Current: 1.27 ms ±1.6%, 1.5.0: 4.78 ms ±3.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.2145066781333526,
            "range": "±2.7%",
            "unit": "ratio to reference",
            "extra": "Current: 0.632 ms ±1.0%, 1.5.0: 2.95 ms ±1.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.2865895126642193,
            "range": "±3.1%",
            "unit": "ratio to reference",
            "extra": "Current: 8.01 ms ±1.2%, 1.5.0: 28 ms ±1.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.21510084223938325,
            "range": "±4.5%",
            "unit": "ratio to reference",
            "extra": "Current: 4.4 ms ±0.8%, 1.5.0: 20.4 ms ±3.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.26946417846598075,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 1.69 ms ±0.9%, 1.5.0: 6.28 ms ±0.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.19154725936794104,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 0.806 ms ±0.6%, 1.5.0: 4.21 ms ±0.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.28401287253737834,
            "range": "±2.1%",
            "unit": "ratio to reference",
            "extra": "Current: 12.6 ms ±1.0%, 1.5.0: 44.3 ms ±1.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.21850978937703858,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 6.99 ms ±0.7%, 1.5.0: 32 ms ±1.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.4945937577660365,
            "range": "±7.2%",
            "unit": "ratio to reference",
            "extra": "Current: 1.31 ms ±3.8%, 1.5.0: 2.65 ms ±3.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.39719182743937065,
            "range": "±6.9%",
            "unit": "ratio to reference",
            "extra": "Current: 1.38 ms ±3.9%, 1.5.0: 3.47 ms ±3.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.5316273380062062,
            "range": "±6.5%",
            "unit": "ratio to reference",
            "extra": "Current: 8.59 ms ±4.2%, 1.5.0: 16.1 ms ±2.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.3617561153870302,
            "range": "±8.7%",
            "unit": "ratio to reference",
            "extra": "Current: 7.56 ms ±4.1%, 1.5.0: 20.9 ms ±4.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.44238489937749725,
            "range": "±1.9%",
            "unit": "ratio to reference",
            "extra": "Current: 1.03 ms ±1.0%, 1.5.0: 2.33 ms ±0.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.5609719449662774,
            "range": "±16.8%",
            "unit": "ratio to reference",
            "extra": "Current: 0.511 ms ±9.8%, 1.5.0: 0.912 ms ±7.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.4586973007545193,
            "range": "±8.0%",
            "unit": "ratio to reference",
            "extra": "Current: 11.2 ms ±4.7%, 1.5.0: 24.5 ms ±3.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.3702216962595197,
            "range": "±4.7%",
            "unit": "ratio to reference",
            "extra": "Current: 14.2 ms ±3.7%, 1.5.0: 38.4 ms ±1.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.26905770953173663,
            "range": "±4.4%",
            "unit": "ratio to reference",
            "extra": "Current: 1.36 ms ±1.5%, 1.5.0: 5.06 ms ±2.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.21586093509506,
            "range": "±2.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.687 ms ±1.0%, 1.5.0: 3.18 ms ±1.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.274721471101303,
            "range": "±2.8%",
            "unit": "ratio to reference",
            "extra": "Current: 8.38 ms ±1.2%, 1.5.0: 30.5 ms ±1.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.21440607064061418,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 4.69 ms ±0.9%, 1.5.0: 21.9 ms ±1.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.24019502921005947,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 1.73 ms ±0.7%, 1.5.0: 7.19 ms ±1.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.16943191776941052,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 0.895 ms ±0.7%, 1.5.0: 5.28 ms ±1.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.28394342550777985,
            "range": "±2.2%",
            "unit": "ratio to reference",
            "extra": "Current: 12.7 ms ±1.1%, 1.5.0: 44.8 ms ±1.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.22242383646413902,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 7.22 ms ±0.9%, 1.5.0: 32.5 ms ±0.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.9833163868159844,
            "range": "±7.7%",
            "unit": "ratio to reference",
            "extra": "Current: 5.19 ms ±4.2%, 1.5.0: 5.28 ms ±3.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.0033665659725324,
            "range": "±7.1%",
            "unit": "ratio to reference",
            "extra": "Current: 6.57 ms ±3.2%, 1.5.0: 6.55 ms ±4.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.0732515101723061,
            "range": "±4.3%",
            "unit": "ratio to reference",
            "extra": "Current: 30.5 ms ±1.9%, 1.5.0: 28.4 ms ±2.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.0537588729471288,
            "range": "±3.3%",
            "unit": "ratio to reference",
            "extra": "Current: 36.1 ms ±1.4%, 1.5.0: 34.3 ms ±1.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.2269447487834024,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 4.74 ms ±0.6%, 1.5.0: 3.86 ms ±0.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.1090042131295241,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 5.44 ms ±0.8%, 1.5.0: 4.91 ms ±0.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.057191221425979,
            "range": "±3.6%",
            "unit": "ratio to reference",
            "extra": "Current: 46.5 ms ±1.8%, 1.5.0: 44 ms ±1.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.0870990109723953,
            "range": "±1.8%",
            "unit": "ratio to reference",
            "extra": "Current: 56.3 ms ±1.4%, 1.5.0: 51.8 ms ±0.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser vs 1.5.0",
            "value": 1.120698979319693,
            "range": "±8.9%",
            "unit": "ratio to reference",
            "extra": "Current: 18 ms ±5.4%, 1.5.0: 16.1 ms ±3.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.0711435170026553,
            "range": "±8.0%",
            "unit": "ratio to reference",
            "extra": "Current: 6.18 ms ±4.1%, 1.5.0: 5.77 ms ±3.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.0631551343817447,
            "range": "±7.8%",
            "unit": "ratio to reference",
            "extra": "Current: 7.63 ms ±3.5%, 1.5.0: 7.17 ms ±4.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.122408081419521,
            "range": "±5.1%",
            "unit": "ratio to reference",
            "extra": "Current: 36.6 ms ±3.2%, 1.5.0: 32.6 ms ±1.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.0753636210056123,
            "range": "±3.4%",
            "unit": "ratio to reference",
            "extra": "Current: 40.3 ms ±1.8%, 1.5.0: 37.5 ms ±1.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.2069828416745227,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 5.87 ms ±0.6%, 1.5.0: 4.86 ms ±0.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.1412942719084818,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 6.82 ms ±0.7%, 1.5.0: 5.97 ms ±0.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.1009776357922725,
            "range": "±3.1%",
            "unit": "ratio to reference",
            "extra": "Current: 57.1 ms ±1.4%, 1.5.0: 51.9 ms ±1.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.0871840510437103,
            "range": "±1.9%",
            "unit": "ratio to reference",
            "extra": "Current: 65.2 ms ±0.8%, 1.5.0: 60 ms ±1.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser vs 1.5.0",
            "value": 1.1151530459260535,
            "range": "±7.4%",
            "unit": "ratio to reference",
            "extra": "Current: 22.8 ms ±3.6%, 1.5.0: 20.4 ms ±3.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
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
          "id": "82e19594192bfbaef8a013a0aec4d7fac423648f",
          "message": "Move tests to the packages that contain the tested code (#289)\n\nThe files are moved as is. The SPARQL 1.2 validator tests import\n@traqula/rules-sparql-1-1, so ast-sparql-1-2 gets it as a dev dependency.",
          "timestamp": "2026-12-23T11:47:30+01:00",
          "tree_id": "814973048d580eeedcfcbd9e66a57288fde7bd29",
          "url": "https://github.com/comunica/traqula/commit/82e19594192bfbaef8a013a0aec4d7fac423648f"
        },
        "date": 1798023481520,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.5249154955206421,
            "range": "±7.1%",
            "unit": "ratio to reference",
            "extra": "Current: 1.17 ms ±4.3%, 1.5.0: 2.23 ms ±2.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.41251394787121093,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 1.23 ms ±4.0%, 1.5.0: 2.97 ms ±2.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.5850733067945718,
            "range": "±6.6%",
            "unit": "ratio to reference",
            "extra": "Current: 8.75 ms ±4.7%, 1.5.0: 15 ms ±2.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.35185294823078406,
            "range": "±5.1%",
            "unit": "ratio to reference",
            "extra": "Current: 6.79 ms ±3.4%, 1.5.0: 19.3 ms ±1.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.4840409175280049,
            "range": "±3.4%",
            "unit": "ratio to reference",
            "extra": "Current: 0.979 ms ±2.0%, 1.5.0: 2.02 ms ±1.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6036188857145673,
            "range": "±15.4%",
            "unit": "ratio to reference",
            "extra": "Current: 0.417 ms ±8.6%, 1.5.0: 0.691 ms ±6.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.4664839580332244,
            "range": "±5.1%",
            "unit": "ratio to reference",
            "extra": "Current: 10.1 ms ±3.3%, 1.5.0: 21.7 ms ±1.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.3479384520027999,
            "range": "±7.1%",
            "unit": "ratio to reference",
            "extra": "Current: 13 ms ±3.2%, 1.5.0: 37.3 ms ±3.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.5042882855283842,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 1.21 ms ±3.9%, 1.5.0: 2.4 ms ±2.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.42399910802922053,
            "range": "±7.1%",
            "unit": "ratio to reference",
            "extra": "Current: 1.29 ms ±4.4%, 1.5.0: 3.05 ms ±2.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.5163860584322112,
            "range": "±6.3%",
            "unit": "ratio to reference",
            "extra": "Current: 8.18 ms ±4.3%, 1.5.0: 15.8 ms ±2.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.392121883178791,
            "range": "±6.2%",
            "unit": "ratio to reference",
            "extra": "Current: 7.58 ms ±3.8%, 1.5.0: 19.3 ms ±2.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.4496465623502647,
            "range": "±2.0%",
            "unit": "ratio to reference",
            "extra": "Current: 0.958 ms ±0.9%, 1.5.0: 2.13 ms ±1.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.5439131825671926,
            "range": "±16.8%",
            "unit": "ratio to reference",
            "extra": "Current: 0.471 ms ±9.6%, 1.5.0: 0.865 ms ±7.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.46711624994312356,
            "range": "±4.7%",
            "unit": "ratio to reference",
            "extra": "Current: 10.9 ms ±3.3%, 1.5.0: 23.3 ms ±1.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.35045813279586063,
            "range": "±7.4%",
            "unit": "ratio to reference",
            "extra": "Current: 13.6 ms ±3.1%, 1.5.0: 38.7 ms ±4.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.2623261636407844,
            "range": "±4.8%",
            "unit": "ratio to reference",
            "extra": "Current: 1.17 ms ±1.7%, 1.5.0: 4.48 ms ±3.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.22161006361635296,
            "range": "±2.5%",
            "unit": "ratio to reference",
            "extra": "Current: 0.592 ms ±1.1%, 1.5.0: 2.67 ms ±1.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.26872188560909155,
            "range": "±3.5%",
            "unit": "ratio to reference",
            "extra": "Current: 7.39 ms ±1.3%, 1.5.0: 27.5 ms ±2.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.23326502622312956,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 4.43 ms ±1.1%, 1.5.0: 19 ms ±0.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.26080859005309226,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 1.56 ms ±0.8%, 1.5.0: 5.97 ms ±0.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.18819955704111768,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 0.73 ms ±0.8%, 1.5.0: 3.88 ms ±0.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.2964016559921759,
            "range": "±2.5%",
            "unit": "ratio to reference",
            "extra": "Current: 11.8 ms ±1.2%, 1.5.0: 39.9 ms ±1.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.22300014209153932,
            "range": "±1.9%",
            "unit": "ratio to reference",
            "extra": "Current: 6.46 ms ±1.0%, 1.5.0: 29 ms ±0.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.27462811893803046,
            "range": "±4.1%",
            "unit": "ratio to reference",
            "extra": "Current: 1.25 ms ±1.6%, 1.5.0: 4.56 ms ±2.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.21202408834586692,
            "range": "±2.7%",
            "unit": "ratio to reference",
            "extra": "Current: 0.632 ms ±1.0%, 1.5.0: 2.98 ms ±1.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.26785529429604815,
            "range": "±2.9%",
            "unit": "ratio to reference",
            "extra": "Current: 7.62 ms ±1.2%, 1.5.0: 28.5 ms ±1.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.21163268628579918,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 4.35 ms ±0.8%, 1.5.0: 20.6 ms ±0.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.23554856584649322,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 1.59 ms ±0.8%, 1.5.0: 6.73 ms ±0.4%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.174933984970913,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 0.821 ms ±0.7%, 1.5.0: 4.69 ms ±0.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.29495620290366004,
            "range": "±2.0%",
            "unit": "ratio to reference",
            "extra": "Current: 12.4 ms ±0.7%, 1.5.0: 42.1 ms ±1.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.22976922423120008,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 7.19 ms ±1.3%, 1.5.0: 31.3 ms ±0.2%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.9931581217393498,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 4.71 ms ±3.4%, 1.5.0: 4.74 ms ±3.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.9841099061513033,
            "range": "±7.0%",
            "unit": "ratio to reference",
            "extra": "Current: 6.26 ms ±3.0%, 1.5.0: 6.36 ms ±3.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.0957463297720895,
            "range": "±5.3%",
            "unit": "ratio to reference",
            "extra": "Current: 29.7 ms ±2.7%, 1.5.0: 27.1 ms ±2.7%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.082628566942733,
            "range": "±2.9%",
            "unit": "ratio to reference",
            "extra": "Current: 33.7 ms ±1.7%, 1.5.0: 31.2 ms ±1.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.2118817632820091,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 4.57 ms ±0.6%, 1.5.0: 3.77 ms ±0.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.097460945007544,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 5.28 ms ±0.7%, 1.5.0: 4.81 ms ±0.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.1041939074767007,
            "range": "±2.4%",
            "unit": "ratio to reference",
            "extra": "Current: 45.2 ms ±0.9%, 1.5.0: 41 ms ±1.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.059581870938963,
            "range": "±1.1%",
            "unit": "ratio to reference",
            "extra": "Current: 51.6 ms ±0.4%, 1.5.0: 48.7 ms ±0.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser vs 1.5.0",
            "value": 1.1198661600904594,
            "range": "±7.5%",
            "unit": "ratio to reference",
            "extra": "Current: 17.7 ms ±3.6%, 1.5.0: 15.8 ms ±3.9%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.0408423898844104,
            "range": "±6.7%",
            "unit": "ratio to reference",
            "extra": "Current: 5.4 ms ±3.5%, 1.5.0: 5.19 ms ±3.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 1.0381878344878612,
            "range": "±6.9%",
            "unit": "ratio to reference",
            "extra": "Current: 6.83 ms ±3.1%, 1.5.0: 6.57 ms ±3.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.105531833104714,
            "range": "±4.1%",
            "unit": "ratio to reference",
            "extra": "Current: 32.7 ms ±1.6%, 1.5.0: 29.6 ms ±2.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.101774012972747,
            "range": "±2.7%",
            "unit": "ratio to reference",
            "extra": "Current: 37.2 ms ±1.4%, 1.5.0: 33.8 ms ±1.3%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.1611740580920324,
            "range": "±1.2%",
            "unit": "ratio to reference",
            "extra": "Current: 5.2 ms ±0.6%, 1.5.0: 4.48 ms ±0.6%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.0977153903402306,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 6.01 ms ±0.8%, 1.5.0: 5.47 ms ±0.8%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.1286812338004009,
            "range": "±2.5%",
            "unit": "ratio to reference",
            "extra": "Current: 51.4 ms ±1.4%, 1.5.0: 45.5 ms ±1.1%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.0969957165722675,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 58.3 ms ±0.5%, 1.5.0: 53.1 ms ±0.5%\nMachine: AMD EPYC 9V74 80-Core Processor"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser vs 1.5.0",
            "value": 1.1138576283039197,
            "range": "±6.5%",
            "unit": "ratio to reference",
            "extra": "Current: 20.6 ms ±3.5%, 1.5.0: 18.5 ms ±3.0%\nMachine: AMD EPYC 9V74 80-Core Processor"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jitse@reedonk8.be",
            "name": "Jitse De Smet",
            "username": "jitsedesmet"
          },
          "committer": {
            "email": "jitse@reedonk8.be",
            "name": "Jitse De Smet",
            "username": "jitsedesmet"
          },
          "distinct": true,
          "id": "6ba531194f2fbeb2fbcebf94a99372011c53ee21",
          "message": "Bump to release version v1.8.0",
          "timestamp": "2026-12-23T12:17:45+01:00",
          "tree_id": "3eb962b9de79b2621684516703e2523963c5269d",
          "url": "https://github.com/comunica/traqula/commit/6ba531194f2fbeb2fbcebf94a99372011c53ee21"
        },
        "date": 1798025591315,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.477366142930603,
            "range": "±6.3%",
            "unit": "ratio to reference",
            "extra": "Current: 1.21 ms ±3.5%, 1.5.0: 2.53 ms ±2.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.4138073983925605,
            "range": "±6.5%",
            "unit": "ratio to reference",
            "extra": "Current: 1.26 ms ±3.6%, 1.5.0: 3.05 ms ±2.9%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.5335930723119107,
            "range": "±6.1%",
            "unit": "ratio to reference",
            "extra": "Current: 7.95 ms ±3.9%, 1.5.0: 14.9 ms ±2.3%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.36557066922147163,
            "range": "±5.5%",
            "unit": "ratio to reference",
            "extra": "Current: 6.81 ms ±3.4%, 1.5.0: 18.6 ms ±2.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.46831585423871336,
            "range": "±1.7%",
            "unit": "ratio to reference",
            "extra": "Current: 1.03 ms ±0.9%, 1.5.0: 2.21 ms ±0.9%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.6321049974575296,
            "range": "±14.6%",
            "unit": "ratio to reference",
            "extra": "Current: 0.415 ms ±8.8%, 1.5.0: 0.657 ms ±5.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.405618670748651,
            "range": "±7.2%",
            "unit": "ratio to reference",
            "extra": "Current: 8.89 ms ±3.6%, 1.5.0: 21.9 ms ±3.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.3370779721039816,
            "range": "±4.4%",
            "unit": "ratio to reference",
            "extra": "Current: 12.1 ms ±3.7%, 1.5.0: 35.8 ms ±0.7%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.28324651718859,
            "range": "±4.4%",
            "unit": "ratio to reference",
            "extra": "Current: 1.26 ms ±1.7%, 1.5.0: 4.46 ms ±2.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.223155208206746,
            "range": "±2.6%",
            "unit": "ratio to reference",
            "extra": "Current: 0.668 ms ±1.0%, 1.5.0: 2.99 ms ±1.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.28516554549565104,
            "range": "±4.0%",
            "unit": "ratio to reference",
            "extra": "Current: 7.64 ms ±1.5%, 1.5.0: 26.8 ms ±2.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.2367998805682541,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 4.48 ms ±0.7%, 1.5.0: 18.9 ms ±0.7%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.25292127768525174,
            "range": "±0.9%",
            "unit": "ratio to reference",
            "extra": "Current: 1.51 ms ±0.5%, 1.5.0: 5.98 ms ±0.4%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.18673431936889034,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 0.848 ms ±0.6%, 1.5.0: 4.54 ms ±0.3%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.28275331820436583,
            "range": "±2.8%",
            "unit": "ratio to reference",
            "extra": "Current: 10.6 ms ±1.2%, 1.5.0: 37.3 ms ±1.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.22968006343011155,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 6.45 ms ±0.9%, 1.5.0: 28.1 ms ±0.4%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.47926173686441115,
            "range": "±5.8%",
            "unit": "ratio to reference",
            "extra": "Current: 1.25 ms ±3.4%, 1.5.0: 2.6 ms ±2.4%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.42405949073980864,
            "range": "±6.9%",
            "unit": "ratio to reference",
            "extra": "Current: 1.33 ms ±3.9%, 1.5.0: 3.14 ms ±3.0%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1 vs 1.5.0",
            "value": 0.5385215574612262,
            "range": "±4.9%",
            "unit": "ratio to reference",
            "extra": "Current: 8.41 ms ±3.9%, 1.5.0: 15.6 ms ±1.0%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1 vs 1.5.0",
            "value": 0.3699436249316819,
            "range": "±6.1%",
            "unit": "ratio to reference",
            "extra": "Current: 7.18 ms ±3.8%, 1.5.0: 19.4 ms ±2.3%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1 vs 1.5.0",
            "value": 0.463051493008725,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 1.09 ms ±0.8%, 1.5.0: 2.36 ms ±0.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1 vs 1.5.0",
            "value": 0.5821767650519226,
            "range": "±15.2%",
            "unit": "ratio to reference",
            "extra": "Current: 0.473 ms ±9.4%, 1.5.0: 0.813 ms ±5.9%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1 vs 1.5.0",
            "value": 0.4135437702435081,
            "range": "±8.8%",
            "unit": "ratio to reference",
            "extra": "Current: 9.48 ms ±4.1%, 1.5.0: 22.9 ms ±4.7%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1 vs 1.5.0",
            "value": 0.33708118006126714,
            "range": "±5.0%",
            "unit": "ratio to reference",
            "extra": "Current: 12.4 ms ±3.8%, 1.5.0: 36.9 ms ±1.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.27680101443812755,
            "range": "±4.3%",
            "unit": "ratio to reference",
            "extra": "Current: 1.2 ms ±1.5%, 1.5.0: 4.33 ms ±2.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.22070799577458605,
            "range": "±2.4%",
            "unit": "ratio to reference",
            "extra": "Current: 0.624 ms ±1.0%, 1.5.0: 2.83 ms ±1.4%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 vs 1.5.0",
            "value": 0.2888609140501431,
            "range": "±3.1%",
            "unit": "ratio to reference",
            "extra": "Current: 7.21 ms ±1.3%, 1.5.0: 24.9 ms ±1.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking vs 1.5.0",
            "value": 0.2347437006454003,
            "range": "±0.9%",
            "unit": "ratio to reference",
            "extra": "Current: 4.19 ms ±0.5%, 1.5.0: 17.8 ms ±0.4%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 vs 1.5.0",
            "value": 0.25766427349731075,
            "range": "±0.9%",
            "unit": "ratio to reference",
            "extra": "Current: 1.42 ms ±0.5%, 1.5.0: 5.5 ms ±0.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 0.1923342227023763,
            "range": "±0.9%",
            "unit": "ratio to reference",
            "extra": "Current: 0.77 ms ±0.5%, 1.5.0: 4.01 ms ±0.4%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 vs 1.5.0",
            "value": 0.2840050739827194,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 10.3 ms ±0.9%, 1.5.0: 36.4 ms ±0.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 0.2391426516129924,
            "range": "±1.6%",
            "unit": "ratio to reference",
            "extra": "Current: 6.54 ms ±0.6%, 1.5.0: 27.3 ms ±1.0%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 0.9858276023122438,
            "range": "±9.0%",
            "unit": "ratio to reference",
            "extra": "Current: 5.14 ms ±4.7%, 1.5.0: 5.22 ms ±4.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.9663436655696588,
            "range": "±8.2%",
            "unit": "ratio to reference",
            "extra": "Current: 6.46 ms ±3.7%, 1.5.0: 6.69 ms ±4.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.0751965012277656,
            "range": "±4.9%",
            "unit": "ratio to reference",
            "extra": "Current: 30.1 ms ±2.5%, 1.5.0: 28 ms ±2.4%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.0361923124721297,
            "range": "±2.5%",
            "unit": "ratio to reference",
            "extra": "Current: 32.7 ms ±1.3%, 1.5.0: 31.6 ms ±1.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.1531200155640065,
            "range": "±1.4%",
            "unit": "ratio to reference",
            "extra": "Current: 4.15 ms ±0.6%, 1.5.0: 3.6 ms ±0.7%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.0715527405563534,
            "range": "±1.8%",
            "unit": "ratio to reference",
            "extra": "Current: 4.82 ms ±0.8%, 1.5.0: 4.5 ms ±1.0%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.0669129862302436,
            "range": "±3.0%",
            "unit": "ratio to reference",
            "extra": "Current: 44.8 ms ±1.4%, 1.5.0: 42 ms ±1.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.0360318603425314,
            "range": "±0.9%",
            "unit": "ratio to reference",
            "extra": "Current: 50.1 ms ±0.5%, 1.5.0: 48.3 ms ±0.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser vs 1.5.0",
            "value": 1.1145759307137937,
            "range": "±7.6%",
            "unit": "ratio to reference",
            "extra": "Current: 18.4 ms ±3.7%, 1.5.0: 16.5 ms ±3.9%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 vs 1.5.0",
            "value": 1.03942046389881,
            "range": "±8.5%",
            "unit": "ratio to reference",
            "extra": "Current: 5.86 ms ±4.3%, 1.5.0: 5.64 ms ±4.2%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking vs 1.5.0",
            "value": 0.9738329678854596,
            "range": "±8.1%",
            "unit": "ratio to reference",
            "extra": "Current: 7.04 ms ±3.5%, 1.5.0: 7.22 ms ±4.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 vs 1.5.0",
            "value": 1.1174736166534587,
            "range": "±4.6%",
            "unit": "ratio to reference",
            "extra": "Current: 33.5 ms ±2.3%, 1.5.0: 30 ms ±2.4%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking vs 1.5.0",
            "value": 1.0793295015869886,
            "range": "±3.1%",
            "unit": "ratio to reference",
            "extra": "Current: 36.8 ms ±1.8%, 1.5.0: 34.1 ms ±1.4%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 vs 1.5.0",
            "value": 1.1812372544475116,
            "range": "±1.3%",
            "unit": "ratio to reference",
            "extra": "Current: 4.94 ms ±0.6%, 1.5.0: 4.18 ms ±0.7%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking vs 1.5.0",
            "value": 1.1081291483788451,
            "range": "±1.5%",
            "unit": "ratio to reference",
            "extra": "Current: 5.71 ms ±0.7%, 1.5.0: 5.15 ms ±0.8%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 vs 1.5.0",
            "value": 1.1088213735030394,
            "range": "±4.2%",
            "unit": "ratio to reference",
            "extra": "Current: 51.9 ms ±1.6%, 1.5.0: 46.8 ms ±2.6%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking vs 1.5.0",
            "value": 1.0914456802571568,
            "range": "±1.0%",
            "unit": "ratio to reference",
            "extra": "Current: 57.2 ms ±0.5%, 1.5.0: 52.4 ms ±0.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser vs 1.5.0",
            "value": 1.0870880037492396,
            "range": "±8.3%",
            "unit": "ratio to reference",
            "extra": "Current: 20.7 ms ±4.8%, 1.5.0: 19.1 ms ±3.5%\nMachine: INTEL(R) XEON(R) PLATINUM 8573C"
          }
        ]
      }
    ]
  }
}