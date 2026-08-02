/* ------------------------------------------------------------------
   data.js — the syllabus, the 27-week plan, and the resource links.
   Edit anything in here to reshape the plan; app.js reads it as-is.
   ------------------------------------------------------------------ */

/* ===================== RESOURCES ===================== */
const YT = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
const GO = 'https://gateoverflow.in/questions';
const GOBOOK = 'https://gateoverflow.in/book';
const NPTEL = 'https://nptel.ac.in/courses';
const TUFA2Z = 'https://takeuforward.org/strivers-a2z-dsa/strivers-a2z-dsa-course-sheet-2';
const TUFPLUS = 'https://takeuforward.org/plus';

/* ===================== SYLLABUS ===================== */
const SECTIONS = [
  {id:'ga', name:'General Aptitude', marks:15,
   note:'Not in the CS syllabus PDF — it is a separate 15-mark section of every GATE paper.',
   res:[
     {k:'PYQ', t:'GO PDF — General Aptitude volume, every past aptitude question', u:GOBOOK},
     {k:'Video', t:'GATE aptitude previous-year questions, solved', u:YT('gate general aptitude previous year questions solved')},
     {k:'Book', t:'R.S. Aggarwal, Quantitative Aptitude — do only the GATE-style chapters'},
   ],
   topics:[
    {id:'ga1', name:'Quantitative aptitude', h:4, sub:['Ratios, proportions, mixtures','Percentages, profit and loss','Time-speed-distance and work','Permutations and combinations','Basic probability','Number properties, LCM and HCF']},
    {id:'ga2', name:'Verbal aptitude and reading comprehension', h:4, sub:['Inference and tone questions on a passage','Sentence completion and grammar','Word meaning in context','Verbal analogies','Identifying assumptions in an argument']},
    {id:'ga3', name:'Analytical and spatial reasoning', h:4, sub:['Number and letter series','Syllogisms and logical deduction','Cubes, dice, paper folding, mirror images','Direction sense and seating arrangement','Data sufficiency']},
    {id:'ga4', name:'Data interpretation', h:4, sub:['Bar, pie and line charts','Tables with several conditions','Percentage change and averages read off charts','Questions spanning two linked charts']},
   ]},

  {id:'em', name:'Engineering Mathematics', marks:13,
   res:[
     {k:'Book', t:'Kenneth Rosen, Discrete Mathematics and Its Applications — the standard for sections 1–4'},
     {k:'Video', t:'Discrete mathematics for GATE CSE — full playlist', u:YT('discrete mathematics gate cse full playlist')},
     {k:'Course', t:'NPTEL — Discrete Mathematics, and Probability & Statistics (IIT lectures)', u:NPTEL},
     {k:'Video', t:'Linear algebra and probability for GATE CSE', u:YT('linear algebra probability gate cse lectures')},
     {k:'PYQ', t:'GATE Overflow — Engineering Mathematics category', u:GO},
   ],
   topics:[
    {id:'em1', name:'Propositional logic', h:3, sub:['Connectives and truth tables','Tautology, contradiction, satisfiability','Logical equivalences and De Morgan','Implication, converse, inverse, contrapositive','CNF and DNF','Inference rules — modus ponens, resolution']},
    {id:'em2', name:'First order logic', h:2, sub:['Quantifiers and their scope','Negating quantified statements','Translating English into FOL','Validity vs satisfiability','Order-of-quantifier traps']},
    {id:'em3', name:'Sets, relations, functions', h:3, sub:['Set operations, power set, cardinality','Reflexive, symmetric, transitive, antisymmetric','Equivalence relations and partitions','Reflexive and transitive closure','Injective, surjective, bijective','Counting functions and relations on finite sets']},
    {id:'em4', name:'Partial orders and lattices', h:3, sub:['Posets and Hasse diagrams','Chains, antichains, comparability','LUB and GLB','Lattice, bounded, distributive, complemented','Total vs partial order','Counting posets and lattices on small sets']},
    {id:'em5', name:'Monoids, groups', h:3, sub:['Closure, associativity, identity, inverse','Semigroup, monoid, group, abelian group','Order of an element and of a group','Subgroups and Lagrange\u2019s theorem','Cyclic groups','Checking axioms fast from an operation table']},
    {id:'em6', name:'Graphs: connectivity, matching, colouring', h:4, sub:['Handshaking lemma and degree sequences','Connectivity, cut vertices, bridges','Trees, spanning trees, Cayley\u2019s formula','Bipartite graphs and matching','Chromatic number and planarity, Euler\u2019s formula','Euler and Hamiltonian paths']},
    {id:'em7', name:'Combinatorics: counting', h:3, sub:['Sum and product rules','Permutations and combinations with repetition','Pigeonhole principle','Inclusion\u2013exclusion','Derangements','Binomial theorem and identities']},
    {id:'em8', name:'Recurrence relations, generating functions', h:3, sub:['Linear homogeneous with constant coefficients','Characteristic roots including repeated roots','Particular solutions for non-homogeneous cases','Substitution and iteration','Generating functions and coefficient extraction']},
    {id:'em9', name:'Matrices, determinants, linear systems', h:3, sub:['Rank via elementary row operations','Determinant properties and shortcuts','Unique, infinite or no solution','Gauss elimination and LU decomposition','Inverse and adjoint']},
    {id:'em10', name:'Eigenvalues, eigenvectors, LU decomposition', h:3, sub:['Characteristic polynomial','Trace and determinant from eigenvalues','Eigenvalues of A^k, A inverse, A transpose','Eigenvectors and independence, diagonalizability','Cayley\u2013Hamilton theorem','Symmetric and special matrices']},
    {id:'em11', name:'Limits, continuity and differentiability', h:2, sub:['Standard limits and L\u2019H\u00f4pital','Types of discontinuity','Differentiability implies continuity, not the reverse','Piecewise functions at the joint']},
    {id:'em12', name:'Maxima and minima, mean value theorem', h:2, sub:['Critical points, first and second derivative tests','Global extrema on a closed interval','Rolle\u2019s theorem and the mean value theorem','Increasing and decreasing intervals']},
    {id:'em13', name:'Integration', h:2, sub:['Definite integral properties','Area under a curve','Substitution and integration by parts','Improper integrals']},
    {id:'em14', name:'Random variables and distributions', h:4, sub:['PMF, PDF, CDF; discrete vs continuous','Expectation and variance','Uniform, binomial, Poisson','Exponential and memorylessness','Normal distribution and standardisation','Linearity of expectation as a shortcut']},
    {id:'em15', name:'Mean, median, mode, standard deviation', h:2, sub:['Computing all four from a data set','Variance and standard deviation','Effect of shifting and scaling data','Comparing distributions']},
    {id:'em16', name:'Conditional probability and Bayes\u2019 theorem', h:3, sub:['Conditional probability and independence','Multiplication rule and tree diagrams','Total probability theorem','Bayes\u2019 theorem','Mutually exclusive vs independent — the classic trap']},
   ]},

  {id:'dl', name:'Digital Logic', marks:6,
   res:[
     {k:'Video', t:'Neso Academy — Digital Electronics, full playlist', u:YT('neso academy digital electronics playlist')},
     {k:'Video', t:'Gate Smashers — Digital Electronics for GATE', u:YT('gate smashers digital electronics gate')},
     {k:'Book', t:'M. Morris Mano, Digital Design — chapters on minimization, combinational and sequential logic'},
     {k:'PYQ', t:'GATE Overflow — Digital Logic category', u:GO},
   ],
   topics:[
    {id:'dl1', name:'Boolean algebra and minimization', h:5, sub:['Postulates and theorems','SOP, POS and canonical forms','K-map up to 5 variables, don\u2019t-care conditions','Prime and essential prime implicants','Quine\u2013McCluskey tabular method','Functional completeness, NAND and NOR realization']},
    {id:'dl2', name:'Design of combinational circuits', h:5, sub:['Multiplexers and function realization with a MUX','Decoders, encoders, priority encoder','Ripple carry and carry lookahead adders','Magnitude comparators','Static and dynamic hazards','Implementation with ROM, PLA, PAL']},
    {id:'dl3', name:'Design of sequential circuits', h:5, sub:['SR, JK, D, T flip-flops and excitation tables','Flip-flop conversion','Synchronous, asynchronous and mod-N counters','Shift registers, ring and Johnson counters','State diagram, state table, state minimization','Mealy vs Moore','Setup and hold time, maximum clock frequency']},
    {id:'dl4', name:'Number representation and arithmetic', h:5, sub:['Base conversion, r\u2019s and (r-1)\u2019s complement','Signed magnitude, 1\u2019s and 2\u2019s complement','Overflow detection','IEEE 754 single and double precision','Normalization, bias, range and precision','Floating point addition and rounding error']},
   ]},

  {id:'coa', name:'Computer Organization & Architecture', marks:8,
   res:[
     {k:'Video', t:'Gate Smashers — Computer Organization and Architecture', u:YT('gate smashers computer organization architecture playlist')},
     {k:'Course', t:'NPTEL — Computer Architecture and Organization (IIT lectures)', u:NPTEL},
     {k:'Book', t:'Carl Hamacher, Computer Organization — plus Patterson & Hennessy for pipelining'},
     {k:'PYQ', t:'GATE Overflow — CO & Architecture category', u:GO},
   ],
   topics:[
    {id:'coa1', name:'Instruction set and addressing modes', h:4, sub:['RISC vs CISC','Instruction formats and encoding','Addressing modes and effective address','Instruction cycle and micro-operations','Program size and memory access counting']},
    {id:'coa2', name:'Design of arithmetic and logic unit', h:3, sub:['Adder and subtractor design','Booth\u2019s multiplication algorithm','Restoring and non-restoring division','Speed comparison of adder designs','Floating point arithmetic unit']},
    {id:'coa3', name:'Control unit', h:4, sub:['Hardwired control unit design','Microprogrammed control: horizontal vs vertical','Control memory and microinstruction sequencing','Speed and flexibility trade-off','Counting control signals and microinstruction width']},
    {id:'coa4', name:'Memory interfacing and hierarchy', h:4, sub:['Memory chip organization and address decoding','Number of chips needed for a given capacity','Hierarchy levels and access times','Average memory access time','Memory interleaving']},
    {id:'coa5', name:'Cache memory mapping', h:5, sub:['Direct, fully associative, set associative mapping','Splitting the address into tag, index, offset','Hit ratio and effective access time','Write-through vs write-back, write allocate','Replacement policies: LRU, FIFO, optimal','Multilevel cache AMAT calculations']},
    {id:'coa6', name:'I/O interface: interrupt and DMA', h:3, sub:['Programmed, interrupt-driven and DMA transfer','Interrupt priority and vectored interrupts','DMA cycle stealing vs burst mode','Bus arbitration schemes','I/O throughput and CPU overhead calculations']},
    {id:'coa7', name:'Instruction pipelining and hazards', h:5, sub:['Speedup, throughput and efficiency of a k-stage pipeline','Structural, data and control hazards','Operand forwarding and stall cycles','Branch prediction and delay slots','Non-uniform stage delays with register overhead','Superscalar and out-of-order basics']},
   ]},

  {id:'pds', name:'Programming & Data Structures', marks:11,
   res:[
     {k:'TUF+', t:'Striver A2Z — arrays, linked lists, stacks and queues, trees, heaps, graphs. Your strongest asset here.', u:TUFA2Z},
     {k:'Video', t:'C pointers, arrays and structures for GATE', u:YT('c programming pointers gate cse lectures')},
     {k:'Book', t:'Kernighan & Ritchie, The C Programming Language — chapters 5 and 6 especially'},
     {k:'PYQ', t:'GATE Overflow — Programming and DS category', u:GO},
   ],
   tuf:'This is where your TUF+ subscription pays for itself. Do the A2Z steps on arrays, linked lists, stacks/queues, binary trees, BST, heaps and graphs. Two adjustments for GATE: write the code in C, not C++ (GATE questions are C), and pay more attention to counting comparisons, pointer output prediction and structure sizes than to solving the problem — GATE asks about the mechanics, not the solution.',
   topics:[
    {id:'pds1', name:'Programming in C', h:6, sub:['Pointers, pointer arithmetic, double pointers','Arrays vs pointers, 2D array address calculation','Strings and character arrays','Structures, unions, self-referential structures','Storage classes, scope and lifetime','Call by value vs call by reference, function pointers','Operator precedence and evaluation order traps']},
    {id:'pds2', name:'Recursion', h:4, sub:['Recursion tree and the call stack','Tail vs non-tail recursion','Writing the recurrence for a recursive function','Output prediction with static and global variables','Mutual and nested recursion']},
    {id:'pds3', name:'Stacks and queues', h:4, sub:['Array and linked implementations','Infix, postfix, prefix conversion and evaluation','Balanced parentheses and valid stack permutations','Circular queue, full and empty conditions','Deque and priority queue basics','Stack using two queues and the reverse']},
    {id:'pds4', name:'Linked lists', h:4, sub:['Singly, doubly and circular lists','Insertion, deletion, reversal','Pointer-manipulation output questions','Floyd cycle detection','Array vs linked list per operation']},
    {id:'pds5', name:'Trees and binary search trees', h:6, sub:['Height, node count bounds, terminology','Traversals and reconstruction from two traversals','BST search, insert, delete and their costs','Counting distinct binary trees and BSTs (Catalan)','AVL rotations and height bounds','Complete, full and threaded binary trees']},
    {id:'pds6', name:'Binary heaps', h:3, sub:['Heap property and array representation','Why build-heap is O(n)','Insert, delete-min and heapify costs','Heap sort','k-th largest and merge-k patterns']},
    {id:'pds7', name:'Graphs: representation and basics', h:3, sub:['Adjacency matrix vs adjacency list trade-offs','Directed, undirected and weighted graphs','Degree, path, cycle, connected components','DAGs and topological ordering basics']},
   ]},

  {id:'alg', name:'Algorithms', marks:8,
   res:[
     {k:'TUF+', t:'Striver A2Z — sorting, binary search, greedy, DP, graphs. Use the video + practice pairs.', u:TUFA2Z},
     {k:'Video', t:'Abdul Bari — Algorithms, full playlist', u:YT('abdul bari algorithms full playlist')},
     {k:'Course', t:'NPTEL — Data Structures and Algorithms (IIT lectures)', u:NPTEL},
     {k:'Book', t:'Cormen (CLRS) — selected chapters only, not cover to cover'},
     {k:'PYQ', t:'GATE Overflow — Algorithms category', u:GO},
   ],
   tuf:'TUF+ teaches you to solve problems. GATE asks you to analyse them: exact comparison counts, recurrence solving, which invariant holds after k iterations, worst-case input construction. Use TUF+ for the intuition and coding, then do the GATE Overflow questions for the same topic — the gap between the two is exactly what you need to close.',
   topics:[
    {id:'alg1', name:'Asymptotic complexity', h:4, sub:['Big-O, Omega, Theta, little-o definitions','Ordering functions by growth rate','Master theorem, all three cases','Recurrences by substitution and recursion tree','Best, average and worst case distinctions','Space complexity including the recursion stack']},
    {id:'alg2', name:'Searching and sorting', h:5, sub:['Linear and binary search variants','Bubble, insertion, selection: comparison and swap counts','Merge sort and counting inversions','Quicksort partitioning, worst and average case','Heap sort, counting sort, radix sort, bucket sort','Stability, in-place property, the comparison lower bound']},
    {id:'alg3', name:'Hashing', h:3, sub:['Hash functions and load factor','Separate chaining','Linear probing, quadratic probing, double hashing','Primary and secondary clustering','Successful vs unsuccessful search cost','Deletion in open addressing']},
    {id:'alg4', name:'Greedy', h:4, sub:['Exchange argument and proving correctness','Activity selection and fractional knapsack','Huffman coding','Job sequencing with deadlines','Cases where greedy fails, e.g. 0/1 knapsack']},
    {id:'alg5', name:'Divide and conquer', h:4, sub:['Setting up and solving the recurrence','Binary search, merge sort, quicksort','Max-min and Strassen\u2019s matrix multiplication','Closest pair of points','Median of medians selection']},
    {id:'alg6', name:'Dynamic programming', h:6, sub:['Optimal substructure and overlapping subproblems','Memoization vs tabulation','0/1 knapsack, LCS, LIS, matrix chain multiplication','Coin change, rod cutting, edit distance','Bellman-Ford and Floyd-Warshall seen as DP','Counting states and transitions to get complexity']},
    {id:'alg7', name:'Graph traversals', h:4, sub:['BFS and DFS mechanics','Tree, back, forward and cross edges','Discovery and finish times','Cycle detection, directed and undirected','Connected and strongly connected components, Kosaraju','Topological sort and bipartite checking']},
    {id:'alg8', name:'Minimum spanning trees', h:3, sub:['Cut property and cycle property','Prim\u2019s with array vs heap: the complexities','Kruskal\u2019s with union-find and path compression','When the MST is unique','What happens to the MST when a weight changes']},
    {id:'alg9', name:'Shortest paths', h:4, sub:['Dijkstra and why negative weights break it','Bellman-Ford and negative cycle detection','Floyd-Warshall for all pairs','Shortest path in a DAG via topological order','Counting relaxations — a common GATE question']},
   ]},

  {id:'toc', name:'Theory of Computation', marks:8,
   res:[
     {k:'Video', t:'Neso Academy — Theory of Computation, full playlist', u:YT('neso academy theory of computation playlist')},
     {k:'Course', t:'NPTEL — Theory of Computation (IIT lectures)', u:NPTEL},
     {k:'Book', t:'Peter Linz, An Introduction to Formal Languages and Automata — the best fit for GATE'},
     {k:'PYQ', t:'GATE Overflow — Theory of Computation category', u:GO},
   ],
   tuf:'TUF+ does not cover this at all — it is not an interview subject. Same for Compiler Design and most of Digital Logic. These three are pure GATE territory and need their own sources.',
   topics:[
    {id:'toc1', name:'Regular expressions and finite automata', h:6, sub:['DFA construction and the formal 5-tuple','NFA, \u03b5-NFA and subset construction','DFA minimization by table filling','Regular expression to automaton and back','Counting the minimum number of states','Moore and Mealy machines']},
    {id:'toc2', name:'Regular languages and pumping lemma', h:5, sub:['Closure properties of regular languages','Proving non-regularity with the pumping lemma','Myhill\u2013Nerode theorem and equivalence classes','Decidable problems for regular languages','Left-linear and right-linear grammars']},
    {id:'toc3', name:'Context-free grammars and PDA', h:6, sub:['Derivations, parse trees, ambiguity','Leftmost and rightmost derivations','Simplification, Chomsky and Greibach normal forms','PDA acceptance by final state vs empty stack','Deterministic vs non-deterministic PDA','Converting a CFG to a PDA']},
    {id:'toc4', name:'Context-free languages and pumping lemma', h:4, sub:['Closure properties of CFL and DCFL','Pumping lemma for context-free languages','Inherently ambiguous languages','Decidable and undecidable problems for CFLs','Placement in the Chomsky hierarchy']},
    {id:'toc5', name:'Turing machines and undecidability', h:6, sub:['Turing machine variants and their equivalence','Recursive vs recursively enumerable languages','The halting problem and reductions','Rice\u2019s theorem','Closure properties of REC and RE','Countability and the Post correspondence problem']},
   ]},

  {id:'cd', name:'Compiler Design', marks:5,
   res:[
     {k:'Video', t:'Gate Smashers — Compiler Design for GATE', u:YT('gate smashers compiler design playlist')},
     {k:'Course', t:'NPTEL — Compiler Design (IISc / IIT lectures)', u:NPTEL},
     {k:'Book', t:'Aho, Lam, Sethi, Ullman (Dragon book) — parsing and SDT chapters only'},
     {k:'PYQ', t:'GATE Overflow — Compiler Design category', u:GO},
   ],
   topics:[
    {id:'cd1', name:'Lexical analysis', h:3, sub:['Tokens, patterns, lexemes','Regular definitions and transition diagrams','Longest-match rule and lookahead','Input buffering','Counting tokens in a code fragment']},
    {id:'cd2', name:'Parsing', h:7, sub:['Top-down parsing, recursive descent, backtracking','FIRST and FOLLOW sets','LL(1) parse table and conflicts','Removing left recursion, left factoring','LR(0) items and the canonical collection','SLR(1), CLR(1), LALR(1) tables and their conflicts','Grammar class hierarchy and counting states']},
    {id:'cd3', name:'Syntax-directed translation', h:4, sub:['Synthesized vs inherited attributes','S-attributed and L-attributed definitions','Annotated parse trees and evaluation order','SDT during top-down and bottom-up parsing','Type checking and coercion']},
    {id:'cd4', name:'Runtime environments', h:3, sub:['Activation records and stack layout','Static vs dynamic scope','Call by value, reference, name, value-result','Static and dynamic links, display','Heap allocation and garbage collection basics']},
    {id:'cd5', name:'Intermediate code generation', h:3, sub:['Three address code; quadruples, triples, indirect triples','Syntax trees and DAG representation','Translating expressions and control flow','Boolean expressions and backpatching','Array and pointer address computation']},
    {id:'cd6', name:'Local optimisation and data flow analyses', h:4, sub:['Basic blocks and the flow graph','Constant folding and constant propagation','Common subexpression elimination, copy propagation','Liveness analysis and dead code elimination','Available expressions and reaching definitions','Loop invariant code motion, strength reduction, peephole']},
   ]},

  {id:'os', name:'Operating System', marks:9,
   res:[
     {k:'Video', t:'Gate Smashers — Operating System, full playlist', u:YT('gate smashers operating system playlist')},
     {k:'Course', t:'NPTEL — Operating Systems (IIT Bombay lectures)', u:NPTEL},
     {k:'Book', t:'Silberschatz & Galvin, Operating System Concepts — chapters 3\u20135, 7\u201310'},
     {k:'TUF+', t:'TUF+ Core Subjects — Operating Systems (interview depth)', u:TUFPLUS},
     {k:'PYQ', t:'GATE Overflow — Operating System category', u:GO},
   ],
   tuf:'TUF+ core OS is a good first exposure — it will teach you what a semaphore and a page table are. It will not get you GATE marks on its own, because GATE asks numericals: effective access time with TLB and page faults, exact page table sizes, safe sequences in Banker\u2019s algorithm, ordering constraints built from semaphores. Watch TUF+ first if the topic is new, then move to the GATE material.',
   topics:[
    {id:'os1', name:'System calls, processes, threads', h:4, sub:['System call mechanism, user vs kernel mode','Process states and the PCB','Context switch cost','fork, exec, wait, exit — counting processes','User vs kernel threads, multithreading models']},
    {id:'os2', name:'IPC, concurrency and synchronization', h:6, sub:['Race conditions and critical section requirements','Peterson\u2019s solution and hardware instructions','Binary and counting semaphores, and their pitfalls','Producer-consumer, readers-writers, dining philosophers','Mutex, monitors, condition variables','Enforcing an execution order with semaphores — asked almost every year']},
    {id:'os3', name:'Deadlock', h:4, sub:['The four necessary conditions','Resource allocation graph and cycle detection','Banker\u2019s algorithm and safe sequences','Prevention, avoidance, detection, recovery','Minimum resources for deadlock freedom — formula questions']},
    {id:'os4', name:'CPU and I/O scheduling', h:4, sub:['FCFS, SJF, SRTF, priority, round robin','Turnaround, waiting and response time computations','Preemptive vs non-preemptive, Gantt charts','Convoy effect, starvation, aging','Multilevel queue and feedback queue','Disk scheduling: FCFS, SSTF, SCAN, C-SCAN, LOOK']},
    {id:'os5', name:'Memory management', h:4, sub:['Contiguous allocation: first, best, worst fit','Internal and external fragmentation','Paging, page table, TLB, effective access time','Multilevel and inverted page tables','Segmentation and segmented paging','Address translation bit-splitting calculations']},
    {id:'os6', name:'Virtual memory', h:5, sub:['Demand paging and page fault handling','FIFO, LRU, optimal and clock replacement','Belady\u2019s anomaly','Frame allocation, working set, thrashing','Effective access time including page fault service']},
    {id:'os7', name:'File systems', h:3, sub:['Contiguous, linked and indexed allocation','Inode structure and maximum file size calculations','Directory structures','Free space management: bit vector, linked list','Counting disk accesses for a file operation']},
   ]},

  {id:'db', name:'Databases', marks:8,
   res:[
     {k:'Video', t:'Gate Smashers — DBMS, full playlist', u:YT('gate smashers dbms playlist')},
     {k:'Course', t:'NPTEL — Database Management Systems (IIT lectures)', u:NPTEL},
     {k:'Book', t:'Korth, Silberschatz & Sudarshan, Database System Concepts'},
     {k:'TUF+', t:'TUF+ Core Subjects — DBMS (interview depth)', u:TUFPLUS},
     {k:'PYQ', t:'GATE Overflow — Databases category', u:GO},
   ],
   tuf:'TUF+ covers normalization and indexing at the level an interviewer asks about. GATE goes further: finding every candidate key from an FD set, checking lossless-join and dependency preservation, B+ tree order from block size, precedence graphs for view serializability. Treat TUF+ as the warm-up.',
   topics:[
    {id:'db1', name:'ER model', h:3, sub:['Entities, attributes, relationships','Cardinality and participation constraints','Weak entities and identifying relationships','Generalization, specialization, aggregation','ER to relational schema, minimum number of tables']},
    {id:'db2', name:'Relational model: algebra and tuple calculus', h:5, sub:['Select, project, union, difference, Cartesian product','Natural, theta, equi and outer joins','The division operator and what it expresses','Tuple relational calculus and safety','Equivalent expressions and output cardinality']},
    {id:'db3', name:'SQL', h:4, sub:['SELECT with WHERE, GROUP BY, HAVING','Joins and outer joins','Nested and correlated subqueries','Aggregates and NULL behaviour','EXISTS, IN, ANY, ALL','Predicting exact output rows — the usual question format']},
    {id:'db4', name:'Integrity constraints and normal forms', h:5, sub:['Super key, candidate key, primary key, foreign key','Functional dependencies and attribute closure','Finding all candidate keys quickly','Canonical cover and equivalence of FD sets','1NF, 2NF, 3NF, BCNF, 4NF','Lossless join and dependency preserving decomposition']},
    {id:'db5', name:'File organization and indexing', h:5, sub:['Heap, sequential and hashed file organization','Dense vs sparse, primary, secondary, clustering index','Multilevel indexing','B tree vs B+ tree, computing the order','Insertion, deletion, splits and merges','Counting block accesses for a query']},
    {id:'db6', name:'Transactions and concurrency control', h:6, sub:['ACID properties','Serial, serializable, recoverable, cascadeless schedules','Conflict serializability and the precedence graph','View serializability','Two-phase locking: basic, strict, rigorous','Timestamp ordering and Thomas write rule','Deadlock handling: wait-die, wound-wait']},
   ]},

  {id:'cn', name:'Computer Networks', marks:8,
   res:[
     {k:'Video', t:'Gate Smashers — Computer Networks, full playlist', u:YT('gate smashers computer networks playlist')},
     {k:'Course', t:'NPTEL — Computer Networks (IIT lectures)', u:NPTEL},
     {k:'Book', t:'Kurose & Ross, Computer Networking — with Forouzan for the data link layer'},
     {k:'TUF+', t:'TUF+ Core Subjects — Computer Networks (interview depth)', u:TUFPLUS},
     {k:'PYQ', t:'GATE Overflow — Computer Networks category', u:GO},
   ],
   tuf:'TUF+ networks is conceptual — good for the OSI model, TCP vs UDP, DNS. GATE networks is arithmetic: sliding window efficiency, subnet and CIDR calculations, fragmentation offsets, congestion window evolution. Budget most of your networks time for numericals.',
   topics:[
    {id:'cn1', name:'Principles of layering', h:2, sub:['OSI vs TCP/IP layers and their functions','Encapsulation and headers per layer','Connection oriented vs connectionless service','Protocol data units at each layer']},
    {id:'cn2', name:'Switching and performance metrics', h:4, sub:['Circuit, packet and virtual circuit switching','Datagram vs virtual circuit trade-offs','Transmission, propagation, queuing, processing delay','Bandwidth-delay product','End-to-end delay with store-and-forward']},
    {id:'cn3', name:'Data link layer', h:5, sub:['Framing, bit stuffing and byte stuffing','Parity, checksum, CRC polynomial division','Hamming code and single-bit correction','Stop-and-wait, go-back-N, selective repeat efficiency','Window size and sequence number bits','ALOHA, slotted ALOHA, CSMA/CD','Ethernet frame format, minimum frame size, collision domain']},
    {id:'cn4', name:'Distance vector and link state routing', h:4, sub:['Distance vector, Bellman-Ford, count to infinity','Split horizon and poisoned reverse','Link state, Dijkstra, LSA flooding','Building routing tables from a topology','RIP vs OSPF characteristics']},
    {id:'cn5', name:'IPv4: fragmentation, CIDR, NAT', h:5, sub:['IPv4 header fields','Fragmentation, MTU and offset calculations','Classful vs classless, CIDR notation','Subnetting, supernetting, mask, host count, broadcast address','NAT and private address ranges','ARP, DHCP and ICMP basics']},
    {id:'cn6', name:'TCP flow and congestion control', h:5, sub:['TCP segment header, sequence and ack numbers','Three-way handshake and connection teardown','Sliding window flow control','Slow start, congestion avoidance, fast retransmit and recovery','Tracing congestion window over time','Timeout and RTT estimation','TCP vs UDP']},
    {id:'cn7', name:'Socket API', h:2, sub:['socket, bind, listen, accept, connect, send, recv','Order of calls for a TCP client and server','Ports, sockets and connection identification','Blocking behaviour and the connection queue']},
    {id:'cn8', name:'DNS and HTTP', h:3, sub:['DNS hierarchy, iterative vs recursive resolution','Record types and caching','HTTP methods, status codes, request/response format','Persistent vs non-persistent connections and RTT counting','Cookies, proxies, HTTPS basics']},
   ]},
];

const TOPIC = {};
SECTIONS.forEach(s => s.topics.forEach(t => TOPIC[t.id] = {...t, section:s.name, sid:s.id}));
const SEC = {}; SECTIONS.forEach(s => SEC[s.id] = s);

/* ===================== PLAN ===================== */
const PY = 'Solve every GATE question on this week\u2019s topics (2015\u20132026)';
const SHEET = 'Write the one-page summary sheet for this week';
const TEST = 'Sunday: 25-question timed sectional test';

const WEEKS = [
  {n:1, label:'Aug 3 – 9', phase:1, focus:'C and recursion', topics:['pds1','pds2','em3'],
   tasks:[PY, SHEET, 'Start the error ledger: one page per subject, every wrong answer goes in it']},
  {n:2, label:'Aug 10 – 16', phase:1, focus:'Linear structures', topics:['pds3','pds4','em1'],
   tasks:[PY, SHEET, 'Register on GOAPS — the application portal opens 14 Aug']},
  {n:3, label:'Aug 17 – 23', phase:1, focus:'Trees, heaps, graphs', topics:['pds5','pds6','pds7','em2'],
   tasks:[PY, SHEET, TEST]},
  {n:4, label:'Aug 24 – 30', phase:1, focus:'Boolean logic and combinational design', topics:['dl1','dl2','em4'],
   tasks:[PY, SHEET, TEST]},
  {n:5, label:'Aug 31 – Sep 6', phase:1, focus:'Sequential circuits and number systems', topics:['dl3','dl4','em5'],
   tasks:[PY, SHEET, 'Subject test: Digital Logic, full syllabus, 1 hour']},
  {n:6, label:'Sep 7 – 13', phase:1, focus:'Complexity, sorting, hashing', topics:['alg1','alg2','alg3','em7'],
   tasks:[PY, SHEET, TEST]},
  {n:7, label:'Sep 14 – 20', phase:1, focus:'Design techniques', topics:['alg4','alg5','alg6','em8'],
   tasks:[PY, SHEET, TEST]},
  {n:8, label:'Sep 21 – 27', phase:1, focus:'Graph algorithms', topics:['alg7','alg8','alg9','em6'],
   tasks:[PY, SHEET, 'Subject test: Algorithms and Data Structures', 'Confirm the GOAPS application is submitted — window closes 30 Sep']},
  {n:9, label:'Sep 28 – Oct 4', phase:1, focus:'Instructions, ALU, control unit', topics:['coa1','coa2','coa3','em9'],
   tasks:[PY, SHEET, TEST]},
  {n:10, label:'Oct 5 – 11', phase:1, focus:'Memory, I/O, pipelining', topics:['coa4','coa5','coa6','coa7','em10'],
   tasks:[PY, SHEET, 'Subject test: Computer Organization']},
  {n:11, label:'Oct 12 – 18', phase:1, focus:'Regular languages', topics:['toc1','toc2','em11'],
   tasks:[PY, SHEET, TEST]},
  {n:12, label:'Oct 19 – 25', phase:1, focus:'CFLs, Turing machines, undecidability', topics:['toc3','toc4','toc5','em12'],
   tasks:[PY, SHEET, 'Subject test: Theory of Computation']},
  {n:13, label:'Oct 26 – Nov 1', phase:1, focus:'Processes, synchronization, deadlock', topics:['os1','os2','os3','em13'],
   tasks:[PY, SHEET, TEST]},
  {n:14, label:'Nov 2 – 8', phase:1, focus:'Scheduling and memory', topics:['os4','os5','os6','os7','em14'],
   tasks:[PY, SHEET, 'Subject test: Operating Systems']},
  {n:15, label:'Nov 9 – 15', phase:1, focus:'Relational model and SQL', topics:['db1','db2','db3','em15'],
   tasks:[PY, SHEET, TEST]},
  {n:16, label:'Nov 16 – 22', phase:1, focus:'Normalization, indexing, transactions', topics:['db4','db5','db6','em16'],
   tasks:[PY, SHEET, 'Subject test: Databases', 'Half-way audit: which subjects are below 60% on previous-year questions?']},
  {n:17, label:'Nov 23 – 29', phase:1, focus:'Layering, switching, data link', topics:['cn1','cn2','cn3','cn4'],
   tasks:[PY, SHEET, TEST]},
  {n:18, label:'Nov 30 – Dec 6', phase:1, focus:'IP, TCP, application layer', topics:['cn5','cn6','cn7','cn8'],
   tasks:[PY, SHEET, 'Subject test: Computer Networks']},
  {n:19, label:'Dec 7 – 13', phase:1, focus:'Lexing and parsing', topics:['cd1','cd2'],
   tasks:[PY, SHEET, 'Drill LL(1), SLR and LALR table construction until it is mechanical']},
  {n:20, label:'Dec 14 – 20', phase:1, focus:'Translation and optimisation', topics:['cd3','cd4','cd5','cd6'],
   tasks:[PY, SHEET, 'Subject test: Compiler Design', 'First pass is done — read every summary sheet end to end']},
  {n:21, label:'Dec 21 – 27', phase:2, focus:'Aptitude sweep, second pass begins', load:20, topics:['ga1','ga2','ga3','ga4'],
   tasks:['Full-length mock #1 on Sunday, one 3-hour sitting','Second pass: Digital Logic and Computer Organization from your summary sheets','Two hours analysing mock #1 — every wrong answer into the error ledger']},
  {n:22, label:'Dec 28 – Jan 3', phase:2, focus:'Second pass: DS, Algorithms, TOC', load:20, topics:[],
   tasks:['Second pass: Data Structures, Algorithms, Theory of Computation','Re-solve every error-ledger question for these three subjects','Full-length mock #2 with two hours of analysis','Rebuild any summary sheet that failed you in the mock']},
  {n:23, label:'Jan 4 – 10', phase:2, focus:'Second pass: OS, DBMS, CN, Compilers', load:20, topics:[],
   tasks:['Second pass: Operating Systems, Databases, Networks, Compiler Design','Re-solve the error ledger for these four subjects','Full-length mock #3 with two hours of analysis','Numerical speed drill: cache, pipelining, subnetting, TCP windows']},
  {n:24, label:'Jan 11 – 17', phase:2, focus:'Maths, aptitude, full papers', load:22, topics:[],
   tasks:['Second pass: Engineering Mathematics and General Aptitude','GATE 2024, 2025 and 2026 CS papers under full exam conditions','Full-length mock #4 with analysis','Download the admit card when released and check the route to the centre']},
  {n:25, label:'Jan 18 – 24', phase:3, focus:'Mock cycle', load:22, topics:[],
   tasks:['Mocks #5 and #6 at a fixed 3-hour slot, two hours of analysis each','Fix the three recurring traps your error ledger keeps showing','Revise formula sheets: Digital Logic, Computer Organization, Maths','Use the on-screen virtual calculator on every numerical']},
  {n:26, label:'Jan 25 – 31', phase:3, focus:'Peak simulation', load:22, topics:[],
   tasks:['Mocks #7, #8 and #9 at the exam slot, analysed the same day','Final revision: TOC, Compiler Design, OS, Databases, Networks','Lock your paper strategy: order of attempt, when to skip, when to guess','Stop learning anything new after 31 Jan']},
  {n:27, label:'Feb 1 – 5', phase:3, focus:'Taper', load:10, topics:[],
   tasks:['Read-only revision from summary sheets, nothing new','One light mock on 2 Feb, then no more full papers','Shift your sleep to match the exam slot','Pack admit card and photo ID, dry-run the route to the centre']},
];

const PHASES = [
  {n:1, name:'Build — first pass, subject by subject', weeks:20},
  {n:2, name:'Consolidate — second pass, mocks begin', weeks:4},
  {n:3, name:'Simulate — mocks and taper', weeks:3},
];
const MILESTONES = [
  {d:'2026-08-14', t:'Applications open'},
  {d:'2026-09-30', t:'Applications close'},
  {d:'2026-12-20', t:'First pass done'},
  {d:'2027-01-11', t:'Admit card window'},
  {d:'2027-02-06', t:'Paper day'},
];

const EXAM = new Date('2027-02-06T09:30:00');
const W1 = new Date('2026-08-03T00:00:00');
const WEEK_MS = 7*24*3600*1000;

export { SECTIONS, TOPIC, SEC, WEEKS, PHASES, MILESTONES, EXAM, W1, WEEK_MS, GO, GOBOOK };
