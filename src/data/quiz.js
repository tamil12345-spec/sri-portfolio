export const QUIZ_QUESTIONS = [
  {
    q: 'Which data structure is best optimized for implementing a Least Recently Used (LRU) Cache?',
    options: [
      'Singly Linked List',
      'Binary Search Tree',
      'Hash Map + Doubly Linked List',
      'Min-Heap Queue',
    ],
    correct: 2,
    explanation:
      'A Hash Map provides O(1) key-lookup, while a Doubly Linked List allows O(1) removal and updates of page priorities.',
  },
  {
    q: 'What is the primary advantage of indexing SQL column queries?',
    options: [
      'Decreases storage size',
      'Enables faster SELECT statements',
      'Speeds up INSERT speeds',
      'Allows null value support',
    ],
    correct: 1,
    explanation:
      'Indexes speed up data retrieval (SELECTs), but actually increase storage size and slow down write operations (INSERTs/UPDATEs) because the indexes must be modified too.',
  },
  {
    q: 'In Node.js, where do asynchronous I/O callbacks run after completing their operations?',
    options: [
      'Directly on the V8 CPU core',
      'Inside the main Libuv Event Loop',
      'In a separate child process thread',
      'On the browser frame stack',
    ],
    correct: 1,
    explanation:
      'Node.js uses Libuv to manage non-blocking, asynchronous tasks and executes callbacks on its main loop once ready.',
  },
  {
    q: "What does the 'Strict Mode' compiler flag accomplish in TypeScript codebases?",
    options: [
      'Forces standard semicolons',
      'Performs strict type-checks like noImplicitAny and strictNullChecks',
      'Restricts any external imports',
      'Increases compiler build speed',
    ],
    correct: 1,
    explanation:
      "Strict mode enforces type-safety guarantees, catching implicit 'any' declarations and preventing unhandled null reference crashes.",
  },
];
