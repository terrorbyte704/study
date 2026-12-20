window.SH_MANIFEST={
    "built":  "2026-12-20T18:01",
    "subjects":  [
                     {
                         "id":  "data-mining",
                         "code":  "CIS 517",
                         "name":  "Data Mining \u0026 Warehousing",
                         "accent":  "accent",
                         "examDate":  "2026-12-20",
                         "examTime":  "12:00",
                         "examTz":  "+03:00",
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
                                              "v":  "e0a00a5e",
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
                                              "v":  "bd6dca29",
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
                                              "v":  "979af43f",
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
                                              "v":  "9439cfd9",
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
                                              "v":  "af18860b",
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
                                              "v":  "dd0a78b0",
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
                         "examTime":  "09:00",
                         "examTz":  "+03:00",
                         "exam":  {
                                      "format":  "MCQ + descriptive / tracing / calculation · 35 marks",
                                      "scope":  "All 12 lectures (L1–L12)",
                                      "notes":  [
                                                    "No formula sheet is provided: memorise key formulas (search complexities, f(n) = g(n) + h(n), MYCIN CF, triangular/trapezoidal fuzzy MF, confusion-matrix and regression metrics).",
                                                    "CLO 2 carries 18 of 35 marks (over half the exam): prioritise Problem Solving \u0026 Search (L3–L5), Expert Systems (L8), and Data Science \u0026 Machine Learning (L12).",
                                                    "Past finals (~28 MCQs + 6 descriptive/tracing/calculation questions) heavily test search graph tracing (BFS, DFS, UCS, Greedy, A*), FOL ↔ English translation, Forward/Backward chaining \u0026 MYCIN CF, fuzzy membership calculations, NLP parse trees, and confusion-matrix metrics."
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
                                                    ],
                                      "simWeights":  {
                                                         "l01":  2,
                                                         "l02":  2,
                                                         "l03":  3,
                                                         "l04":  5,
                                                         "l05":  4,
                                                         "l06":  2,
                                                         "l07":  2,
                                                         "l08":  4,
                                                         "l09":  1,
                                                         "l10":  1,
                                                         "l11":  3,
                                                         "l12":  6
                                                     }
                                  },
                         "lectures":  [
                                          {
                                              "id":  "l01",
                                              "n":  1,
                                              "title":  "Introduction to Artificial Intelligence",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "54c6844e",
                                              "subs":  [
                                                           {
                                                               "id":  "1.1",
                                                               "title":  "Intelligence, AI Definitions \u0026 Goals",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "1.2",
                                                               "title":  "Intelligent Agents, Agent Function \u0026 Agent Program",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "1.3",
                                                               "title":  "Four Schools of Thought, Turing Test \u0026 Rational Agents",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "1.4",
                                                               "title":  "Applications, Human vs. AI Intelligence \u0026 Foundations of AI",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "1.5",
                                                               "title":  "History of AI, State of the Art, Stages \u0026 Branches",
                                                               "tier":  "B"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "558d2627",
                                                            "f3b70cd2",
                                                            "658f0f85",
                                                            "e49fbef1",
                                                            "458c16c5",
                                                            "2a620341",
                                                            "51e76721",
                                                            "72fc6746",
                                                            "cdfa9553",
                                                            "f9136e29",
                                                            "5d259d28",
                                                            "8b659437",
                                                            "1afddcb9",
                                                            "d5a78010",
                                                            "d8f34885",
                                                            "6555b423",
                                                            "644150b7",
                                                            "f5b3d1a5",
                                                            "df3eee03",
                                                            "5cc548b8",
                                                            "15636e40",
                                                            "a9ff6724",
                                                            "443c0e9d",
                                                            "ec970af3",
                                                            "08a12f0f"
                                                        ],
                                              "qs":  30
                                          },
                                          {
                                              "id":  "l02",
                                              "n":  2,
                                              "title":  "Intelligent Agents",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "0a1989b7",
                                              "subs":  [
                                                           {
                                                               "id":  "2.1",
                                                               "title":  "Agents, Environments, Percepts \u0026 the Agent Function",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "2.2",
                                                               "title":  "Rational Agents \u0026 the PEAS Task Environment Framework",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "2.3",
                                                               "title":  "Reflex Agent Architectures: Simple \u0026 Model-Based Reflex",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "2.4",
                                                               "title":  "Goal-Based, Utility-Based, Learning Agents \u0026 Applications",
                                                               "tier":  "A"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "e176c5f7",
                                                            "4b9f6ad7",
                                                            "9c128c46",
                                                            "cbbbda8a",
                                                            "b04f4181",
                                                            "a2278ef5",
                                                            "d8f97216",
                                                            "15059fc2",
                                                            "d9a70a6f",
                                                            "e15f7b69",
                                                            "902e9556",
                                                            "f5284574",
                                                            "a14dd0bb",
                                                            "d28fdc20",
                                                            "3b59f359",
                                                            "7ae10f28",
                                                            "d3e1c818",
                                                            "a9b8e5e2",
                                                            "f0b0357e",
                                                            "ad348f9d",
                                                            "a02e3106",
                                                            "12cd060a",
                                                            "f4386886"
                                                        ],
                                              "qs":  30
                                          },
                                          {
                                              "id":  "l03",
                                              "n":  3,
                                              "title":  "Problem-Solving Agents (Part 1)",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "0a74beb8",
                                              "subs":  [
                                                           {
                                                               "id":  "3.1",
                                                               "title":  "Problem-Solving Agents \u0026 the 4-Phase Process",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "3.2",
                                                               "title":  "Problem Formulation \u0026 State Space Search",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "3.3",
                                                               "title":  "Example Problems: Route Finding, Vacuum World \u0026 8-Puzzle",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "3.4",
                                                               "title":  "Tree vs. Graph Search \u0026 Search Algorithm Properties",
                                                               "tier":  "A"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "77255b72",
                                                            "fa40986a",
                                                            "6336b8e8",
                                                            "669b30e7",
                                                            "60c3fc62",
                                                            "c46e1ec7",
                                                            "e4d38598",
                                                            "5e494ea0",
                                                            "66883e83",
                                                            "655d9992",
                                                            "d758a60c",
                                                            "11106df5",
                                                            "6ba6de04",
                                                            "248a4419",
                                                            "d7720ea4",
                                                            "b43f46e8",
                                                            "bc6dd554",
                                                            "5cfb2567",
                                                            "8d39887c",
                                                            "d2bc4848",
                                                            "b8ea2a88",
                                                            "507514d9",
                                                            "58f4a6cd"
                                                        ],
                                              "qs":  30
                                          },
                                          {
                                              "id":  "l04",
                                              "n":  4,
                                              "title":  "Problem-Solving Agents (Part 2) — Uninformed Search",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "4bd4f0c5",
                                              "subs":  [
                                                           {
                                                               "id":  "4.1",
                                                               "title":  "Search Infrastructure \u0026 Uninformed vs. Informed Overview",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "4.2",
                                                               "title":  "Breadth-First Search (BFS)",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "4.3",
                                                               "title":  "Uniform Cost Search (UCS) \u0026 Weighted Graph Tracing",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "4.4",
                                                               "title":  "Depth-First Search (DFS) \u0026 BFS vs. DFS",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "4.5",
                                                               "title":  "Depth-Limited Search (DLS), Iterative Deepening (IDS) \u0026 Comparison",
                                                               "tier":  "A"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "8d39887c",
                                                            "3d099354",
                                                            "e2b9f1cf",
                                                            "18abc6c7",
                                                            "c55af8ca",
                                                            "1634e8be",
                                                            "24c7347a",
                                                            "256b4e6b",
                                                            "6040f48a",
                                                            "e6b413d0",
                                                            "2b66d185",
                                                            "ed08c23e",
                                                            "7a56dc0f",
                                                            "eabaa6af",
                                                            "8fb8fe29",
                                                            "76955236",
                                                            "f4aed74f",
                                                            "24045c3f",
                                                            "089a98c6",
                                                            "0606d2c3",
                                                            "b2e4275a",
                                                            "899ef92d"
                                                        ],
                                              "qs":  34
                                          },
                                          {
                                              "id":  "l05",
                                              "n":  5,
                                              "title":  "Informed Search Algorithms",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "0fd2acaf",
                                              "subs":  [
                                                           {
                                                               "id":  "5.1",
                                                               "title":  "Informed Search, Heuristics \u0026 Best-First Search",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "5.2",
                                                               "title":  "Greedy Best-First Search: Traces \u0026 Properties",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "5.3",
                                                               "title":  "A* Search \u0026 Admissible Heuristics",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "5.4",
                                                               "title":  "Comparing Uninformed \u0026 Informed Search Strategies",
                                                               "tier":  "A"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "c063524f",
                                                            "d7969164",
                                                            "88b9aee1",
                                                            "da5ce50c",
                                                            "316e6793",
                                                            "a6d605ad",
                                                            "58fe6261",
                                                            "dbf96631",
                                                            "749f2167",
                                                            "d8eeb355",
                                                            "2a105179",
                                                            "5fb4619c",
                                                            "33c9eb63",
                                                            "7e120a25",
                                                            "0a0ba5d1",
                                                            "178fd8fa",
                                                            "0ccf34ba",
                                                            "ce541634",
                                                            "a94df42b",
                                                            "7d2fe095"
                                                        ],
                                              "qs":  32
                                          },
                                          {
                                              "id":  "l06",
                                              "n":  6,
                                              "title":  "Knowledge Representation (First-Order Logic)",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "9c2f6c4d",
                                              "subs":  [
                                                           {
                                                               "id":  "6.1",
                                                               "title":  "Limitations of Propositional Logic \u0026 Why First-Order Logic",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "6.2",
                                                               "title":  "FOL Syntax: Objects, Predicates, Functions, Terms \u0026 Variables",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "6.3",
                                                               "title":  "Universal (∀) \u0026 Existential (∃) Quantifiers, Connective Traps \u0026 Truth Evaluation",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "6.4",
                                                               "title":  "Quantifier Order, Duality \u0026 English ↔ FOL Translation",
                                                               "tier":  "A"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "f594627d",
                                                            "c726a796",
                                                            "93341d9c",
                                                            "2b43fb4a",
                                                            "7a793b78",
                                                            "358c17a6",
                                                            "1f8906e5",
                                                            "6c52c5cc",
                                                            "8deec265",
                                                            "fc5175ca",
                                                            "5bbb4ade",
                                                            "88b0ec3d",
                                                            "a3dfb6c2",
                                                            "c41e99ad",
                                                            "f154efd9",
                                                            "c6b708a4",
                                                            "59b66355"
                                                        ],
                                              "qs":  32
                                          },
                                          {
                                              "id":  "l07",
                                              "n":  7,
                                              "title":  "Logical Agents",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "e9fc0208",
                                              "subs":  [
                                                           {
                                                               "id":  "7.1",
                                                               "title":  "Knowledge-Based Agents \u0026 Declarative vs. Procedural Knowledge",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "7.2",
                                                               "title":  "The Wumpus World: PEAS, Environment \u0026 Logical Deduction",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "7.3",
                                                               "title":  "Knowledge Representation, Logic, Models \u0026 Entailment",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "7.4",
                                                               "title":  "Propositional Logic: Syntax, Semantics, Truth Tables \u0026 Equivalences",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "7.5",
                                                               "title":  "Semantic Networks, Frames \u0026 Production Rules",
                                                               "tier":  "A"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "351c58db",
                                                            "0c875c22",
                                                            "54b3e1b6",
                                                            "ce8c6643",
                                                            "a6f87cb5",
                                                            "82f7952e",
                                                            "842ad1d5",
                                                            "81218b9b",
                                                            "1b666035",
                                                            "6c649f35",
                                                            "3e0b29f1",
                                                            "416922c0",
                                                            "bb898428",
                                                            "30e6da92",
                                                            "df174bd7",
                                                            "10c50d33",
                                                            "3b49232d",
                                                            "6db6fd5a",
                                                            "e6a0f908",
                                                            "81f10679",
                                                            "217e9a8b",
                                                            "7fbf1b0d",
                                                            "72bd35bc",
                                                            "e3c520b7",
                                                            "99ecf9fb",
                                                            "4642b319"
                                                        ],
                                              "qs":  34
                                          },
                                          {
                                              "id":  "l08",
                                              "n":  8,
                                              "title":  "Expert Systems",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "c138b032",
                                              "subs":  [
                                                           {
                                                               "id":  "8.1",
                                                               "title":  "Introduction, Domains, Suitability \u0026 Comparisons",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.2",
                                                               "title":  "Development Team, Lifecycle Phases \u0026 System Architecture",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.3",
                                                               "title":  "Knowledge Representation, CBR \u0026 Certainty Factors",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.4",
                                                               "title":  "Inference Engine: Chaining, Conflict Resolution \u0026 Meta-Rules",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.5",
                                                               "title":  "Worked Chaining Traces: Forward \u0026 Backward Practice",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "8.6",
                                                               "title":  "Prolog Expert Systems, ES vs. DSS \u0026 Modern ES",
                                                               "tier":  "B"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "94d2739d",
                                                            "00ab4bc7",
                                                            "6594701a",
                                                            "7f91ac98",
                                                            "502f211c",
                                                            "ed74f55b",
                                                            "aece1c13",
                                                            "59a9b8ed",
                                                            "bdcfc4da",
                                                            "2cdf9058",
                                                            "a8ff25e8",
                                                            "eba1db4c",
                                                            "1c43ecab",
                                                            "95e4f1ea",
                                                            "85cdb64f",
                                                            "c3f5a299",
                                                            "1c06587f",
                                                            "942533c9",
                                                            "aaf0615c",
                                                            "bdca7957",
                                                            "62dfeb76",
                                                            "c8b3ef0f",
                                                            "386a50fc",
                                                            "0871a6e1",
                                                            "972acbfc",
                                                            "796d8053",
                                                            "6f0e459b"
                                                        ],
                                              "qs":  36
                                          },
                                          {
                                              "id":  "l09",
                                              "n":  9,
                                              "title":  "Natural Language Processing (Part 1)",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "afc0b957",
                                              "subs":  [
                                                           {
                                                               "id":  "9.1",
                                                               "title":  "Introduction to NLP \u0026 the 5 General Processing Steps",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "9.2",
                                                               "title":  "Natural Language Understanding (NLU) Pipeline \u0026 POS Tagging",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "9.3",
                                                               "title":  "Knowledge of Language \u0026 the 5 Types of Ambiguity",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "9.4",
                                                               "title":  "CS Taxonomy, Interdisciplinary Roots, Challenges \u0026 Applications",
                                                               "tier":  "B"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "d26e135e",
                                                            "bd065d1a",
                                                            "3db40f61",
                                                            "d7e072b5",
                                                            "eadc8c18",
                                                            "fd3a0753",
                                                            "b98e6c87",
                                                            "816a78f3",
                                                            "8498afed",
                                                            "a7404c31",
                                                            "ad8e23db",
                                                            "9c53b841",
                                                            "66234bf2",
                                                            "3965fa02",
                                                            "71f451af",
                                                            "d1b61fa6",
                                                            "e13ffd23",
                                                            "dc4dccc9",
                                                            "85a83e28",
                                                            "91c96802",
                                                            "b263806a",
                                                            "c61d3ded",
                                                            "ef8b02c6",
                                                            "d13de7ee",
                                                            "e8f66f3f"
                                                        ],
                                              "qs":  28
                                          },
                                          {
                                              "id":  "l10",
                                              "n":  10,
                                              "title":  "Natural Language Processing (Part 2)",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "424b425c",
                                              "subs":  [
                                                           {
                                                               "id":  "10.1",
                                                               "title":  "Syntactic Analysis, Grammars \u0026 POS Tagging",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "10.2",
                                                               "title":  "Phrase Structure Rules, Derivations \u0026 End-to-End Parsing",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "10.3",
                                                               "title":  "Sequential vs. Hierarchical Breaking \u0026 Constituent Labeling",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "10.4",
                                                               "title":  "Resolving Structural (PP-Attachment) Ambiguity",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "10.5",
                                                               "title":  "Semantics, Discourse (Anaphora), Pragmatics \u0026 Predicate Logic",
                                                               "tier":  "A"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "5112f8a4",
                                                            "1746ed29",
                                                            "da54eb9d",
                                                            "3e91cdf2",
                                                            "053fc7dc",
                                                            "a112c288",
                                                            "60b08dff",
                                                            "09555d21",
                                                            "544dc476",
                                                            "4bee83cd",
                                                            "f1439bc2",
                                                            "4c1f0609",
                                                            "f565cd9c",
                                                            "dba99506",
                                                            "447a0ddb",
                                                            "3d85f22e",
                                                            "c2876259",
                                                            "e699ae03",
                                                            "a127c031",
                                                            "1aa4ad31",
                                                            "8c0997d3",
                                                            "47958263"
                                                        ],
                                              "qs":  35
                                          },
                                          {
                                              "id":  "l11",
                                              "n":  11,
                                              "title":  "Fuzzy Logic",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "3dc3bdc1",
                                              "subs":  [
                                                           {
                                                               "id":  "11.1",
                                                               "title":  "Foundations of Fuzzy Logic, Linguistic Variables \u0026 Probability",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "11.2",
                                                               "title":  "Crisp vs. Fuzzy Sets, Membership Functions \u0026 Fuzzy Operations",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "11.3",
                                                               "title":  "Fuzzy Logic System (FLS) Architecture \u0026 Inference Pipeline",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "11.4",
                                                               "title":  "Applications, Limitations \u0026 Neuro-Fuzzy Systems (ANFIS)",
                                                               "tier":  "B"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "87d9e34d",
                                                            "bd0d4d88",
                                                            "ee23515f",
                                                            "ffc27ae0",
                                                            "7d5fde9d",
                                                            "faa1e7a8",
                                                            "fa95f4aa",
                                                            "d4204ce4",
                                                            "2c72a93d",
                                                            "6e9ef922",
                                                            "492928a1",
                                                            "5ea4c918",
                                                            "423a637a",
                                                            "4b8323ee",
                                                            "a35b8206",
                                                            "a3af70a4",
                                                            "e3d7a6e0",
                                                            "d9f844b7",
                                                            "8e85c3b6",
                                                            "c9b36e8d",
                                                            "aaa50b3f"
                                                        ],
                                              "qs":  32
                                          },
                                          {
                                              "id":  "l12",
                                              "n":  12,
                                              "title":  "Introduction to Data Science and Machine Learning",
                                              "inExam":  true,
                                              "built":  true,
                                              "v":  "9dde4260",
                                              "subs":  [
                                                           {
                                                               "id":  "12.1",
                                                               "title":  "Data Science, Big Data, Analytics \u0026 Preprocessing",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "12.2",
                                                               "title":  "Machine Learning Foundations \u0026 Core Terminology",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "12.3",
                                                               "title":  "Learning Paradigms \u0026 Core ML Algorithms",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "12.4",
                                                               "title":  "Model Evaluation, Generalization \u0026 Performance Metrics",
                                                               "tier":  "A"
                                                           },
                                                           {
                                                               "id":  "12.5",
                                                               "title":  "Deep Learning, Tools, Careers \u0026 Review Synthesis",
                                                               "tier":  "B"
                                                           }
                                                       ],
                                              "cards":  [
                                                            "7af3c1dd",
                                                            "ac6ce3c2",
                                                            "2acb047a",
                                                            "e74e5968",
                                                            "fe87b5be",
                                                            "86a34d1f",
                                                            "8015b422",
                                                            "6e9780a5",
                                                            "566ecb26",
                                                            "53ec0b92",
                                                            "40c0d279",
                                                            "ae7a77b6",
                                                            "aa48ea98",
                                                            "531a67af",
                                                            "63bd63e5",
                                                            "68d954fe",
                                                            "59d1ab4d",
                                                            "73d28ad5",
                                                            "49925c71",
                                                            "67937dcb",
                                                            "0f59972f",
                                                            "1a00b961",
                                                            "c81152ce",
                                                            "a2e57570",
                                                            "7753b7a4",
                                                            "38e4a5e7",
                                                            "fadaa508",
                                                            "e55bf003",
                                                            "f4d656d0"
                                                        ],
                                              "qs":  35
                                          }
                                      ]
                     },
                     {
                         "id":  "mobile",
                         "code":  "CS 526",
                         "name":  "Mobile Application Programming",
                         "accent":  "violet",
                         "examDate":  "2026-12-28",
                         "examTime":  "09:00",
                         "examTz":  "+03:00",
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
                         "examTime":  "09:00",
                         "examTz":  "+03:00",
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
                 ],
    "v":  "254429d9"
};
