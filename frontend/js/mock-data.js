/**
 * mock-data.js
 * ─────────────────────────────────────────────────────────────────────────
 * DEMONSTRATION / MOCK DATA ONLY — Frontend Testing Layer
 *
 * Clearly separated from real backend API calls so that FastAPI / Gemini
 * endpoints can be plugged in later without changing UI components.
 * ─────────────────────────────────────────────────────────────────────────
 */

const AdaptlyMockData = (() => {

  // =========================================================================
  // OPTION 1: TOPIC-BASED LEARNING & SKILL ASSESSMENT
  // =========================================================================
  const TOPICS = {
    "Java": {
      id: "java",
      name: "Java",
      tagline: "Object-oriented programming, collections, and JVM fundamentals",
      icon: "fa-brands fa-java",
      concepts: [
        {
          id: "java-oop",
          title: "Classes, Objects & Encapsulation",
          prereq: "None (Foundation)",
          summary: "Understand how blueprints (classes) create objects and how private fields with getters/setters protect state.",
          points: [
            "A class defines state (fields) and behavior (methods).",
            "Use private fields and public methods to enforce encapsulation.",
            "Constructors initialize new object instances."
          ],
          snippet: "public class Student {\n  private String name;\n  public Student(String name) { this.name = name; }\n  public String getName() { return name; }\n}"
        },
        {
          id: "java-inheritance",
          title: "Inheritance & Polymorphism",
          prereq: "Classes, Objects & Encapsulation",
          summary: "Reuse code with extends and override behavior dynamically at runtime.",
          points: [
            "extends creates an IS-A relationship between subclass and superclass.",
            "@Override enables runtime polymorphism via dynamic method dispatch.",
            "Interfaces define contracts that multiple classes can implement."
          ],
          snippet: "interface Scorable { int score(); }\nclass Quiz implements Scorable {\n  public int score() { return 90; }\n}"
        },
        {
          id: "java-collections",
          title: "Collections Framework (List, Set, Map)",
          prereq: "Inheritance & Polymorphism",
          summary: "Choose the right data container for ordering, uniqueness, or key-value lookup.",
          points: [
            "ArrayList provides O(1) indexed access and dynamic resizing.",
            "HashSet stores unique elements with O(1) average lookup.",
            "HashMap maps unique keys to values for fast retrieval."
          ],
          snippet: "Map<String, Integer> progress = new HashMap<>();\nprogress.put(\"Java\", 80);"
        },
        {
          id: "java-exceptions",
          title: "Exception Handling & Try-With-Resources",
          prereq: "Collections Framework",
          summary: "Handle runtime failures gracefully without crashing the application.",
          points: [
            "Checked exceptions must be declared or caught; unchecked extend RuntimeException.",
            "try-with-resources automatically closes AutoCloseable resources.",
            "Catch specific exceptions before general Exception."
          ],
          snippet: "try (BufferedReader br = new BufferedReader(reader)) {\n  return br.readLine();\n} catch (IOException e) {\n  System.err.println(e.getMessage());\n}"
        }
      ],
      initialQuestions: [
        {
          id: "jq1",
          concept: "Classes, Objects & Encapsulation",
          question: "Which access modifier restricts a field so it is only accessible within the same class?",
          options: ["public", "protected", "private", "default"],
          correctAnswer: 2,
          explanation: "private restricts visibility strictly to the declaring class, supporting encapsulation."
        },
        {
          id: "jq2",
          concept: "Inheritance & Polymorphism",
          question: "Which keyword is used in Java when a class inherits from a superclass?",
          options: ["implements", "extends", "inherits", "super"],
          correctAnswer: 1,
          explanation: "Classes use extends to inherit from another class, and implements for interfaces."
        },
        {
          id: "jq3",
          concept: "Collections Framework (List, Set, Map)",
          question: "Which Java collection guarantees no duplicate elements and fast average lookup?",
          options: ["ArrayList", "LinkedList", "HashSet", "Vector"],
          correctAnswer: 2,
          explanation: "HashSet enforces uniqueness and provides O(1) average-time contains/add operations."
        },
        {
          id: "jq4",
          concept: "Exception Handling & Try-With-Resources",
          question: "What is the main advantage of try-with-resources in Java?",
          options: [
            "It skips all runtime exceptions",
            "It automatically closes resources that implement AutoCloseable",
            "It compiles code faster",
            "It converts checked exceptions to unchecked"
          ],
          correctAnswer: 1,
          explanation: "try-with-resources guarantees each declared AutoCloseable resource is closed at the end of the block."
        }
      ],
      practiceQuestions: [
        {
          id: "jp1",
          concept: "Collections Framework (List, Set, Map)",
          question: "Which collection stores key-value pairs in Java?",
          options: ["HashMap", "ArrayList", "HashSet", "Queue"],
          correctAnswer: 0,
          explanation: "HashMap implements the Map interface to store unique keys mapped to values."
        },
        {
          id: "jp2",
          concept: "Inheritance & Polymorphism",
          question: "What annotation indicates that a subclass method replaces a superclass method?",
          options: ["@Overload", "@Override", "@Virtual", "@Super"],
          correctAnswer: 1,
          explanation: "@Override asks the compiler to verify that the method signature matches a superclass/interface method."
        },
        {
          id: "jp3",
          concept: "Exception Handling & Try-With-Resources",
          question: "Which block always executes whether an exception is thrown or not (unless JVM exits)?",
          options: ["catch", "throw", "finally", "else"],
          correctAnswer: 2,
          explanation: "The finally block runs after try/catch regardless of whether an exception occurred."
        }
      ],
      reassessmentQuestions: [
        {
          id: "jr1",
          concept: "Classes, Objects & Encapsulation",
          question: "Why are getters and setters preferred over public fields?",
          options: [
            "They allow validation and control over how fields are read or modified",
            "They make classes run without constructors",
            "They remove the need for data types",
            "They prevent inheritance"
          ],
          correctAnswer: 0,
          explanation: "Getters and setters preserve encapsulation by letting you validate or compute values safely."
        },
        {
          id: "jr2",
          concept: "Collections Framework (List, Set, Map)",
          question: "If you need an ordered list that allows duplicates and fast random index access, which is best?",
          options: ["HashSet", "ArrayList", "TreeMap", "HashMap"],
          correctAnswer: 1,
          explanation: "ArrayList maintains insertion order, allows duplicates, and supports O(1) index access."
        },
        {
          id: "jr3",
          concept: "Exception Handling & Try-With-Resources",
          question: "Which class is the parent of checked exceptions (excluding RuntimeException)?",
          options: ["Error", "Exception", "Throwable", "RuntimeException"],
          correctAnswer: 1,
          explanation: "Subclasses of Exception that do not extend RuntimeException are checked exceptions."
        }
      ]
    },

    "Python": {
      id: "python",
      name: "Python",
      tagline: "Clean syntax, data structures, functions, and Pythonic idioms",
      icon: "fa-brands fa-python",
      concepts: [
        {
          id: "py-types",
          title: "Lists, Tuples, Sets & Dictionaries",
          prereq: "None (Foundation)",
          summary: "Master Python's built-in containers and mutability rules.",
          points: [
            "Lists are mutable sequences; tuples are immutable sequences.",
            "Dictionaries map hashable keys to values in insertion order.",
            "Sets store unique elements and support union/intersection."
          ],
          snippet: "scores = {'alice': 92, 'bob': 85}\nunique_tags = {'python', 'ai'}"
        },
        {
          id: "py-comp",
          title: "List & Dict Comprehensions",
          prereq: "Lists, Tuples, Sets & Dictionaries",
          summary: "Write concise, readable transformations and filters in a single expression.",
          points: [
            "[x * 2 for x in nums if x > 0] filters and transforms in one pass.",
            "Generator expressions (x for x in nums) save memory for large data.",
            "Avoid overly nested comprehensions to keep code readable."
          ],
          snippet: "passed = [s for s in students if s['score'] >= 60]"
        },
        {
          id: "py-funcs",
          title: "Functions, *args, **kwargs & Decorators",
          prereq: "List & Dict Comprehensions",
          summary: "Design flexible reusable functions and wrap behavior with decorators.",
          points: [
            "*args collects positional arguments as a tuple; **kwargs collects keyword arguments as a dict.",
            "Functions are first-class objects in Python.",
            "Decorators wrap a function to extend behavior without modifying its source."
          ],
          snippet: "def greet(*names, prefix='Hello'):\n  return [f'{prefix}, {n}' for n in names]"
        },
        {
          id: "py-oop",
          title: "Modules, Exceptions & Context Managers",
          prereq: "Functions & Decorators",
          summary: "Structure projects cleanly and manage files safely with the with statement.",
          points: [
            "with open(...) as f ensures files are closed even if errors occur.",
            "Use try/except/else/finally for explicit error handling.",
            "Organize reusable code into modules and packages."
          ],
          snippet: "with open('notes.txt', 'r', encoding='utf-8') as f:\n  content = f.read()"
        }
      ],
      initialQuestions: [
        {
          id: "pq1",
          concept: "Lists, Tuples, Sets & Dictionaries",
          question: "Which Python built-in collection is immutable?",
          options: ["list", "dict", "set", "tuple"],
          correctAnswer: 3,
          explanation: "Tuples cannot be modified in place after creation, making them immutable."
        },
        {
          id: "pq2",
          concept: "List & Dict Comprehensions",
          question: "What does [x**2 for x in range(3)] evaluate to?",
          options: ["[1, 4, 9]", "[0, 1, 4]", "[0, 1, 2]", "(0, 1, 4)"],
          correctAnswer: 1,
          explanation: "range(3) yields 0, 1, 2, so their squares in a list are [0, 1, 4]."
        },
        {
          id: "pq3",
          concept: "Functions, *args, **kwargs & Decorators",
          question: "What type does **kwargs receive inside a Python function?",
          options: ["list", "tuple", "dict", "set"],
          correctAnswer: 2,
          explanation: "**kwargs packs extra keyword arguments into a dictionary."
        },
        {
          id: "pq4",
          concept: "Modules, Exceptions & Context Managers",
          question: "Why is `with open('file.txt') as f:` recommended over manual `open()` and `close()`?",
          options: [
            "It encrypts the file automatically",
            "It guarantees the file is closed even if an exception occurs",
            "It makes the file read-only",
            "It loads files without disk I/O"
          ],
          correctAnswer: 1,
          explanation: "Context managers automatically invoke __exit__ to close resources safely."
        }
      ],
      practiceQuestions: [
        {
          id: "pp1",
          concept: "Lists, Tuples, Sets & Dictionaries",
          question: "How do you safely access a dictionary key without raising KeyError if missing?",
          options: ["d[key]", "d.get(key)", "d.fetch(key)", "d.find(key)"],
          correctAnswer: 1,
          explanation: "d.get(key) returns None (or a specified default) when key is absent."
        },
        {
          id: "pp2",
          concept: "List & Dict Comprehensions",
          question: "Which syntax creates a generator expression instead of a list?",
          options: ["[x for x in items]", "{x for x in items}", "(x for x in items)", "<x for x in items>"],
          correctAnswer: 2,
          explanation: "Parentheses (x for x in items) create a lazy generator expression."
        },
        {
          id: "pp3",
          concept: "Functions, *args, **kwargs & Decorators",
          question: "Which symbol is placed above a function definition to apply a decorator?",
          options: ["#", "@", "$", "&"],
          correctAnswer: 1,
          explanation: "@decorator_name applies the decorator to the function below it."
        }
      ],
      reassessmentQuestions: [
        {
          id: "pr1",
          concept: "Lists, Tuples, Sets & Dictionaries",
          question: "What happens if you try to use a Python list as a dictionary key?",
          options: [
            "It works normally",
            "It raises a TypeError because lists are unhashable",
            "It converts the list to a string",
            "It clears the dictionary"
          ],
          correctAnswer: 1,
          explanation: "Dictionary keys must be hashable; mutable lists are unhashable and raise TypeError."
        },
        {
          id: "pr2",
          concept: "List & Dict Comprehensions",
          question: "What does {k: len(k) for k in ['ai', 'ml']} produce?",
          options: ["['ai', 'ml']", "{'ai': 2, 'ml': 2}", "{2, 2}", "('ai', 2)"],
          correctAnswer: 1,
          explanation: "Dictionary comprehensions build key-value mappings."
        },
        {
          id: "pr3",
          concept: "Modules, Exceptions & Context Managers",
          question: "In try/except/else, when does the `else` block execute?",
          options: [
            "Always",
            "Only when an exception occurred",
            "Only when no exception occurred in try",
            "Only when finally fails"
          ],
          correctAnswer: 2,
          explanation: "The else block runs only if the try block completed without raising an exception."
        }
      ]
    },

    "Data Structures": {
      id: "dsa",
      name: "Data Structures",
      tagline: "Arrays, linked lists, stacks, queues, trees, and complexity analysis",
      icon: "fa-solid fa-diagram-project",
      concepts: [
        {
          id: "dsa-arrays",
          title: "Arrays & Time Complexity (Big-O)",
          prereq: "None (Foundation)",
          summary: "Analyze time/space tradeoffs and contiguous memory indexing.",
          points: [
            "Random access by index in an array is O(1).",
            "Inserting or deleting in the middle requires shifting elements: O(n).",
            "Two-pointer and sliding-window techniques optimize many array problems."
          ],
          snippet: "// Binary search on sorted array: O(log n)\nwhile (left <= right) { mid = (left + right) / 2; }"
        },
        {
          id: "dsa-stack-queue",
          title: "Stacks & Queues",
          prereq: "Arrays & Time Complexity",
          summary: "Use LIFO and FIFO ordering for parsing, undo history, and BFS.",
          points: [
            "Stack (LIFO): push and pop happen at the top in O(1).",
            "Queue (FIFO): enqueue at rear, dequeue at front in O(1).",
            "Stacks power function call frames and balanced-parentheses checks."
          ],
          snippet: "stack.push('('); // LIFO\nqueue.enqueue(node); // FIFO for BFS"
        },
        {
          id: "dsa-trees",
          title: "Binary Trees & Traversals",
          prereq: "Stacks & Queues",
          summary: "Traverse hierarchical structures with Inorder, Preorder, Postorder, and Level-order.",
          points: [
            "Inorder traversal of a BST visits nodes in sorted ascending order.",
            "DFS uses recursion/stack; BFS uses a queue.",
            "Balanced BSTs keep search, insert, and delete at O(log n)."
          ],
          snippet: "void inorder(Node root) {\n  if (root == null) return;\n  inorder(root.left); visit(root); inorder(root.right);\n}"
        },
        {
          id: "dsa-hash",
          title: "Hash Tables & Graphs",
          prereq: "Binary Trees & Traversals",
          summary: "Achieve fast O(1) average lookups and model connected networks.",
          points: [
            "Hash collisions are handled via chaining or open addressing.",
            "Graphs represent vertices and edges via adjacency lists or matrices.",
            "BFS finds shortest paths in unweighted graphs."
          ],
          snippet: "adj[u].push(v); // Adjacency list representation"
        }
      ],
      initialQuestions: [
        {
          id: "dq1",
          concept: "Arrays & Time Complexity (Big-O)",
          question: "What is the time complexity of binary search on a sorted array of n elements?",
          options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
          correctAnswer: 1,
          explanation: "Binary search halves the search space each step, giving O(log n)."
        },
        {
          id: "dq2",
          concept: "Stacks & Queues",
          question: "Which data structure follows Last-In, First-Out (LIFO) order?",
          options: ["Queue", "Stack", "Hash Table", "Min-Heap"],
          correctAnswer: 1,
          explanation: "A Stack removes the most recently added item first (LIFO)."
        },
        {
          id: "dq3",
          concept: "Binary Trees & Traversals",
          question: "Which traversal of a Binary Search Tree produces values in sorted order?",
          options: ["Preorder", "Inorder", "Postorder", "Level-order"],
          correctAnswer: 1,
          explanation: "Inorder (Left -> Root -> Right) visits BST keys in ascending order."
        },
        {
          id: "dq4",
          concept: "Hash Tables & Graphs",
          question: "Which algorithm uses a Queue to find the shortest path in an unweighted graph?",
          options: ["Depth-First Search", "Breadth-First Search", "Quick Sort", "Binary Search"],
          correctAnswer: 1,
          explanation: "BFS explores level by level using a Queue, guaranteeing shortest path in unweighted graphs."
        }
      ],
      practiceQuestions: [
        {
          id: "dp1",
          concept: "Stacks & Queues",
          question: "Which structure is best suited for implementing a print job spooler?",
          options: ["Stack", "Queue", "Binary Tree", "Set"],
          correctAnswer: 1,
          explanation: "A Queue processes jobs in First-In, First-Out order."
        },
        {
          id: "dp2",
          concept: "Arrays & Time Complexity (Big-O)",
          question: "What is the time complexity of accessing arr[5] in a standard array?",
          options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
          correctAnswer: 0,
          explanation: "Arrays compute memory addresses directly from index in O(1) constant time."
        },
        {
          id: "dp3",
          concept: "Hash Tables & Graphs",
          question: "What is the average-case lookup time in a well-sized hash table?",
          options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
          correctAnswer: 0,
          explanation: "With a good hash function and load factor, lookups take O(1) average time."
        }
      ],
      reassessmentQuestions: [
        {
          id: "dr1",
          concept: "Arrays & Time Complexity (Big-O)",
          question: "Inserting at the beginning of an array of size n takes:",
          options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
          correctAnswer: 2,
          explanation: "All n existing elements must shift right by one position: O(n)."
        },
        {
          id: "dr2",
          concept: "Binary Trees & Traversals",
          question: "In a binary tree, a node with no children is called a:",
          options: ["Root", "Leaf", "Ancestor", "Edge"],
          correctAnswer: 1,
          explanation: "Nodes without left or right children are leaf nodes."
        },
        {
          id: "dr3",
          concept: "Hash Tables & Graphs",
          question: "Which graph representation is more space-efficient for sparse graphs?",
          options: ["Adjacency Matrix", "Adjacency List", "Truth Table", "Heap Array"],
          correctAnswer: 1,
          explanation: "Adjacency lists store only existing edges: O(V + E) instead of O(V^2)."
        }
      ]
    },

    "Machine Learning": {
      id: "ml",
      name: "Machine Learning",
      tagline: "Supervised & unsupervised learning, evaluation metrics, and generalization",
      icon: "fa-solid fa-brain",
      concepts: [
        {
          id: "ml-supervised",
          title: "Supervised vs Unsupervised Learning",
          prereq: "None (Foundation)",
          summary: "Distinguish labeled prediction tasks from pattern discovery in unlabeled data.",
          points: [
            "Classification predicts discrete labels; Regression predicts continuous values.",
            "Clustering (e.g., K-Means) groups unlabeled data by similarity.",
            "Always split data into train, validation, and test sets."
          ],
          snippet: "X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)"
        },
        {
          id: "ml-overfitting",
          title: "Bias-Variance Tradeoff & Overfitting",
          prereq: "Supervised vs Unsupervised Learning",
          summary: "Recognize when a model memorizes noise instead of learning general patterns.",
          points: [
            "Overfitting: high training accuracy, poor test accuracy (high variance).",
            "Underfitting: poor performance on both train and test sets (high bias).",
            "Regularization (L1/L2), more data, and cross-validation reduce overfitting."
          ],
          snippet: "scores = cross_val_score(model, X_train, y_train, cv=5)"
        },
        {
          id: "ml-metrics",
          title: "Classification & Regression Metrics",
          prereq: "Bias-Variance Tradeoff",
          summary: "Select precision, recall, F1, RMSE, or R² based on problem goals.",
          points: [
            "Accuracy can be misleading on imbalanced datasets.",
            "Precision measures positive prediction exactness; Recall measures coverage of actual positives.",
            "RMSE penalizes larger regression errors more strongly than MAE."
          ],
          snippet: "f1 = 2 * (precision * recall) / (precision + recall)"
        }
      ],
      initialQuestions: [
        {
          id: "mq1",
          concept: "Supervised vs Unsupervised Learning",
          question: "Predicting house prices from historical features and known sale prices is an example of:",
          options: ["Clustering", "Regression (Supervised)", "Dimensionality Reduction", "Reinforcement Learning"],
          correctAnswer: 1,
          explanation: "Sale prices are continuous labeled targets, making this supervised regression."
        },
        {
          id: "mq2",
          concept: "Bias-Variance Tradeoff & Overfitting",
          question: "A model achieves 99% training accuracy but 58% test accuracy. This indicates:",
          options: ["Underfitting", "Overfitting", "Data normalization", "Zero variance"],
          correctAnswer: 1,
          explanation: "A large gap between training and test accuracy is the classic sign of overfitting."
        },
        {
          id: "mq3",
          concept: "Classification & Regression Metrics",
          question: "Why is accuracy alone unreliable when 98% of samples belong to one class?",
          options: [
            "Predicting the majority class always gives 98% accuracy while missing the minority class",
            "Accuracy only works for regression",
            "Precision is always 100%",
            "Test sets cannot be evaluated"
          ],
          correctAnswer: 0,
          explanation: "With class imbalance, Precision, Recall, and F1 give a much clearer picture."
        }
      ],
      practiceQuestions: [
        {
          id: "mp1",
          concept: "Supervised vs Unsupervised Learning",
          question: "K-Means is primarily used for which type of task?",
          options: ["Classification", "Clustering", "Regression", "Tokenization"],
          correctAnswer: 1,
          explanation: "K-Means partitions unlabeled observations into k clusters."
        },
        {
          id: "mp2",
          concept: "Bias-Variance Tradeoff & Overfitting",
          question: "Which technique helps detect overfitting reliably across multiple data splits?",
          options: ["k-Fold Cross-Validation", "Removing the test set", "Increasing polynomial degree indefinitely", "Using training loss only"],
          correctAnswer: 0,
          explanation: "k-Fold Cross-Validation evaluates generalization across k rotated validation folds."
        }
      ],
      reassessmentQuestions: [
        {
          id: "mr1",
          concept: "Classification & Regression Metrics",
          question: "In medical screening where missing a positive case is costly, which metric should be prioritized?",
          options: ["Recall", "Training time", "MAE", "Silhouette score"],
          correctAnswer: 0,
          explanation: "High Recall minimizes false negatives so positive cases are not missed."
        },
        {
          id: "mr2",
          concept: "Bias-Variance Tradeoff & Overfitting",
          question: "Which method helps prevent overfitting by penalizing large model weights?",
          options: ["Regularization (L1/L2)", "Duplicating training rows", "Evaluating on training data", "Removing validation"],
          correctAnswer: 0,
          explanation: "Regularization adds a penalty on coefficient magnitudes to keep models simpler."
        }
      ]
    },

    "Web Development": {
      id: "web",
      name: "Web Development",
      tagline: "Semantic HTML, responsive CSS, modern JavaScript, and Web APIs",
      icon: "fa-solid fa-globe",
      concepts: [
        {
          id: "web-html",
          title: "Semantic HTML & Accessibility",
          prereq: "None (Foundation)",
          summary: "Structure pages with meaningful landmarks, headings, and ARIA attributes.",
          points: [
            "Use <header>, <nav>, <main>, <section>, and <footer> for clear document structure.",
            "Always pair form inputs with <label> elements.",
            "Keyboard navigation and contrast ensure accessibility for all users."
          ],
          snippet: "<main aria-labelledby=\"pageTitle\">\n  <h1 id=\"pageTitle\">Dashboard</h1>\n</main>"
        },
        {
          id: "web-css",
          title: "Flexbox, Grid & Responsive Design",
          prereq: "Semantic HTML",
          summary: "Build layouts that adapt cleanly across desktop, tablet, and mobile viewports.",
          points: [
            "Flexbox excels at 1-dimensional alignment (rows or columns).",
            "CSS Grid handles 2-dimensional page and card layouts effortlessly.",
            "Media queries and clamp() provide fluid responsive scaling."
          ],
          snippet: ".grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }"
        },
        {
          id: "web-js",
          title: "DOM Manipulation, Events & Async Fetch",
          prereq: "Flexbox & Grid",
          summary: "Update UI state dynamically and communicate with APIs cleanly.",
          points: [
            "Event delegation handles clicks on dynamically rendered lists efficiently.",
            "async/await with try/catch simplifies Fetch API calls.",
            "localStorage and sessionStorage persist client state."
          ],
          snippet: "const res = await fetch('/api/topics');\nconst data = await res.json();"
        }
      ],
      initialQuestions: [
        {
          id: "wq1",
          concept: "Semantic HTML & Accessibility",
          question: "Which HTML element should wrap the primary unique content of a page?",
          options: ["<div id='top'>", "<main>", "<span>", "<bold>"],
          correctAnswer: 1,
          explanation: "<main> identifies the primary content landmark for browsers and screen readers."
        },
        {
          id: "wq2",
          concept: "Flexbox, Grid & Responsive Design",
          question: "Which CSS property controls space between Grid or Flex items without adding outer margins?",
          options: ["padding", "gap", "float", "z-index"],
          correctAnswer: 1,
          explanation: "gap sets consistent spacing between rows and columns in Flex and Grid containers."
        },
        {
          id: "wq3",
          concept: "DOM Manipulation, Events & Async Fetch",
          question: "Which method attaches an event handler to a DOM element without overwriting existing listeners?",
          options: ["element.addEventListener()", "element.onclick =", "element.attach()", "element.listen()"],
          correctAnswer: 0,
          explanation: "addEventListener supports multiple listeners and clean event options."
        }
      ],
      practiceQuestions: [
        {
          id: "wp1",
          concept: "Flexbox, Grid & Responsive Design",
          question: "In Flexbox, which property aligns items along the cross axis?",
          options: ["justify-content", "align-items", "flex-direction", "order"],
          correctAnswer: 1,
          explanation: "justify-content aligns along the main axis; align-items aligns along the cross axis."
        },
        {
          id: "wp2",
          concept: "DOM Manipulation, Events & Async Fetch",
          question: "What does `JSON.stringify(obj)` do?",
          options: [
            "Parses a JSON string into an object",
            "Converts a JavaScript value into a JSON string",
            "Deletes keys from localStorage",
            "Sends an HTTP POST request"
          ],
          correctAnswer: 1,
          explanation: "JSON.stringify serializes objects into strings for storage or network transport."
        }
      ],
      reassessmentQuestions: [
        {
          id: "wr1",
          concept: "Semantic HTML & Accessibility",
          question: "How do you associate a <label> with an <input id='email'>?",
          options: ["for='email'", "name='email'", "class='email'", "target='email'"],
          correctAnswer: 0,
          explanation: "Matching label's `for` attribute with the input's `id` links them accessibly."
        },
        {
          id: "wr2",
          concept: "DOM Manipulation, Events & Async Fetch",
          question: "Which Web Storage object persists data even after the browser tab is closed?",
          options: ["sessionStorage", "localStorage", "window.name", "history.state"],
          correctAnswer: 1,
          explanation: "localStorage persists across browser restarts; sessionStorage clears when the tab closes."
        }
      ]
    }
  };

  /**
   * Return topic config for a known topic or synthesize a clean mock topic
   * when a learner types a custom topic name.
   */
  function getTopicData(topicName) {
    const clean = (topicName || "").trim();
    const matchKey = Object.keys(TOPICS).find(
      k => k.toLowerCase() === clean.toLowerCase()
    );
    if (matchKey) return TOPICS[matchKey];

    const display = clean || "General Programming";
    return {
      id: display.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      name: display,
      tagline: `Core principles, applied patterns, and problem solving in ${display}`,
      icon: "fa-solid fa-book-open",
      isCustomMock: true,
      concepts: [
        {
          id: "custom-foundations",
          title: `${display}: Core Foundations`,
          prereq: "None (Foundation)",
          summary: `Build a solid mental model of terminology and fundamental building blocks in ${display}.`,
          points: [
            `Understand core definitions and primary use cases of ${display}.`,
            "Connect foundational concepts to practical problem-solving.",
            "Identify common beginner pitfalls early."
          ],
          snippet: `// Demonstration concept note for ${display}\n// Focus on clarity before complexity.`
        },
        {
          id: "custom-applied",
          title: `${display}: Applied Patterns`,
          prereq: `${display}: Core Foundations`,
          summary: `Apply ${display} concepts to realistic scenarios and structured exercises.`,
          points: [
            "Break complex tasks into smaller verifiable steps.",
            "Evaluate tradeoffs between simplicity and scalability.",
            "Test edge cases systematically."
          ],
          snippet: `// Practice applying ${display} step-by-step`
        },
        {
          id: "custom-mastery",
          title: `${display}: Debugging & Optimization`,
          prereq: `${display}: Applied Patterns`,
          summary: `Diagnose mistakes and refine your understanding of ${display}.`,
          points: [
            "Verify assumptions with targeted checks.",
            "Review weak areas through focused reassessment."
          ],
          snippet: `// Verify and refine ${display} proficiency`
        }
      ],
      initialQuestions: [
        {
          id: "cq1",
          concept: `${display}: Core Foundations`,
          question: `(Demo Question) When starting with ${display}, what is the most effective first step?`,
          options: [
            "Memorize advanced edge cases before basics",
            "Understand core building blocks and how concepts connect",
            "Skip practice exercises completely",
            "Avoid reviewing mistakes"
          ],
          correctAnswer: 1,
          explanation: "Mastering foundational building blocks makes intermediate and advanced topics much easier."
        },
        {
          id: "cq2",
          concept: `${display}: Applied Patterns`,
          question: `(Demo Question) What helps confirm true understanding when applying ${display}?`,
          options: [
            "Solving varied problems and explaining why an approach works",
            "Reading a title once",
            "Guessing without checking feedback",
            "Ignoring prerequisites"
          ],
          correctAnswer: 0,
          explanation: "Active problem-solving and reasoning confirm applied understanding."
        },
        {
          id: "cq3",
          concept: `${display}: Debugging & Optimization`,
          question: `(Demo Question) If an assessment reveals a weak concept in ${display}, what should you do next?`,
          options: [
            "Review that concept and its prerequisites, then reassess",
            "Delete all progress",
            "Skip directly to unrelated topics",
            "Stop practicing"
          ],
          correctAnswer: 0,
          explanation: "Targeted review followed by reassessment closes competency gaps efficiently."
        }
      ],
      practiceQuestions: [
        {
          id: "cp1",
          concept: `${display}: Applied Patterns`,
          question: `(Demo Practice) Breaking a ${display} problem into smaller parts primarily helps with:`,
          options: [
            "Reducing complexity and isolating errors",
            "Increasing confusion",
            "Skipping validation",
            "Avoiding documentation"
          ],
          correctAnswer: 0,
          explanation: "Decomposition makes complex problems easier to reason about and test."
        },
        {
          id: "cp2",
          concept: `${display}: Debugging & Optimization`,
          question: `(Demo Practice) Why is immediate feedback useful during ${display} practice?`,
          options: [
            "It corrects misconceptions before they become habits",
            "It hides incorrect answers",
            "It replaces learning altogether",
            "It disables progress tracking"
          ],
          correctAnswer: 0,
          explanation: "Immediate feedback reinforces accurate mental models right away."
        }
      ],
      reassessmentQuestions: [
        {
          id: "cr1",
          concept: `${display}: Core Foundations`,
          question: `(Demo Reassessment) Strong foundations in ${display} support:`,
          options: [
            "Faster mastery of dependent topics",
            "Slower problem solving",
            "More guesswork",
            "Fewer connections"
          ],
          correctAnswer: 0,
          explanation: "Prerequisite mastery accelerates learning across connected topics."
        },
        {
          id: "cr2",
          concept: `${display}: Debugging & Optimization`,
          question: `(Demo Reassessment) Reassessment after study measures:`,
          options: [
            "Whether identified skill gaps have improved",
            "Only how fast you clicked",
            "Unrelated topics",
            "Browser window size"
          ],
          correctAnswer: 0,
          explanation: "Reassessment validates improvement on previously weak concepts."
        }
      ]
    };
  }

  // =========================================================================
  // OPTION 2: UPLOAD STUDY MATERIAL (MOCK PREVIEW)
  // =========================================================================
  function buildMockUploadData(fileName, fileSizeBytes) {
    const ext = (fileName.split(".").pop() || "pdf").toUpperCase();
    const sizeKB = Math.max(1, Math.round((fileSizeBytes || 24576) / 1024));
    const cleanBase = fileName.replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " ");

    return {
      fileName,
      fileType: ext,
      fileSizeLabel: `${sizeKB} KB`,
      isMockNotice: "Demonstration Mock Preview — Simulated extraction & topic generation for frontend testing (real AI parsing will connect to the backend later).",
      extractedPreview: [
        `Document Title (Simulated): ${cleanBase}`,
        "Section 1 — Core Definitions & Conceptual Overview: Introduces foundational principles, terminology, and problem framing.",
        "Section 2 — Worked Examples & Mechanism: Walks through step-by-step execution, common edge cases, and decision criteria.",
        "Section 3 — Summary & Self-Check Prompts: Highlights key takeaways and frequent exam/interview pitfalls."
      ],
      generatedTopics: [
        { name: `${cleanBase}: Core Principles`, confidence: "High match", difficulty: "Foundational" },
        { name: `${cleanBase}: Applied Workflows`, confidence: "High match", difficulty: "Intermediate" },
        { name: `${cleanBase}: Edge Cases & Analysis`, confidence: "Medium match", difficulty: "Applied" }
      ],
      sampleQuestions: [
        {
          id: "uq1",
          concept: `${cleanBase}: Core Principles`,
          question: `(Mock Question from ${fileName}) Which concept in "${cleanBase}" forms the foundation for later sections?`,
          options: [
            "Core definitions and foundational relationships",
            "Skipping directly to edge cases",
            "Memorizing page numbers",
            "Ignoring worked examples"
          ],
          correctAnswer: 0,
          explanation: "Mock explanation: Section 1 establishes the core definitions used throughout the material."
        },
        {
          id: "uq2",
          concept: `${cleanBase}: Applied Workflows`,
          question: `(Mock Question from ${fileName}) In Section 2, what is the purpose of the worked examples?`,
          options: [
            "To demonstrate step-by-step application of concepts",
            "To replace all practice questions",
            "To omit prerequisites",
            "To remove error handling"
          ],
          correctAnswer: 0,
          explanation: "Mock explanation: Worked examples bridge theory and practical execution."
        },
        {
          id: "uq3",
          concept: `${cleanBase}: Edge Cases & Analysis`,
          question: `(Mock Question from ${fileName}) Why does Section 3 emphasize boundary and edge-case checks?`,
          options: [
            "Most real-world failures occur at boundary conditions",
            "Boundary checks are purely decorative",
            "Edge cases never appear in assessments",
            "They slow down learning"
          ],
          correctAnswer: 0,
          explanation: "Mock explanation: Checking edge cases prevents subtle conceptual mistakes."
        }
      ]
    };
  }

  // =========================================================================
  // OPTION 3: JOB ROLE PREPARATION
  // =========================================================================
  const JOB_ROLES = {
    "Java Developer": {
      id: "java-dev",
      name: "Java Developer",
      icon: "fa-brands fa-java",
      summary: "Backend enterprise services with Java, Spring Boot, SQL, and REST APIs.",
      skills: ["Core Java & OOP", "Collections & Streams", "Spring Boot & REST", "SQL & Databases"],
      questions: [
        {
          id: "jd1",
          concept: "Core Java & OOP",
          question: "Which mechanism in Java allows a single interface to represent different underlying implementations?",
          options: ["Polymorphism", "Serialization", "Compilation", "Static typing"],
          correctAnswer: 0,
          explanation: "Polymorphism lets callers invoke interface methods without knowing the concrete class."
        },
        {
          id: "jd2",
          concept: "Collections & Streams",
          question: "Which Stream API operation transforms each element into a new value?",
          options: ["filter()", "map()", "forEach()", "collect()"],
          correctAnswer: 1,
          explanation: "map() applies a transformation function to each element in a Stream."
        },
        {
          id: "jd3",
          concept: "Spring Boot & REST",
          question: "Which HTTP method is conventionally used to create a new resource in a REST API?",
          options: ["GET", "POST", "HEAD", "TRACE"],
          correctAnswer: 1,
          explanation: "POST creates a new resource; GET retrieves resources."
        },
        {
          id: "jd4",
          concept: "SQL & Databases",
          question: "Which SQL clause filters grouped rows after a GROUP BY?",
          options: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"],
          correctAnswer: 1,
          explanation: "WHERE filters rows before grouping; HAVING filters aggregated groups."
        }
      ],
      practiceQuestions: [
        {
          id: "jdp1",
          concept: "Spring Boot & REST",
          question: "Which HTTP status code indicates a resource was successfully created?",
          options: ["200 OK", "201 Created", "400 Bad Request", "404 Not Found"],
          correctAnswer: 1,
          explanation: "201 Created signals that a new resource was created by the request."
        },
        {
          id: "jdp2",
          concept: "SQL & Databases",
          question: "What does an index on a database column primarily improve?",
          options: ["Read/query lookup speed", "HTML rendering", "CSS grid layout", "RAM voltage"],
          correctAnswer: 0,
          explanation: "Indexes speed up SELECT lookups at the cost of extra write/storage overhead."
        }
      ]
    },

    "Python Developer": {
      id: "python-dev",
      name: "Python Developer",
      icon: "fa-brands fa-python",
      summary: "APIs, automation, testing, and clean Pythonic backend engineering.",
      skills: ["Pythonic Idioms", "APIs & FastAPI", "Testing & Debugging", "Data & Async"],
      questions: [
        {
          id: "pd1",
          concept: "Pythonic Idioms",
          question: "What is the purpose of a virtual environment (venv) in Python?",
          options: [
            "Isolate project dependencies and package versions",
            "Convert Python to JavaScript",
            "Disable pip",
            "Speed up CPU clock"
          ],
          correctAnswer: 0,
          explanation: "Virtual environments isolate dependencies per project to avoid version conflicts."
        },
        {
          id: "pd2",
          concept: "APIs & FastAPI",
          question: "What library does FastAPI use for request/response schema validation?",
          options: ["Pydantic", "NumPy", "Matplotlib", "Tkinter"],
          correctAnswer: 0,
          explanation: "FastAPI uses Pydantic models for type validation and serialization."
        },
        {
          id: "pd3",
          concept: "Testing & Debugging",
          question: "Which popular Python framework uses `assert` statements and fixtures for testing?",
          options: ["pytest", "flask", "uvicorn", "jinja2"],
          correctAnswer: 0,
          explanation: "pytest is the standard Python testing framework using simple assert statements and fixtures."
        },
        {
          id: "pd4",
          concept: "Data & Async",
          question: "Which keyword pauses an async coroutine until an awaitable completes?",
          options: ["yield", "await", "pass", "lambda"],
          correctAnswer: 1,
          explanation: "await suspends the coroutine without blocking the event loop."
        }
      ],
      practiceQuestions: [
        {
          id: "pdp1",
          concept: "APIs & FastAPI",
          question: "Which HTTP status code represents an unauthenticated or unauthorized request?",
          options: ["200", "204", "401", "500"],
          correctAnswer: 2,
          explanation: "401 Unauthorized indicates missing or invalid authentication credentials."
        },
        {
          id: "pdp2",
          concept: "Testing & Debugging",
          question: "Why write unit tests for helper functions?",
          options: [
            "To catch regressions early when refactoring",
            "To slow down deployments",
            "To replace version control",
            "To hide runtime errors"
          ],
          correctAnswer: 0,
          explanation: "Unit tests verify expected behavior and protect against regressions."
        }
      ]
    },

    "Frontend Developer": {
      id: "frontend-dev",
      name: "Frontend Developer",
      icon: "fa-solid fa-code",
      summary: "Interactive UIs, responsive CSS, accessibility, and browser performance.",
      skills: ["Semantic HTML & A11y", "Modern CSS & Layout", "JavaScript & State", "Performance & APIs"],
      questions: [
        {
          id: "fd1",
          concept: "Semantic HTML & A11y",
          question: "Why should interactive actions use `<button>` instead of `<div onclick='...'>`?",
          options: [
            "<button> provides built-in keyboard focus, Enter/Space activation, and screen-reader semantics",
            "<div> cannot be styled with CSS",
            "<button> does not accept JavaScript events",
            "<div> is deprecated in HTML5"
          ],
          correctAnswer: 0,
          explanation: "Native <button> elements support keyboard accessibility and assistive technology out of the box."
        },
        {
          id: "fd2",
          concept: "Modern CSS & Layout",
          question: "Which CSS unit scales relative to the root `<html>` font size?",
          options: ["px", "em", "rem", "vh"],
          correctAnswer: 2,
          explanation: "rem (root em) is relative to the root element's font-size."
        },
        {
          id: "fd3",
          concept: "JavaScript & State",
          question: "What does `event.preventDefault()` do inside a form submit handler?",
          options: [
            "Stops the browser from reloading/navigating on form submission",
            "Deletes the form inputs",
            "Clears localStorage",
            "Submits the form twice"
          ],
          correctAnswer: 0,
          explanation: "preventDefault() stops the default browser form submission so JS can handle it."
        },
        {
          id: "fd4",
          concept: "Performance & APIs",
          question: "Which `<script>` attribute downloads the script in parallel and executes it after HTML parsing?",
          options: ["defer", "async", "inline", "module-only"],
          correctAnswer: 0,
          explanation: "defer preserves execution order and runs after the document is parsed."
        }
      ],
      practiceQuestions: [
        {
          id: "fdp1",
          concept: "Modern CSS & Layout",
          question: "Which media feature adapts layout styles based on viewport width?",
          options: ["@media (max-width: 768px)", "@keyframes", "@import", "@font-face"],
          correctAnswer: 0,
          explanation: "Width media queries enable responsive breakpoints across devices."
        },
        {
          id: "fdp2",
          concept: "JavaScript & State",
          question: "Which method safely reads JSON from localStorage?",
          options: ["JSON.parse(localStorage.getItem(key))", "localStorage.eval(key)", "JSON.read(key)", "window.decode(key)"],
          correctAnswer: 0,
          explanation: "Wrap JSON.parse in try/catch when reading localStorage."
        }
      ]
    },

    "Backend Developer": {
      id: "backend-dev",
      name: "Backend Developer",
      icon: "fa-solid fa-server",
      summary: "RESTful architecture, databases, authentication, caching, and reliability.",
      skills: ["API Design", "Database Modeling", "Auth & Security", "Caching & Reliability"],
      questions: [
        {
          id: "bd1",
          concept: "API Design",
          question: "Which HTTP method is idempotent and typically used to replace/update a resource?",
          options: ["POST", "PUT", "CONNECT", "PATCH-RANDOM"],
          correctAnswer: 1,
          explanation: "PUT is idempotent: repeating the same PUT leaves the resource in the same state."
        },
        {
          id: "bd2",
          concept: "Database Modeling",
          question: "What is the role of a foreign key in a relational database?",
          options: [
            "Enforce referential integrity between two tables",
            "Encrypt passwords",
            "Compress HTML files",
            "Replace primary keys"
          ],
          correctAnswer: 0,
          explanation: "A foreign key links a row to a valid primary/unique key in another table."
        },
        {
          id: "bd3",
          concept: "Auth & Security",
          question: "How should user passwords be stored in a production backend database?",
          options: [
            "Plain text",
            "Salted slow cryptographic hash (e.g., bcrypt/Argon2)",
            "Base64 encoded",
            "Inside CSS variables"
          ],
          correctAnswer: 1,
          explanation: "Passwords must be hashed with a salted slow password hashing algorithm."
        },
        {
          id: "bd4",
          concept: "Caching & Reliability",
          question: "What HTTP status code indicates the server is temporarily overloaded or rate-limiting?",
          options: ["200", "301", "429 / 503", "404"],
          correctAnswer: 2,
          explanation: "429 Too Many Requests and 503 Service Unavailable signal rate limiting or overload."
        }
      ],
      practiceQuestions: [
        {
          id: "bdp1",
          concept: "API Design",
          question: "Why use pagination (limit/offset or cursor) on list endpoints?",
          options: [
            "Prevent huge payloads and keep response times fast",
            "Break JSON syntax",
            "Hide database tables",
            "Disable caching"
          ],
          correctAnswer: 0,
          explanation: "Pagination bounds memory, DB load, and network transfer per request."
        }
      ]
    },

    "Full Stack Developer": {
      id: "fullstack-dev",
      name: "Full Stack Developer",
      icon: "fa-solid fa-layer-group",
      summary: "End-to-end delivery across UI, API integration, data persistence, and deployment.",
      skills: ["Frontend Architecture", "API Integration", "Data Persistence", "End-to-End Debugging"],
      questions: [
        {
          id: "fs1",
          concept: "Frontend Architecture",
          question: "Why keep UI state synchronized with persisted storage?",
          options: [
            "So page refreshes do not lose user progress",
            "To increase network errors",
            "To duplicate HTML pages",
            "To disable navigation"
          ],
          correctAnswer: 0,
          explanation: "Syncing UI state with storage/backend ensures continuity across refreshes."
        },
        {
          id: "fs2",
          concept: "API Integration",
          question: "What causes a CORS error when a frontend calls a backend on a different port?",
          options: [
            "The backend has not allowed the frontend origin in Access-Control-Allow-Origin",
            "CSS file is too large",
            "HTML has no footer",
            "localStorage is full"
          ],
          correctAnswer: 0,
          explanation: "Browsers enforce CORS headers sent by the server."
        },
        {
          id: "fs3",
          concept: "Data Persistence",
          question: "Which HTTP status code range indicates client-side validation or request errors?",
          options: ["2xx", "3xx", "4xx", "5xx"],
          correctAnswer: 2,
          explanation: "4xx status codes indicate client request errors (400, 401, 404, 422)."
        }
      ],
      practiceQuestions: [
        {
          id: "fsp1",
          concept: "End-to-End Debugging",
          question: "When a button click fails to update data, what is the best first check in DevTools?",
          options: [
            "Console errors and the Network tab request/response",
            "Change monitor brightness",
            "Delete index.html",
            "Ignore error logs"
          ],
          correctAnswer: 0,
          explanation: "DevTools Console and Network panels immediately reveal JS errors or failed API calls."
        }
      ]
    },

    "Data Analyst": {
      id: "data-analyst",
      name: "Data Analyst",
      icon: "fa-solid fa-chart-column",
      summary: "SQL querying, data cleaning, exploratory analysis, and clear visualization.",
      skills: ["SQL Aggregation", "Data Cleaning", "Statistical Summary", "Data Visualization"],
      questions: [
        {
          id: "da1",
          concept: "SQL Aggregation",
          question: "Which SQL function counts non-NULL values in a column?",
          options: ["SUM()", "COUNT(col)", "AVG()", "MAX()"],
          correctAnswer: 1,
          explanation: "COUNT(col) counts rows where col is not NULL."
        },
        {
          id: "da2",
          concept: "Data Cleaning",
          question: "Before computing average revenue, what should you check for in a dataset?",
          options: [
            "Missing values, duplicates, and extreme outliers",
            "Font family of the CSV",
            "Screen resolution",
            "Button border radius"
          ],
          correctAnswer: 0,
          explanation: "Duplicates, nulls, and outliers can heavily skew averages."
        },
        {
          id: "da3",
          concept: "Statistical Summary",
          question: "Which measure of central tendency is least affected by extreme outliers?",
          options: ["Mean", "Median", "Range", "Sum"],
          correctAnswer: 1,
          explanation: "The median depends on middle rank order rather than extreme magnitudes."
        }
      ],
      practiceQuestions: [
        {
          id: "dap1",
          concept: "Data Visualization",
          question: "Which chart type is best for showing a trend over continuous time?",
          options: ["Pie chart", "Line chart", "Radar chart", "Word cloud"],
          correctAnswer: 1,
          explanation: "Line charts clearly communicate continuous change over time."
        }
      ]
    },

    "Data Scientist": {
      id: "data-scientist",
      name: "Data Scientist",
      icon: "fa-solid fa-flask",
      summary: "Statistical modeling, feature engineering, experimentation, and ML pipelines.",
      skills: ["Probability & Stats", "Feature Engineering", "Model Evaluation", "Experimentation (A/B)"],
      questions: [
        {
          id: "ds1",
          concept: "Probability & Stats",
          question: "What does a p-value represent in hypothesis testing?",
          options: [
            "Probability of observing data at least as extreme assuming the null hypothesis is true",
            "Probability the model is 100% accurate",
            "Percentage of missing rows",
            "Number of features"
          ],
          correctAnswer: 0,
          explanation: "A p-value measures how surprising the observed data is under the null hypothesis."
        },
        {
          id: "ds2",
          concept: "Feature Engineering",
          question: "Why scale numerical features before training k-NN or SVM?",
          options: [
            "Distance-based models are sensitive to feature magnitude differences",
            "Scaling deletes outliers",
            "It turns regression into clustering",
            "It removes labels"
          ],
          correctAnswer: 0,
          explanation: "Features with larger scales dominate distance calculations unless standardized."
        },
        {
          id: "ds3",
          concept: "Experimentation (A/B)",
          question: "What is the key requirement for valid causal inference in an A/B test?",
          options: [
            "Random assignment of users to control and treatment groups",
            "Letting users pick their favorite color",
            "Stopping as soon as one metric looks good",
            "Testing only on 2 users"
          ],
          correctAnswer: 0,
          explanation: "Randomization balances confounding variables across control and treatment."
        }
      ],
      practiceQuestions: [
        {
          id: "dsp1",
          concept: "Model Evaluation",
          question: "Why should feature scaling parameters (mean/std) be fit ONLY on training data?",
          options: [
            "To prevent data leakage from the test set",
            "To make test scores artificially higher",
            "To avoid writing functions",
            "Because test sets have no numbers"
          ],
          correctAnswer: 0,
          explanation: "Fitting scalers on test data leaks distribution information into training."
        }
      ]
    },

    "Machine Learning Engineer": {
      id: "ml-engineer",
      name: "Machine Learning Engineer",
      icon: "fa-solid fa-robot",
      summary: "Production ML systems, model serving, monitoring, and scalable pipelines.",
      skills: ["ML Pipelines", "Model Optimization", "Serving & Latency", "Monitoring & Drift"],
      questions: [
        {
          id: "me1",
          concept: "ML Pipelines",
          question: "Why bundle preprocessing and model steps in a single pipeline?",
          options: [
            "Guarantees identical transformations during training and inference",
            "Eliminates the need for data",
            "Makes CSS load faster",
            "Prevents logging"
          ],
          correctAnswer: 0,
          explanation: "Unified pipelines prevent training-serving skew."
        },
        {
          id: "me2",
          concept: "Serving & Latency",
          question: "Which technique reduces inference latency for large neural models?",
          options: [
            "Quantization and batching",
            "Retraining on every single HTTP request",
            "Storing weights in HTML",
            "Disabling caching"
          ],
          correctAnswer: 0,
          explanation: "Quantization and request batching significantly improve throughput and latency."
        },
        {
          id: "me3",
          concept: "Monitoring & Drift",
          question: "What is 'data drift' in a deployed ML system?",
          options: [
            "Live input feature distributions shifting away from training distributions",
            "A CSS animation",
            "Database primary keys incrementing",
            "A fast unit test"
          ],
          correctAnswer: 0,
          explanation: "Data drift degrades model accuracy over time when real-world inputs change."
        }
      ],
      practiceQuestions: [
        {
          id: "mep1",
          concept: "Monitoring & Drift",
          question: "What should trigger a model retraining investigation in production?",
          options: [
            "Sustained drop in live evaluation metrics or significant feature drift",
            "A user resizing their browser",
            "Changing a button label",
            "One single normal request"
          ],
          correctAnswer: 0,
          explanation: "Monitoring prediction quality and feature drift signals when retraining is needed."
        }
      ]
    }
  };

  return {
    TOPICS,
    JOB_ROLES,
    getTopicNames: () => Object.keys(TOPICS),
    getRoleNames: () => Object.keys(JOB_ROLES),
    getTopicData,
    buildMockUploadData,
    getRoleData: (roleName) => JOB_ROLES[roleName] || JOB_ROLES["Full Stack Developer"]
  };
})();
