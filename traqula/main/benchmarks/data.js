window.BENCHMARK_DATA = {
  "lastUpdate": 1796652813707,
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
          "id": "3a5239fc25d7b2e0d3f502d56867f5480bd8433b",
          "message": "Track benchmark regressions in CI (#267)\n\n* Track benchmark regressions in CI\n\nSplit the benchmarks into regression benchmarks, which CI runs on every pull request and push to main,\nand comparison benchmarks against SPARQL.js and SPARQLAlgebra.js, which are run manually.\nPull requests get a comment comparing their regression benchmarks with the base commit,\nand results of the main branch are stored in comunica/comunica-performance-results.\n\nThe comparison benchmarks now only use the queries both libraries accept,\nas SPARQL.js rejects some test queries and SPARQLAlgebra.js mutates some parsed queries.\n\n* Simplify benchmark helpers and performance workflows\n\n- Add processEach to share the loop over a benchmark workload.\n- Read only the query files of the positive tests.\n- Only use parsed queries that SPARQLAlgebra.js leaves unchanged in the transformation-only comparison.\n- Type-check the scripts directory during the build.\n- Reuse the shared yarn cache, and skip installing a base commit without regression benchmarks.\n- Check the pull request event directly, and restore the guards of the comment workflow.\n\n* Address review of the benchmark tracking\n\n- Keep push and pull request runs apart in the comment workflow's concurrency group,\n  so a push run no longer cancels the comment of a pull request run.\n- Export the benchmark helpers from the CommonJS entry of test-utils.\n- Reject benchmark names that are not unique, as they would overwrite each other.\n- Document why the history alert threshold is above the comment's.\n\n* Benchmark fixed workloads instead of the test queries\n\nAdding a test query changed what the benchmarks measured, so their history was not comparable.\nThe benchmarks now run fixed, versioned workloads from Wikidata query logs, SIB SPARQL examples and LDBC SNB Interactive,\nwhose content is pinned by a hash test.\n\n* Measure each regression benchmark for at least 2 seconds\n\nThe slowest workloads only reached the minimum of 10 samples in the default 500 ms.\n\n* Link the current location of the Wikidata query logs\n\n* Add the generator of the benchmark workloads\n\nIt recreates the committed workloads byte for byte from their pinned sources, so new versions can be made the same way.\n\n* Compare the fastest of alternating benchmark rounds\n\nConsecutive runs of identical code differed by up to 18% per benchmark, even when measuring longer.\nKeeping the fastest result of two alternating rounds of base and head halved that, in the same CI time.\n\n* Scope benchmark workloads per language and compare only shared queries\n\nWorkloads move to statics/benchmarks/<language>, so engines for other languages can add their own.\nComparisons keep the queries that every compared engine accepts, Traqula included.\nVitest exits successfully when a benchmark throws, so the result scripts now fail on a benchmark without a mean.\n\n* Address the review of the benchmark tracking\n\n- Compare each pull request with the first parent of its merge commit, the exact code it is merged into.\n- Only fail on benchmarks of the pull request, as it may fix a failing benchmark of its base commit.\n- Say so when no benchmark could be compared, and mark ratios as they are rounded.\n- Pin the action that receives the token to a commit, and limit the permissions of its job.\n- Read only query files of a workload, through one readBenchmarkWorkloads helper for all benchmarks.\n- Document that the SPARQL workloads only use SPARQL 1.1 syntax and that the scripts need Node.js 22.18.\n\n* Simplify the benchmark setup\n\n- Fail the benchmark run when a benchmark throws, through a vitest reporter,\n  so the result scripts can always leave out failed benchmarks.\n- Move the large object list query into a fixed workload, benchmarked like the others.\n- Add compareOnAcceptedQueries for the comparison benchmarks and read workloads synchronously.\n- Always run the base commit's benchmarks on pull requests, tolerating their failure.\n- Only measure the main branch in comunica/traqula, and download the comparison in one step.\n- Type check the scripts as part of linting.\n- Return the checkout root from the workload generator.\n\n* Address the code review of the benchmark setup\n\n- Fail a benchmark of an empty workload instead of timing an empty loop,\n  and skip the algebra \"only transformation\" comparison when SPARQLAlgebra.js mutates every query.\n- Run the CI rounds as base, head, head, base so a slowing runner favors neither,\n  limit the job to 20 minutes, and tolerate a failing install of the base commit.\n- Check the arguments and the download status in the workload generator,\n  and always remove its temporary checkouts.\n- Document that the SIB workload has no DESCRIBE examples.\n- Remove the temporary directories of the result tests.\n\n* Pin the artifact download that receives the performance results token\n\n* Benchmark generation with source tracking and rename the large object list workload\n\n- Rename the large-object-list workload to traqula-problematic,\n  so new versions can add other queries that were slow in Traqula.\n- Add regression benchmarks for generating from ASTs with source locations,\n  which copies the unchanged parts of the original query.\n\n* Only store the performance history of commits that pass the tests",
          "timestamp": "2026-12-07T13:24:56+01:00",
          "tree_id": "03e72093e0df77813558461c967f5a4be1e15273",
          "url": "https://github.com/comunica/traqula/commit/3a5239fc25d7b2e0d3f502d56867f5480bd8433b"
        },
        "date": 1796647003771,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1",
            "value": 1.8192158765880244,
            "range": "±3.2%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1",
            "value": 2.0675581219008343,
            "range": "±2.3%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1",
            "value": 10.905687956521755,
            "range": "±2.1%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1",
            "value": 13.844678479452142,
            "range": "±2.3%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1",
            "value": 1.546716208655354,
            "range": "±0.8%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1",
            "value": 0.47734006587111566,
            "range": "±5.4%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1",
            "value": 17.181289254237264,
            "range": "±3.3%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1",
            "value": 27.418768675675597,
            "range": "±2.5%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1",
            "value": 1.9017613605313064,
            "range": "±2.6%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1",
            "value": 2.276205759090898,
            "range": "±2.8%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1",
            "value": 12.081941180722879,
            "range": "±2.5%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1",
            "value": 14.902450750000003,
            "range": "±3.4%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1",
            "value": 1.73467258578857,
            "range": "±0.8%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1",
            "value": 0.6289841578616219,
            "range": "±5.5%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1",
            "value": 17.53409443103438,
            "range": "±2.3%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1",
            "value": 28.609437914285756,
            "range": "±1.3%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1",
            "value": 3.3425747499999945,
            "range": "±2.7%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking",
            "value": 2.131740863829792,
            "range": "±1.1%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1",
            "value": 21.015103895833317,
            "range": "±4.2%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking",
            "value": 15.138614582089527,
            "range": "±3.8%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1",
            "value": 4.367275672489094,
            "range": "±0.3%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking",
            "value": 3.0716700674846322,
            "range": "±1.0%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1",
            "value": 31.273145218749875,
            "range": "±1.8%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking",
            "value": 23.740706209302093,
            "range": "±0.6%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1",
            "value": 3.546754269503543,
            "range": "±3.2%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking",
            "value": 2.3218740092807466,
            "range": "±1.2%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1",
            "value": 21.492340723404258,
            "range": "±2.1%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking",
            "value": 15.373901287878859,
            "range": "±0.5%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1",
            "value": 5.00208892999999,
            "range": "±0.4%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking",
            "value": 3.8679175096524934,
            "range": "±2.5%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1",
            "value": 31.930611218750045,
            "range": "±1.1%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking",
            "value": 26.137557256410172,
            "range": "±0.6%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1",
            "value": 3.506616297202795,
            "range": "±2.8%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking",
            "value": 4.862056519417474,
            "range": "±3.6%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1",
            "value": 22.828168818181833,
            "range": "±1.4%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking",
            "value": 25.610743425000045,
            "range": "±0.7%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1",
            "value": 3.319852162251655,
            "range": "±1.3%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking",
            "value": 3.8321555823754787,
            "range": "±0.5%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1",
            "value": 35.36235537931034,
            "range": "±2.9%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking",
            "value": 39.591896307692316,
            "range": "±0.6%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser",
            "value": 12.146750072289109,
            "range": "±4.3%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1",
            "value": 3.984852593625498,
            "range": "±3.1%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking",
            "value": 5.158949994845369,
            "range": "±2.7%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1",
            "value": 25.284122850000017,
            "range": "±2.0%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking",
            "value": 28.368182333333227,
            "range": "±1.0%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1",
            "value": 3.977228936507915,
            "range": "±0.5%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking",
            "value": 4.786268014354095,
            "range": "±0.9%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1",
            "value": 39.52950461538463,
            "range": "±1.4%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking",
            "value": 45.32529056521723,
            "range": "±1.1%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser",
            "value": 14.388307985714215,
            "range": "±3.4%",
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
          "id": "d0a13c3bc9a06c026ef20c471c8f38cbea6430e4",
          "message": "Add performance benchmarks badge to README (#269)",
          "timestamp": "2026-12-07T14:53:50+01:00",
          "tree_id": "a2a508db8ff22246c3b27665c04e2fdb9860dc1f",
          "url": "https://github.com/comunica/traqula/commit/d0a13c3bc9a06c026ef20c471c8f38cbea6430e4"
        },
        "date": 1796652812400,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SPARQL 1.1 algebra > toAlgebra ldbc-snb-interactive/v1",
            "value": 3.777248573584913,
            "range": "±3.4%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst ldbc-snb-interactive/v1",
            "value": 5.118626112244901,
            "range": "±2.8%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra sib-examples/v1",
            "value": 23.357240093023222,
            "range": "±4.3%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst sib-examples/v1",
            "value": 29.934326470588342,
            "range": "±1.6%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra traqula-problematic/v1",
            "value": 2.966032171597575,
            "range": "±1.6%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst traqula-problematic/v1",
            "value": 0.8421197348484912,
            "range": "±6.8%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 algebra > toAlgebra wikidata-logs/v1",
            "value": 31.876240874999894,
            "range": "±2.2%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 algebra > toAst wikidata-logs/v1",
            "value": 57.50875772222207,
            "range": "±1.3%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra ldbc-snb-interactive/v1",
            "value": 4.116384254098369,
            "range": "±3.7%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst ldbc-snb-interactive/v1",
            "value": 5.332486005319163,
            "range": "±2.7%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra sib-examples/v1",
            "value": 24.849222243902425,
            "range": "±4.0%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst sib-examples/v1",
            "value": 32.46871712903219,
            "range": "±2.3%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra traqula-problematic/v1",
            "value": 3.2594130162866226,
            "range": "±0.9%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst traqula-problematic/v1",
            "value": 1.1217929024663802,
            "range": "±6.7%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 algebra > toAlgebra wikidata-logs/v1",
            "value": 33.59731673333348,
            "range": "±1.7%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 algebra > toAst wikidata-logs/v1",
            "value": 60.62082882352917,
            "range": "±1.1%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1",
            "value": 6.259902956249995,
            "range": "±4.1%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 generator > generate ldbc-snb-interactive/v1 with source tracking",
            "value": 3.7741565094339764,
            "range": "±2.0%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1",
            "value": 35.92323778571431,
            "range": "±2.3%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 generator > generate sib-examples/v1 with source tracking",
            "value": 24.761766804877947,
            "range": "±1.1%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1",
            "value": 7.617492492424217,
            "range": "±0.8%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 generator > generate traqula-problematic/v1 with source tracking",
            "value": 5.135070379487148,
            "range": "±0.4%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1",
            "value": 53.23060721052637,
            "range": "±0.5%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 generator > generate wikidata-logs/v1 with source tracking",
            "value": 38.27562155555555,
            "range": "±0.4%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1",
            "value": 6.5098659155844265,
            "range": "±4.0%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 generator > generate ldbc-snb-interactive/v1 with source tracking",
            "value": 4.295447746781122,
            "range": "±1.9%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1",
            "value": 40.301752999999955,
            "range": "±2.6%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 generator > generate sib-examples/v1 with source tracking",
            "value": 28.595363314285635,
            "range": "±1.0%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1",
            "value": 8.91618382300887,
            "range": "±0.3%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 generator > generate traqula-problematic/v1 with source tracking",
            "value": 6.472477825806451,
            "range": "±0.4%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1",
            "value": 55.80513405555515,
            "range": "±0.4%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 generator > generate wikidata-logs/v1 with source tracking",
            "value": 41.48665331999997,
            "range": "±0.4%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1",
            "value": 8.621558681034479,
            "range": "±4.9%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 parser > parse ldbc-snb-interactive/v1 with source tracking",
            "value": 10.729058872340422,
            "range": "±4.5%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1",
            "value": 49.08189414285709,
            "range": "±1.9%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 parser > parse sib-examples/v1 with source tracking",
            "value": 55.27524284210521,
            "range": "±0.6%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1",
            "value": 5.610784921787742,
            "range": "±0.6%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 parser > parse traqula-problematic/v1 with source tracking",
            "value": 6.75216226174496,
            "range": "±0.7%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1",
            "value": 77.06727269230788,
            "range": "±0.8%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 parser > parse wikidata-logs/v1 with source tracking",
            "value": 91.13774772727282,
            "range": "±1.6%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.1 parser > construct parser",
            "value": 20.678856387755314,
            "range": "±4.8%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1",
            "value": 9.830216431372548,
            "range": "±4.8%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 parser > parse ldbc-snb-interactive/v1 with source tracking",
            "value": 11.994171797619044,
            "range": "±4.3%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1",
            "value": 54.52974763157901,
            "range": "±3.4%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 parser > parse sib-examples/v1 with source tracking",
            "value": 60.28354364705876,
            "range": "±1.2%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1",
            "value": 6.567207797385623,
            "range": "±0.6%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 parser > parse traqula-problematic/v1 with source tracking",
            "value": 7.86602789843748,
            "range": "±0.7%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1",
            "value": 86.86495841666708,
            "range": "±1.4%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 parser > parse wikidata-logs/v1 with source tracking",
            "value": 98.90261700000006,
            "range": "±1.0%",
            "unit": "ms"
          },
          {
            "name": "SPARQL 1.2 parser > construct parser",
            "value": 24.30757171428567,
            "range": "±4.5%",
            "unit": "ms"
          }
        ]
      }
    ]
  }
}