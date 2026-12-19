window.SH_MANIFEST={
    "built":  "2026-12-19T22:58",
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
                                              "title":  "Problem-Solving Agents (Part 2)",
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
                                              "title":  "Informed Search Algorithms",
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
                                              "title":  "Expert Systems",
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
    "v":  "9332ef4c"
};
