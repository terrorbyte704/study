window.SH_MANIFEST={
 "built": "2026-12-18T09:54",
 "subjects": [
  {
   "id": "data-mining",
   "code": "CIS 517",
   "name": "Data Mining & Warehousing",
   "accent": "accent",
   "examDate": "2026-12-20",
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
     "v": "7c3f79ca",
     "subs": [
      {
       "id": "2.1",
       "title": "Data sets, data objects & attribute types",
       "tier": "A"
      },
      {
       "id": "2.2",
       "title": "Central tendency: mean, median, mode & skew",
       "tier": "A"
      },
      {
       "id": "2.3",
       "title": "Dispersion: variance, standard deviation & the normal curve",
       "tier": "A"
      },
      {
       "id": "2.4",
       "title": "Correlation between two numerical variables",
       "tier": "A"
      },
      {
       "id": "2.5",
       "title": "Quartiles, five-number summary & boxplots",
       "tier": "A"
      },
      {
       "id": "2.6",
       "title": "Histograms vs. bar charts & scatter plots",
       "tier": "A"
      },
      {
       "id": "2.7",
       "title": "Proximity, dissimilarity matrices & Minkowski distance",
       "tier": "A"
      },
      {
       "id": "2.8",
       "title": "Proximity for binary, nominal, ordinal & mixed attributes",
       "tier": "A"
      },
      {
       "id": "2.9",
       "title": "Cosine similarity & hidden semantics",
       "tier": "A"
      },
      {
       "id": "2.10",
       "title": "Preprocessing tasks, data quality & dirty data",
       "tier": "B"
      },
      {
       "id": "2.11",
       "title": "Missing data, noisy data & cleaning as a process",
       "tier": "A"
      },
      {
       "id": "2.12",
       "title": "Data integration & redundancy",
       "tier": "B"
      },
      {
       "id": "2.13",
       "title": "Data transformation & normalization",
       "tier": "A"
      },
      {
       "id": "2.14",
       "title": "Discretization & binning",
       "tier": "A"
      },
      {
       "id": "2.15",
       "title": "Data compression, sampling & data reduction",
       "tier": "A"
      },
      {
       "id": "2.16",
       "title": "Dimensionality reduction",
       "tier": "B"
      }
     ],
     "cards": [
      "1c77b9d4",
      "7875619a",
      "5b47c613",
      "7db105a5",
      "f9f68f91",
      "b7fa00a1",
      "04740510",
      "f8e22d35",
      "88f9a0c3",
      "80e4ed14",
      "0fb2bce4",
      "fecae381",
      "ed1faa2d",
      "0080c746",
      "2a3b2e58",
      "8bed1e1f",
      "ea1ca64e",
      "4aaeb1e8",
      "18256085",
      "00e1b502",
      "3befb72d",
      "d79abbf0",
      "6f2f2c88",
      "b54faa7b",
      "bb407ed2",
      "49a9a36a",
      "a9dfeda8",
      "ed7124a9",
      "5575fd2e",
      "1a8fb7f6",
      "cc016219",
      "c89943ad",
      "0321097e",
      "3689a0f1",
      "5a4b70bc",
      "8e7576b4",
      "1e3555a0",
      "976f9ace",
      "683812b1",
      "3e0bea69",
      "e9fa047a",
      "0812f4e6",
      "58d114f6",
      "e561f43d",
      "15da7a42",
      "5b397d07",
      "75d14608",
      "a3678ec8",
      "291955d7",
      "10b5e5a2",
      "35a82d3b",
      "5a77a03c",
      "fc3cf0f8",
      "d8a6a72c",
      "1c558750",
      "ef47caf1",
      "275b1b8b",
      "f894871e",
      "400a6c43",
      "fa210b66",
      "93e4b873"
     ],
     "qs": 0
    },
    {
     "id": "ch03",
     "n": 3,
     "title": "Data Warehousing and OLAP",
     "inExam": true,
     "built": true,
     "v": "b88e874e",
     "subs": [
      {
       "id": "3.1",
       "title": "What is a data warehouse? The four properties",
       "tier": "A"
      },
      {
       "id": "3.2",
       "title": "OLTP vs. OLAP, and why a separate warehouse",
       "tier": "A"
      },
      {
       "id": "3.3",
       "title": "Architecture: three tiers, metadata, ETL & warehouse models",
       "tier": "A"
      },
      {
       "id": "3.4",
       "title": "Data lakes: definition, layers & architecture",
       "tier": "B"
      },
      {
       "id": "3.5",
       "title": "Data lake challenges & building tasks",
       "tier": "B"
      },
      {
       "id": "3.6",
       "title": "Lakehouses, data fabric, virtualization & data mesh",
       "tier": "B"
      },
      {
       "id": "3.7",
       "title": "The data cube: facts, dimensions & the lattice of cuboids",
       "tier": "A"
      },
      {
       "id": "3.8",
       "title": "Star, snowflake & fact-constellation schemas",
       "tier": "A"
      },
      {
       "id": "3.9",
       "title": "Concept hierarchies",
       "tier": "A"
      },
      {
       "id": "3.10",
       "title": "Measures: distributive, algebraic, holistic",
       "tier": "A"
      },
      {
       "id": "3.11",
       "title": "OLAP operations: roll-up, drill-down, slice, dice, pivot",
       "tier": "A"
      },
      {
       "id": "3.12",
       "title": "Bitmap indexes",
       "tier": "A"
      },
      {
       "id": "3.13",
       "title": "Horizontal vs. vertical (column-based) storage",
       "tier": "A"
      }
     ],
     "cards": [
      "9f0e9c02",
      "fcb6e301",
      "d2f01d23",
      "500f5185",
      "6639ce11",
      "366cb1f2",
      "5daac768",
      "72a5c674",
      "5d72a3f3",
      "3d203929",
      "705c49b0",
      "272a5011",
      "38da9b96",
      "4993accf",
      "4c96a7a4",
      "86360b1e",
      "02337d03",
      "583a5245",
      "a672638f",
      "e7d61a0e",
      "f440ab61",
      "6f73f7e2",
      "9a619b1a",
      "7edba023",
      "be8040a4",
      "2104bc93",
      "1badf5cb",
      "11aa990c",
      "a4829243",
      "ef21bca1",
      "2d34f20f",
      "3e1e71f3",
      "231df02e",
      "61068618",
      "a1089540",
      "fe3b013a",
      "a310bb7c",
      "01cdec8d",
      "d8369495",
      "86d74b57",
      "024e87f2",
      "cb0a8f21",
      "1dabe068",
      "68324acf",
      "a822ef44",
      "e7632e42",
      "106d5fc6"
     ],
     "qs": 0
    },
    {
     "id": "ch04",
     "n": 4,
     "title": "Pattern Mining: Basic Concepts and Methods",
     "inExam": true,
     "built": true,
     "v": "a134b8e6",
     "subs": [
      {
       "id": "4.1",
       "title": "What patterns are & why pattern discovery matters",
       "tier": "B"
      },
      {
       "id": "4.2",
       "title": "Transactions, itemsets, support & frequent itemsets",
       "tier": "A"
      },
      {
       "id": "4.3",
       "title": "Association rules: support & confidence",
       "tier": "A"
      },
      {
       "id": "4.4",
       "title": "Too many patterns: closed & max-patterns",
       "tier": "A"
      },
      {
       "id": "4.5",
       "title": "Downward closure (Apriori) property & the scalable methods",
       "tier": "A"
      },
      {
       "id": "4.6",
       "title": "The Apriori algorithm & its worked example",
       "tier": "A"
      },
      {
       "id": "4.7",
       "title": "Apriori candidate generation: self-join & prune",
       "tier": "A"
      },
      {
       "id": "4.8",
       "title": "FP-growth idea & building the FP-tree",
       "tier": "A"
      },
      {
       "id": "4.9",
       "title": "Mining the FP-tree: conditional pattern bases & trees",
       "tier": "A"
      },
      {
       "id": "4.10",
       "title": "FP-growth in general: single prefix paths & projection",
       "tier": "B"
      },
      {
       "id": "4.11",
       "title": "Interestingness & the limits of support–confidence",
       "tier": "A"
      },
      {
       "id": "4.12",
       "title": "Lift and χ²",
       "tier": "A"
      },
      {
       "id": "4.13",
       "title": "Null transactions & null-invariance",
       "tier": "A"
      },
      {
       "id": "4.14",
       "title": "Kulczynski + Imbalance Ratio & choosing a measure",
       "tier": "B"
      }
     ],
     "cards": [
      "966d5746",
      "9c74eed5",
      "4dc7529b",
      "fb255eed",
      "df8680ef",
      "4fe40cfd",
      "9a064c53",
      "89e6ad40",
      "a48c9f00",
      "07fab498",
      "3b280ef3",
      "1cf14885",
      "bc1b9eb3",
      "e1cf7558",
      "b0e65dee",
      "209aeeb2",
      "e887bd34",
      "feb59a10",
      "ce564692",
      "570924bb",
      "f27e987e",
      "02e028f5",
      "09d2cd9c",
      "db7e2889",
      "3bc881f2",
      "69aae557",
      "e1ffee97",
      "ee35db60",
      "342997b1",
      "ed5f9cd3",
      "fbfa7b98",
      "3ff25462",
      "993dc019",
      "5d20dc67",
      "949cf619",
      "b71decee",
      "cf58200e",
      "de0b4805",
      "bcbb7939",
      "7de61b3d",
      "f3479cf5",
      "984594d6",
      "4c6fcd17",
      "446540aa",
      "51521a12",
      "c48181fa",
      "010abf52",
      "571f4e5b",
      "16931b91",
      "c69c17dc",
      "fc55e449",
      "dfd395c5",
      "7c383e4b",
      "c0e2ab03",
      "fd27c210",
      "0415ddb4"
     ],
     "qs": 0
    },
    {
     "id": "ch06",
     "n": 6,
     "title": "Classification: Basic Concepts",
     "inExam": true,
     "built": true,
     "v": "9477803b",
     "subs": [
      {
       "id": "6.1",
       "title": "Classification basics: supervised learning, prediction types & the train → test → deploy process",
       "tier": "A"
      },
      {
       "id": "6.2",
       "title": "Decision tree induction: the example tree & the basic algorithm",
       "tier": "A"
      },
      {
       "id": "6.3",
       "title": "Continuous attributes & decision-tree pros/cons",
       "tier": "A"
      },
      {
       "id": "6.4",
       "title": "Entropy, conditional entropy & information gain",
       "tier": "A"
      },
      {
       "id": "6.5",
       "title": "Worked example: choosing the root of the golf tree",
       "tier": "A"
      },
      {
       "id": "6.6",
       "title": "Worked example: growing the Sunny & Rainy branches",
       "tier": "A"
      },
      {
       "id": "6.7",
       "title": "Gain ratio",
       "tier": "A"
      },
      {
       "id": "6.8",
       "title": "Bayes' theorem: the picnic question",
       "tier": "A"
      },
      {
       "id": "6.9",
       "title": "Naive Bayes: many features & likelihood tables",
       "tier": "A"
      },
      {
       "id": "6.10",
       "title": "Naive Bayes in action: a new day, normalising, zero probabilities",
       "tier": "A"
      },
      {
       "id": "6.11",
       "title": "Lazy vs. eager learning & the k-NN algorithm",
       "tier": "A"
      },
      {
       "id": "6.12",
       "title": "Choosing k, distance-weighted k-NN, pros/cons",
       "tier": "A"
      },
      {
       "id": "6.13",
       "title": "Case-based reasoning (CBR)",
       "tier": "B"
      },
      {
       "id": "6.14",
       "title": "Linear regression & least squares",
       "tier": "A"
      },
      {
       "id": "6.15",
       "title": "Logistic regression: from score to probability to class",
       "tier": "A"
      },
      {
       "id": "6.16",
       "title": "Gradient descent, learning rate & linear vs. logistic",
       "tier": "B"
      },
      {
       "id": "6.17",
       "title": "Confusion matrix, accuracy, error rate, sensitivity & specificity",
       "tier": "A"
      },
      {
       "id": "6.18",
       "title": "Precision, recall, F1 & the full worked example",
       "tier": "A"
      },
      {
       "id": "6.19",
       "title": "Under/overfitting, holdout & cross-validation",
       "tier": "A"
      },
      {
       "id": "6.20",
       "title": "ROC curves, AUC & chapter summary",
       "tier": "A"
      },
      {
       "id": "6.21",
       "title": "Rule-based classification: coverage & accuracy (from past finals)",
       "tier": "B"
      }
     ],
     "cards": [
      "d8f727ea",
      "40a2d090",
      "2e7bf7d6",
      "dc89e350",
      "84722d22",
      "7ae69863",
      "9359fd10",
      "fc4a15eb",
      "c54da7c7",
      "c50ee772",
      "773dfe9b",
      "5b1f1131",
      "8d95236a",
      "5c4a1473",
      "505106b0",
      "dcc8f3cb",
      "76f35d80",
      "5d1ae5d0",
      "f11552e9",
      "f20b1da4",
      "e97f6398",
      "ebf5030c",
      "b125ed8d",
      "fbd01f27",
      "fe3528f3",
      "999a4c77",
      "2bb976b7",
      "82dff67f",
      "e7831503",
      "f075a469",
      "3aed3cd0",
      "88e21f90",
      "8fdf3a6b",
      "7c4bc9f8",
      "5f099a0a",
      "d6d1a5e4",
      "df324308",
      "18d7cc4e",
      "5a37b9df",
      "98b6fed7",
      "bcc6d3b6",
      "565da138",
      "f07946db",
      "8fbcd205",
      "fce50ce8",
      "e0a47a5d",
      "48067812",
      "09d28d01",
      "1c485b0b",
      "a167d289",
      "360acb31",
      "256cf9e4",
      "2609855d",
      "3a5e7b16",
      "0f760ce4",
      "74dafeab",
      "5c721db2",
      "486e1448",
      "843d4ba4",
      "017d6155",
      "5165af6b",
      "2b7a890f",
      "179bc4eb",
      "dbfaecbe",
      "a668bd1b",
      "c75a5c26",
      "d9354a0f",
      "0fab5e53",
      "755253cb",
      "576bccc9",
      "9a915c38",
      "39d81dab",
      "abedfc1e"
     ],
     "qs": 0
    },
    {
     "id": "ch08",
     "n": 8,
     "title": "Cluster Analysis: Basic Concepts and Methods",
     "inExam": true,
     "built": true,
     "v": "e0d13a0d",
     "subs": [
      {
       "id": "8.1",
       "title": "What cluster analysis is and why it is useful",
       "tier": "B"
      },
      {
       "id": "8.2",
       "title": "Considerations, requirements & challenges",
       "tier": "A"
      },
      {
       "id": "8.3",
       "title": "Clustering methodologies & types of data",
       "tier": "A"
      },
      {
       "id": "8.4",
       "title": "Partitioning methods & the SSE objective",
       "tier": "A"
      },
      {
       "id": "8.5",
       "title": "The k-means algorithm (full worked run)",
       "tier": "A"
      },
      {
       "id": "8.6",
       "title": "K-means variations & initialisation (k-means++)",
       "tier": "A"
      },
      {
       "id": "8.7",
       "title": "K-medoids (PAM) & k-modes",
       "tier": "A"
      },
      {
       "id": "8.8",
       "title": "Hierarchical clustering: AGNES vs. DIANA & dendrograms",
       "tier": "A"
      },
      {
       "id": "8.9",
       "title": "Agglomerative clustering & linkage measures",
       "tier": "A"
      },
      {
       "id": "8.10",
       "title": "Divisive clustering & weaknesses of hierarchical methods",
       "tier": "A"
      },
      {
       "id": "8.11",
       "title": "Density-based clustering & DBSCAN concepts",
       "tier": "A"
      },
      {
       "id": "8.12",
       "title": "The DBSCAN algorithm, complexity & parameter sensitivity",
       "tier": "A"
      },
      {
       "id": "8.13",
       "title": "Grid-based clustering & STING",
       "tier": "B"
      },
      {
       "id": "8.14",
       "title": "Evaluating clustering: tendency, number of clusters, quality",
       "tier": "A"
      },
      {
       "id": "8.15",
       "title": "Divisive clustering with a minimum spanning tree (from past finals)",
       "tier": "A"
      }
     ],
     "cards": [
      "3060f72c",
      "c8fdfc21",
      "b102cf99",
      "adfc1527",
      "6a5a6195",
      "f0b1c0ee",
      "b43e8987",
      "cfc47c32",
      "4f5c9792",
      "1b7d6ba4",
      "6c9e23e6",
      "c8b94daf",
      "7ac27f4a",
      "ff12ea1c",
      "2f329621",
      "645c7c45",
      "0231aed8",
      "2f418da9",
      "da9d39f0",
      "ba50cd9a",
      "d6a8e142",
      "a4c6e55c",
      "2d6da5d2",
      "1fe0b629",
      "a58f3bdb",
      "983a61bf",
      "29333dd3",
      "3b72ef64",
      "4cd47bbe",
      "7699a84f",
      "0d6efc75",
      "37257cef",
      "96cded58",
      "3f0c371d",
      "86ee40a9",
      "95cc8158",
      "85aebf74",
      "a9a5cf5c",
      "6503a189",
      "cae5053b",
      "52648565",
      "622d89eb",
      "8bbaf074",
      "b611cd47",
      "7d1601d1",
      "ed0cc2f7",
      "7c6af549",
      "64ccf8ca",
      "ddaf18d7",
      "3824ef22",
      "15152313",
      "70db5c8a",
      "4c10b33c",
      "cffe01e4",
      "113f52f5",
      "66edf164",
      "529a4fbf",
      "3daba9d7",
      "67c24a1e",
      "2de81bef",
      "96dabad4",
      "02784902"
     ],
     "qs": 0
    },
    {
     "id": "ch11",
     "n": 11,
     "title": "Outlier Detection",
     "inExam": true,
     "built": true,
     "v": "f9e6ad6d",
     "subs": [
      {
       "id": "11.1",
       "title": "Why outlier detection? (vs. clustering)",
       "tier": "B"
      },
      {
       "id": "11.2",
       "title": "What outliers are: outliers vs. noise vs. novelty",
       "tier": "A"
      },
      {
       "id": "11.3",
       "title": "Three types of outliers & global outliers",
       "tier": "A"
      },
      {
       "id": "11.4",
       "title": "Contextual (conditional) outliers",
       "tier": "A"
      },
      {
       "id": "11.5",
       "title": "Collective outliers",
       "tier": "A"
      },
      {
       "id": "11.6",
       "title": "Classifying detection methods",
       "tier": "A"
      },
      {
       "id": "11.7",
       "title": "Statistical approaches: parametric vs. nonparametric",
       "tier": "A"
      },
      {
       "id": "11.8",
       "title": "Boxplot & the 1.5 × IQR rule",
       "tier": "A"
      },
      {
       "id": "11.9",
       "title": "Histogram-based outlier score",
       "tier": "A"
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
      "727bcf75",
      "666452fb",
      "24789cc9",
      "dc31d85b",
      "ce69cebd",
      "9948d34b",
      "4749b31a",
      "e54a2ba8",
      "74e209b6",
      "18d65378",
      "9dc9f1fa",
      "99416632",
      "cc886bbf",
      "b7a6b95b"
     ],
     "qs": 47
    }
   ]
  },
  {
   "id": "ai",
   "code": "ARTI 401",
   "name": "Artificial Intelligence Principles",
   "accent": "info",
   "examDate": "2026-12-24",
   "exam": {
    "format": "35 marks (question types not announced yet)",
    "scope": "All listed topics",
    "notes": [],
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
    ]
   },
   "lectures": [
    {
     "id": "l01",
     "n": 1,
     "title": "Introduction to AI",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l02",
     "n": 2,
     "title": "Intelligent Agents",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l03",
     "n": 3,
     "title": "Problem-Solving Agents (Part 1)",
     "inExam": true,
     "built": true,
     "v": "94d73239",
     "subs": [
      {
       "id": "3.1",
       "title": "Problem-solving agents & the four-phase process",
       "tier": "A"
      },
      {
       "id": "3.2",
       "title": "Goal formulation & the five components of problem formulation",
       "tier": "A"
      },
      {
       "id": "3.3",
       "title": "State representation, state space & the five-tuple",
       "tier": "A"
      },
      {
       "id": "3.4",
       "title": "The search phase & the execution phase",
       "tier": "B"
      },
      {
       "id": "3.5",
       "title": "Example problems & formulating Romania route finding",
       "tier": "A"
      },
      {
       "id": "3.6",
       "title": "Tracing the Romania search tree (BFS, Arad → Bucharest)",
       "tier": "A"
      },
      {
       "id": "3.7",
       "title": "Tree search vs. graph search",
       "tier": "A"
      },
      {
       "id": "3.8",
       "title": "Route finding as a task environment (PEAS & properties)",
       "tier": "B"
      },
      {
       "id": "3.9",
       "title": "Toy problem: the vacuum world",
       "tier": "A"
      },
      {
       "id": "3.10",
       "title": "Toy problem: the 8-puzzle",
       "tier": "A"
      },
      {
       "id": "3.11",
       "title": "Search algorithms & their four properties",
       "tier": "A"
      },
      {
       "id": "3.12",
       "title": "Uninformed vs. informed search & the algorithm family tree",
       "tier": "A"
      }
     ],
     "cards": [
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
     "qs": 0
    },
    {
     "id": "l04",
     "n": 4,
     "title": "Problem-Solving Agents (Part 2)",
     "inExam": true,
     "built": true,
     "v": "4405f8e8",
     "subs": [
      {
       "id": "4.1",
       "title": "Search strategies: uninformed (blind) vs. informed (heuristic)",
       "tier": "A"
      },
      {
       "id": "4.2",
       "title": "Search infrastructure: nodes, the frontier and queues",
       "tier": "A"
      },
      {
       "id": "4.3",
       "title": "Breadth-first search (BFS): idea and step-by-step trace",
       "tier": "A"
      },
      {
       "id": "4.4",
       "title": "BFS properties, advantages, disadvantages and applications",
       "tier": "A"
      },
      {
       "id": "4.5",
       "title": "Uniform-cost search (UCS): idea and properties",
       "tier": "A"
      },
      {
       "id": "4.6",
       "title": "UCS step-by-step trace on a weighted tree",
       "tier": "A"
      },
      {
       "id": "4.7",
       "title": "Depth-first search (DFS): idea and step-by-step trace",
       "tier": "A"
      },
      {
       "id": "4.8",
       "title": "DFS properties, pros/cons and BFS vs. DFS",
       "tier": "A"
      },
      {
       "id": "4.9",
       "title": "Depth-limited search (DLS)",
       "tier": "A"
      },
      {
       "id": "4.10",
       "title": "Iterative deepening search (IDS) and the goal-M problem",
       "tier": "A"
      },
      {
       "id": "4.11",
       "title": "BFS vs. DFS vs. IDS and IDS pros/cons",
       "tier": "A"
      }
     ],
     "cards": [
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
     "qs": 0
    },
    {
     "id": "l05",
     "n": 5,
     "title": "Informed Search Algorithms",
     "inExam": true,
     "built": true,
     "v": "d777b55a",
     "subs": [
      {
       "id": "5.1",
       "title": "Informed search & heuristic functions",
       "tier": "B"
      },
      {
       "id": "5.2",
       "title": "Best-first search, f(n) & the Romania map",
       "tier": "A"
      },
      {
       "id": "5.3",
       "title": "Greedy best-first search & the Romania trace",
       "tier": "A"
      },
      {
       "id": "5.4",
       "title": "Properties of greedy search (why it is not optimal)",
       "tier": "A"
      },
      {
       "id": "5.5",
       "title": "Greedy exercise 1: tree S → L",
       "tier": "A"
      },
      {
       "id": "5.6",
       "title": "Greedy exercise 2: tree A → N (ties)",
       "tier": "A"
      },
      {
       "id": "5.7",
       "title": "A* search: f(n) = g(n) + h(n)",
       "tier": "A"
      },
      {
       "id": "5.8",
       "title": "Admissible heuristics",
       "tier": "A"
      },
      {
       "id": "5.9",
       "title": "A* on the Romania map: full trace",
       "tier": "A"
      },
      {
       "id": "5.10",
       "title": "Properties of A* & the comparison table",
       "tier": "A"
      }
     ],
     "cards": [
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
     "qs": 0
    },
    {
     "id": "l06",
     "n": 6,
     "title": "Knowledge Representation",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l07",
     "n": 7,
     "title": "Logical Agents",
     "inExam": true,
     "built": true,
     "v": "e9b6b84c",
     "subs": [
      {
       "id": "7.1",
       "title": "Why logical agents? Knowledge & reasoning",
       "tier": "B"
      },
      {
       "id": "7.2",
       "title": "Inside a knowledge-based agent: levels, TELL/ASK loop, components",
       "tier": "A"
      },
      {
       "id": "7.3",
       "title": "Logical vs knowledge-based agents; declarative vs procedural knowledge",
       "tier": "A"
      },
      {
       "id": "7.4",
       "title": "The Wumpus world: rules, PEAS and environment type",
       "tier": "A"
      },
      {
       "id": "7.5",
       "title": "Exploring the Wumpus world step by step",
       "tier": "A"
      },
      {
       "id": "7.6",
       "title": "Knowledge representation & what makes a logic",
       "tier": "B"
      },
      {
       "id": "7.7",
       "title": "Entailment, models, validity & satisfiability",
       "tier": "A"
      },
      {
       "id": "7.8",
       "title": "Propositional logic: propositions, syntax, semantics, truth tables",
       "tier": "A"
      },
      {
       "id": "7.9",
       "title": "Exercises: entailment by truth table, translation, equivalence laws",
       "tier": "A"
      },
      {
       "id": "7.10",
       "title": "Semantic networks",
       "tier": "A"
      },
      {
       "id": "7.11",
       "title": "Frames",
       "tier": "A"
      },
      {
       "id": "7.12",
       "title": "Production rules",
       "tier": "B"
      }
     ],
     "cards": [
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
     "qs": 0
    },
    {
     "id": "l08",
     "n": 8,
     "title": "Expert Systems",
     "inExam": true,
     "built": true,
     "v": "736355cc",
     "subs": [
      {
       "id": "8.1",
       "title": "What an expert system is: definitions, domains, data → decisions",
       "tier": "A"
      },
      {
       "id": "8.2",
       "title": "Famous expert systems",
       "tier": "B"
      },
      {
       "id": "8.3",
       "title": "When (and when not) to build an ES",
       "tier": "A"
      },
      {
       "id": "8.4",
       "title": "Why use an ES: benefits & technical advantages",
       "tier": "B"
      },
      {
       "id": "8.5",
       "title": "Human expert vs expert system & disadvantages",
       "tier": "A"
      },
      {
       "id": "8.6",
       "title": "Expert systems vs conventional programs",
       "tier": "A"
      },
      {
       "id": "8.7",
       "title": "The development team & the knowledge engineer",
       "tier": "B"
      },
      {
       "id": "8.8",
       "title": "Development phases: verify vs validate, deployment loop",
       "tier": "A"
      },
      {
       "id": "8.9",
       "title": "Architecture & components",
       "tier": "A"
      },
      {
       "id": "8.10",
       "title": "IF-THEN production rules & kinds of rules",
       "tier": "A"
      },
      {
       "id": "8.11",
       "title": "Tree-structured rules",
       "tier": "A"
      },
      {
       "id": "8.12",
       "title": "Case-based reasoning (CBR) vs rule-based",
       "tier": "A"
      },
      {
       "id": "8.13",
       "title": "Handling uncertainty: confidence modes & certainty factors",
       "tier": "A"
      },
      {
       "id": "8.14",
       "title": "The inference cycle & two directions of reasoning",
       "tier": "A"
      },
      {
       "id": "8.15",
       "title": "Forward chaining (data-driven)",
       "tier": "A"
      },
      {
       "id": "8.16",
       "title": "Backward chaining (goal-driven)",
       "tier": "A"
      },
      {
       "id": "8.17",
       "title": "Choosing a strategy, conflict resolution & meta-rules",
       "tier": "A"
      },
      {
       "id": "8.18",
       "title": "Practice exercises 1 & 2 (solved both ways)",
       "tier": "A"
      },
      {
       "id": "8.19",
       "title": "Practice exercises 3 & 4 (city trip, medical diagnosis)",
       "tier": "A"
      },
      {
       "id": "8.20",
       "title": "Expert systems in Prolog",
       "tier": "B"
      },
      {
       "id": "8.21",
       "title": "Wrap-up: ES vs DSS, strengths & limits, review answers",
       "tier": "B"
      }
     ],
     "cards": [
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
     "qs": 0
    },
    {
     "id": "l09",
     "n": 9,
     "title": "Natural Language Processing (Part 1)",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l10",
     "n": 10,
     "title": "Natural Language Processing (Part 2)",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l11",
     "n": 11,
     "title": "Fuzzy Logic",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l12",
     "n": 12,
     "title": "Introduction to Data Science and Machine Learning",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    }
   ]
  },
  {
   "id": "mobile",
   "code": "CS 526",
   "name": "Mobile Application Programming",
   "accent": "violet",
   "examDate": "2026-12-28",
   "exam": {
    "format": "",
    "scope": "",
    "notes": [
     "No exam blueprint yet. Tiers are based on slide emphasis."
    ],
    "blueprint": []
   },
   "lectures": [
    {
     "id": "l01",
     "n": 1,
     "title": "Mobile Application Trends & Android OS",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l02",
     "n": 2,
     "title": "Building the User Interface",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l03",
     "n": 3,
     "title": "Android Architecture Stack & Intro to UI",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l04",
     "n": 4,
     "title": "Creating Applications and Activities",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l05",
     "n": 5,
     "title": "Intents",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l06",
     "n": 6,
     "title": "Activity Lifecycle",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l07",
     "n": 7,
     "title": "Fragments",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l08",
     "n": 8,
     "title": "Database: SQLite",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l09",
     "n": 9,
     "title": "Content Providers",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l10",
     "n": 10,
     "title": "Broadcast Receivers",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l13",
     "n": 13,
     "title": "Maps & Location-Based Services",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l14",
     "n": 14,
     "title": "Threads in Android",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l15",
     "n": 15,
     "title": "iOS Development",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    }
   ]
  },
  {
   "id": "parallel",
   "code": "ARTI 503",
   "name": "Parallel Computing",
   "accent": "warn",
   "examDate": "2026-12-31",
   "exam": {
    "format": "MCQ / True-False (30 marks) + Essay (10 marks) = 40 marks",
    "scope": "Lectures 1–12. Lectures 13 (CUDA) and 14 (Quantum) are not examined.",
    "notes": [],
    "blueprint": [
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
   "lectures": [
    {
     "id": "l01",
     "n": 1,
     "title": "Why Parallel Computing?",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l02",
     "n": 2,
     "title": "Basic Architecture",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l03",
     "n": 3,
     "title": "More on Introduction",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l04",
     "n": 4,
     "title": "DAGs, Coarse- and Fine-Grained Parallelism",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l05",
     "n": 5,
     "title": "Parallel Programming with Pthreads",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l06",
     "n": 6,
     "title": "OpenMP (A)",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l07",
     "n": 7,
     "title": "OpenMP (B)",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l08",
     "n": 8,
     "title": "OpenMP: Race Conditions",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l09",
     "n": 9,
     "title": "OpenMP: Data Sharing",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l10",
     "n": 10,
     "title": "OpenMP: Loop Scheduling",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l11",
     "n": 11,
     "title": "Amdahl's Law & Efficiency",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
    },
    {
     "id": "l12",
     "n": 12,
     "title": "Matrix Multiplication in C, Java & Python",
     "inExam": true,
     "built": false,
     "subs": [],
     "cards": [],
     "qs": 0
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
   ]
  }
 ]
};
