window.SH_MANIFEST={
    "built":  "2026-12-18T15:58",
    "subjects":  [
                     {
                         "id":  "data-mining",
                         "code":  "CIS 517",
                         "name":  "Data Mining \u0026 Warehousing",
                         "accent":  "accent",
                         "examDate":  "2026-12-20",
                         "exam":  {
                                      "format":  "MCQ (OMR) + descriptive questions · 35 marks",
                                      "scope":  "All theory chapters except Chapter 1 (Introduction)",
                                      "notes":  [
                                                    "Formulas are given in the exam: understand them and practise applying them to data.",
                                                    "Bring your own calculator.",
                                                    "The OMR sheet answers are final, and two answers to one question score zero.",
                                                    "Leave time for the descriptive questions.",
                                                    "Past finals had 13–25 MCQs plus ~8–10 descriptive questions (Apriori, FP-tree, k-means, divisive clustering, confusion-matrix metrics, IQR outliers, schemas, explain/compare)."
                                                ],
                                      "blueprint":  [
                                                        [
                                                            "Data (Ch 2)",
                                                            5
                                                        ],
                                                        [
                                                            "Association rules (Ch 4)",
                                                            4
                                                        ],
                                                        [
                                                            "Cluster analysis (Ch 8)",
                                                            6
                                                        ],
                                                        [
                                                            "Classification (Ch 6)",
                                                            7
                                                        ],
                                                        [
                                                            "Data warehousing \u0026 OLAP (Ch 3)",
                                                            2
                                                        ],
                                                        [
                                                            "Outlier analysis (Ch 11)",
                                                            3
                                                        ],
                                                        [
                                                            "Pattern mining (Ch 4)",
                                                            8
                                                        ]
                                                    ],
                                      "simWeights":  {
                                                         "ch02":  5,
                                                         "ch03":  2,
                                                         "ch04":  12,
                                                         "ch06":  7,
                                                         "ch08":  6,
                                                         "ch11":  3
                                                     }
                                  },
                         "lectures":  [
                                          {
                                              "id":  "ch01",
                                              "n":  1,
                                              "title":  "Introduction to Data Mining",
                                              "inExam":  false,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "ch02",
                                              "n":  2,
                                              "title":  "Getting to Know Your Data",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "ddfced85",
                                              "subs":  [
                                                           {
                                                               "id":  "2.1",
                                                               "title":  "Data Objects, Attribute Types \u0026 Data Quality",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "2.2",
                                                               "title":  "Central Tendency, Dispersion \u0026 Boxplots",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "2.3",
                                                               "title":  "Histograms, Scatter Plots \u0026 Correlation",
                                                               "tier":  "B"
                                                           },
                                                           {
                                                               "id":  "2.4",
                                                               "title":  "Proximity Measures: Nominal, Binary \u0026 Numeric",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "2.5",
                                                               "title":  "Ordinal, Mixed-Type, Cosine Similarity \u0026 Reduction",
                                                               "tier":  "A"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "cb6159b3",
                                                            "8cbe1942",
                                                            "fa9d7b76",
                                                            "f90e8bdb",
                                                            "f840096a",
                                                            "7979b24c",
                                                            "94205cfa",
                                                            "28eb2f4a",
                                                            "a785d7a6",
                                                            "fb107b49",
                                                            "8d92ba98",
                                                            "e433e7b4",
                                                            "82ccb9b2",
                                                            "6f2f2c88",
                                                            "a5018cd2",
                                                            "709366fa",
                                                            "49a9a36a",
                                                            "d65834f9",
                                                            "fe9527f4",
                                                            "16a7f88c",
                                                            "888d7f30",
                                                            "7f4213ee",
                                                            "d8da878e",
                                                            "4bad9402",
                                                            "cc27ffd9",
                                                            "fc3cf0f8",
                                                            "a2f45002"
                                                        ],
                                              "qs":  33
                                          },
                                          {
                                              "id":  "ch03",
                                              "n":  3,
                                              "title":  "Data Warehousing and OLAP",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "2fbe6442",
                                              "subs":  [
                                                           {
                                                               "id":  "3.1",
                                                               "title":  "Data Warehouse Fundamentals \u0026 OLTP vs. OLAP",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "3.2",
                                                               "title":  "Multidimensional Data Model \u0026 Schemas (Star, Snowflake, Galaxy)",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "3.3",
                                                               "title":  "Data Cube Measures \u0026 the Cuboid Lattice",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "3.4",
                                                               "title":  "OLAP Operations, Bitmap Indexes \u0026 Column Storage",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "3.5",
                                                               "title":  "3-Tier Architecture, DW Models \u0026 Modern Data Platforms",
                                                               "tier":  "B"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "52ab658c",
                                                            "afbc8d48",
                                                            "9ff8bbcb",
                                                            "774ee416",
                                                            "171eb5b4",
                                                            "756d4d76",
                                                            "eb2d3afd",
                                                            "c9caf440",
                                                            "38e37f39",
                                                            "fe1e063e",
                                                            "84b70d3d",
                                                            "8089dcb5",
                                                            "d7a593d2",
                                                            "162d8bc1",
                                                            "2d225e1f",
                                                            "4ac0d58a",
                                                            "ec23d417",
                                                            "2cfbd7e8",
                                                            "9b626efd",
                                                            "3a31cb21",
                                                            "322a7ad5",
                                                            "5b5d040c",
                                                            "591921e2",
                                                            "3af75c86",
                                                            "b949db1f"
                                                        ],
                                              "qs":  34
                                          },
                                          {
                                              "id":  "ch04",
                                              "n":  4,
                                              "title":  "Pattern Mining: Basic Concepts and Methods",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "6d1bff46",
                                              "subs":  [
                                                           {
                                                               "id":  "4.1",
                                                               "title":  "Frequent Itemsets, Support, Confidence \u0026 Closed/Maximal Patterns",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "4.2",
                                                               "title":  "The Apriori Algorithm (Join, Prune, Strong Rules \u0026 the 3 Mining Paradigms)",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "4.3",
                                                               "title":  "FP-Growth Algorithm (FP-Tree \u0026 Conditional Mining)",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "4.4",
                                                               "title":  "Pattern Evaluation, Lift \u0026 Null-Invariant Measures",
                                                               "tier":  "A"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "de51efad",
                                                            "0985d66a",
                                                            "06220e08",
                                                            "033cb0b0",
                                                            "dcd56330",
                                                            "eed685dc",
                                                            "18cf90f2",
                                                            "70565497",
                                                            "08a8da29",
                                                            "08c3576f",
                                                            "06df6c86",
                                                            "c8e5d440",
                                                            "9fcd1b6d",
                                                            "95faebf3",
                                                            "0a209e72",
                                                            "afe2e3fd",
                                                            "cc46d1ce",
                                                            "eeecff8c",
                                                            "91d76730",
                                                            "18da58dd",
                                                            "a609ecbd",
                                                            "93f2e1a0",
                                                            "0054df65",
                                                            "5f608bf2",
                                                            "bf87e986",
                                                            "1ac5b5dc",
                                                            "9bf5de6c"
                                                        ],
                                              "qs":  40
                                          },
                                          {
                                              "id":  "ch06",
                                              "n":  6,
                                              "title":  "Classification: Basic Concepts \u0026 Evaluation",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "69eff810",
                                              "subs":  [
                                                           {
                                                               "id":  "6.1",
                                                               "title":  "Classification Basics \u0026 Decision Tree Induction",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "6.2",
                                                               "title":  "Attribute Selection Measures: Entropy, Information Gain \u0026 Gain Ratio",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "6.3",
                                                               "title":  "Bayesian Classification \u0026 Naïve Bayes",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "6.4",
                                                               "title":  "Lazy Learners: k-Nearest Neighbours (k-NN) \u0026 Case-Based Reasoning",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "6.5",
                                                               "title":  "Linear Classifiers: Linear Regression, Logistic Regression \u0026 Gradient Descent",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "6.6",
                                                               "title":  "Model Evaluation: Confusion Matrix, Imbalance, Overfitting, CV \u0026 ROC",
                                                               "tier":  "A"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "f83866b1",
                                                            "d8f727ea",
                                                            "2999aa58",
                                                            "fde2a1cc",
                                                            "d0b2ffc9",
                                                            "57d43b0a",
                                                            "8fa0f07e",
                                                            "5f0f6baf",
                                                            "1e209fe3",
                                                            "f6530141",
                                                            "be994642",
                                                            "dfe8d237",
                                                            "13380ab2",
                                                            "fa2c0fba",
                                                            "6ee1ed13",
                                                            "34d2a76c",
                                                            "e1626194",
                                                            "a2615b49",
                                                            "78919a55",
                                                            "0f55244c",
                                                            "da61a865",
                                                            "e2c8a3f7",
                                                            "0144835e",
                                                            "5236c700",
                                                            "14eea7c9",
                                                            "b0dc7d25",
                                                            "357af0b2",
                                                            "1175fddc",
                                                            "7496cab1",
                                                            "8095d3e9",
                                                            "912c90c2",
                                                            "ec6f9a0b"
                                                        ],
                                              "qs":  46
                                          },
                                          {
                                              "id":  "ch08",
                                              "n":  8,
                                              "title":  "Cluster Analysis: Basic Concepts and Methods",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "a2c60870",
                                              "subs":  [
                                                           {
                                                               "id":  "8.1",
                                                               "title":  "Clustering Fundamentals, Quality \u0026 Major Approaches",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.2",
                                                               "title":  "Partitioning Methods: k-Means, k-Medoids (PAM) \u0026 k-Modes",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.3",
                                                               "title":  "Hierarchical Clustering: AGNES, DIANA \u0026 Dendrograms",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.4",
                                                               "title":  "Density-Based (DBSCAN) \u0026 Grid-Based (STING) Clustering",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.5",
                                                               "title":  "Evaluating Clustering Quality",
                                                               "tier":  "A"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "5cf28999",
                                                            "0b74b7f0",
                                                            "c4e236c1",
                                                            "8b63834a",
                                                            "d6b64d2a",
                                                            "2c50fdd2",
                                                            "c2ea278f",
                                                            "bba9a0ed",
                                                            "35365df9",
                                                            "eb706196",
                                                            "10e196c9",
                                                            "a6b12260",
                                                            "e53158be",
                                                            "e3ce042f",
                                                            "08d10cd2",
                                                            "8872854a",
                                                            "58fe981a",
                                                            "72de52e5",
                                                            "e386be2e",
                                                            "f923e178",
                                                            "bd42207f",
                                                            "0a2bb7b7",
                                                            "37b1f1c4",
                                                            "7a2b01ff",
                                                            "6fce0e85",
                                                            "5e4212c3"
                                                        ],
                                              "qs":  38
                                          },
                                          {
                                              "id":  "ch11",
                                              "n":  11,
                                              "title":  "Outlier Detection",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "f19d5bda",
                                              "subs":  [
                                                           {
                                                               "id":  "11.1",
                                                               "title":  "Outliers vs. Clustering, Noise \u0026 Novelty",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "11.2",
                                                               "title":  "Types of Outliers: Global, Contextual \u0026 Collective",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "11.3",
                                                               "title":  "Statistical, Boxplot (IQR) \u0026 Histogram Outlier Detection",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "11.4",
                                                               "title":  "Detection Method Taxonomy: Supervision, Proximity \u0026 Challenges",
                                                               "tier":  "B"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "3506fed6",
                                                            "ed1ec4f8",
                                                            "804bcbb2",
                                                            "9516ccc4",
                                                            "4a61fcc8",
                                                            "f8f20ea6",
                                                            "ca59a2f2",
                                                            "89fe98cd",
                                                            "959f2110",
                                                            "be0bf145",
                                                            "1e3cf028",
                                                            "f811c750",
                                                            "8f4fab8f",
                                                            "7f36d58b",
                                                            "8a3f24c2",
                                                            "83a9de1f",
                                                            "93f43a6f",
                                                            "9948d34b",
                                                            "4749b31a",
                                                            "e54a2ba8",
                                                            "74e209b6",
                                                            "18d65378",
                                                            "9dc9f1fa",
                                                            "99416632",
                                                            "cc886bbf",
                                                            "b7a6b95b",
                                                            "727bcf75",
                                                            "666452fb",
                                                            "24789cc9",
                                                            "dc31d85b",
                                                            "ce69cebd"
                                                        ],
                                              "qs":  49
                                          }
                                      ]
                     },
                     {
                         "id":  "ai",
                         "code":  "ARTI 401",
                         "name":  "Artificial Intelligence Principles",
                         "accent":  "info",
                         "examDate":  "2026-12-24",
                         "exam":  {
                                      "format":  "35 marks (question types not announced yet)",
                                      "scope":  "All listed topics",
                                      "notes":  [

                                                ],
                                      "blueprint":  [
                                                        [
                                                            "CLO 1: Introduction to AI, Expert Systems and Knowledge Representation",
                                                            5
                                                        ],
                                                        [
                                                            "CLO 2: Problem Solving \u0026 Search, Machine Learning \u0026 Expert Systems",
                                                            18
                                                        ],
                                                        [
                                                            "CLO 3: Fuzzy Logic, Data Science",
                                                            5
                                                        ],
                                                        [
                                                            "CLO 4: Intelligent Agents, Logical Agents, Machine Learning (introduction) and NLP",
                                                            7
                                                        ]
                                                    ]
                                  },
                         "lectures":  [
                                          {
                                              "id":  "l01",
                                              "n":  1,
                                              "title":  "Introduction to AI",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l02",
                                              "n":  2,
                                              "title":  "Intelligent Agents",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l03",
                                              "n":  3,
                                              "title":  "Problem-Solving Agents (Part 1)",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "824ae3e2",
                                              "subs":  [
                                                           {
                                                               "id":  "3.1",
                                                               "title":  "Problem-solving agents \u0026 the four-phase process",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "3.2",
                                                               "title":  "Goal formulation \u0026 the five components of problem formulation",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "3.3",
                                                               "title":  "State representation, state space \u0026 the five-tuple",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "3.4",
                                                               "title":  "The search phase \u0026 the execution phase",
                                                               "tier":  "B"
                                                           },
                                                           {
                                                               "id":  "3.5",
                                                               "title":  "Example problems \u0026 formulating Romania route finding",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "3.6",
                                                               "title":  "Tracing the Romania search tree (BFS, Arad → Bucharest)",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "3.7",
                                                               "title":  "Tree search vs. graph search",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "3.8",
                                                               "title":  "Route finding as a task environment (PEAS \u0026 properties)",
                                                               "tier":  "B"
                                                           },
                                                           {
                                                               "id":  "3.9",
                                                               "title":  "Toy problem: the vacuum world",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "3.10",
                                                               "title":  "Toy problem: the 8-puzzle",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "3.11",
                                                               "title":  "Search algorithms \u0026 their four properties",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "3.12",
                                                               "title":  "Uninformed vs. informed search \u0026 the algorithm family tree",
                                                               "tier":  "A"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "6dabeb66",
                                                            "bd33be53",
                                                            "24fe0cbe",
                                                            "b92dac74",
                                                            "fb7f9665",
                                                            "97e4f8fa",
                                                            "92c86b9f",
                                                            "63318132",
                                                            "3fd43635",
                                                            "16cf4a01",
                                                            "ca57c735",
                                                            "6ab7fda8",
                                                            "5300b6e5",
                                                            "703e54c8",
                                                            "92e15072",
                                                            "7bfa8378",
                                                            "3745929e",
                                                            "4d8e638e",
                                                            "7dad8dbd",
                                                            "cb2bc303",
                                                            "37074bc7",
                                                            "eb0d1fa3",
                                                            "5bf5a688",
                                                            "11dca723",
                                                            "8e12395f",
                                                            "bb92ffc3",
                                                            "73c82a87",
                                                            "8012e99e",
                                                            "4cdbf892",
                                                            "d2b9b644",
                                                            "2633fe61",
                                                            "900bc294",
                                                            "72b14519",
                                                            "de6ec796",
                                                            "a0867550",
                                                            "00efcc0b",
                                                            "e487067f",
                                                            "01674df9",
                                                            "936ffbe1",
                                                            "fe6b8413",
                                                            "36e51951",
                                                            "c12a0cbe",
                                                            "16623d53",
                                                            "8602b324"
                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l04",
                                              "n":  4,
                                              "title":  "Problem-Solving Agents (Part 2)",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "412ec1f9",
                                              "subs":  [
                                                           {
                                                               "id":  "4.1",
                                                               "title":  "Search strategies: uninformed (blind) vs. informed (heuristic)",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "4.2",
                                                               "title":  "Search infrastructure: nodes, the frontier and queues",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "4.3",
                                                               "title":  "Breadth-first search (BFS): idea and step-by-step trace",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "4.4",
                                                               "title":  "BFS properties, advantages, disadvantages and applications",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "4.5",
                                                               "title":  "Uniform-cost search (UCS): idea and properties",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "4.6",
                                                               "title":  "UCS step-by-step trace on a weighted tree",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "4.7",
                                                               "title":  "Depth-first search (DFS): idea and step-by-step trace",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "4.8",
                                                               "title":  "DFS properties, pros/cons and BFS vs. DFS",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "4.9",
                                                               "title":  "Depth-limited search (DLS)",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "4.10",
                                                               "title":  "Iterative deepening search (IDS) and the goal-M problem",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "4.11",
                                                               "title":  "BFS vs. DFS vs. IDS and IDS pros/cons",
                                                               "tier":  "A"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "fb9fb43c",
                                                            "7b668c38",
                                                            "f0345a49",
                                                            "6e145d48",
                                                            "14812e75",
                                                            "f49aea0f",
                                                            "407af574",
                                                            "8774770b",
                                                            "5d0a44c2",
                                                            "fdfcf1c1",
                                                            "81a56cdc",
                                                            "b71bf632",
                                                            "51a5f780",
                                                            "04ecc163",
                                                            "77aa1c4e",
                                                            "66038c61",
                                                            "364602aa",
                                                            "ff27e884",
                                                            "e9feef05",
                                                            "9ef94397",
                                                            "324f3871",
                                                            "07d0ab55",
                                                            "cece554b",
                                                            "5b229195",
                                                            "393c3fe3",
                                                            "f0b93399",
                                                            "91a9e6e0",
                                                            "d7bcd284",
                                                            "6a3580b6",
                                                            "24045c3f",
                                                            "861e4556",
                                                            "0dd7f787",
                                                            "db611805",
                                                            "8840e834",
                                                            "d402f9ee",
                                                            "9be27e41",
                                                            "a8ab53f4",
                                                            "933e018f",
                                                            "2f5870f9",
                                                            "d994cf99"
                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l05",
                                              "n":  5,
                                              "title":  "Informed Search Algorithms",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "4a3b94a9",
                                              "subs":  [
                                                           {
                                                               "id":  "5.1",
                                                               "title":  "Informed search \u0026 heuristic functions",
                                                               "tier":  "B"
                                                           },
                                                           {
                                                               "id":  "5.2",
                                                               "title":  "Best-first search, f(n) \u0026 the Romania map",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "5.3",
                                                               "title":  "Greedy best-first search \u0026 the Romania trace",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "5.4",
                                                               "title":  "Properties of greedy search (why it is not optimal)",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "5.5",
                                                               "title":  "Greedy exercise 1: tree S → L",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "5.6",
                                                               "title":  "Greedy exercise 2: tree A → N (ties)",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "5.7",
                                                               "title":  "A* search: f(n) = g(n) + h(n)",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "5.8",
                                                               "title":  "Admissible heuristics",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "5.9",
                                                               "title":  "A* on the Romania map: full trace",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "5.10",
                                                               "title":  "Properties of A* \u0026 the comparison table",
                                                               "tier":  "A"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "bb4bfc2c",
                                                            "c483a767",
                                                            "e72e5f15",
                                                            "7ea294c7",
                                                            "9dc09eed",
                                                            "6a7fa1ea",
                                                            "2b04035e",
                                                            "59fa7d1d",
                                                            "01eca9a8",
                                                            "8570f3e3",
                                                            "0e2f5c63",
                                                            "9b4f24f0",
                                                            "51a5f780",
                                                            "88361ee9",
                                                            "17ade464",
                                                            "9f4a2b62",
                                                            "b32fea2e",
                                                            "018ad2f6",
                                                            "4096855f",
                                                            "395ffea7",
                                                            "c1aee884",
                                                            "32c38ad1",
                                                            "0dda70be",
                                                            "1d37dd2f",
                                                            "f1be7920",
                                                            "2aba8f97",
                                                            "6a80df48",
                                                            "3b0b6583",
                                                            "963f6d8e",
                                                            "ebcc2fcc"
                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l06",
                                              "n":  6,
                                              "title":  "Knowledge Representation",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l07",
                                              "n":  7,
                                              "title":  "Logical Agents",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "b37ba904",
                                              "subs":  [
                                                           {
                                                               "id":  "7.1",
                                                               "title":  "Why logical agents? Knowledge \u0026 reasoning",
                                                               "tier":  "B"
                                                           },
                                                           {
                                                               "id":  "7.2",
                                                               "title":  "Inside a knowledge-based agent: levels, TELL/ASK loop, components",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "7.3",
                                                               "title":  "Logical vs knowledge-based agents; declarative vs procedural knowledge",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "7.4",
                                                               "title":  "The Wumpus world: rules, PEAS and environment type",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "7.5",
                                                               "title":  "Exploring the Wumpus world step by step",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "7.6",
                                                               "title":  "Knowledge representation \u0026 what makes a logic",
                                                               "tier":  "B"
                                                           },
                                                           {
                                                               "id":  "7.7",
                                                               "title":  "Entailment, models, validity \u0026 satisfiability",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "7.8",
                                                               "title":  "Propositional logic: propositions, syntax, semantics, truth tables",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "7.9",
                                                               "title":  "Exercises: entailment by truth table, translation, equivalence laws",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "7.10",
                                                               "title":  "Semantic networks",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "7.11",
                                                               "title":  "Frames",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "7.12",
                                                               "title":  "Production rules",
                                                               "tier":  "B"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "828619db",
                                                            "eb2b5f98",
                                                            "7c809311",
                                                            "e473ba77",
                                                            "17132574",
                                                            "52c5e65a",
                                                            "3e1c4f15",
                                                            "3c43e329",
                                                            "0c10222e",
                                                            "0b838304",
                                                            "2602e388",
                                                            "16281751",
                                                            "a4f33a7d",
                                                            "9861ab34",
                                                            "6c2f1053",
                                                            "25250268",
                                                            "e7dc52d0",
                                                            "4398314b",
                                                            "0faf3fc1",
                                                            "e8add3f1",
                                                            "05472155",
                                                            "93347743",
                                                            "ed2ecefe",
                                                            "b6cc15fc",
                                                            "732ac6fe",
                                                            "62b6edbe",
                                                            "7181c572",
                                                            "41c4a9a8",
                                                            "0afb8547",
                                                            "708b46b0",
                                                            "e6985d77",
                                                            "b1c6247c",
                                                            "1f1f4858",
                                                            "74336139",
                                                            "74fe676f",
                                                            "fa281fe9",
                                                            "ec2327a6",
                                                            "4fbf7958",
                                                            "2d9b74ae",
                                                            "27028886",
                                                            "7171bcb0",
                                                            "161ae06c",
                                                            "45ea4677",
                                                            "97356129",
                                                            "4cc362d8",
                                                            "f2d05ef9",
                                                            "631fc10e",
                                                            "826b4999",
                                                            "f860bdf7",
                                                            "6f94dd40",
                                                            "a513b495",
                                                            "b4eefa58"
                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l08",
                                              "n":  8,
                                              "title":  "Expert Systems",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "6c45da77",
                                              "subs":  [
                                                           {
                                                               "id":  "8.1",
                                                               "title":  "What an expert system is: definitions, domains, data → decisions",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.2",
                                                               "title":  "Famous expert systems",
                                                               "tier":  "B"
                                                           },
                                                           {
                                                               "id":  "8.3",
                                                               "title":  "When (and when not) to build an ES",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.4",
                                                               "title":  "Why use an ES: benefits \u0026 technical advantages",
                                                               "tier":  "B"
                                                           },
                                                           {
                                                               "id":  "8.5",
                                                               "title":  "Human expert vs expert system \u0026 disadvantages",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.6",
                                                               "title":  "Expert systems vs conventional programs",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.7",
                                                               "title":  "The development team \u0026 the knowledge engineer",
                                                               "tier":  "B"
                                                           },
                                                           {
                                                               "id":  "8.8",
                                                               "title":  "Development phases: verify vs validate, deployment loop",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.9",
                                                               "title":  "Architecture \u0026 components",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.10",
                                                               "title":  "IF-THEN production rules \u0026 kinds of rules",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.11",
                                                               "title":  "Tree-structured rules",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.12",
                                                               "title":  "Case-based reasoning (CBR) vs rule-based",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.13",
                                                               "title":  "Handling uncertainty: confidence modes \u0026 certainty factors",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.14",
                                                               "title":  "The inference cycle \u0026 two directions of reasoning",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.15",
                                                               "title":  "Forward chaining (data-driven)",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.16",
                                                               "title":  "Backward chaining (goal-driven)",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.17",
                                                               "title":  "Choosing a strategy, conflict resolution \u0026 meta-rules",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.18",
                                                               "title":  "Practice exercises 1 \u0026 2 (solved both ways)",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.19",
                                                               "title":  "Practice exercises 3 \u0026 4 (city trip, medical diagnosis)",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.20",
                                                               "title":  "Expert systems in Prolog",
                                                               "tier":  "B"
                                                           },
                                                           {
                                                               "id":  "8.21",
                                                               "title":  "Wrap-up: ES vs DSS, strengths \u0026 limits, review answers",
                                                               "tier":  "B"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "4c45240e",
                                                            "6819d977",
                                                            "b3713e31",
                                                            "cf0d272f",
                                                            "9a75cec2",
                                                            "a34c7efa",
                                                            "fec56174",
                                                            "4e55534c",
                                                            "03c9d186",
                                                            "8dcd5565",
                                                            "76a25dce",
                                                            "4527f90e",
                                                            "144d0796",
                                                            "86da2f9b",
                                                            "39324a3e",
                                                            "e864232d",
                                                            "7ff5b098",
                                                            "1e6ede56",
                                                            "d9611a53",
                                                            "a55f2b48",
                                                            "d69ff590",
                                                            "40005371",
                                                            "47efaecd",
                                                            "67c1b6f8",
                                                            "58fe269e",
                                                            "391d839a",
                                                            "80c03076",
                                                            "81a57e6c",
                                                            "d83c7b82",
                                                            "92131e2a",
                                                            "080d1ec7",
                                                            "ce119f0d",
                                                            "0665480b",
                                                            "67d1eba9",
                                                            "2e85d171",
                                                            "74bc2daa",
                                                            "3798ff59",
                                                            "f098db5a",
                                                            "6ffb3154",
                                                            "4353ed35",
                                                            "13ffae2c",
                                                            "20d5e731",
                                                            "23ec918d",
                                                            "4cc81f22",
                                                            "28e5ac0e",
                                                            "3c9c022f",
                                                            "623f8de2",
                                                            "96ef162a",
                                                            "55ce6dd7",
                                                            "118a5636",
                                                            "9c80d5c4",
                                                            "c3963df1",
                                                            "1846e18f",
                                                            "aaecfe2e",
                                                            "10303012",
                                                            "b40dcb9a",
                                                            "ecda68e8",
                                                            "29cdcb70",
                                                            "f751437b",
                                                            "d3235d5e",
                                                            "4ae0a7e3",
                                                            "02eb3e9a",
                                                            "2a5fecfe",
                                                            "d2ae7a25",
                                                            "2572640c"
                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l09",
                                              "n":  9,
                                              "title":  "Natural Language Processing (Part 1)",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l10",
                                              "n":  10,
                                              "title":  "Natural Language Processing (Part 2)",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l11",
                                              "n":  11,
                                              "title":  "Fuzzy Logic",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l12",
                                              "n":  12,
                                              "title":  "Introduction to Data Science and Machine Learning",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          }
                                      ]
                     },
                     {
                         "id":  "mobile",
                         "code":  "CS 526",
                         "name":  "Mobile Application Programming",
                         "accent":  "violet",
                         "examDate":  "2026-12-28",
                         "exam":  {
                                      "format":  "",
                                      "scope":  "",
                                      "notes":  [
                                                    "No exam blueprint yet. Tiers are based on slide emphasis."
                                                ],
                                      "blueprint":  [

                                                    ]
                                  },
                         "lectures":  [
                                          {
                                              "id":  "l01",
                                              "n":  1,
                                              "title":  "Mobile Application Trends \u0026 Android OS",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l02",
                                              "n":  2,
                                              "title":  "Building the User Interface",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l03",
                                              "n":  3,
                                              "title":  "Android Architecture Stack \u0026 Intro to UI",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l04",
                                              "n":  4,
                                              "title":  "Creating Applications and Activities",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l05",
                                              "n":  5,
                                              "title":  "Intents",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l06",
                                              "n":  6,
                                              "title":  "Activity Lifecycle",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l07",
                                              "n":  7,
                                              "title":  "Fragments",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l08",
                                              "n":  8,
                                              "title":  "Database: SQLite",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l09",
                                              "n":  9,
                                              "title":  "Content Providers",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l10",
                                              "n":  10,
                                              "title":  "Broadcast Receivers",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l13",
                                              "n":  13,
                                              "title":  "Maps \u0026 Location-Based Services",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l14",
                                              "n":  14,
                                              "title":  "Threads in Android",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l15",
                                              "n":  15,
                                              "title":  "iOS Development",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          }
                                      ]
                     },
                     {
                         "id":  "parallel",
                         "code":  "ARTI 503",
                         "name":  "Parallel Computing",
                         "accent":  "warn",
                         "examDate":  "2026-12-31",
                         "exam":  {
                                      "format":  "MCQ / True-False (30 marks) + Essay (10 marks) = 40 marks",
                                      "scope":  "Lectures 1–12. Lectures 13 (CUDA) and 14 (Quantum) are not examined.",
                                      "notes":  [

                                                ],
                                      "blueprint":  [
                                                        [
                                                            "MCQ / True-False",
                                                            30
                                                        ],
                                                        [
                                                            "Essay",
                                                            10
                                                        ]
                                                    ]
                                  },
                         "lectures":  [
                                          {
                                              "id":  "l01",
                                              "n":  1,
                                              "title":  "Why Parallel Computing?",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l02",
                                              "n":  2,
                                              "title":  "Basic Architecture",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l03",
                                              "n":  3,
                                              "title":  "More on Introduction",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l04",
                                              "n":  4,
                                              "title":  "DAGs, Coarse- and Fine-Grained Parallelism",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l05",
                                              "n":  5,
                                              "title":  "Parallel Programming with Pthreads",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l06",
                                              "n":  6,
                                              "title":  "OpenMP (A)",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l07",
                                              "n":  7,
                                              "title":  "OpenMP (B)",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l08",
                                              "n":  8,
                                              "title":  "OpenMP: Race Conditions",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l09",
                                              "n":  9,
                                              "title":  "OpenMP: Data Sharing",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l10",
                                              "n":  10,
                                              "title":  "OpenMP: Loop Scheduling",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l11",
                                              "n":  11,
                                              "title":  "Amdahl\u0027s Law \u0026 Efficiency",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l12",
                                              "n":  12,
                                              "title":  "Matrix Multiplication in C, Java \u0026 Python",
                                              "inExam":  true,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l13",
                                              "n":  13,
                                              "title":  "GPU Programming with CUDA",
                                              "inExam":  false,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          },
                                          {
                                              "id":  "l14",
                                              "n":  14,
                                              "title":  "Quantum Computing \u0026 the Future",
                                              "inExam":  false,
                                              "built":  false,
                                              "subs":  [

                                                       ],
                                              "cards":  [

                                                        ],
                                              "qs":  0
                                          }
                                      ]
                     }
                 ]
};
