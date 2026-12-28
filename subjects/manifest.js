window.SH_MANIFEST={
 "built": "2026-12-28T15:26",
 "subjects": [
  {
   "id": "data-mining",
   "code": "CIS 517",
   "name": "Data Mining & Warehousing",
   "accent": "accent",
   "examDate": "2026-12-20",
   "examTime": "12:00",
   "examTz": "+03:00",
   "exam": {
    "format": "MCQ (OMR) + descriptive questions · 35 marks",
    "scope": "All theory chapters except Chapter 1 (Introduction)",
    "notes": [
     "Formulas are given in the exam: understand them and practise applying them to data.",
     "Bring your own calculator.",
     "The OMR sheet answers are final, and two answers to one question score zero.",
     "Leave time for the descriptive questions.",
     "Past finals had 13–25 MCQs plus ~8–10 descriptive questions (Apriori, FP-tree, k-means, divisive clustering, confusion-matrix metrics, IQR outliers, schemas, explain/compare)."
    ],
    "blueprint": [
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
      "Data warehousing & OLAP (Ch 3)",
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
    "simWeights": {
     "ch02": 5,
     "ch03": 2,
     "ch04": 12,
     "ch06": 7,
     "ch08": 6,
     "ch11": 3
    }
   },
   "lectures": [
    {
     "id": "ch01",
     "n": 1,
     "title": "Introduction to Data Mining",
     "inExam": false,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "ch02",
     "n": 2,
     "title": "Getting to Know Your Data",
     "inExam": true,
     "built": true,
     "v": "6ada33e9",
     "subs": [
      {
       "id": "2.1",
       "title": "Data Objects, Attribute Types & Data Quality",
       "tier": "A"
      },
      {
       "id": "2.2",
       "title": "Central Tendency, Dispersion & Boxplots",
       "tier": "A"
      },
      {
       "id": "2.3",
       "title": "Histograms, Scatter Plots & Correlation",
       "tier": "B"
      },
      {
       "id": "2.4",
       "title": "Proximity Measures: Nominal, Binary & Numeric",
       "tier": "A"
      },
      {
       "id": "2.5",
       "title": "Ordinal, Mixed-Type, Cosine Similarity & Reduction",
       "tier": "A"
      }
     ],
     "cards": [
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
     "qs": 33,
     "rv": false
    },
    {
     "id": "ch03",
     "n": 3,
     "title": "Data Warehousing and OLAP",
     "inExam": true,
     "built": true,
     "v": "9f97bba9",
     "subs": [
      {
       "id": "3.1",
       "title": "Data Warehouse Fundamentals & OLTP vs. OLAP",
       "tier": "A"
      },
      {
       "id": "3.2",
       "title": "Multidimensional Data Model & Schemas (Star, Snowflake, Galaxy)",
       "tier": "A"
      },
      {
       "id": "3.3",
       "title": "Data Cube Measures & the Cuboid Lattice",
       "tier": "A"
      },
      {
       "id": "3.4",
       "title": "OLAP Operations, Bitmap Indexes & Column Storage",
       "tier": "A"
      },
      {
       "id": "3.5",
       "title": "3-Tier Architecture, DW Models & Modern Data Platforms",
       "tier": "B"
      }
     ],
     "cards": [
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
     "qs": 34,
     "rv": false
    },
    {
     "id": "ch04",
     "n": 4,
     "title": "Pattern Mining: Basic Concepts and Methods",
     "inExam": true,
     "built": true,
     "v": "478ea137",
     "subs": [
      {
       "id": "4.1",
       "title": "Frequent Itemsets, Support, Confidence & Closed/Maximal Patterns",
       "tier": "A"
      },
      {
       "id": "4.2",
       "title": "The Apriori Algorithm (Join, Prune, Strong Rules & the 3 Mining Paradigms)",
       "tier": "A"
      },
      {
       "id": "4.3",
       "title": "FP-Growth Algorithm (FP-Tree & Conditional Mining)",
       "tier": "A"
      },
      {
       "id": "4.4",
       "title": "Pattern Evaluation, Lift & Null-Invariant Measures",
       "tier": "A"
      }
     ],
     "cards": [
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
     "qs": 40,
     "rv": false
    },
    {
     "id": "ch06",
     "n": 6,
     "title": "Classification: Basic Concepts & Evaluation",
     "inExam": true,
     "built": true,
     "v": "6e25c980",
     "subs": [
      {
       "id": "6.1",
       "title": "Classification Basics & Decision Tree Induction",
       "tier": "A"
      },
      {
       "id": "6.2",
       "title": "Attribute Selection Measures: Entropy, Information Gain & Gain Ratio",
       "tier": "A"
      },
      {
       "id": "6.3",
       "title": "Bayesian Classification & Naïve Bayes",
       "tier": "A"
      },
      {
       "id": "6.4",
       "title": "Lazy Learners: k-Nearest Neighbours (k-NN) & Case-Based Reasoning",
       "tier": "A"
      },
      {
       "id": "6.5",
       "title": "Linear Classifiers: Linear Regression, Logistic Regression & Gradient Descent",
       "tier": "A"
      },
      {
       "id": "6.6",
       "title": "Model Evaluation: Confusion Matrix, Imbalance, Overfitting, CV & ROC",
       "tier": "A"
      }
     ],
     "cards": [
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
     "qs": 46,
     "rv": false
    },
    {
     "id": "ch08",
     "n": 8,
     "title": "Cluster Analysis: Basic Concepts and Methods",
     "inExam": true,
     "built": true,
     "v": "cfb5354d",
     "subs": [
      {
       "id": "8.1",
       "title": "Clustering Fundamentals, Quality & Major Approaches",
       "tier": "A"
      },
      {
       "id": "8.2",
       "title": "Partitioning Methods: k-Means, k-Medoids (PAM) & k-Modes",
       "tier": "A"
      },
      {
       "id": "8.3",
       "title": "Hierarchical Clustering: AGNES, DIANA & Dendrograms",
       "tier": "A"
      },
      {
       "id": "8.4",
       "title": "Density-Based (DBSCAN) & Grid-Based (STING) Clustering",
       "tier": "A"
      },
      {
       "id": "8.5",
       "title": "Evaluating Clustering Quality",
       "tier": "A"
      }
     ],
     "cards": [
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
     "qs": 38,
     "rv": false
    },
    {
     "id": "ch11",
     "n": 11,
     "title": "Outlier Detection",
     "inExam": true,
     "built": true,
     "v": "ecd75c3f",
     "subs": [
      {
       "id": "11.1",
       "title": "Outliers vs. Clustering, Noise & Novelty",
       "tier": "A"
      },
      {
       "id": "11.2",
       "title": "Types of Outliers: Global, Contextual & Collective",
       "tier": "A"
      },
      {
       "id": "11.3",
       "title": "Statistical, Boxplot (IQR) & Histogram Outlier Detection",
       "tier": "A"
      },
      {
       "id": "11.4",
       "title": "Detection Method Taxonomy: Supervision, Proximity & Challenges",
       "tier": "B"
      }
     ],
     "cards": [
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
     "qs": 49,
     "rv": false
    }
   ]
  },
  {
   "id": "ai",
   "code": "ARTI 401",
   "name": "Artificial Intelligence Principles",
   "accent": "info",
   "examDate": "2026-12-24",
   "examTime": "09:00",
   "examTz": "+03:00",
   "exam": {
    "format": "MCQ + descriptive / tracing / calculation · 35 marks",
    "scope": "All 12 lectures (L1–L12)",
    "notes": [
     "No formula sheet is provided: memorise key formulas (search complexities, f(n) = g(n) + h(n), MYCIN CF, triangular/trapezoidal fuzzy MF, confusion-matrix and regression metrics).",
     "CLO 2 carries 18 of 35 marks (over half the exam): prioritise Problem Solving & Search (L3–L5), Expert Systems (L8), and Data Science & Machine Learning (L12).",
     "Past finals (~28 MCQs + 6 descriptive/tracing/calculation questions) heavily test search graph tracing (BFS, DFS, UCS, Greedy, A*), FOL ↔ English translation, Forward/Backward chaining & MYCIN CF, fuzzy membership calculations, NLP parse trees, and confusion-matrix metrics."
    ],
    "blueprint": [
     [
      "CLO 1: Introduction to AI, Expert Systems and Knowledge Representation",
      5
     ],
     [
      "CLO 2: Problem Solving & Search, Machine Learning & Expert Systems",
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
    "simWeights": {
     "l01": 2,
     "l02": 2,
     "l03": 3,
     "l04": 5,
     "l05": 4,
     "l06": 2,
     "l07": 2,
     "l08": 4,
     "l09": 1,
     "l10": 1,
     "l11": 3,
     "l12": 6
    },
    "lecClo": {
     "l01": [
      "CLO 1"
     ],
     "l02": [
      "CLO 4"
     ],
     "l03": [
      "CLO 2"
     ],
     "l04": [
      "CLO 2"
     ],
     "l05": [
      "CLO 2"
     ],
     "l06": [
      "CLO 1"
     ],
     "l07": [
      "CLO 4"
     ],
     "l08": [
      "CLO 1",
      "CLO 2"
     ],
     "l09": [
      "CLO 4"
     ],
     "l10": [
      "CLO 4"
     ],
     "l11": [
      "CLO 3"
     ],
     "l12": [
      "CLO 2",
      "CLO 3",
      "CLO 4"
     ]
    }
   },
   "lectures": [
    {
     "id": "l01",
     "n": 1,
     "title": "Introduction to Artificial Intelligence",
     "inExam": true,
     "built": true,
     "v": "3fcbbada",
     "subs": [
      {
       "id": "1.1",
       "title": "Intelligence, AI Definitions & Goals",
       "tier": "A"
      },
      {
       "id": "1.2",
       "title": "Intelligent Agents, Agent Function & Agent Program",
       "tier": "A"
      },
      {
       "id": "1.3",
       "title": "Four Schools of Thought, Turing Test & Rational Agents",
       "tier": "A"
      },
      {
       "id": "1.4",
       "title": "Applications, Human vs. AI Intelligence & Foundations of AI",
       "tier": "A"
      },
      {
       "id": "1.5",
       "title": "History of AI, State of the Art, Stages & Branches",
       "tier": "B"
      }
     ],
     "cards": [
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
     "qs": 30,
     "rv": true
    },
    {
     "id": "l02",
     "n": 2,
     "title": "Intelligent Agents",
     "inExam": true,
     "built": true,
     "v": "84b3ddc6",
     "subs": [
      {
       "id": "2.1",
       "title": "Agents, Environments, Percepts & the Agent Function",
       "tier": "A"
      },
      {
       "id": "2.2",
       "title": "Rational Agents & the PEAS Task Environment Framework",
       "tier": "A"
      },
      {
       "id": "2.3",
       "title": "Reflex Agent Architectures: Simple & Model-Based Reflex",
       "tier": "A"
      },
      {
       "id": "2.4",
       "title": "Goal-Based, Utility-Based, Learning Agents & Applications",
       "tier": "A"
      }
     ],
     "cards": [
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
     "qs": 30,
     "rv": true
    },
    {
     "id": "l03",
     "n": 3,
     "title": "Problem-Solving Agents (Part 1)",
     "inExam": true,
     "built": true,
     "v": "4f2323b2",
     "subs": [
      {
       "id": "3.1",
       "title": "Problem-Solving Agents & the 4-Phase Process",
       "tier": "A"
      },
      {
       "id": "3.2",
       "title": "Problem Formulation & State Space Search",
       "tier": "A"
      },
      {
       "id": "3.3",
       "title": "Example Problems: Route Finding, Vacuum World & 8-Puzzle",
       "tier": "A"
      },
      {
       "id": "3.4",
       "title": "Tree vs. Graph Search & Search Algorithm Properties",
       "tier": "A"
      }
     ],
     "cards": [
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
     "qs": 30,
     "rv": true
    },
    {
     "id": "l04",
     "n": 4,
     "title": "Problem-Solving Agents (Part 2) — Uninformed Search",
     "inExam": true,
     "built": true,
     "v": "1f2c6655",
     "subs": [
      {
       "id": "4.1",
       "title": "Search Infrastructure & Uninformed vs. Informed Overview",
       "tier": "A"
      },
      {
       "id": "4.2",
       "title": "Breadth-First Search (BFS)",
       "tier": "A"
      },
      {
       "id": "4.3",
       "title": "Uniform Cost Search (UCS) & Weighted Graph Tracing",
       "tier": "A"
      },
      {
       "id": "4.4",
       "title": "Depth-First Search (DFS) & BFS vs. DFS",
       "tier": "A"
      },
      {
       "id": "4.5",
       "title": "Depth-Limited Search (DLS), Iterative Deepening (IDS) & Comparison",
       "tier": "A"
      }
     ],
     "cards": [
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
     "qs": 34,
     "rv": true
    },
    {
     "id": "l05",
     "n": 5,
     "title": "Informed Search Algorithms",
     "inExam": true,
     "built": true,
     "v": "7eb9b481",
     "subs": [
      {
       "id": "5.1",
       "title": "Informed Search, Heuristics & Best-First Search",
       "tier": "A"
      },
      {
       "id": "5.2",
       "title": "Greedy Best-First Search: Traces & Properties",
       "tier": "A"
      },
      {
       "id": "5.3",
       "title": "A* Search & Admissible Heuristics",
       "tier": "A"
      },
      {
       "id": "5.4",
       "title": "Comparing Uninformed & Informed Search Strategies",
       "tier": "A"
      }
     ],
     "cards": [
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
     "qs": 34,
     "rv": true
    },
    {
     "id": "l06",
     "n": 6,
     "title": "Knowledge Representation (First-Order Logic)",
     "inExam": true,
     "built": true,
     "v": "e0cc538f",
     "subs": [
      {
       "id": "6.1",
       "title": "Limitations of Propositional Logic & Why First-Order Logic",
       "tier": "A"
      },
      {
       "id": "6.2",
       "title": "FOL Syntax: Objects, Predicates, Functions, Terms & Variables",
       "tier": "A"
      },
      {
       "id": "6.3",
       "title": "Universal (∀) & Existential (∃) Quantifiers, Connective Traps & Truth Evaluation",
       "tier": "A"
      },
      {
       "id": "6.4",
       "title": "Quantifier Order, Duality & English ↔ FOL Translation",
       "tier": "A"
      }
     ],
     "cards": [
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
     "qs": 32,
     "rv": true
    },
    {
     "id": "l07",
     "n": 7,
     "title": "Logical Agents",
     "inExam": true,
     "built": true,
     "v": "2b35d0ef",
     "subs": [
      {
       "id": "7.1",
       "title": "Knowledge-Based Agents & Declarative vs. Procedural Knowledge",
       "tier": "A"
      },
      {
       "id": "7.2",
       "title": "The Wumpus World: PEAS, Environment & Logical Deduction",
       "tier": "A"
      },
      {
       "id": "7.3",
       "title": "Knowledge Representation, Logic, Models & Entailment",
       "tier": "A"
      },
      {
       "id": "7.4",
       "title": "Propositional Logic: Syntax, Semantics, Truth Tables & Equivalences",
       "tier": "A"
      },
      {
       "id": "7.5",
       "title": "Semantic Networks, Frames & Production Rules",
       "tier": "A"
      }
     ],
     "cards": [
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
     "qs": 34,
     "rv": true
    },
    {
     "id": "l08",
     "n": 8,
     "title": "Expert Systems",
     "inExam": true,
     "built": true,
     "v": "1b59db3b",
     "subs": [
      {
       "id": "8.1",
       "title": "Introduction, Domains, Suitability & Comparisons",
       "tier": "A"
      },
      {
       "id": "8.2",
       "title": "Development Team, Lifecycle Phases & System Architecture",
       "tier": "A"
      },
      {
       "id": "8.3",
       "title": "Knowledge Representation, CBR & Certainty Factors",
       "tier": "A"
      },
      {
       "id": "8.4",
       "title": "Inference Engine: Chaining, Conflict Resolution & Meta-Rules",
       "tier": "A"
      },
      {
       "id": "8.5",
       "title": "Worked Chaining Traces: Forward & Backward Practice",
       "tier": "A"
      },
      {
       "id": "8.6",
       "title": "Prolog Expert Systems, ES vs. DSS & Modern ES",
       "tier": "B"
      }
     ],
     "cards": [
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
     "qs": 36,
     "rv": true
    },
    {
     "id": "l09",
     "n": 9,
     "title": "Natural Language Processing (Part 1)",
     "inExam": true,
     "built": true,
     "v": "f77f9995",
     "subs": [
      {
       "id": "9.1",
       "title": "Introduction to NLP & the 5 General Processing Steps",
       "tier": "A"
      },
      {
       "id": "9.2",
       "title": "Natural Language Understanding (NLU) Pipeline & POS Tagging",
       "tier": "A"
      },
      {
       "id": "9.3",
       "title": "Knowledge of Language & the 5 Types of Ambiguity",
       "tier": "A"
      },
      {
       "id": "9.4",
       "title": "CS Taxonomy, Interdisciplinary Roots, Challenges & Applications",
       "tier": "B"
      }
     ],
     "cards": [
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
     "qs": 28,
     "rv": true
    },
    {
     "id": "l10",
     "n": 10,
     "title": "Natural Language Processing (Part 2)",
     "inExam": true,
     "built": true,
     "v": "65f0a7c1",
     "subs": [
      {
       "id": "10.1",
       "title": "Syntactic Analysis, Grammars & POS Tagging",
       "tier": "A"
      },
      {
       "id": "10.2",
       "title": "Phrase Structure Rules, Derivations & End-to-End Parsing",
       "tier": "A"
      },
      {
       "id": "10.3",
       "title": "Sequential vs. Hierarchical Breaking & Constituent Labeling",
       "tier": "A"
      },
      {
       "id": "10.4",
       "title": "Resolving Structural (PP-Attachment) Ambiguity",
       "tier": "A"
      },
      {
       "id": "10.5",
       "title": "Semantics, Discourse (Anaphora), Pragmatics & Predicate Logic",
       "tier": "A"
      }
     ],
     "cards": [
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
     "qs": 35,
     "rv": true
    },
    {
     "id": "l11",
     "n": 11,
     "title": "Fuzzy Logic",
     "inExam": true,
     "built": true,
     "v": "d6de9bcf",
     "subs": [
      {
       "id": "11.1",
       "title": "Foundations of Fuzzy Logic, Linguistic Variables & Probability",
       "tier": "A"
      },
      {
       "id": "11.2",
       "title": "Crisp vs. Fuzzy Sets, Membership Functions & Fuzzy Operations",
       "tier": "A"
      },
      {
       "id": "11.3",
       "title": "Fuzzy Logic System (FLS) Architecture & Inference Pipeline",
       "tier": "A"
      },
      {
       "id": "11.4",
       "title": "Applications, Limitations & Neuro-Fuzzy Systems (ANFIS)",
       "tier": "B"
      }
     ],
     "cards": [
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
     "qs": 32,
     "rv": true
    },
    {
     "id": "l12",
     "n": 12,
     "title": "Introduction to Data Science and Machine Learning",
     "inExam": true,
     "built": true,
     "v": "a1c5856b",
     "subs": [
      {
       "id": "12.1",
       "title": "Data Science, Big Data, Analytics & Preprocessing",
       "tier": "A"
      },
      {
       "id": "12.2",
       "title": "Machine Learning Foundations & Core Terminology",
       "tier": "A"
      },
      {
       "id": "12.3",
       "title": "Learning Paradigms & Core ML Algorithms",
       "tier": "A"
      },
      {
       "id": "12.4",
       "title": "Model Evaluation, Generalization & Performance Metrics",
       "tier": "A"
      },
      {
       "id": "12.5",
       "title": "Deep Learning, Tools, Careers & Review Synthesis",
       "tier": "B"
      }
     ],
     "cards": [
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
     "qs": 35,
     "rv": true
    }
   ],
   "fr": "21d9e901"
  },
  {
   "id": "mobile",
   "code": "CS 526",
   "name": "Mobile Application Programming",
   "accent": "violet",
   "examDate": "2026-12-28",
   "examTime": "09:00",
   "examTz": "+03:00",
   "exam": {
    "format": "30 marks · mostly MCQ + fill-in-the-blank + short descriptive / code questions",
    "scope": "All lectures (L1–L15)",
    "notes": [
     "Blueprint: CLO 5 (Intents, Services and SQL) is the biggest block at 10/30 marks, then CLO 2 (application requirements) at 9; the Android stack is only 2 marks.",
     "Past finals (2018–2023) repeat heavily: the 2023 class reported that most questions came straight from older finals.",
     "Code formats are common: complete the missing line (Intent, Fragment, Toast), comment each line (Maps/Geocoder), find the error (UI update from a background thread), fix SQL syntax, and Swift 'what is the output'.",
     "High-yield: intents (implicit/explicit, extras, intent resolution), activity lifecycle diagram, fragment transactions & onAttach/onDetach, content provider MIME types (cursor.dir vs cursor.item), broadcast receivers (onReceive, sendBroadcast, static vs dynamic registration), AsyncTask steps, Geocoder & addMarker, iOS layers."
    ],
    "blueprint": [
     [
      "CLO 1: Explain the architecture of the Android software stack",
      2
     ],
     [
      "CLO 2: Estimate application requirements for mobile devices",
      9
     ],
     [
      "CLO 3: Produce effective user interfaces for mobile applications",
      5
     ],
     [
      "CLO 4: Construct simple mobile applications for a given platform",
      4
     ],
     [
      "CLO 5: Apply Intents, Services and SQL knowledge in their applications",
      10
     ]
    ],
    "simWeights": {
     "l01": 1,
     "l02": 2,
     "l03": 2,
     "l04": 3,
     "l05": 4,
     "l06": 3,
     "l07": 3,
     "l08": 3,
     "l09": 3,
     "l10": 3,
     "l13": 2,
     "l14": 3,
     "l15": 3
    },
    "lecClo": {
     "l01": [
      "CLO 1",
      "CLO 2"
     ],
     "l02": [
      "CLO 3"
     ],
     "l03": [
      "CLO 1"
     ],
     "l04": [
      "CLO 2",
      "CLO 4"
     ],
     "l05": [
      "CLO 5"
     ],
     "l06": [
      "CLO 4",
      "CLO 3"
     ],
     "l07": [
      "CLO 3"
     ],
     "l08": [
      "CLO 5",
      "CLO 2"
     ],
     "l09": [
      "CLO 5"
     ],
     "l10": [
      "CLO 5"
     ],
     "l13": [
      "CLO 2"
     ],
     "l14": [
      "CLO 2"
     ],
     "l15": [
      "CLO 4"
     ]
    }
   },
   "lectures": [
    {
     "id": "l01",
     "n": 1,
     "title": "Mobile Application Trends & Android OS",
     "inExam": true,
     "built": true,
     "v": "b7fbbe6f",
     "subs": [
      {
       "id": "1.1",
       "title": "Mobile devices: advantages, challenges & market trends",
       "tier": "C"
      },
      {
       "id": "1.2",
       "title": "Mobile apps: web apps vs native apps",
       "tier": "B"
      },
      {
       "id": "1.3",
       "title": "Android: OHA, open platform, history & SDK features",
       "tier": "B"
      },
      {
       "id": "1.4",
       "title": "Android Studio & the first app (project structure)",
       "tier": "A"
      }
     ],
     "cards": [
      "044ecca5",
      "5840dc34",
      "64434fc5",
      "8a3da6ca",
      "4161735f",
      "b8685c63",
      "1bbfd0e3",
      "90af9771",
      "87ba92b0",
      "9bab357c",
      "784d3943",
      "6a6af0df"
     ],
     "qs": 24,
     "rv": true
    },
    {
     "id": "l02",
     "n": 2,
     "title": "Building the User Interface",
     "inExam": true,
     "built": true,
     "v": "94798b5a",
     "subs": [
      {
       "id": "2.1",
       "title": "Views, ViewGroups, XML layouts & the R class",
       "tier": "A"
      },
      {
       "id": "2.2",
       "title": "LinearLayout: orientation, fill model, weight, gravity, padding",
       "tier": "A"
      },
      {
       "id": "2.3",
       "title": "RelativeLayout, TableLayout, FrameLayout & ConstraintLayout",
       "tier": "A"
      },
      {
       "id": "2.4",
       "title": "App bar & options menu (reading)",
       "tier": "C"
      }
     ],
     "cards": [
      "4743833f",
      "25475b3c",
      "9c0bf0ee",
      "6a040d1c",
      "91a69c99",
      "4e615c87",
      "09fd9c58",
      "6b7b7f28",
      "2d579fa5",
      "a8d96bfd",
      "ca2da568",
      "98271ee3"
     ],
     "qs": 28,
     "rv": true
    },
    {
     "id": "l03",
     "n": 3,
     "title": "Android Architecture Stack & Intro to UI",
     "inExam": true,
     "built": true,
     "v": "85560a60",
     "subs": [
      {
       "id": "3.1",
       "title": "Development framework: the Android SDK & project contents",
       "tier": "B"
      },
      {
       "id": "3.2",
       "title": "Software stack overview, Applications & the Application Framework managers",
       "tier": "A"
      },
      {
       "id": "3.3",
       "title": "Native libraries, Android Runtime & the Linux kernel",
       "tier": "B"
      }
     ],
     "cards": [
      "5c03d1c0",
      "401cd9f1",
      "26b6eb66",
      "bade0d47",
      "7911d385",
      "490bc160",
      "7ff61642",
      "4476da87",
      "380f5c24",
      "cdd2eeba",
      "80b98540",
      "b24db5f4"
     ],
     "qs": 28,
     "rv": true
    },
    {
     "id": "l04",
     "n": 4,
     "title": "Creating Applications and Activities",
     "inExam": true,
     "built": true,
     "v": "d697578a",
     "subs": [
      {
       "id": "4.1",
       "title": "Application components & the manifest file",
       "tier": "A"
      },
      {
       "id": "4.2",
       "title": "Externalizing resources & alternative resources (qualifiers, localization, densities)",
       "tier": "A"
      },
      {
       "id": "4.3",
       "title": "String resources, string arrays & accessing resources via R",
       "tier": "A"
      },
      {
       "id": "4.4",
       "title": "App lifecycle: process priority, termination & multitasking (readings)",
       "tier": "B"
      },
      {
       "id": "4.5",
       "title": "Activities: what they are and implementing one in four steps",
       "tier": "A"
      }
     ],
     "cards": [
      "e65e8072",
      "dc3afd82",
      "7af5a336",
      "18186816",
      "09bfb781",
      "c2f15649",
      "7df1cb5e",
      "40ba2b3a",
      "bb3869a5",
      "fb0e0828",
      "fe39d4df",
      "68363dc9",
      "884e9502",
      "1cf2a559",
      "ab28aa47",
      "5f49bf7c",
      "e1000d1a"
     ],
     "qs": 37,
     "rv": true
    },
    {
     "id": "l05",
     "n": 5,
     "title": "Intents",
     "inExam": true,
     "built": true,
     "v": "ca30b407",
     "subs": [
      {
       "id": "5.1",
       "title": "What an intent is: uses, components it starts, structure & constructors",
       "tier": "A"
      },
      {
       "id": "5.2",
       "title": "Implicit vs explicit intents & implicit intents in code",
       "tier": "A"
      },
      {
       "id": "5.3",
       "title": "Intent resolution & the App Chooser",
       "tier": "A"
      },
      {
       "id": "5.4",
       "title": "Explicit intents, sub-activities & passing data (extras, Bundle, getIntent)",
       "tier": "A"
      }
     ],
     "cards": [
      "491c33a1",
      "a0290b59",
      "c815d8bb",
      "35ce7745",
      "8e1b30a1",
      "e08e7d37",
      "f93813cc",
      "2e42e06e",
      "5c7de34e",
      "4097d7b4",
      "4f7bd1a3",
      "52c374fc",
      "f2e19cb9",
      "b6f99468",
      "34c4ec75"
     ],
     "qs": 39,
     "rv": true
    },
    {
     "id": "l06",
     "n": 6,
     "title": "Activity Lifecycle",
     "inExam": true,
     "built": true,
     "v": "5e9f7044",
     "subs": [
      {
       "id": "6.1",
       "title": "The activity stack & the four activity states",
       "tier": "A"
      },
      {
       "id": "6.2",
       "title": "Lifecycle callbacks, the three lifetimes & the lifecycle diagram",
       "tier": "A"
      },
      {
       "id": "6.3",
       "title": "Building an activity's UI: programmatic vs declarative, strings, widgets, Toast",
       "tier": "B"
      },
      {
       "id": "6.4",
       "title": "Declaring activities in the manifest: activity, intent-filter, action, category",
       "tier": "B"
      }
     ],
     "cards": [
      "7cf029b9",
      "9c8188f0",
      "dcbb20d9",
      "4830c7b1",
      "8daa95ec",
      "78e2ae42",
      "258172ca",
      "d8f5e092",
      "690c20c2",
      "e6292eb2",
      "05d41573",
      "3aa60b74",
      "9579d583",
      "ee0aa086"
     ],
     "qs": 35,
     "rv": true
    },
    {
     "id": "l07",
     "n": 7,
     "title": "Fragments",
     "inExam": true,
     "built": true,
     "v": "37de7b75",
     "subs": [
      {
       "id": "7.1",
       "title": "What a fragment is, why we need it, design philosophy & properties",
       "tier": "A"
      },
      {
       "id": "7.2",
       "title": "Creating a fragment: onCreateView, subclasses & static XML fragments",
       "tier": "A"
      },
      {
       "id": "7.3",
       "title": "Fragment lifecycle: onAttach … onDetach and fragment states",
       "tier": "A"
      },
      {
       "id": "7.4",
       "title": "Dynamic fragments: FragmentManager, FragmentTransaction & the back stack",
       "tier": "A"
      }
     ],
     "cards": [
      "de56fd23",
      "6468ccb8",
      "7d39ac7e",
      "2276734e",
      "2691de87",
      "b1d1291f",
      "ceb93cbe",
      "8f4ac1c8",
      "9ff838d2",
      "41c45091",
      "6b7a5036",
      "c2fdc00d",
      "d0c894a5",
      "bd342947",
      "4de238d9"
     ],
     "qs": 38,
     "rv": true
    },
    {
     "id": "l08",
     "n": 8,
     "title": "Database: SQLite",
     "inExam": true,
     "built": true,
     "v": "a55cadc8",
     "subs": [
      {
       "id": "8.1",
       "title": "Android data storage: files, Shared Preferences & Firebase",
       "tier": "B"
      },
      {
       "id": "8.2",
       "title": "SQLite: what it is, its features and users",
       "tier": "B"
      },
      {
       "id": "8.3",
       "title": "SQLiteDatabase: methods, opening a DB & CREATE TABLE",
       "tier": "A"
      },
      {
       "id": "8.4",
       "title": "SQL inside Java: INSERT/UPDATE/SELECT/DELETE & spot-the-error clinic",
       "tier": "A"
      },
      {
       "id": "8.5",
       "title": "Cursors & query(): reading rows back",
       "tier": "A"
      },
      {
       "id": "8.6",
       "title": "SQLiteOpenHelper & ContentValues: a full CRUD helper",
       "tier": "A"
      }
     ],
     "cards": [
      "a044c9d2",
      "61a59e06",
      "6e1e1db2",
      "ba91c543",
      "1123e28f",
      "e86c4d18",
      "b9292415",
      "d7b7cee3",
      "ba2aa69f",
      "54dff843",
      "04872851",
      "883cec5c",
      "e70c4650",
      "7ac0d210",
      "58b1754f",
      "ae21dfd6",
      "329b32a5",
      "cbda1766",
      "29503477",
      "cd0fa436",
      "00df7e53"
     ],
     "qs": 44,
     "rv": true
    },
    {
     "id": "l09",
     "n": 9,
     "title": "Content Providers",
     "inExam": true,
     "built": true,
     "v": "b085d140",
     "subs": [
      {
       "id": "9.1",
       "title": "Why content providers? Sharing data vs a private SQLite DB & standard providers",
       "tier": "A"
      },
      {
       "id": "9.2",
       "title": "Creating a provider: ContentProvider methods, manifest registration & content URIs",
       "tier": "A"
      },
      {
       "id": "9.3",
       "title": "Implementing the provider: UriMatcher, query, getType MIME types, transactions & files",
       "tier": "A"
      },
      {
       "id": "9.4",
       "title": "Using content providers: the ContentResolver & querying",
       "tier": "A"
      }
     ],
     "cards": [
      "9d5ad1c2",
      "c9714101",
      "850f680a",
      "5034e1a8",
      "4f71b7c9",
      "2507de2c",
      "1e0398a7",
      "935c4454",
      "556f5ea7",
      "08b8fd81",
      "ff43206e",
      "ddadfc12",
      "4bd7009d",
      "c716da39",
      "7d33ffa3"
     ],
     "qs": 33,
     "rv": true
    },
    {
     "id": "l10",
     "n": 10,
     "title": "Broadcast Receivers",
     "inExam": true,
     "built": true,
     "v": "e442c40a",
     "subs": [
      {
       "id": "10.1",
       "title": "Broadcasts & broadcast Intents: system vs custom",
       "tier": "A"
      },
      {
       "id": "10.2",
       "title": "What a BroadcastReceiver is: create it, onReceive() & sending",
       "tier": "A"
      },
      {
       "id": "10.3",
       "title": "Registering receivers: dynamic (code) vs static (manifest)",
       "tier": "A"
      },
      {
       "id": "10.4",
       "title": "Custom broadcasts, restricting & exported receivers",
       "tier": "A"
      },
      {
       "id": "10.5",
       "title": "Ordered, normal & local broadcasts, best practices, SMS PDU",
       "tier": "B"
      }
     ],
     "cards": [
      "80c287e9",
      "0e271508",
      "20fbdcca",
      "98ef5b51",
      "8cb16e90",
      "994bc419",
      "4ebe3672",
      "81933355",
      "b99a5a9f",
      "0bd5f6eb",
      "3fa5a559",
      "bef89ce7",
      "74ee7a81",
      "adccd8c0",
      "e11bb289",
      "00211649",
      "8f21da30",
      "729f6d76"
     ],
     "qs": 44,
     "rv": true
    },
    {
     "id": "l13",
     "n": 13,
     "title": "Maps & Location-Based Services",
     "inExam": true,
     "built": true,
     "v": "387cbdc6",
     "subs": [
      {
       "id": "13.1",
       "title": "Getting a map: Maps intent, API key, dependency & onMapReady",
       "tier": "B"
      },
      {
       "id": "13.2",
       "title": "LatLng, markers, circles & clear()",
       "tier": "A"
      },
      {
       "id": "13.3",
       "title": "Map types, zooming, My Location & permissions",
       "tier": "A"
      },
      {
       "id": "13.4",
       "title": "Geocoding, reverse geocoding & searching a location (Geocoder)",
       "tier": "A"
      }
     ],
     "cards": [
      "4c53753b",
      "35287b3f",
      "3a3e8d06",
      "8d8e53a9",
      "68c0c546",
      "bf9f1f5b",
      "42e1fc03",
      "ae5e4226",
      "5fff2025",
      "e5caffaf",
      "61d123b1",
      "c56203b0",
      "66debb68",
      "d5b1f308",
      "edb264f1",
      "fc6f5fc8",
      "8debc706"
     ],
     "qs": 38,
     "rv": true
    },
    {
     "id": "l14",
     "n": 14,
     "title": "Threads in Android",
     "inExam": true,
     "built": true,
     "v": "11620d4a",
     "subs": [
      {
       "id": "14.1",
       "title": "Responsiveness, ANR & blocking operations",
       "tier": "A"
      },
      {
       "id": "14.2",
       "title": "The main (UI) thread, the UI-thread rule & AsyncTask basics",
       "tier": "A"
      },
      {
       "id": "14.3",
       "title": "AsyncTask's 4 steps, lifecycle, code walkthrough & rules",
       "tier": "A"
      },
      {
       "id": "14.4",
       "title": "Thread rules, the Looper, CalledFromWrongThreadException & thread safety",
       "tier": "A"
      },
      {
       "id": "14.5",
       "title": "Your own threads, Handler & message passing, runOnUiThread vs post, Timer",
       "tier": "A"
      }
     ],
     "cards": [
      "c006171b",
      "5ec9b0a3",
      "5ee2ad1d",
      "5665921e",
      "dcce5354",
      "0bad404f",
      "31f5bec7",
      "e4fec892",
      "dc397855",
      "3862d734",
      "ef5a59f2",
      "50f86c78",
      "9490b058",
      "0d997615",
      "795aea4b",
      "f4db6160",
      "acf4ac2b",
      "60b18785",
      "5264ecd4",
      "f9a073bc",
      "6bb58a80"
     ],
     "qs": 47,
     "rv": true
    },
    {
     "id": "l15",
     "n": 15,
     "title": "iOS Development: Swift & Xcode",
     "inExam": true,
     "built": true,
     "v": "b39bd45e",
     "subs": [
      {
       "id": "15.1",
       "title": "Xcode, Swift, var vs let, data types & operators",
       "tier": "A"
      },
      {
       "id": "15.2",
       "title": "Statements: if/else, ternary, switch & loops",
       "tier": "A"
      },
      {
       "id": "15.3",
       "title": "Arrays & dictionaries",
       "tier": "A"
      },
      {
       "id": "15.4",
       "title": "Functions, classes & optionals",
       "tier": "A"
      }
     ],
     "cards": [
      "ec9db497",
      "f639f912",
      "e9330631",
      "a1075010",
      "ee84244e",
      "0b274c62",
      "d21fc250",
      "b0fdfeb3",
      "1fa9c578",
      "07fa3200",
      "4acad808",
      "3d82a8e0",
      "eb32a4d2"
     ],
     "qs": 35,
     "rv": true
    }
   ],
   "fr": "43799782"
  },
  {
   "id": "parallel",
   "code": "ARTI 503",
   "name": "Parallel Computing",
   "accent": "warn",
   "examDate": "2026-12-31",
   "examTime": "09:00",
   "examTz": "+03:00",
   "exam": {
    "format": "MCQ / True-False (30 marks) + Essay (10 marks) = 40 marks",
    "scope": "Lectures 1–12. Lectures 13 (CUDA) and 14 (Quantum) are not examined.",
    "notes": [
     "Lectures 13 (CUDA) and 14 (Quantum) are not examined.",
     "Emphasis on what was implemented in class: Pthreads and OpenMP code tracing (possible/probable output questions).",
     "Expected essays: how to solve a race condition, and static vs dynamic loop scheduling.",
     "Practise Amdahl's law, speedup and efficiency calculations."
    ],
    "blueprint": [
     [
      "MCQ / True-False",
      30
     ],
     [
      "Essay",
      10
     ]
    ],
    "simWeights": {
     "l01": 1,
     "l02": 2,
     "l03": 3,
     "l04": 2,
     "l05": 5,
     "l06": 6,
     "l07": 4,
     "l08": 5,
     "l09": 4,
     "l10": 5,
     "l11": 5,
     "l12": 2
    },
    "lecClo": {
     "l01": [
      "MCQ / T-F"
     ],
     "l02": [
      "MCQ / T-F",
      "Past 220"
     ],
     "l03": [
      "Calculation",
      "MCQ / T-F"
     ],
     "l04": [
      "MCQ / T-F",
      "Calculation"
     ],
     "l05": [
      "Code tracing",
      "Past 220"
     ],
     "l06": [
      "Code tracing",
      "Past 220"
     ],
     "l07": [
      "Code tracing",
      "Essay: scheduling"
     ],
     "l08": [
      "Essay: race conditions"
     ],
     "l09": [
      "Code tracing",
      "Past 220"
     ],
     "l10": [
      "Essay: static vs dynamic",
      "Code tracing"
     ],
     "l11": [
      "Calculation"
     ],
     "l12": [
      "MCQ / T-F",
      "Calculation"
     ]
    }
   },
   "lectures": [
    {
     "id": "l01",
     "n": 1,
     "title": "Why Parallel Computing?",
     "inExam": true,
     "built": true,
     "v": "39644177",
     "subs": [
      {
       "id": "1.1",
       "title": "Why parallelism? History & the single-processor boom",
       "tier": "B"
      },
      {
       "id": "1.2",
       "title": "The power wall, the multi-core shift, ILP vs TLP",
       "tier": "A"
      },
      {
       "id": "1.3",
       "title": "Parallel machines today: CPUs, GPUs, mobile, supercomputers vs clusters",
       "tier": "B"
      },
      {
       "id": "1.4",
       "title": "Course themes: scaling, communication, hardware and efficiency",
       "tier": "A"
      }
     ],
     "cards": [
      "f00dac06",
      "01b17b1d",
      "5820f8a0",
      "bd868976",
      "a0bbd3be",
      "134d2862",
      "3365907d",
      "d1d4eaa3",
      "ca8e3061",
      "c533ab92",
      "29d6e861",
      "a76a2181",
      "60bd3d80",
      "916c45f9"
     ],
     "qs": 35,
     "rv": true
    },
    {
     "id": "l02",
     "n": 2,
     "title": "Basic Architecture: Multi-Core Processors",
     "inExam": true,
     "built": true,
     "v": "d9c2a33b",
     "subs": [
      {
       "id": "2.1",
       "title": "A simple processor, the sinx program and superscalar execution",
       "tier": "B"
      },
      {
       "id": "2.2",
       "title": "Multi-core (idea #1): more, simpler cores",
       "tier": "A"
      },
      {
       "id": "2.3",
       "title": "SIMD (idea #2), conditional execution and coherent execution",
       "tier": "A"
      },
      {
       "id": "2.4",
       "title": "Accessing memory: latency, bandwidth, stalls, caches, prefetching",
       "tier": "A"
      },
      {
       "id": "2.5",
       "title": "Summary: four ways to exploit parallelism + processor examples",
       "tier": "A"
      }
     ],
     "cards": [
      "18a7745a",
      "d6cb3da7",
      "db283822",
      "4c11cb7d",
      "e69ac132",
      "f350793e",
      "bc03c91d",
      "c3bd9a76",
      "21ef4f9e",
      "f8995b55",
      "181ed189",
      "dba9b91c",
      "1f924e5b",
      "b01b9668",
      "b67cc949",
      "d343af49"
     ],
     "qs": 56,
     "rv": true
    },
    {
     "id": "l03",
     "n": 3,
     "title": "More on Introduction",
     "inExam": true,
     "built": true,
     "v": "197328a7",
     "subs": [
      {
       "id": "3.1",
       "title": "Why parallel? Heat, Moore's law & the end of the free lunch",
       "tier": "B"
      },
      {
       "id": "3.2",
       "title": "Multiprocessing fundamentals: goals & types of parallelism",
       "tier": "A"
      },
      {
       "id": "3.3",
       "title": "Many kinds of processors & the birth of the GPU",
       "tier": "B"
      },
      {
       "id": "3.4",
       "title": "Multi-core vs multiprocessor & memory architectures",
       "tier": "A"
      },
      {
       "id": "3.5",
       "title": "Measuring performance: speedup, efficiency, scalability, FLOPS",
       "tier": "A"
      }
     ],
     "cards": [
      "1fb97083",
      "0ec78407",
      "84618110",
      "e88339de",
      "b8fa2436",
      "842a66c6",
      "36c5be08",
      "f5cc6041",
      "870b1107",
      "25cdf21e",
      "7fae17c1",
      "1a0cbb36",
      "eca4145e",
      "243d0b09",
      "d922ed24",
      "d7503af0",
      "409eacb0",
      "0088d1d7"
     ],
     "qs": 38,
     "rv": true
    },
    {
     "id": "l04",
     "n": 4,
     "title": "DAGs, Coarse- and Fine-Grained Parallelism",
     "inExam": true,
     "built": true,
     "v": "d7f4a58c",
     "subs": [
      {
       "id": "4.1",
       "title": "Von Neumann bottleneck & concurrency vs parallelism",
       "tier": "A"
      },
      {
       "id": "4.2",
       "title": "Parallel computing: data-parallel vs task-parallel problems",
       "tier": "A"
      },
      {
       "id": "4.3",
       "title": "Complexity vs benchmarking: timing parallel code",
       "tier": "B"
      },
      {
       "id": "4.4",
       "title": "Serial code optimization before parallelizing",
       "tier": "B"
      },
      {
       "id": "4.5",
       "title": "Granularity: coarse vs fine & coordination in cores",
       "tier": "A"
      },
      {
       "id": "4.6",
       "title": "The DAG model & parallel merge sort",
       "tier": "A"
      }
     ],
     "cards": [
      "3366c653",
      "34521a8a",
      "20fdd0bd",
      "7019a131",
      "f34dece3",
      "79608307",
      "9e3a8176",
      "7ea275a2",
      "09229ce2",
      "0e0d888e",
      "8e6a1569",
      "8fe19872",
      "bfaca229",
      "5e913a5c",
      "4f48e517",
      "8e1a175c",
      "9434f00b",
      "beedf11b",
      "b42f64b8",
      "de77fb71"
     ],
     "qs": 52,
     "rv": true
    },
    {
     "id": "l05",
     "n": 5,
     "title": "Parallel Programming with Pthreads",
     "inExam": true,
     "built": true,
     "v": "9b2befae",
     "subs": [
      {
       "id": "5.1",
       "title": "Parallelizable code, threads & Pthreads vs OpenMP",
       "tier": "B"
      },
      {
       "id": "5.2",
       "title": "Creating threads, premature exit & sleep",
       "tier": "A"
      },
      {
       "id": "5.3",
       "title": "Waiting for threads with pthread_join",
       "tier": "A"
      },
      {
       "id": "5.4",
       "title": "Mutexes, critical sections & deadlock",
       "tier": "A"
      },
      {
       "id": "5.5",
       "title": "Passing values to threads",
       "tier": "A"
      }
     ],
     "cards": [
      "9786d9b6",
      "524f19bf",
      "aa42ed05",
      "8af17cc5",
      "40e7eb3c",
      "3380e52b",
      "3471068c",
      "7da261f9",
      "2fcc2d4c",
      "68af7d9f",
      "5d42472f",
      "1d21d3e2",
      "537b1273",
      "23ab3e83",
      "629a01dd",
      "6f38c795",
      "daaaf75e"
     ],
     "qs": 52,
     "rv": true
    },
    {
     "id": "l06",
     "n": 6,
     "title": "OpenMP (A)",
     "inExam": true,
     "built": true,
     "v": "7a2a8756",
     "subs": [
      {
       "id": "6.1",
       "title": "What OpenMP is, CPUs & why not only Pthreads",
       "tier": "B"
      },
      {
       "id": "6.2",
       "title": "First program, #pragma syntax, compiling & runtime routines",
       "tier": "A"
      },
      {
       "id": "6.3",
       "title": "Data attributes: shared, private, firstprivate, lastprivate, reduction",
       "tier": "A"
      },
      {
       "id": "6.4",
       "title": "Synchronization: atomic, barrier, critical & explicit locks",
       "tier": "A"
      },
      {
       "id": "6.5",
       "title": "Sections, if/num_threads, master & single",
       "tier": "A"
      },
      {
       "id": "6.6",
       "title": "Fork-join model, thread pool & nested parallelism",
       "tier": "A"
      }
     ],
     "cards": [
      "0f246e7d",
      "7bad7702",
      "c9ea902a",
      "8bf68a59",
      "a3221775",
      "97da9a0b",
      "3c15d24b",
      "b0c96e1b",
      "7e1ade3a",
      "afbbffa2",
      "4adac85b",
      "26d1e07e",
      "46600a4c",
      "91a6c682",
      "d728bafb",
      "cc2b2c20",
      "af892556",
      "d9b8dab4",
      "56ce0490",
      "7b2bd3f4",
      "6efe92fd",
      "a261638d",
      "ea15cd7a"
     ],
     "qs": 54,
     "rv": true
    },
    {
     "id": "l07",
     "n": 7,
     "title": "OpenMP (B): Parallel Loops, Clauses & Scheduling",
     "inExam": true,
     "built": true,
     "v": "51f985aa",
     "subs": [
      {
       "id": "7.1",
       "title": "Loop-level parallelism: parallel for, omp for & output tracing",
       "tier": "A"
      },
      {
       "id": "7.2",
       "title": "Loop clauses: private, nowait & nested parallelism",
       "tier": "A"
      },
      {
       "id": "7.3",
       "title": "schedule(): static, dynamic, guided & chunk size",
       "tier": "A"
      }
     ],
     "cards": [
      "3269d7cb",
      "c1cc76e6",
      "3c1a6902",
      "2e40cf37",
      "cbbd6a7e",
      "73e537ef",
      "d4c9b238",
      "4f99b28c",
      "3d2a1d4e",
      "0a464a19",
      "011e8972",
      "b91a56a5"
     ],
     "qs": 31,
     "rv": true
    },
    {
     "id": "l08",
     "n": 8,
     "title": "OpenMP: Race Conditions (critical, atomic, reduction)",
     "inExam": true,
     "built": true,
     "v": "a15594ec",
     "subs": [
      {
       "id": "8.1",
       "title": "Race conditions & the parallel Pi bug",
       "tier": "A"
      },
      {
       "id": "8.2",
       "title": "Fix 1 & 2: critical section vs atomic",
       "tier": "A"
      },
      {
       "id": "8.3",
       "title": "Fix 3: reduction, num_threads & choosing a fix",
       "tier": "A"
      },
      {
       "id": "8.4",
       "title": "Exercises: find, fix & benchmark the race",
       "tier": "A"
      }
     ],
     "cards": [
      "ca332760",
      "5d7d0bda",
      "d472d270",
      "73576088",
      "76275d88",
      "1c4c8a80",
      "fb36b563",
      "9523edb2",
      "5fc0989a",
      "2140b407",
      "7c2dcffa",
      "8df5f717",
      "04cb51ac"
     ],
     "qs": 29,
     "rv": true
    },
    {
     "id": "l09",
     "n": 9,
     "title": "OpenMP: Data-Sharing Rules (shared, private, firstprivate, lastprivate, default)",
     "inExam": true,
     "built": true,
     "v": "5b33e852",
     "subs": [
      {
       "id": "9.1",
       "title": "Shared variables & the implicit data-sharing rules",
       "tier": "A"
      },
      {
       "id": "9.2",
       "title": "private & shared clauses (with critical) in action",
       "tier": "A"
      },
      {
       "id": "9.3",
       "title": "firstprivate & lastprivate",
       "tier": "A"
      },
      {
       "id": "9.4",
       "title": "default(none) & const variables",
       "tier": "B"
      }
     ],
     "cards": [
      "5f81090d",
      "d000c8dd",
      "aef0ae07",
      "4c3f65cc",
      "b3ba9216",
      "487d7063",
      "e5c5763f",
      "3a63be93",
      "fdce4ae6",
      "261df735",
      "46d18f18",
      "07ba9410"
     ],
     "qs": 29,
     "rv": true
    },
    {
     "id": "l10",
     "n": 10,
     "title": "OpenMP: Loop Scheduling",
     "inExam": true,
     "built": true,
     "v": "31375968",
     "subs": [
      {
       "id": "10.1",
       "title": "Types of parallelism: bit, instruction, task & data",
       "tier": "B"
      },
      {
       "id": "10.2",
       "title": "Scheduling theory & static loop scheduling",
       "tier": "A"
      },
      {
       "id": "10.3",
       "title": "Dynamic & guided loop scheduling",
       "tier": "A"
      },
      {
       "id": "10.4",
       "title": "Static vs dynamic vs guided, chunk sizes & benchmarking",
       "tier": "A"
      }
     ],
     "cards": [
      "435d7d15",
      "d7a15ea8",
      "f82fd229",
      "019f1eed",
      "68c553f5",
      "586b0f32",
      "296d1976",
      "25a6b619",
      "44f505e3",
      "d4c9e625",
      "f9dbf240",
      "16f6662b",
      "74802555",
      "7db59497"
     ],
     "qs": 30,
     "rv": true
    },
    {
     "id": "l11",
     "n": 11,
     "title": "Amdahl's Law & Efficiency",
     "inExam": true,
     "built": true,
     "v": "2db48423",
     "subs": [
      {
       "id": "11.1",
       "title": "Amdahl's law: formula, limit & graphs",
       "tier": "A"
      },
      {
       "id": "11.2",
       "title": "Amdahl calculations, speedup & efficiency",
       "tier": "A"
      },
      {
       "id": "11.3",
       "title": "Work, span, the DAG & parallelism",
       "tier": "A"
      },
      {
       "id": "11.4",
       "title": "Performance per watt & memory bandwidth",
       "tier": "B"
      }
     ],
     "cards": [
      "05a72bed",
      "3afea504",
      "9ef8b456",
      "a626ba28",
      "61f0ceeb",
      "d75a4ce2",
      "19dff437",
      "4483135b",
      "c01caa68",
      "09df8627",
      "a46e6332",
      "7b0dfebf",
      "b4fc848d",
      "b69ce0ab",
      "b8697c62"
     ],
     "qs": 49,
     "rv": true
    },
    {
     "id": "l12",
     "n": 12,
     "title": "Matrix Multiplication in C, Java & Python",
     "inExam": true,
     "built": true,
     "v": "a18c7f5d",
     "subs": [
      {
       "id": "12.1",
       "title": "FLOPS, peak performance & the supercomputer race",
       "tier": "A"
      },
      {
       "id": "12.2",
       "title": "Matrix multiplication in Python, Java & C++: code, operation count & timings",
       "tier": "A"
      },
      {
       "id": "12.3",
       "title": "Why Python is slow & how caches work (locality, hit/miss, cache read)",
       "tier": "A"
      },
      {
       "id": "12.4",
       "title": "Write policies, cache lines & the loop-order experiment",
       "tier": "A"
      },
      {
       "id": "12.5",
       "title": "Making it faster: reordering, interleaving & speculation",
       "tier": "B"
      }
     ],
     "cards": [
      "0e64d1a3",
      "afe985f4",
      "9eb332ad",
      "3cc89d71",
      "db67ceb8",
      "d2209c15",
      "281b2716",
      "df68d86c",
      "fea32a52",
      "a87ed4a8",
      "6f2a046e",
      "309666ce",
      "d8267d82",
      "ee144f5c",
      "5675bbb5",
      "147faf41",
      "188e5685",
      "9df0f020"
     ],
     "qs": 45,
     "rv": true
    },
    {
     "id": "l13",
     "n": 13,
     "title": "GPU Programming with CUDA",
     "inExam": false,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l14",
     "n": 14,
     "title": "Quantum Computing & the Future",
     "inExam": false,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    }
   ],
   "fr": "0ceff861"
  }
 ],
 "v": "0385ffe1"
};
