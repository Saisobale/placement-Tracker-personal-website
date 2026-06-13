import { useState, useEffect, useCallback } from "react";

// ─── PHASES ──────────────────────────────────────────────────────────────────
const PHASES = [
  { id: "phase1", label: "Phase 1 · Holiday Bootcamp", range: "13 Jun – 30 Jun 2026", color: "#f97316" },
  { id: "phase2", label: "Phase 2 · July 2026",        range: "1 Jul – 31 Jul 2026",  color: "#8b5cf6" },
  { id: "phase3", label: "Phase 3 · August 2026",      range: "1 Aug – 31 Aug 2026",  color: "#06b6d4" },
  { id: "phase4", label: "Phase 4 · September 2026",   range: "1 Sep – 30 Sep 2026",  color: "#10b981" },
  { id: "phase5", label: "Phase 5 · October 2026",     range: "1 Oct – 31 Oct 2026",  color: "#ef4444" },
  { id: "phase6", label: "Phase 6 · November 2026",    range: "1 Nov – 30 Nov 2026",  color: "#f59e0b" },
  { id: "phase7", label: "Phase 7 · December 2026",    range: "Dec 2026",             color: "#ec4899" },
  { id: "phase8", label: "Phase 8 · Placement Season", range: "Jan 2027+",            color: "#6366f1" },
];

// ─── CATEGORY COLORS ─────────────────────────────────────────────────────────
const CAT_COLORS = {
  DSA:        "#3b82f6",
  Aptitude:   "#f59e0b",
  Java:       "#10b981",
  DBMS:       "#8b5cf6",
  OS:         "#ef4444",
  CN:         "#06b6d4",
  Project:    "#f97316",
  Interview:  "#ec4899",
  GitHub:     "#6366f1",
  Resume:     "#84cc16",
  LinkedIn:   "#0ea5e9",
  Internship: "#14b8a6",
  Mock:       "#a855f7",
  Revision:   "#78716c",
};

const CATEGORIES = Object.keys(CAT_COLORS);

// ─── FULL SCHEDULE DATA ───────────────────────────────────────────────────────
const SCHEDULE = [
  // ── PHASE 1: 13–30 June 2026 ──────────────────────────────────────────────
  {
    date: "2026-06-13", label: "Saturday 🔥 HOLIDAY HEAVY", phase: "phase1",
    tasks: [
      { cat: "DSA",       items: ["Best Time to Buy and Sell Stock", "Contains Duplicate", "Missing Number", "Single Number"] },
      { cat: "Aptitude",  items: ["Percentages"] },
      { cat: "Java",      items: ["JVM"] },
      { cat: "DBMS",      items: ["Introduction to DBMS"] },
      { cat: "Project",   items: ["Create GitHub Repository", "Push Current Task Manager Code"] },
      { cat: "Interview", items: ["What is JVM?", "What is JDK?", "What is JRE?"] },
      { cat: "Revision",  items: ["Re-solve Stock Problem"] },
    ]
  },
  {
    date: "2026-06-14", label: "Sunday 🔥 HOLIDAY HEAVY", phase: "phase1",
    tasks: [
      { cat: "DSA",       items: ["Majority Element", "Remove Element", "Plus One", "Find Pivot Index"] },
      { cat: "Aptitude",  items: ["Profit & Loss"] },
      { cat: "Java",      items: ["JDK vs JRE"] },
      { cat: "OS",        items: ["Process vs Thread"] },
      { cat: "Project",   items: ["Complete Registration API Testing"] },
      { cat: "Interview", items: ["Explain JVM Architecture", "Why Java is Platform Independent?"] },
      { cat: "Revision",  items: ["All Day 13 Questions"] },
    ]
  },
  {
    date: "2026-06-15", label: "Monday", phase: "phase1",
    tasks: [
      { cat: "DSA",       items: ["Rotate Array", "Merge Sorted Array", "Summary Ranges"] },
      { cat: "Aptitude",  items: ["Discount"] },
      { cat: "Java",      items: ["Classes and Objects"] },
      { cat: "DBMS",      items: ["Primary Key"] },
      { cat: "Project",   items: ["Password Encryption using BCrypt"] },
      { cat: "GitHub",    items: ["Commit Daily Progress"] },
      { cat: "Interview", items: ["What is a Class?", "What is an Object?"] },
    ]
  },
  {
    date: "2026-06-16", label: "Tuesday", phase: "phase1",
    tasks: [
      { cat: "DSA",       items: ["Product of Array Except Self", "Maximum Subarray", "Third Maximum Number"] },
      { cat: "Aptitude",  items: ["Simple Interest"] },
      { cat: "Java",      items: ["Constructors"] },
      { cat: "DBMS",      items: ["Foreign Key"] },
      { cat: "Project",   items: ["Login API"] },
      { cat: "Interview", items: ["Constructor Types", "Constructor vs Method"] },
    ]
  },
  {
    date: "2026-06-17", label: "Wednesday", phase: "phase1",
    tasks: [
      { cat: "DSA",       items: ["Container With Most Water", "Move Zeroes Revision", "Remove Duplicates Revision"] },
      { cat: "Aptitude",  items: ["Compound Interest"] },
      { cat: "Java",      items: ["Inheritance"] },
      { cat: "OS",        items: ["CPU Scheduling"] },
      { cat: "Project",   items: ["JWT Introduction"] },
      { cat: "Interview", items: ["Types of Inheritance", "Why Multiple Inheritance Not Supported?"] },
    ]
  },
  {
    date: "2026-06-18", label: "Thursday", phase: "phase1",
    tasks: [
      { cat: "DSA",       items: ["Two Sum II", "Valid Palindrome", "Reverse String"] },
      { cat: "Aptitude",  items: ["Ratio & Proportion"] },
      { cat: "Java",      items: ["Polymorphism"] },
      { cat: "CN",        items: ["TCP/IP Basics"] },
      { cat: "Project",   items: ["JWT Generation"] },
      { cat: "Interview", items: ["Compile-time Polymorphism", "Runtime Polymorphism"] },
    ]
  },
  {
    date: "2026-06-19", label: "Friday", phase: "phase1",
    tasks: [
      { cat: "DSA",       items: ["Reverse Words in String", "Valid Anagram", "Longest Common Prefix"] },
      { cat: "Aptitude",  items: ["Partnership"] },
      { cat: "Java",      items: ["Abstraction"] },
      { cat: "Interview", items: ["Interface vs Abstract Class", "Encapsulation vs Abstraction", "OOP Pillars"] },
      { cat: "Project",   items: ["JWT Validation"] },
    ]
  },
  {
    date: "2026-06-20", label: "Saturday 🔥 HEAVY DAY", phase: "phase1",
    tasks: [
      { cat: "DSA",       items: ["Group Anagrams", "Isomorphic Strings", "Happy Number", "Ransom Note", "Contains Duplicate II"] },
      { cat: "Aptitude",  items: ["Revision Test"] },
      { cat: "Java",      items: ["Encapsulation"] },
      { cat: "DBMS",      items: ["Normalization"] },
      { cat: "Mock",      items: ["20 Java Questions Mock"] },
      { cat: "Project",   items: ["Spring Security Setup"] },
    ]
  },
  {
    date: "2026-06-21", label: "Sunday 🔥 MOCK DAY", phase: "phase1",
    tasks: [
      { cat: "Mock",      items: ["Aptitude Mock – 30 Questions", "DSA Mock: Product of Array Except Self", "DSA Mock: Maximum Subarray", "DSA Mock: Container With Most Water"] },
      { cat: "Java",      items: ["OOP Questions Mock"] },
      { cat: "Project",   items: ["Finish JWT Security"] },
    ]
  },
  {
    date: "2026-06-22", label: "Monday", phase: "phase1",
    tasks: [
      { cat: "DSA",       items: ["Longest Substring Without Repeating Characters", "String Compression", "Find the Difference"] },
      { cat: "Aptitude",  items: ["Mixture & Allegation"] },
      { cat: "Java",      items: ["String Class"] },
      { cat: "DBMS",      items: ["Normalization Forms"] },
    ]
  },
  {
    date: "2026-06-23", label: "Tuesday", phase: "phase1",
    tasks: [
      { cat: "DSA",       items: ["Top K Frequent Elements", "Intersection of Two Arrays", "First Unique Character"] },
      { cat: "Aptitude",  items: ["Averages"] },
      { cat: "Java",      items: ["StringBuilder"] },
      { cat: "DBMS",      items: ["Joins"] },
    ]
  },
  {
    date: "2026-06-24", label: "Wednesday", phase: "phase1",
    tasks: [
      { cat: "DSA",       items: ["Maximum Average Subarray", "Sliding Window Basics", "Maximum Consecutive Ones"] },
      { cat: "Aptitude",  items: ["Ages"] },
      { cat: "Java",      items: ["ArrayList"] },
      { cat: "OS",        items: ["Deadlock"] },
    ]
  },
  {
    date: "2026-06-25", label: "Thursday", phase: "phase1",
    tasks: [
      { cat: "DSA",       items: ["Minimum Size Subarray Sum", "Fruits Into Baskets", "Permutation in String"] },
      { cat: "Aptitude",  items: ["Revision"] },
      { cat: "Java",      items: ["LinkedList"] },
      { cat: "CN",        items: ["HTTP vs HTTPS"] },
    ]
  },
  {
    date: "2026-06-26", label: "Friday", phase: "phase1",
    tasks: [
      { cat: "DSA",       items: ["Sliding Window Revision"] },
      { cat: "Aptitude",  items: ["Mock Test"] },
      { cat: "Java",      items: ["HashMap"] },
      { cat: "Interview", items: ["Internal Working of HashMap", "Collision Handling"] },
    ]
  },
  {
    date: "2026-06-27", label: "Saturday 🔥 HEAVY", phase: "phase1",
    tasks: [
      { cat: "DSA",       items: ["Binary Search", "Search Insert Position", "Sqrt(x)", "First Bad Version", "Guess Number"] },
      { cat: "Aptitude",  items: ["Week 2 Revision"] },
      { cat: "Java",      items: ["HashSet"] },
      { cat: "Project",   items: ["Task CRUD APIs"] },
    ]
  },
  {
    date: "2026-06-28", label: "Sunday 🔥 MOCK DAY", phase: "phase1",
    tasks: [
      { cat: "Mock",      items: ["Full Mock: Aptitude + DSA + Java"] },
      { cat: "Project",   items: ["Task CRUD Testing"] },
      { cat: "GitHub",    items: ["Clean Repository"] },
    ]
  },
  {
    date: "2026-06-29", label: "Monday", phase: "phase1",
    tasks: [
      { cat: "DSA",       items: ["Find Peak Element", "Search in Rotated Sorted Array", "Binary Search Revision"] },
      { cat: "Aptitude",  items: ["Time & Work"] },
      { cat: "Java",      items: ["Comparable"] },
      { cat: "DBMS",      items: ["ACID Properties"] },
    ]
  },
  {
    date: "2026-06-30", label: "Tuesday 🏁 Phase 1 Milestone", phase: "phase1",
    tasks: [
      { cat: "DSA",       items: ["June Revision Day – Solve Top 10 Questions Again"] },
      { cat: "Aptitude",  items: ["Time & Work Practice"] },
      { cat: "Java",      items: ["Comparator"] },
      { cat: "DBMS",      items: ["Transactions"] },
      { cat: "Project",   items: ["✅ Registration Complete", "✅ Login Complete", "✅ JWT Complete", "✅ CRUD Complete"] },
    ]
  },

  // ── PHASE 2: July 2026 ────────────────────────────────────────────────────
  {
    date: "2026-07-01", label: "Wednesday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Isomorphic Strings", "Word Pattern"] },
      { cat: "Aptitude",  items: ["Pipes & Cisterns"] },
      { cat: "Java",      items: ["Collections Framework Introduction"] },
      { cat: "OS",        items: ["Memory Management"] },
      { cat: "Project",   items: ["Task API Validation"] },
      { cat: "Interview", items: ["What is Collection Framework?", "Why Collections?"] },
    ]
  },
  {
    date: "2026-07-02", label: "Thursday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Group Anagrams Revision", "Longest Common Prefix Revision"] },
      { cat: "Aptitude",  items: ["Time Speed Distance"] },
      { cat: "Java",      items: ["ArrayList"] },
      { cat: "CN",        items: ["OSI Model"] },
      { cat: "Project",   items: ["Global Exception Handling"] },
    ]
  },
  {
    date: "2026-07-03", label: "Friday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Longest Substring Without Repeating Characters"] },
      { cat: "Aptitude",  items: ["Boats & Streams"] },
      { cat: "Java",      items: ["LinkedList"] },
      { cat: "Interview", items: ["ArrayList vs LinkedList"] },
      { cat: "GitHub",    items: ["Push Weekly Updates"] },
    ]
  },
  {
    date: "2026-07-04", label: "Saturday 🔥 HEAVY", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Happy Number", "Ransom Note", "Valid Anagram", "Isomorphic Strings", "Group Anagrams"] },
      { cat: "Aptitude",  items: ["Week Mock"] },
      { cat: "Java",      items: ["HashMap"] },
      { cat: "Project",   items: ["Refactor Project Structure"] },
      { cat: "Interview", items: ["HashMap Internals"] },
    ]
  },
  {
    date: "2026-07-05", label: "Sunday 🔥 MOCK", phase: "phase2",
    tasks: [
      { cat: "Mock",      items: ["Aptitude Mock", "Java Mock", "DSA Mock"] },
      { cat: "Project",   items: ["Bug Fixing"] },
      { cat: "Resume",    items: ["Create Resume Draft"] },
    ]
  },
  {
    date: "2026-07-06", label: "Monday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Top K Frequent Elements", "Intersection of Two Arrays"] },
      { cat: "Aptitude",  items: ["Trains"] },
      { cat: "Java",      items: ["HashSet"] },
      { cat: "DBMS",      items: ["SQL Introduction"] },
    ]
  },
  {
    date: "2026-07-07", label: "Tuesday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["First Unique Character"] },
      { cat: "Aptitude",  items: ["Revision"] },
      { cat: "Java",      items: ["TreeSet"] },
      { cat: "DBMS",      items: ["SELECT Queries"] },
    ]
  },
  {
    date: "2026-07-08", label: "Wednesday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Longest Consecutive Sequence"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Java",      items: ["Comparable"] },
      { cat: "OS",        items: ["Paging"] },
    ]
  },
  {
    date: "2026-07-09", label: "Thursday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Contains Duplicate II"] },
      { cat: "Aptitude",  items: ["Permutation"] },
      { cat: "Java",      items: ["Comparator"] },
      { cat: "CN",        items: ["TCP vs UDP"] },
    ]
  },
  {
    date: "2026-07-10", label: "Friday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["HashMap Revision"] },
      { cat: "Aptitude",  items: ["Combination"] },
      { cat: "Java",      items: ["Collections Revision"] },
      { cat: "Interview", items: ["HashMap Deep Dive"] },
    ]
  },
  {
    date: "2026-07-11", label: "Saturday 🔥", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Maximum Average Subarray", "Minimum Size Subarray Sum", "Fruits Into Baskets", "Permutation In String", "Sliding Window Maximum"] },
      { cat: "Aptitude",  items: ["Probability"] },
      { cat: "Java",      items: ["Exception Handling"] },
      { cat: "Project",   items: ["Pagination API"] },
    ]
  },
  {
    date: "2026-07-12", label: "Sunday", phase: "phase2",
    tasks: [
      { cat: "Mock",      items: ["Sliding Window Contest"] },
      { cat: "Resume",    items: ["Resume Review"] },
      { cat: "LinkedIn",  items: ["Create Professional Profile"] },
    ]
  },
  {
    date: "2026-07-13", label: "Monday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Sliding Window Revision"] },
      { cat: "Aptitude",  items: ["Set Theory"] },
      { cat: "Java",      items: ["Try-Catch"] },
      { cat: "DBMS",      items: ["WHERE Clause"] },
    ]
  },
  {
    date: "2026-07-14", label: "Tuesday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Binary Subarrays With Sum"] },
      { cat: "Aptitude",  items: ["Venn Diagram"] },
      { cat: "Java",      items: ["Custom Exceptions"] },
      { cat: "DBMS",      items: ["GROUP BY"] },
    ]
  },
  {
    date: "2026-07-15", label: "Wednesday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Subarray Product Less Than K"] },
      { cat: "Aptitude",  items: ["Revision"] },
      { cat: "Java",      items: ["Throws vs Throw"] },
      { cat: "OS",        items: ["Virtual Memory"] },
    ]
  },
  {
    date: "2026-07-16", label: "Thursday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Max Consecutive Ones III"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Java",      items: ["Exception Hierarchy"] },
      { cat: "CN",        items: ["DNS"] },
    ]
  },
  {
    date: "2026-07-17", label: "Friday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Sliding Window Revision"] },
      { cat: "Aptitude",  items: ["Number System"] },
      { cat: "Java",      items: ["Exception Handling Revision"] },
    ]
  },
  {
    date: "2026-07-18", label: "Saturday 🔥", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Maximum Average Subarray", "Fruits Into Baskets", "Binary Subarrays With Sum", "Permutation In String", "Longest Substring Without Repeating Characters"] },
      { cat: "Aptitude",  items: ["HCF"] },
      { cat: "Java",      items: ["Threads"] },
    ]
  },
  {
    date: "2026-07-19", label: "Sunday", phase: "phase2",
    tasks: [
      { cat: "Mock",      items: ["Java + DSA Mock"] },
      { cat: "Project",   items: ["Swagger Documentation"] },
    ]
  },
  {
    date: "2026-07-20", label: "Monday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Binary Search", "Search Insert Position"] },
      { cat: "Aptitude",  items: ["LCM"] },
      { cat: "Java",      items: ["Multithreading Basics"] },
      { cat: "DBMS",      items: ["HAVING Clause"] },
    ]
  },
  {
    date: "2026-07-21", label: "Tuesday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Sqrt(x)"] },
      { cat: "Aptitude",  items: ["Divisibility"] },
      { cat: "Java",      items: ["Thread Lifecycle"] },
      { cat: "DBMS",      items: ["ORDER BY"] },
    ]
  },
  {
    date: "2026-07-22", label: "Wednesday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Find Peak Element"] },
      { cat: "Aptitude",  items: ["Remainders"] },
      { cat: "Java",      items: ["Synchronization"] },
      { cat: "OS",        items: ["Deadlock Revision"] },
    ]
  },
  {
    date: "2026-07-23", label: "Thursday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Search In Rotated Sorted Array"] },
      { cat: "Aptitude",  items: ["Revision"] },
      { cat: "Java",      items: ["Race Conditions"] },
      { cat: "CN",        items: ["HTTP Status Codes"] },
    ]
  },
  {
    date: "2026-07-24", label: "Friday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Binary Search Revision"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Java",      items: ["Executor Framework"] },
    ]
  },
  {
    date: "2026-07-25", label: "Saturday 🔥", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Reverse Linked List", "Middle of Linked List", "Linked List Cycle", "Merge Two Sorted Lists", "Remove Nth Node"] },
      { cat: "Aptitude",  items: ["Data Interpretation"] },
      { cat: "Java",      items: ["Lambda Expressions"] },
    ]
  },
  {
    date: "2026-07-26", label: "Sunday", phase: "phase2",
    tasks: [
      { cat: "Mock",      items: ["Linked List Assessment"] },
      { cat: "Resume",    items: ["Version 1 Final"] },
      { cat: "LinkedIn",  items: ["Complete Profile"] },
    ]
  },
  {
    date: "2026-07-27", label: "Monday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Palindrome Linked List"] },
      { cat: "Aptitude",  items: ["Bar Graph"] },
      { cat: "Java",      items: ["Stream API"] },
      { cat: "DBMS",      items: ["Joins"] },
    ]
  },
  {
    date: "2026-07-28", label: "Tuesday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Intersection of Linked Lists"] },
      { cat: "Aptitude",  items: ["Pie Charts"] },
      { cat: "Java",      items: ["Map vs FlatMap"] },
      { cat: "DBMS",      items: ["Inner Join"] },
    ]
  },
  {
    date: "2026-07-29", label: "Wednesday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Linked List Revision"] },
      { cat: "Aptitude",  items: ["Tables"] },
      { cat: "Java",      items: ["Optional Class"] },
      { cat: "OS",        items: ["Scheduling Revision"] },
    ]
  },
  {
    date: "2026-07-30", label: "Thursday", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Mock Interview Questions"] },
      { cat: "Aptitude",  items: ["Caselets"] },
      { cat: "Java",      items: ["Functional Interfaces"] },
      { cat: "CN",        items: ["HTTPS"] },
    ]
  },
  {
    date: "2026-07-31", label: "Friday 🏁 July Grand Revision", phase: "phase2",
    tasks: [
      { cat: "DSA",       items: ["Strings Revision", "HashMap Revision", "Sliding Window Revision", "Binary Search Revision", "Linked List Revision"] },
      { cat: "Aptitude",  items: ["Month Revision"] },
      { cat: "Java",      items: ["Collections + Exception + Threads Revision"] },
      { cat: "Project",   items: ["✅ Task Manager Completed", "✅ JWT Working", "✅ Swagger Added", "✅ GitHub Updated"] },
      { cat: "Resume",    items: ["✅ Resume Version 1"] },
      { cat: "LinkedIn",  items: ["✅ Profile Completed"] },
    ]
  },

  // ── PHASE 3: August 2026 ──────────────────────────────────────────────────
  {
    date: "2026-08-01", label: "Saturday 🔥 HEAVY", phase: "phase3",
    tasks: [
      { cat: "DSA",       items: ["Valid Parentheses", "Implement Stack using Queues", "Min Stack", "Baseball Game", "Backspace String Compare"] },
      { cat: "Aptitude",  items: ["Data Interpretation Revision"] },
      { cat: "Java",      items: ["Spring Boot Architecture"] },
      { cat: "Project",   items: ["Refactor Folder Structure"] },
      { cat: "Interview", items: ["What is Spring Boot?", "Advantages of Spring Boot?"] },
    ]
  },
  {
    date: "2026-08-02", label: "Sunday 🔥 MOCK", phase: "phase3",
    tasks: [
      { cat: "Mock",      items: ["Stack Assessment"] },
      { cat: "Resume",    items: ["Add Task Manager Project"] },
      { cat: "GitHub",    items: ["Clean Documentation"] },
    ]
  },
  {
    date: "2026-08-03", label: "Monday", phase: "phase3",
    tasks: [
      { cat: "DSA",       items: ["Daily Temperatures"] },
      { cat: "Aptitude",  items: ["Percentages Revision"] },
      { cat: "Java",      items: ["IOC Container"] },
      { cat: "DBMS",      items: ["SQL Revision"] },
    ]
  },
  {
    date: "2026-08-04", label: "Tuesday", phase: "phase3",
    tasks: [
      { cat: "DSA",       items: ["Next Greater Element I"] },
      { cat: "Aptitude",  items: ["Profit & Loss Revision"] },
      { cat: "Java",      items: ["Dependency Injection"] },
      { cat: "DBMS",      items: ["Primary vs Foreign Key"] },
    ]
  },
  {
    date: "2026-08-05", label: "Wednesday", phase: "phase3",
    tasks: [
      { cat: "DSA",       items: ["Next Greater Element II"] },
      { cat: "Aptitude",  items: ["Ratio & Proportion Revision"] },
      { cat: "Java",      items: ["Bean Lifecycle"] },
      { cat: "OS",        items: ["Process Scheduling"] },
    ]
  },
  {
    date: "2026-08-06", label: "Thursday", phase: "phase3",
    tasks: [
      { cat: "DSA",       items: ["Remove All Adjacent Duplicates"] },
      { cat: "Aptitude",  items: ["Time & Work Revision"] },
      { cat: "Java",      items: ["Spring Beans"] },
      { cat: "CN",        items: ["OSI Model Revision"] },
    ]
  },
  {
    date: "2026-08-07", label: "Friday", phase: "phase3",
    tasks: [
      { cat: "DSA",       items: ["Stack Revision"] },
      { cat: "Aptitude",  items: ["Mock Test"] },
      { cat: "Java",      items: ["@Autowired"] },
      { cat: "Interview", items: ["Spring Questions"] },
    ]
  },
  {
    date: "2026-08-08", label: "Saturday 🔥", phase: "phase3",
    tasks: [
      { cat: "DSA",       items: ["Implement Queue using Stacks", "Number of Recent Calls", "Moving Average from Data Stream", "Circular Queue", "Queue Reconstruction"] },
      { cat: "Aptitude",  items: ["Probability"] },
      { cat: "Java",      items: ["@Component"] },
      { cat: "Project",   items: ["Error Handling"] },
    ]
  },
  {
    date: "2026-08-09", label: "Sunday", phase: "phase3",
    tasks: [
      { cat: "Mock",      items: ["Queue Assessment"] },
      { cat: "GitHub",    items: ["Push Weekly Progress"] },
    ]
  },
  {
    date: "2026-08-10", label: "Monday", phase: "phase3",
    tasks: [
      { cat: "DSA",       items: ["Reverse Linked List Revision"] },
      { cat: "Aptitude",  items: ["Permutation"] },
      { cat: "Java",      items: ["@Service"] },
      { cat: "DBMS",      items: ["Normalization"] },
    ]
  },
  {
    date: "2026-08-11", label: "Tuesday", phase: "phase3",
    tasks: [
      { cat: "DSA",       items: ["Linked List Cycle Revision"] },
      { cat: "Aptitude",  items: ["Combination"] },
      { cat: "Java",      items: ["@Repository"] },
      { cat: "DBMS",      items: ["Joins"] },
    ]
  },
  {
    date: "2026-08-12", label: "Wednesday", phase: "phase3",
    tasks: [
      { cat: "DSA",       items: ["Merge Two Sorted Lists Revision"] },
      { cat: "Aptitude",  items: ["Venn Diagram"] },
      { cat: "Java",      items: ["@RequestMapping"] },
      { cat: "OS",        items: ["Deadlock"] },
    ]
  },
  {
    date: "2026-08-13", label: "Thursday", phase: "phase3",
    tasks: [
      { cat: "DSA",       items: ["Palindrome Linked List Revision"] },
      { cat: "Aptitude",  items: ["Number System"] },
      { cat: "Java",      items: ["@GetMapping"] },
      { cat: "CN",        items: ["DNS"] },
    ]
  },
  {
    date: "2026-08-14", label: "Friday", phase: "phase3",
    tasks: [
      { cat: "DSA",       items: ["Linked List Revision"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Java",      items: ["@PostMapping"] },
    ]
  },
  {
    date: "2026-08-15", label: "Saturday 🔥", phase: "phase3",
    tasks: [
      { cat: "DSA",       items: ["Valid Parentheses", "Min Stack", "Daily Temperatures", "Next Greater Element", "Queue Problems Revision"] },
      { cat: "Aptitude",  items: ["Mixed Mock"] },
      { cat: "Java",      items: ["REST APIs"] },
      { cat: "Project",   items: ["Task CRUD Optimization"] },
    ]
  },
  {
    date: "2026-08-16", label: "Sunday", phase: "phase3",
    tasks: [
      { cat: "Mock",      items: ["Stack + Queue Mock"] },
      { cat: "Resume",    items: ["Internship Resume Final"] },
    ]
  },
  {
    date: "2026-08-17", label: "Monday", phase: "phase3",
    tasks: [
      { cat: "DSA",       items: ["Binary Tree Preorder Traversal"] },
      { cat: "Aptitude",  items: ["HCF"] },
      { cat: "Java",      items: ["REST Best Practices"] },
      { cat: "DBMS",      items: ["Indexing"] },
    ]
  },
  {
    date: "2026-08-18", label: "Tuesday", phase: "phase3",
    tasks: [
      { cat: "DSA",       items: ["Binary Tree Inorder Traversal"] },
      { cat: "Aptitude",  items: ["LCM"] },
      { cat: "Java",      items: ["ResponseEntity"] },
      { cat: "DBMS",      items: ["Transactions"] },
    ]
  },
  {
    date: "2026-08-19", label: "Wednesday", phase: "phase3",
    tasks: [
      { cat: "DSA",       items: ["Binary Tree Postorder Traversal"] },
      { cat: "Aptitude",  items: ["Divisibility"] },
      { cat: "Java",      items: ["Exception Handling in APIs"] },
      { cat: "OS",        items: ["Memory Management"] },
    ]
  },
  {
    date: "2026-08-20", label: "Thursday", phase: "phase3",
    tasks: [
      { cat: "DSA",       items: ["Maximum Depth of Binary Tree"] },
      { cat: "Aptitude",  items: ["Remainders"] },
      { cat: "Java",      items: ["Validation"] },
      { cat: "CN",        items: ["HTTP Methods"] },
    ]
  },
  {
    date: "2026-08-21", label: "Friday", phase: "phase3",
    tasks: [
      { cat: "DSA",       items: ["Same Tree"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Java",      items: ["Global Exception Handling"] },
    ]
  },
  {
    date: "2026-08-22", label: "Saturday 🔥", phase: "phase3",
    tasks: [
      { cat: "DSA",       items: ["Symmetric Tree", "Path Sum", "Invert Binary Tree", "Balanced Binary Tree", "Diameter of Binary Tree"] },
      { cat: "Aptitude",  items: ["DI Mock"] },
      { cat: "Java",      items: ["Spring Validation"] },
    ]
  },
  {
    date: "2026-08-23", label: "Sunday", phase: "phase3",
    tasks: [
      { cat: "Mock",      items: ["Trees Assessment"] },
      { cat: "Project",   items: ["API Documentation"] },
    ]
  },
  {
    date: "2026-08-24", label: "Monday", phase: "phase3",
    tasks: [
      { cat: "Aptitude",  items: ["DI Revision"] },
      { cat: "Java",      items: ["JPA Introduction"] },
      { cat: "DBMS",      items: ["ORM Concept"] },
    ]
  },
  {
    date: "2026-08-25", label: "Tuesday – Java Focus Day", phase: "phase3",
    tasks: [
      { cat: "Java",      items: ["Hibernate Introduction"] },
      { cat: "DBMS",      items: ["Entity Mapping"] },
      { cat: "Project",   items: ["Database Refactor"] },
    ]
  },
  {
    date: "2026-08-26", label: "Wednesday", phase: "phase3",
    tasks: [
      { cat: "Java",      items: ["@Entity"] },
      { cat: "Project",   items: ["Task Entity Optimization"] },
      { cat: "Interview", items: ["Hibernate Questions"] },
    ]
  },
  {
    date: "2026-08-27", label: "Thursday", phase: "phase3",
    tasks: [
      { cat: "Java",      items: ["@OneToMany"] },
      { cat: "DBMS",      items: ["Relationships"] },
      { cat: "Project",   items: ["User-Task Relationship"] },
    ]
  },
  {
    date: "2026-08-28", label: "Friday", phase: "phase3",
    tasks: [
      { cat: "Java",      items: ["@ManyToOne"] },
      { cat: "Interview", items: ["JPA vs Hibernate"] },
      { cat: "GitHub",    items: ["Documentation Update"] },
    ]
  },
  {
    date: "2026-08-29", label: "Saturday 🔥", phase: "phase3",
    tasks: [
      { cat: "Java",      items: ["Repository Layer", "Service Layer", "Controller Layer"] },
      { cat: "Project",   items: ["Refactor Full Application"] },
      { cat: "Aptitude",  items: ["Mock Test"] },
    ]
  },
  {
    date: "2026-08-30", label: "Sunday", phase: "phase3",
    tasks: [
      { cat: "Mock",      items: ["Java + Spring Boot Mock Interview"] },
      { cat: "Resume",    items: ["Review Resume"] },
      { cat: "Internship",items: ["Create Internshala Account", "Create LinkedIn Jobs Account", "Create Wellfound Account"] },
    ]
  },
  {
    date: "2026-08-31", label: "Monday 🏁 August Grand Revision", phase: "phase3",
    tasks: [
      { cat: "DSA",       items: ["Linked List Revision", "Stack Revision", "Queue Revision", "Trees Basics Revision"] },
      { cat: "Java",      items: ["Spring Boot Revision", "REST Revision", "JPA Revision", "Hibernate Revision"] },
      { cat: "Project",   items: ["✅ Task Manager Production Ready"] },
      { cat: "Internship",items: ["✅ Internship Profiles Created"] },
    ]
  },

  // ── PHASE 4: September 2026 ───────────────────────────────────────────────
  {
    date: "2026-09-01", label: "Tuesday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Binary Tree Level Order Traversal"] },
      { cat: "Aptitude",  items: ["Percentages Revision"] },
      { cat: "Java",      items: ["Spring Security Introduction"] },
      { cat: "DBMS",      items: ["Indexes"] },
      { cat: "Interview", items: ["What is Authentication?"] },
    ]
  },
  {
    date: "2026-09-02", label: "Wednesday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Maximum Depth of Binary Tree Revision"] },
      { cat: "Aptitude",  items: ["Profit & Loss"] },
      { cat: "Java",      items: ["Authentication vs Authorization"] },
      { cat: "OS",        items: ["Virtual Memory"] },
    ]
  },
  {
    date: "2026-09-03", label: "Thursday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Minimum Depth of Binary Tree"] },
      { cat: "Aptitude",  items: ["Ratio"] },
      { cat: "Java",      items: ["Spring Security Architecture"] },
      { cat: "CN",        items: ["HTTPS"] },
    ]
  },
  {
    date: "2026-09-04", label: "Friday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Path Sum Revision"] },
      { cat: "Aptitude",  items: ["Averages"] },
      { cat: "Java",      items: ["Security Filter Chain"] },
      { cat: "Interview", items: ["Spring Security Questions"] },
    ]
  },
  {
    date: "2026-09-05", label: "Saturday 🔥", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Binary Tree Level Order Traversal", "Average of Levels in Binary Tree", "Binary Tree Right Side View", "Path Sum", "Same Tree"] },
      { cat: "Aptitude",  items: ["Mock Test"] },
      { cat: "Java",      items: ["JWT Theory"] },
      { cat: "Project",   items: ["Secure APIs"] },
    ]
  },
  {
    date: "2026-09-06", label: "Sunday 🔥 MOCK", phase: "phase4",
    tasks: [
      { cat: "Mock",      items: ["Trees Assessment"] },
      { cat: "Resume",    items: ["Update Skills Section"] },
      { cat: "Internship",items: ["Apply to 5 Internships"] },
    ]
  },
  {
    date: "2026-09-07", label: "Monday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Lowest Common Ancestor"] },
      { cat: "Aptitude",  items: ["Time & Work"] },
      { cat: "Java",      items: ["JWT Structure"] },
      { cat: "DBMS",      items: ["Transactions"] },
    ]
  },
  {
    date: "2026-09-08", label: "Tuesday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Validate Binary Search Tree"] },
      { cat: "Aptitude",  items: ["TSD"] },
      { cat: "Java",      items: ["JWT Generation"] },
      { cat: "DBMS",      items: ["Views"] },
    ]
  },
  {
    date: "2026-09-09", label: "Wednesday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Kth Smallest Element in BST"] },
      { cat: "Aptitude",  items: ["Probability"] },
      { cat: "Java",      items: ["JWT Validation"] },
      { cat: "OS",        items: ["Deadlock"] },
    ]
  },
  {
    date: "2026-09-10", label: "Thursday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Convert Sorted Array to BST"] },
      { cat: "Aptitude",  items: ["Permutation"] },
      { cat: "Java",      items: ["JWT Filters"] },
      { cat: "CN",        items: ["DNS"] },
    ]
  },
  {
    date: "2026-09-11", label: "Friday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["BST Revision"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Java",      items: ["Spring Security Revision"] },
    ]
  },
  {
    date: "2026-09-12", label: "Saturday 🔥", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Validate BST", "Kth Smallest BST", "Convert Sorted Array to BST", "Lowest Common Ancestor", "Balanced Binary Tree"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Java",      items: ["Implement JWT Security"] },
    ]
  },
  {
    date: "2026-09-13", label: "Sunday", phase: "phase4",
    tasks: [
      { cat: "Mock",      items: ["Tree + JWT Assessment"] },
      { cat: "Project",   items: ["JWT Integration Complete"] },
    ]
  },
  {
    date: "2026-09-14", label: "Monday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Kth Largest Element in Array"] },
      { cat: "Aptitude",  items: ["Number System"] },
      { cat: "Java",      items: ["PriorityQueue"] },
      { cat: "DBMS",      items: ["Clustered Index"] },
    ]
  },
  {
    date: "2026-09-15", label: "Tuesday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Last Stone Weight"] },
      { cat: "Aptitude",  items: ["LCM"] },
      { cat: "Java",      items: ["Heap Theory"] },
      { cat: "DBMS",      items: ["Non-Clustered Index"] },
    ]
  },
  {
    date: "2026-09-16", label: "Wednesday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Top K Frequent Elements (Heap)"] },
      { cat: "Aptitude",  items: ["HCF"] },
      { cat: "Java",      items: ["Heap Implementation"] },
      { cat: "OS",        items: ["Scheduling"] },
    ]
  },
  {
    date: "2026-09-17", label: "Thursday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Find Median From Data Stream"] },
      { cat: "Aptitude",  items: ["Remainders"] },
      { cat: "Java",      items: ["Priority Queue Internals"] },
      { cat: "CN",        items: ["TCP vs UDP"] },
    ]
  },
  {
    date: "2026-09-18", label: "Friday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Heap Revision"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Java",      items: ["Collections Revision"] },
    ]
  },
  {
    date: "2026-09-19", label: "Saturday 🔥", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Kth Largest", "Last Stone Weight", "Top K Frequent", "Median From Data Stream", "Heap Revision"] },
      { cat: "Aptitude",  items: ["Mock Test"] },
      { cat: "Java",      items: ["PriorityQueue Practice"] },
    ]
  },
  {
    date: "2026-09-20", label: "Sunday", phase: "phase4",
    tasks: [
      { cat: "Mock",      items: ["Heap Assessment"] },
      { cat: "Internship",items: ["Apply to 10 Internships"] },
    ]
  },
  {
    date: "2026-09-21", label: "Monday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Fibonacci Number"] },
      { cat: "Aptitude",  items: ["DI"] },
      { cat: "Java",      items: ["Recursion Basics"] },
      { cat: "DBMS",      items: ["Stored Procedures"] },
    ]
  },
  {
    date: "2026-09-22", label: "Tuesday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Climbing Stairs"] },
      { cat: "Aptitude",  items: ["Tables"] },
      { cat: "Java",      items: ["Recursive Tree Traversal"] },
    ]
  },
  {
    date: "2026-09-23", label: "Wednesday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Pow(x,n)"] },
      { cat: "Aptitude",  items: ["Bar Graph"] },
      { cat: "Java",      items: ["Recursion Interview Questions"] },
    ]
  },
  {
    date: "2026-09-24", label: "Thursday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Generate Parentheses"] },
      { cat: "Aptitude",  items: ["Pie Chart"] },
      { cat: "Java",      items: ["Backtracking Intro"] },
    ]
  },
  {
    date: "2026-09-25", label: "Friday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Letter Combinations of Phone Number"] },
      { cat: "Aptitude",  items: ["Caselets"] },
      { cat: "Java",      items: ["Backtracking Template"] },
    ]
  },
  {
    date: "2026-09-26", label: "Saturday 🔥", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Generate Parentheses", "Letter Combinations", "Subsets", "Permutations", "Combination Sum"] },
      { cat: "Aptitude",  items: ["Mixed Mock"] },
      { cat: "Java",      items: ["Backtracking Practice"] },
    ]
  },
  {
    date: "2026-09-27", label: "Sunday", phase: "phase4",
    tasks: [
      { cat: "Mock",      items: ["Backtracking Assessment"] },
      { cat: "Project",   items: ["Security Testing"] },
    ]
  },
  {
    date: "2026-09-28", label: "Monday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Subsets Revision"] },
      { cat: "Aptitude",  items: ["Revision"] },
      { cat: "Java",      items: ["Security Best Practices"] },
    ]
  },
  {
    date: "2026-09-29", label: "Tuesday", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Combination Sum Revision"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Java",      items: ["Spring Security Revision"] },
    ]
  },
  {
    date: "2026-09-30", label: "Wednesday 🏁 September Grand Revision", phase: "phase4",
    tasks: [
      { cat: "DSA",       items: ["Trees Revision", "BST Revision", "Heap Revision", "Recursion Revision", "Backtracking Revision"] },
      { cat: "Java",      items: ["Spring Security Revision", "JWT Revision", "Collections Revision", "PriorityQueue Revision"] },
      { cat: "Internship",items: ["✅ Applied to 15–20 Internships"] },
      { cat: "Project",   items: ["✅ Security Implemented"] },
    ]
  },

  // ── PHASE 5: October 2026 ─────────────────────────────────────────────────
  {
    date: "2026-10-01", label: "Thursday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Flood Fill"] },
      { cat: "Aptitude",  items: ["Percentages Revision"] },
      { cat: "Java",      items: ["Design Patterns Introduction"] },
      { cat: "CN",        items: ["Routing Basics"] },
      { cat: "Interview", items: ["What is a Design Pattern?"] },
    ]
  },
  {
    date: "2026-10-02", label: "Friday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Number of Islands"] },
      { cat: "Aptitude",  items: ["Profit & Loss Revision"] },
      { cat: "Java",      items: ["Singleton Pattern"] },
      { cat: "DBMS",      items: ["Normalization Revision"] },
    ]
  },
  {
    date: "2026-10-03", label: "Saturday 🔥", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Flood Fill", "Number of Islands", "Max Area of Island", "Island Perimeter", "DFS Revision"] },
      { cat: "Aptitude",  items: ["Mock Test"] },
      { cat: "Java",      items: ["Singleton Implementation"] },
      { cat: "Project",   items: ["Refactor Services"] },
    ]
  },
  {
    date: "2026-10-04", label: "Sunday 🔥 MOCK", phase: "phase5",
    tasks: [
      { cat: "Mock",      items: ["DFS Assessment"] },
      { cat: "Internship",items: ["Apply to 5 Companies"] },
      { cat: "Resume",    items: ["Resume Review"] },
    ]
  },
  {
    date: "2026-10-05", label: "Monday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Clone Graph"] },
      { cat: "Aptitude",  items: ["Ratio"] },
      { cat: "Java",      items: ["Factory Pattern"] },
      { cat: "DBMS",      items: ["Views"] },
    ]
  },
  {
    date: "2026-10-06", label: "Tuesday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Find if Path Exists in Graph"] },
      { cat: "Aptitude",  items: ["Averages"] },
      { cat: "Java",      items: ["Factory Pattern Practice"] },
      { cat: "OS",        items: ["Deadlock Revision"] },
    ]
  },
  {
    date: "2026-10-07", label: "Wednesday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Graph BFS Traversal"] },
      { cat: "Aptitude",  items: ["Time & Work"] },
      { cat: "Java",      items: ["Builder Pattern"] },
      { cat: "CN",        items: ["TCP vs UDP Revision"] },
    ]
  },
  {
    date: "2026-10-08", label: "Thursday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Graph DFS Traversal"] },
      { cat: "Aptitude",  items: ["Probability"] },
      { cat: "Java",      items: ["Builder Pattern Practice"] },
      { cat: "DBMS",      items: ["Indexing Revision"] },
    ]
  },
  {
    date: "2026-10-09", label: "Friday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["DFS/BFS Revision"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Java",      items: ["Design Pattern Revision"] },
    ]
  },
  {
    date: "2026-10-10", label: "Saturday 🔥", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Clone Graph", "Path Exists", "BFS Traversal", "DFS Traversal", "Number of Islands Revision"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Java",      items: ["Factory + Builder Revision"] },
    ]
  },
  {
    date: "2026-10-11", label: "Sunday", phase: "phase5",
    tasks: [
      { cat: "Mock",      items: ["Graphs Assessment"] },
      { cat: "GitHub",    items: ["Update Documentation"] },
    ]
  },
  {
    date: "2026-10-12", label: "Monday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Course Schedule"] },
      { cat: "Aptitude",  items: ["Number System"] },
      { cat: "Java",      items: ["Strategy Pattern"] },
      { cat: "DBMS",      items: ["Transactions Revision"] },
    ]
  },
  {
    date: "2026-10-13", label: "Tuesday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Course Schedule II"] },
      { cat: "Aptitude",  items: ["LCM"] },
      { cat: "Java",      items: ["Open/Closed Principle"] },
    ]
  },
  {
    date: "2026-10-14", label: "Wednesday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Minimum Height Trees"] },
      { cat: "Aptitude",  items: ["HCF"] },
      { cat: "Java",      items: ["SOLID Principles"] },
      { cat: "OS",        items: ["Memory Management"] },
    ]
  },
  {
    date: "2026-10-15", label: "Thursday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Graph Valid Tree"] },
      { cat: "Aptitude",  items: ["Divisibility"] },
      { cat: "Java",      items: ["Dependency Inversion Principle"] },
      { cat: "CN",        items: ["OSI Revision"] },
    ]
  },
  {
    date: "2026-10-16", label: "Friday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Topological Sort Revision"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Java",      items: ["SOLID Revision"] },
    ]
  },
  {
    date: "2026-10-17", label: "Saturday 🔥", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Course Schedule", "Course Schedule II", "Graph Valid Tree", "Minimum Height Trees", "Topological Sort Revision"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Java",      items: ["SOLID Practice"] },
    ]
  },
  {
    date: "2026-10-18", label: "Sunday", phase: "phase5",
    tasks: [
      { cat: "Mock",      items: ["Graph + Design Patterns Assessment"] },
      { cat: "Internship",items: ["Apply to 5 More Companies"] },
    ]
  },
  {
    date: "2026-10-19", label: "Monday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Implement Trie"] },
      { cat: "Aptitude",  items: ["Remainders"] },
      { cat: "Java",      items: ["Microservices Introduction"] },
      { cat: "DBMS",      items: ["Joins Revision"] },
    ]
  },
  {
    date: "2026-10-20", label: "Tuesday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Design Add and Search Words"] },
      { cat: "Aptitude",  items: ["Data Interpretation"] },
      { cat: "Java",      items: ["Monolithic vs Microservices"] },
    ]
  },
  {
    date: "2026-10-21", label: "Wednesday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Word Search II"] },
      { cat: "Aptitude",  items: ["Tables"] },
      { cat: "Java",      items: ["API Gateway Basics"] },
      { cat: "CN",        items: ["DNS Revision"] },
    ]
  },
  {
    date: "2026-10-22", label: "Thursday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Trie Revision"] },
      { cat: "Aptitude",  items: ["Bar Graph"] },
      { cat: "Java",      items: ["Service Discovery"] },
      { cat: "DBMS",      items: ["Indexes Revision"] },
    ]
  },
  {
    date: "2026-10-23", label: "Friday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Word Search"] },
      { cat: "Aptitude",  items: ["Pie Chart"] },
      { cat: "Java",      items: ["Load Balancing Basics"] },
    ]
  },
  {
    date: "2026-10-24", label: "Saturday 🔥", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Implement Trie", "Design Add Search Words", "Word Search", "Word Search II", "Trie Revision"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Java",      items: ["Microservices Architecture"] },
    ]
  },
  {
    date: "2026-10-25", label: "Sunday", phase: "phase5",
    tasks: [
      { cat: "Mock",      items: ["Trie Assessment"] },
      { cat: "Project",   items: ["Start E-Commerce Backend"] },
    ]
  },
  {
    date: "2026-10-26", label: "Monday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Binary Tree Right Side View"] },
      { cat: "Aptitude",  items: ["Caselets"] },
      { cat: "Java",      items: ["Advanced SQL"] },
      { cat: "DBMS",      items: ["Subqueries"] },
    ]
  },
  {
    date: "2026-10-27", label: "Tuesday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Lowest Common Ancestor Revision"] },
      { cat: "Aptitude",  items: ["Revision"] },
      { cat: "Java",      items: ["Window Functions"] },
      { cat: "DBMS",      items: ["CTE"] },
    ]
  },
  {
    date: "2026-10-28", label: "Wednesday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Serialize and Deserialize Binary Tree"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Java",      items: ["Query Optimization"] },
      { cat: "OS",        items: ["Scheduling Revision"] },
    ]
  },
  {
    date: "2026-10-29", label: "Thursday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Tree Revision"] },
      { cat: "Aptitude",  items: ["Mixed Questions"] },
      { cat: "Java",      items: ["Database Performance"] },
    ]
  },
  {
    date: "2026-10-30", label: "Friday", phase: "phase5",
    tasks: [
      { cat: "DSA",       items: ["Graphs + Trees Revision"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Java",      items: ["Microservices Revision"] },
    ]
  },
  {
    date: "2026-10-31", label: "Saturday 🎯 MONTH END REVIEW", phase: "phase5",
    tasks: [
      { cat: "Mock",      items: ["Full Mock: Graphs + Trees + Trie + DFS + BFS", "Aptitude 60 Questions"] },
      { cat: "Internship",items: ["✅ 30–40 Applications Sent"] },
      { cat: "Resume",    items: ["✅ Resume Version 2"] },
      { cat: "Project",   items: ["✅ Task Manager Polished", "✅ E-Commerce Backend Started"] },
    ]
  },

  // ── PHASE 6: November 2026 ────────────────────────────────────────────────
  {
    date: "2026-11-01", label: "Sunday 🔥", phase: "phase6",
    tasks: [
      { cat: "Mock",      items: ["Full Mock Test: Aptitude + DSA + Java"] },
      { cat: "Resume",    items: ["Review Resume V2"] },
      { cat: "Internship",items: ["Apply to 5 Companies"] },
    ]
  },
  {
    date: "2026-11-02", label: "Monday", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["Climbing Stairs"] },
      { cat: "Aptitude",  items: ["Percentages Revision"] },
      { cat: "Java",      items: ["DP Introduction"] },
      { cat: "Interview", items: ["What is Dynamic Programming?"] },
    ]
  },
  {
    date: "2026-11-03", label: "Tuesday", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["Min Cost Climbing Stairs"] },
      { cat: "Aptitude",  items: ["Profit & Loss"] },
      { cat: "Java",      items: ["Memoization"] },
      { cat: "DBMS",      items: ["Normalization Revision"] },
    ]
  },
  {
    date: "2026-11-04", label: "Wednesday", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["House Robber"] },
      { cat: "Aptitude",  items: ["Ratio"] },
      { cat: "Java",      items: ["Tabulation"] },
      { cat: "OS",        items: ["Deadlock"] },
    ]
  },
  {
    date: "2026-11-05", label: "Thursday", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["House Robber II"] },
      { cat: "Aptitude",  items: ["Time & Work"] },
      { cat: "Java",      items: ["DP Patterns"] },
      { cat: "CN",        items: ["DNS"] },
    ]
  },
  {
    date: "2026-11-06", label: "Friday", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["DP Revision"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Java",      items: ["DP Interview Questions"] },
    ]
  },
  {
    date: "2026-11-07", label: "Saturday 🔥", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["Climbing Stairs", "Min Cost Climbing Stairs", "House Robber", "House Robber II", "DP Revision"] },
      { cat: "Aptitude",  items: ["Mock Test"] },
      { cat: "Java",      items: ["DP Practice"] },
    ]
  },
  {
    date: "2026-11-08", label: "Sunday", phase: "phase6",
    tasks: [
      { cat: "Mock",      items: ["Java + DSA Mock Interview"] },
      { cat: "Internship",items: ["Apply to 5 Companies"] },
    ]
  },
  {
    date: "2026-11-09", label: "Monday", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["Coin Change"] },
      { cat: "Aptitude",  items: ["Probability"] },
      { cat: "Java",      items: ["Greedy vs DP"] },
    ]
  },
  {
    date: "2026-11-10", label: "Tuesday", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["Coin Change II"] },
      { cat: "Aptitude",  items: ["Permutation"] },
      { cat: "Java",      items: ["Optimization Problems"] },
    ]
  },
  {
    date: "2026-11-11", label: "Wednesday", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["Longest Increasing Subsequence"] },
      { cat: "Aptitude",  items: ["Combination"] },
      { cat: "OS",        items: ["Scheduling"] },
    ]
  },
  {
    date: "2026-11-12", label: "Thursday", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["Partition Equal Subset Sum"] },
      { cat: "Aptitude",  items: ["Number System"] },
      { cat: "Java",      items: ["Advanced DP"] },
    ]
  },
  {
    date: "2026-11-13", label: "Friday", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["DP Revision"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Interview", items: ["DP Concepts"] },
    ]
  },
  {
    date: "2026-11-14", label: "Saturday 🔥", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["Coin Change", "LIS", "Partition Equal Subset Sum", "House Robber", "Climbing Stairs"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Java",      items: ["DP Practice"] },
    ]
  },
  {
    date: "2026-11-15", label: "Sunday", phase: "phase6",
    tasks: [
      { cat: "Mock",      items: ["DP Contest"] },
      { cat: "Resume",    items: ["Update Skills"] },
    ]
  },
  {
    date: "2026-11-16", label: "Monday", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["Assign Cookies"] },
      { cat: "Aptitude",  items: ["DI"] },
      { cat: "Java",      items: ["Greedy Basics"] },
    ]
  },
  {
    date: "2026-11-17", label: "Tuesday", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["Jump Game"] },
      { cat: "Aptitude",  items: ["Bar Graph"] },
      { cat: "Java",      items: ["Greedy Pattern"] },
    ]
  },
  {
    date: "2026-11-18", label: "Wednesday", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["Jump Game II"] },
      { cat: "Aptitude",  items: ["Pie Chart"] },
      { cat: "DBMS",      items: ["Transactions"] },
    ]
  },
  {
    date: "2026-11-19", label: "Thursday", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["Gas Station"] },
      { cat: "Aptitude",  items: ["Tables"] },
      { cat: "Java",      items: ["Greedy Revision"] },
    ]
  },
  {
    date: "2026-11-20", label: "Friday", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["Greedy Revision"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Interview", items: ["Greedy Questions"] },
    ]
  },
  {
    date: "2026-11-21", label: "Saturday 🔥", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["Assign Cookies", "Jump Game", "Jump Game II", "Gas Station", "Greedy Revision"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Java",      items: ["Greedy Practice"] },
    ]
  },
  {
    date: "2026-11-22", label: "Sunday", phase: "phase6",
    tasks: [
      { cat: "Mock",      items: ["Java Backend Round Mock Interview"] },
      { cat: "Internship",items: ["Apply to 10 Companies"] },
    ]
  },
  {
    date: "2026-11-23", label: "Monday", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["Number of Provinces"] },
      { cat: "Aptitude",  items: ["Revision"] },
      { cat: "Java",      items: ["Advanced Graphs"] },
    ]
  },
  {
    date: "2026-11-24", label: "Tuesday", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["Rotting Oranges"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Java",      items: ["BFS Revision"] },
    ]
  },
  {
    date: "2026-11-25", label: "Wednesday", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["Course Schedule Revision"] },
      { cat: "Aptitude",  items: ["Mixed Questions"] },
      { cat: "Java",      items: ["DFS Revision"] },
    ]
  },
  {
    date: "2026-11-26", label: "Thursday", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["Network Delay Time"] },
      { cat: "Aptitude",  items: ["Revision"] },
      { cat: "Java",      items: ["Graph Algorithms"] },
    ]
  },
  {
    date: "2026-11-27", label: "Friday", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["Graph Revision"] },
      { cat: "Aptitude",  items: ["Mock"] },
      { cat: "Interview", items: ["Graph Questions"] },
    ]
  },
  {
    date: "2026-11-28", label: "Saturday 🔥", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["Number of Provinces", "Rotting Oranges", "Course Schedule", "Network Delay Time", "Graph Revision"] },
      { cat: "Aptitude",  items: ["Mock Test"] },
      { cat: "Java",      items: ["Graph Practice"] },
    ]
  },
  {
    date: "2026-11-29", label: "Sunday", phase: "phase6",
    tasks: [
      { cat: "Mock",      items: ["Technical + HR Mock Interview"] },
      { cat: "Resume",    items: ["Final Review"] },
      { cat: "LinkedIn",  items: ["Update Achievements"] },
    ]
  },
  {
    date: "2026-11-30", label: "Monday 🏁 November Grand Review", phase: "phase6",
    tasks: [
      { cat: "DSA",       items: ["DP Revision", "Greedy Revision", "Graphs Revision", "Trees Revision", "HashMap Revision", "Sliding Window Revision"] },
      { cat: "Java",      items: ["Spring Boot Revision", "Security Revision", "JPA Revision", "Design Patterns Revision"] },
      { cat: "Project",   items: ["✅ Task Manager Complete", "✅ E-Commerce Backend Complete"] },
      { cat: "Internship",items: ["✅ 50+ Applications"] },
      { cat: "Mock",      items: ["✅ 10+ Mock Interviews Done"] },
    ]
  },

  // ── PHASE 7: December 2026 ────────────────────────────────────────────────
  {
    date: "2026-12-01", label: "Tuesday – Final Sprint Begins", phase: "phase7",
    tasks: [
      { cat: "DSA",       items: ["Top 20 Arrays Revision Start"] },
      { cat: "Java",      items: ["Core Java Revision"] },
      { cat: "Interview", items: ["10 Java Questions", "5 DBMS Questions"] },
    ]
  },
  {
    date: "2026-12-07", label: "Monday", phase: "phase7",
    tasks: [
      { cat: "DSA",       items: ["Top 15 Strings Revision"] },
      { cat: "Java",      items: ["Collections Revision"] },
      { cat: "Interview", items: ["5 OS Questions", "5 CN Questions"] },
    ]
  },
  {
    date: "2026-12-14", label: "Monday", phase: "phase7",
    tasks: [
      { cat: "DSA",       items: ["Top 10 HashMap + Sliding Window Revision"] },
      { cat: "Java",      items: ["Multithreading Revision"] },
      { cat: "Project",   items: ["Start URL Shortener Project"] },
    ]
  },
  {
    date: "2026-12-21", label: "Monday", phase: "phase7",
    tasks: [
      { cat: "DSA",       items: ["Top 10 Binary Search + Linked List Revision"] },
      { cat: "Java",      items: ["Spring Boot + Hibernate Revision"] },
      { cat: "Project",   items: ["URL Shortener – Short URL Generation", "URL Shortener – Analytics"] },
    ]
  },
  {
    date: "2026-12-28", label: "Monday", phase: "phase7",
    tasks: [
      { cat: "DSA",       items: ["Top 10 Trees + Graphs + DP Revision"] },
      { cat: "Java",      items: ["Security + JWT Revision"] },
      { cat: "Project",   items: ["URL Shortener – Redis Cache", "URL Shortener – Authentication"] },
      { cat: "Internship",items: ["Apply to TCS, Infosys, Capgemini, Cognizant, Accenture"] },
    ]
  },

  // ── PHASE 8: January 2027 ─────────────────────────────────────────────────
  {
    date: "2027-01-05", label: "Tuesday – Placement Season", phase: "phase8",
    tasks: [
      { cat: "DSA",       items: ["1 LeetCode Medium", "1 Revision Question"] },
      { cat: "Aptitude",  items: ["30 min Aptitude"] },
      { cat: "Interview", items: ["Daily Interview Questions"] },
      { cat: "GitHub",    items: ["Pin Projects: Task Manager, E-Commerce Backend, URL Shortener"] },
    ]
  },
  {
    date: "2027-01-10", label: "Saturday – LeetCode Contest", phase: "phase8",
    tasks: [
      { cat: "Mock",      items: ["LeetCode Contest", "Mock Interview"] },
      { cat: "Internship",items: ["Apply Continuously"] },
    ]
  },
  {
    date: "2027-01-17", label: "Saturday – Full Mock", phase: "phase8",
    tasks: [
      { cat: "Mock",      items: ["Full Placement Mock Test"] },
      { cat: "Resume",    items: ["Freeze Final Resume"] },
    ]
  },
  {
    date: "2027-01-31", label: "Sunday 🏆 FINAL TARGETS", phase: "phase8",
    tasks: [
      { cat: "DSA",       items: ["150 Easy ✅", "120 Medium ✅", "20 Hard ✅", "Total ~290 Problems"] },
      { cat: "Mock",      items: ["30+ LeetCode Contests"] },
      { cat: "Project",   items: ["✅ Task Manager", "✅ E-Commerce Backend", "✅ URL Shortener"] },
      { cat: "Interview", items: ["300+ Java Questions", "150+ Spring Boot Questions", "100+ DBMS Questions", "100+ OS Questions", "100+ CN Questions"] },
    ]
  },
];

// ─── UTILS ───────────────────────────────────────────────────────────────────
function formatDate(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    weekday: "short", day: "numeric", month: "short", year: "numeric"
  });
}

function getTodayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}

function taskKey(date, cat, idx) {
  return `${date}__${cat}__${idx}`;
}

// ─── STORAGE ─────────────────────────────────────────────────────────────────
const STORAGE_KEY = "placementos-v3";

function loadState() {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    return s ? JSON.parse(s) : { checks: {}, notes: {} };
  } catch { return { checks: {}, notes: {} }; }
}

function saveState(s) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch {}
}

// ─── SUB-COMPONENTS ──────────────────────────────────────────────────────────

function TaskRow({ dateStr, cat, idx, text, checked, onToggle }) {
  const color = CAT_COLORS[cat] || "#64748b";
  return (
    <div
      onClick={onToggle}
      style={{
        display: "flex", alignItems: "flex-start", gap: 10,
        padding: "6px 8px", borderRadius: 6, cursor: "pointer",
        background: checked ? color + "11" : "transparent",
        transition: "background 0.15s",
        marginBottom: 2,
      }}
    >
      {/* checkbox */}
      <div style={{
        flexShrink: 0, marginTop: 2,
        width: 18, height: 18, borderRadius: 4,
        border: checked ? "none" : `2px solid #334155`,
        background: checked ? color : "transparent",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.15s",
      }}>
        {checked && <span style={{ color: "#fff", fontSize: 11, fontWeight: 900, lineHeight: 1 }}>✓</span>}
      </div>
      {/* text */}
      <span style={{
        flex: 1, fontSize: 13, lineHeight: 1.5,
        color: checked ? "#475569" : "#cbd5e1",
        textDecoration: checked ? "line-through" : "none",
      }}>
        {text}
      </span>
    </div>
  );
}

function CategoryBlock({ dateStr, cat, items, state, dispatch }) {
  const color = CAT_COLORS[cat] || "#64748b";
  return (
    <div style={{ marginBottom: 14 }}>
      {/* cat header */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4, paddingLeft: 2 }}>
        <div style={{ width: 6, height: 6, borderRadius: "50%", background: color, flexShrink: 0 }} />
        <span style={{ fontSize: 10, fontWeight: 800, color, letterSpacing: "0.12em", textTransform: "uppercase" }}>{cat}</span>
      </div>
      {items.map((text, i) => (
        <TaskRow
          key={i}
          dateStr={dateStr} cat={cat} idx={i} text={text}
          checked={!!state.checks[taskKey(dateStr, cat, i)]}
          onToggle={() => dispatch({ type: "TOGGLE", key: taskKey(dateStr, cat, i) })}
        />
      ))}
    </div>
  );
}

function DayCard({ day, state, dispatch, isToday, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  const phase = PHASES.find(p => p.id === day.phase);
  const pc = phase?.color || "#64748b";

  const allKeys = day.tasks.flatMap(({ cat, items }) =>
    items.map((_, i) => taskKey(day.date, cat, i))
  );
  const doneCount = allKeys.filter(k => state.checks[k]).length;
  const total = allKeys.length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;
  const allDone = total > 0 && doneCount === total;

  return (
    <div style={{
      background: "#0f172a",
      border: `1px solid ${isToday ? pc : allDone ? "#10b98133" : "#1e293b"}`,
      borderLeft: `3px solid ${allDone ? "#10b981" : pc}`,
      borderRadius: 10, marginBottom: 8, overflow: "hidden",
      boxShadow: isToday ? `0 0 20px ${pc}44` : "none",
      transition: "box-shadow 0.2s, border-color 0.2s",
    }}>
      {/* ── Header ── */}
      <div
        onClick={() => setOpen(o => !o)}
        style={{ cursor: "pointer", padding: "11px 14px", userSelect: "none" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {/* done ring */}
          <div style={{
            flexShrink: 0, width: 32, height: 32, borderRadius: "50%",
            border: `2px solid ${allDone ? "#10b981" : pc + "66"}`,
            background: allDone ? "#10b98122" : "transparent",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 13, color: allDone ? "#10b981" : pc,
            fontWeight: 800,
          }}>
            {allDone ? "✓" : pct > 0 ? `${pct}%` : ""}
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 }}>
              <span style={{ fontWeight: 700, fontSize: 13, color: "#f1f5f9", whiteSpace: "nowrap" }}>
                {formatDate(day.date)}
              </span>
              {isToday && (
                <span style={{ background: pc, color: "#fff", borderRadius: 3, fontSize: 9, fontWeight: 900, padding: "2px 6px", letterSpacing: "0.08em" }}>TODAY</span>
              )}
              {allDone && (
                <span style={{ background: "#10b98122", color: "#10b981", border: "1px solid #10b98133", borderRadius: 3, fontSize: 9, fontWeight: 700, padding: "2px 6px" }}>DONE ✓</span>
              )}
            </div>
            <div style={{ fontSize: 11, color: "#475569", marginTop: 2 }}>{day.label}</div>
          </div>

          {/* progress bar + count */}
          <div style={{ flexShrink: 0, textAlign: "right", minWidth: 60 }}>
            <div style={{ fontSize: 10, color: "#475569", marginBottom: 3 }}>{doneCount}/{total}</div>
            <div style={{ width: 60, height: 3, background: "#1e293b", borderRadius: 99, overflow: "hidden" }}>
              <div style={{ width: `${pct}%`, height: "100%", background: allDone ? "#10b981" : pc, borderRadius: 99, transition: "width 0.3s" }} />
            </div>
          </div>

          {/* chevron */}
          <span style={{
            color: "#334155", fontSize: 12, flexShrink: 0,
            display: "inline-block", transition: "transform 0.2s",
            transform: open ? "rotate(180deg)" : "rotate(0)",
          }}>▼</span>
        </div>

        {/* category dots preview (only when closed) */}
        {!open && (
          <div style={{ display: "flex", gap: 4, marginTop: 8, marginLeft: 40, flexWrap: "wrap" }}>
            {day.tasks.map(({ cat }) => (
              <span key={cat} style={{
                background: (CAT_COLORS[cat] || "#64748b") + "22",
                color: CAT_COLORS[cat] || "#64748b",
                border: `1px solid ${(CAT_COLORS[cat] || "#64748b")}44`,
                borderRadius: 3, fontSize: 9, fontWeight: 700,
                padding: "1px 5px", letterSpacing: "0.05em",
              }}>{cat}</span>
            ))}
          </div>
        )}
      </div>

      {/* ── Body ── */}
      {open && (
        <div style={{ padding: "4px 14px 14px", borderTop: "1px solid #1e293b" }}>
          <div style={{ paddingTop: 12 }}>
            {day.tasks.map(({ cat, items }) => (
              <CategoryBlock key={cat} dateStr={day.date} cat={cat} items={items} state={state} dispatch={dispatch} />
            ))}
          </div>

          {/* Notes */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#334155", marginBottom: 4, letterSpacing: "0.1em" }}>📝 NOTES / REVISION REMINDERS</div>
            <textarea
              value={state.notes[day.date] || ""}
              onChange={e => dispatch({ type: "NOTE", dateStr: day.date, val: e.target.value })}
              placeholder="Add mistakes, revision notes, links…"
              onClick={e => e.stopPropagation()}
              style={{
                width: "100%", minHeight: 60, background: "#080f1c",
                border: "1px solid #1e293b", borderRadius: 6,
                color: "#94a3b8", fontSize: 12, padding: "8px 10px",
                resize: "vertical", fontFamily: "inherit",
                boxSizing: "border-box", outline: "none",
              }}
            />
          </div>

          {/* Quick actions */}
          <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
            <button
              onClick={() => allKeys.forEach(k => dispatch({ type: "SET", key: k, val: true }))}
              style={quickBtn("#10b981")}
            >✓ Mark All Done</button>
            <button
              onClick={() => allKeys.forEach(k => dispatch({ type: "SET", key: k, val: false }))}
              style={quickBtn("#ef4444")}
            >↺ Clear All</button>
          </div>
        </div>
      )}
    </div>
  );
}

function quickBtn(color) {
  return {
    background: color + "18", border: `1px solid ${color}44`, color,
    borderRadius: 5, fontSize: 10, fontWeight: 700, padding: "4px 10px",
    cursor: "pointer", letterSpacing: "0.05em", fontFamily: "inherit",
  };
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [state, setState] = useState(loadState);
  const [activePhase, setActivePhase] = useState("all");
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [hideCompleted, setHideCompleted] = useState(false);
  const todayStr = getTodayStr();

  useEffect(() => { saveState(state); }, [state]);

  const dispatch = useCallback((action) => {
    setState(prev => {
      if (action.type === "TOGGLE") {
        return { ...prev, checks: { ...prev.checks, [action.key]: !prev.checks[action.key] } };
      }
      if (action.type === "SET") {
        return { ...prev, checks: { ...prev.checks, [action.key]: action.val } };
      }
      if (action.type === "NOTE") {
        return { ...prev, notes: { ...prev.notes, [action.dateStr]: action.val } };
      }
      return prev;
    });
  }, []);

  // ── Filter ──
  const filtered = SCHEDULE.filter(day => {
    if (activePhase !== "all" && day.phase !== activePhase) return false;
    if (catFilter !== "all" && !day.tasks.some(t => t.cat === catFilter)) return false;
    if (hideCompleted) {
      const keys = day.tasks.flatMap(({ cat, items }) => items.map((_, i) => taskKey(day.date, cat, i)));
      if (keys.length > 0 && keys.every(k => state.checks[k])) return false;
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      if (
        !day.date.includes(q) &&
        !day.label.toLowerCase().includes(q) &&
        !day.tasks.some(t => t.cat.toLowerCase().includes(q) || t.items.some(i => i.toLowerCase().includes(q)))
      ) return false;
    }
    return true;
  });

  // ── Stats ──
  let totalT = 0, doneT = 0;
  SCHEDULE.forEach(day =>
    day.tasks.forEach(({ cat, items }) =>
      items.forEach((_, i) => { totalT++; if (state.checks[taskKey(day.date, cat, i)]) doneT++; })
    )
  );
  const overallPct = totalT ? Math.round((doneT / totalT) * 100) : 0;

  // Phase stats
  const phaseStats = PHASES.map(p => {
    let t = 0, d = 0;
    SCHEDULE.filter(day => day.phase === p.id).forEach(day =>
      day.tasks.forEach(({ cat, items }) =>
        items.forEach((_, i) => { t++; if (state.checks[taskKey(day.date, cat, i)]) d++; })
      )
    );
    return { ...p, total: t, done: d, pct: t ? Math.round((d / t) * 100) : 0 };
  });

  return (
    <div style={{ minHeight: "100vh", background: "#020617", fontFamily: "'Inter', system-ui, sans-serif" }}>

      {/* ── TOP HEADER ── */}
      <div style={{
        background: "#070f1f", borderBottom: "1px solid #1e293b",
        padding: "14px 20px", position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
            {/* Brand */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 22 }}>🚀</span>
                <h1 style={{ margin: 0, fontSize: 20, fontWeight: 900, color: "#f1f5f9", letterSpacing: "-0.04em" }}>
                  Placement<span style={{ color: "#3b82f6" }}>OS</span>
                </h1>
                <span style={{ background: "#1e293b", color: "#64748b", borderRadius: 4, fontSize: 10, fontWeight: 700, padding: "2px 7px" }}>
                  Java Backend · 2027
                </span>
              </div>
              <p style={{ margin: "2px 0 0 30px", fontSize: 11, color: "#334155" }}>Track · Tick · Conquer your placement journey</p>
            </div>
            {/* Overall */}
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: overallPct === 100 ? "#10b981" : "#3b82f6", lineHeight: 1 }}>
                {overallPct}<span style={{ fontSize: 14 }}>%</span>
              </div>
              <div style={{ fontSize: 10, color: "#475569" }}>{doneT} / {totalT} tasks</div>
              <div style={{ width: 140, height: 4, background: "#1e293b", borderRadius: 99, marginTop: 4, overflow: "hidden" }}>
                <div style={{ width: `${overallPct}%`, height: "100%", background: "#3b82f6", borderRadius: 99, transition: "width 0.4s" }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── PHASE TABS ── */}
      <div style={{ background: "#070f1f", borderBottom: "1px solid #1e293b", overflowX: "auto" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "8px 20px", display: "flex", gap: 6, minWidth: "max-content" }}>
          <button
            onClick={() => setActivePhase("all")}
            style={phaseTabStyle(activePhase === "all", "#3b82f6")}
          >All Phases</button>
          {phaseStats.map(p => (
            <button key={p.id} onClick={() => setActivePhase(p.id)} style={phaseTabStyle(activePhase === p.id, p.color)}>
              {p.label.split("·")[0].trim()}
              <span style={{ marginLeft: 4, opacity: 0.7, fontSize: 9 }}>{p.pct}%</span>
            </button>
          ))}
        </div>
      </div>

      {/* ── FILTERS ── */}
      <div style={{ background: "#050c1a", borderBottom: "1px solid #1e293b", padding: "8px 20px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="🔍  Search tasks, dates, topics…"
            style={{
              flex: "1 1 200px", background: "#0f172a", border: "1px solid #1e293b",
              borderRadius: 6, color: "#cbd5e1", fontSize: 12, padding: "7px 10px",
              outline: "none", fontFamily: "inherit",
            }}
          />
          <select
            value={catFilter}
            onChange={e => setCatFilter(e.target.value)}
            style={{
              background: "#0f172a", border: "1px solid #1e293b", borderRadius: 6,
              color: "#cbd5e1", fontSize: 12, padding: "7px 10px", outline: "none",
              fontFamily: "inherit", cursor: "pointer",
            }}
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <label style={{ fontSize: 12, color: "#64748b", display: "flex", alignItems: "center", gap: 5, cursor: "pointer", userSelect: "none", whiteSpace: "nowrap" }}>
            <input
              type="checkbox"
              checked={hideCompleted}
              onChange={e => setHideCompleted(e.target.checked)}
              style={{ accentColor: "#3b82f6", width: 13, height: 13 }}
            />
            Hide completed days
          </label>
          <span style={{ fontSize: 11, color: "#334155", marginLeft: "auto" }}>
            {filtered.length} day{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {/* ── DAY LIST ── */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "16px 20px 80px" }}>
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#334155" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🎯</div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>No days match your filters</div>
            <div style={{ fontSize: 12, marginTop: 4 }}>Try clearing search or changing filters</div>
          </div>
        )}
        {filtered.map(day => (
          <DayCard
            key={day.date}
            day={day}
            state={state}
            dispatch={dispatch}
            isToday={day.date === todayStr}
            defaultOpen={day.date === todayStr}
          />
        ))}
      </div>

      {/* ── FOOTER ── */}
      <div style={{ textAlign: "center", padding: "20px", color: "#1e293b", fontSize: 10, letterSpacing: "0.05em" }}>
        PLACEMENTOS · JAVA BACKEND 2027 · BUILT TO CONQUER
      </div>
    </div>
  );
}

function phaseTabStyle(active, color) {
  return {
    background: active ? color + "20" : "transparent",
    border: `1px solid ${active ? color : "#1e293b"}`,
    color: active ? color : "#334155",
    borderRadius: 5, fontSize: 10, fontWeight: 700,
    padding: "5px 10px", cursor: "pointer",
    whiteSpace: "nowrap", letterSpacing: "0.03em",
    transition: "all 0.15s", fontFamily: "inherit",
  };
}
