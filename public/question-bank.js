const practiceQuestions = [
  {
    "title": "Circular queue",
    "prompt": "How many array writes occur in 40 insertions?",
    "code": "for (int i=0; i<40; i++) {\n    q[tail] = i;\n    tail = (tail+1)%capacity;\n}",
    "answer": "40",
    "explanation": "Each insertion writes one slot. Wrapping the index changes no write count."
  },
  {
    "title": "Rotate a buffer",
    "prompt": "What is the time for k single-step shifts of n elements?",
    "code": "for (int r=0; r<k; r++) {\n    int x=a[0];\n    for (int j=1; j<n; j++) a[j-1]=a[j];\n    a[n-1]=x;\n}",
    "answer": "Θ(kn)",
    "explanation": "Each shift moves all n elements and repeats k times."
  },
  {
    "title": "Reverse a segment",
    "prompt": "How many swaps occur for n = 15?",
    "code": "for (int l=0,r=n-1; l<r; l++,r--) swap(a+l,a+r);",
    "answer": "7",
    "explanation": "Each swap handles two positions. The middle element stays in place."
  },
  {
    "title": "Insert at the front",
    "prompt": "For n stored values, how many writes to a occur?",
    "code": "for (int j=n; j>0; j--) a[j]=a[j-1];\na[0]=x;",
    "answer": "n + 1",
    "explanation": "There are n shift writes and one insertion."
  },
  {
    "title": "Delete alternating entries",
    "prompt": "What is the running time?",
    "code": "int w=0;\nfor (int r=0; r<n; r++)\n    if (r%2==0) a[w++]=a[r];",
    "answer": "Θ(n)",
    "explanation": "Every index is tested once even though only half are copied."
  },
  {
    "title": "Merge sorted lists",
    "prompt": "What is the worst-case time for lengths n and m?",
    "code": "while (i<n && j<m) out[k++]=a[i]<b[j]?a[i++]:b[j++];\nwhile (i<n) out[k++]=a[i++];\nwhile (j<m) out[k++]=b[j++];",
    "answer": "Θ(n + m)",
    "explanation": "Each output step consumes one input. Exactly n+m values are copied."
  },
  {
    "title": "Adjacent differences",
    "prompt": "How many subtractions are evaluated for n = 19?",
    "code": "for (int j=1; j<n; j++) d[j-1]=a[j]-a[j-1];",
    "answer": "18",
    "explanation": "There is one gap between each pair of adjacent entries."
  },
  {
    "title": "Running average",
    "prompt": "What is the time to produce every prefix average?",
    "code": "for (int j=0; j<n; j++) {\n    total+=a[j]; avg[j]=total/(j+1.0);\n}",
    "answer": "Θ(n)",
    "explanation": "The running total lets each average take constant work."
  },
  {
    "title": "Prefix range queries",
    "prompt": "After preprocessing, what is the cost of q queries?",
    "code": "for (int t=0; t<q; t++) ans[t]=prefix[R[t]+1]-prefix[L[t]];",
    "answer": "Θ(q)",
    "explanation": "Each range requires two reads and one subtraction regardless of its length."
  },
  {
    "title": "Fixed-length windows",
    "prompt": "How many times does emit run for n = 18 and k = 5?",
    "code": "for (int start=0; start+k<=n; start++) emit(start);",
    "answer": "14",
    "explanation": "Valid starts run from 0 through 13 inclusive."
  },
  {
    "title": "Window sums from scratch",
    "prompt": "For 1 ≤ k ≤ n, what is the tight time?",
    "code": "for (int s=0; s+k<=n; s++) {\n    int sum=0;\n    for (int j=s; j<s+k; j++) sum+=a[j];\n}",
    "answer": "Θ((n−k+1)k)",
    "explanation": "There are n−k+1 complete windows. Each takes k additions."
  },
  {
    "title": "Rolling window",
    "prompt": "What is the time including the first window, for 1 ≤ k ≤ n?",
    "code": "for (int j=0; j<k; j++) total+=a[j];\nfor (int j=k; j<n; j++) total+=a[j]-a[j-k];",
    "answer": "Θ(n)",
    "explanation": "The two passes cost k and n−k steps."
  },
  {
    "title": "Longest run",
    "prompt": "What is the time for an array of n values?",
    "code": "for (int j=1; j<n; j++) {\n    run=a[j]==a[j-1]?run+1:1;\n    if (run>best) best=run;\n}",
    "answer": "Θ(n)",
    "explanation": "Each adjacent pair gets one comparison and a bounded update."
  },
  {
    "title": "Palindrome check",
    "prompt": "Worst case, how many pair comparisons for 17 characters?",
    "code": "for (int l=0,r=16; l<r; l++,r--)\n    if (s[l]!=s[r]) return 0;",
    "answer": "8",
    "explanation": "A palindrome reaches all eight symmetric pairs."
  },
  {
    "title": "First mismatch",
    "prompt": "What is the best-case number of character comparisons for nonempty strings?",
    "code": "for (int i=0; i<n; i++) if (a[i]!=b[i]) return i;",
    "answer": "1",
    "explanation": "A mismatch at index zero returns immediately."
  },
  {
    "title": "Naive substring match",
    "prompt": "Worst case, for a pattern of length m ≤ n, how many character comparisons?",
    "code": "for (int s=0; s<=n-m; s++)\n    for (int j=0; j<m; j++)\n        if (text[s+j]!=pattern[j]) break;",
    "answer": "(n−m+1)m",
    "explanation": "When every character matches, each alignment costs m comparisons."
  },
  {
    "title": "String histogram",
    "prompt": "What is the time including clearing an alphabet of size k?",
    "code": "for (int c=0; c<k; c++) freq[c]=0;\nfor (int i=0; i<n; i++) freq[s[i]]++;",
    "answer": "Θ(n + k)",
    "explanation": "Initialization costs k writes and scanning costs n increments."
  },
  {
    "title": "Run-length output",
    "prompt": "How many emit calls occur on AAABBCCCAA?",
    "code": "for (int i=0; i<n;) {\n    int j=i+1;\n    while (j<n && s[j]==s[i]) j++;\n    emit(s[i],j-i); i=j;\n}",
    "answer": "4",
    "explanation": "The four runs are AAA, BB, CCC and AA."
  },
  {
    "title": "Compare all suffix lengths",
    "prompt": "How many tick calls occur for a string of length 6?",
    "code": "for (int s=0; s<6; s++)\n    for (int j=s; j<6; j++) tick();",
    "answer": "21",
    "explanation": "Suffix lengths sum to 6+5+4+3+2+1."
  },
  {
    "title": "Repeated string length",
    "prompt": "What is the running time if length scans n characters on every call?",
    "code": "for (int i=0; i<length(s); i++) touch(s[i]);",
    "answer": "Θ(n²)",
    "explanation": "The condition recomputes length n+1 times. Each scan costs Θ(n)."
  },
  {
    "title": "Selection sort",
    "prompt": "How many key comparisons occur for n = 8?",
    "code": "for (int i=0; i<n-1; i++) {\n    int b=i;\n    for (int j=i+1; j<n; j++) if (a[j]<a[b]) b=j;\n    swap(a+i,a+b);\n}",
    "answer": "28",
    "explanation": "The suffix comparisons sum to 7+6+…+1."
  },
  {
    "title": "Insertion sort",
    "prompt": "How many shift writes occur for 6 distinct values in descending order?",
    "code": "for (int i=1; i<6; i++) {\n    int x=a[i], j=i;\n    while (j>0 && a[j-1]>x) { a[j]=a[j-1]; j--; }\n    a[j]=x;\n}",
    "answer": "15",
    "explanation": "Each new value shifts all earlier values, for 1+2+3+4+5 shifts."
  },
  {
    "title": "Sorted insertion pass",
    "prompt": "What is insertion sort’s time on already sorted input?",
    "code": "for (int i=1; i<n; i++) {\n    int j=i;\n    while (j>0 && a[j]<a[j-1]) { swap(a+j,a+j-1); j--; }\n}",
    "answer": "Θ(n)",
    "explanation": "The first comparison fails for each of the n−1 passes."
  },
  {
    "title": "Count inversions",
    "prompt": "How many times does inv increase for [3,1,4,2]?",
    "code": "for (int i=0; i<4; i++)\n    for (int j=i+1; j<4; j++) if (a[i]>a[j]) inv++;",
    "answer": "3",
    "explanation": "The inverted pairs are (3,1), (3,2) and (4,2)."
  },
  {
    "title": "Counting sort output",
    "prompt": "Given k frequencies totaling n, what is the time?",
    "code": "for (int v=0; v<k; v++)\n    for (int j=0; j<freq[v]; j++) out[w++]=v;",
    "answer": "Θ(n + k)",
    "explanation": "All k counters are visited and exactly n entries are emitted."
  },
  {
    "title": "Radix passes",
    "prompt": "What is the cost of d passes with n items and b buckets?",
    "code": "for (int p=0; p<d; p++) stable_count_pass(a,n,b,p);",
    "answer": "Θ(d(n + b))",
    "explanation": "Each stable counting pass scans n values and initializes or scans b buckets."
  },
  {
    "title": "Bottom-up merging",
    "prompt": "How many merge levels run when n = 64?",
    "code": "for (int width=1; width<n; width*=2)\n    merge_level(a,n,width);",
    "answer": "6",
    "explanation": "Widths are 1, 2, 4, 8, 16 and 32."
  },
  {
    "title": "One merge level",
    "prompt": "What is the total time if each merge processes its entire range?",
    "code": "for (int l=0; l<n; l+=2*w)\n    merge_range(a,l,min(l+w,n),min(l+2*w,n));",
    "answer": "Θ(n)",
    "explanation": "The half-open ranges partition the array, so their lengths sum to n."
  },
  {
    "title": "Heap insertion",
    "prompt": "How many parent moves in the worst case starting at zero-based index 30?",
    "code": "while (i>0 && heap[(i-1)/2]<x) {\n    heap[i]=heap[(i-1)/2]; i=(i-1)/2;\n}",
    "answer": "4",
    "explanation": "The parent indices are 14, 6, 2 and 0."
  },
  {
    "title": "Heap extraction series",
    "prompt": "What is the worst-case time if each removal costs Θ(log k) at size k in the worst case, and these costs are attained together?",
    "code": "for (int k=n; k>1; k--) remove_max(heap,k);",
    "answer": "Θ(n log n)",
    "explanation": "Summing log k gives log(n!). At least n/2 terms have order log n."
  },
  {
    "title": "Transpose a square",
    "prompt": "How many swaps transpose a 5 by 5 matrix?",
    "code": "for (int i=0; i<5; i++)\n    for (int j=i+1; j<5; j++) swap(&a[i][j],&a[j][i]);",
    "answer": "10",
    "explanation": "Each off-diagonal pair is swapped once, giving 4+3+2+1."
  },
  {
    "title": "Matrix border",
    "prompt": "How many emit calls for a 6 by 6 matrix?",
    "code": "for (int j=0; j<6; j++) { emit(a[0][j]); emit(a[5][j]); }\nfor (int i=1; i<5; i++) { emit(a[i][0]); emit(a[i][5]); }",
    "answer": "20",
    "explanation": "The horizontal edges supply 12 entries and the remaining sides supply 8."
  },
  {
    "title": "Box filter",
    "prompt": "How many contributions are added for a 3 by 3 filter on a 7 by 7 grid without padding?",
    "code": "for (int r=1; r<6; r++) for (int c=1; c<6; c++)\n    for (int u=-1; u<=1; u++) for (int v=-1; v<=1; v++)\n        sum+=a[r+u][c+v];",
    "answer": "225",
    "explanation": "There are 25 interior centers and 9 contributions per center."
  },
  {
    "title": "Matrix staircase",
    "prompt": "What is the worst-case time on a sorted r by c grid?",
    "code": "int i=0,j=c-1;\nwhile (i<r && j>=0) {\n    if (a[i][j]==x) break;\n    if (a[i][j]>x) j--; else i++;\n}",
    "answer": "Θ(r + c)",
    "explanation": "Every unsuccessful step removes a row or column. A staircase path can visit r+c−1 cells."
  },
  {
    "title": "Sparse rows",
    "prompt": "What is the time for r rows and z stored nonzeros in CSR format?",
    "code": "for (int i=0; i<r; i++)\n    for (int k=start[i]; k<start[i+1]; k++) y[i]+=val[k]*x[col[k]];",
    "answer": "Θ(r + z)",
    "explanation": "There are r row starts and z stored entries in total."
  },
  {
    "title": "Checkerboard scan",
    "prompt": "How many marks for an 8 by 8 board?",
    "code": "for (int r=0; r<8; r++)\n    for (int c=r%2; c<8; c+=2) mark(r,c);",
    "answer": "32",
    "explanation": "Four columns per row are marked over eight rows."
  },
  {
    "title": "Upper band",
    "prompt": "For n ≥ k ≥ 1, what is the time?",
    "code": "for (int i=0; i<n; i++)\n    for (int j=i; j<n && j<i+k; j++) tick();",
    "answer": "Θ(nk)",
    "explanation": "Row lengths are min(k,n−i). Their sum is nk−k(k−1)/2, between nk/2 and nk."
  },
  {
    "title": "Block tiling",
    "prompt": "How many block starts for n = 10 and block width 4?",
    "code": "for (int i=0; i<10; i+=4)\n    for (int j=0; j<10; j+=4) start_tile(i,j);",
    "answer": "9",
    "explanation": "Each axis has starts at 0, 4 and 8. Their Cartesian product has nine tiles."
  },
  {
    "title": "Row maxima",
    "prompt": "How many comparisons for 7 rows and 9 columns?",
    "code": "for (int r=0; r<7; r++) {\n    int m=a[r][0];\n    for (int c=1; c<9; c++) if (a[r][c]>m) m=a[r][c];\n}",
    "answer": "56",
    "explanation": "Each row compares its remaining eight elements."
  },
  {
    "title": "Integral image",
    "prompt": "What is the time to build a prefix grid of height h and width w?",
    "code": "for (int i=1; i<=h; i++) for (int j=1; j<=w; j++)\n    p[i][j]=a[i][j]+p[i-1][j]+p[i][j-1]-p[i-1][j-1];",
    "answer": "Θ(hw)",
    "explanation": "Every cell uses a fixed number of neighboring entries."
  },
  {
    "title": "Euclid by subtraction",
    "prompt": "How many subtractions for a = 25 and b = 5?",
    "code": "while (a!=b) { if (a>b) a-=b; else b-=a; }",
    "answer": "4",
    "explanation": "The larger value becomes 20, 15, 10 and 5."
  },
  {
    "title": "Euclid by remainder",
    "prompt": "How many remainder operations for a = 48 and b = 18?",
    "code": "while (b) { int t=a%b; a=b; b=t; }",
    "answer": "3",
    "explanation": "The remainders are 12, 6 and 0."
  },
  {
    "title": "Clear low bits",
    "prompt": "How many iterations for x = 45?",
    "code": "while (x) x &= x-1;",
    "answer": "4",
    "explanation": "45 has binary representation 101101. Each iteration clears its lowest set bit."
  },
  {
    "title": "Extract binary digits",
    "prompt": "How many times does emit run for x = 100?",
    "code": "while (x) { emit(x%2); x/=2; }",
    "answer": "7",
    "explanation": "64 ≤ 100 < 128, so 100 occupies seven binary digits."
  },
  {
    "title": "Trailing zeros",
    "prompt": "How many iterations for x = 96?",
    "code": "while (x%2==0) x/=2;",
    "answer": "5",
    "explanation": "96 equals 3 times 2⁵. Five divisions leave the odd value 3."
  },
  {
    "title": "Trial division",
    "prompt": "What is the worst-case time for positive N ≥ 2?",
    "code": "for (int d=2; d<=N/d; d++) if (N%d==0) return d;\nreturn N;",
    "answer": "Θ(√N)",
    "explanation": "Prime inputs test all candidates through the integer square root."
  },
  {
    "title": "Divisor pairs",
    "prompt": "How many emit calls for N = 36?",
    "code": "for (int d=1; d<=36/d; d++) if (36%d==0) {\n    emit(d); if (d!=36/d) emit(36/d);\n}",
    "answer": "9",
    "explanation": "Four unequal factor pairs contribute eight values and the square root contributes one."
  },
  {
    "title": "Factorial zeros",
    "prompt": "How many iterations for n = 130?",
    "code": "while (n>=5) { n/=5; zeros+=n; }",
    "answer": "3",
    "explanation": "The quotient sequence added is 26, 5, 1."
  },
  {
    "title": "Modular exponentiation",
    "prompt": "For exponent 13, how many times is result updated?",
    "code": "while (e>0) {\n    if (e%2) result=result*x%p;\n    x=x*x%p; e/=2;\n}",
    "answer": "3",
    "explanation": "13 in binary is 1101. Three set bits trigger an update."
  },
  {
    "title": "Integer cube root",
    "prompt": "What is the time as N grows?",
    "code": "int i=0;\nwhile ((i+1)*(i+1)*(i+1)<=N) i++;",
    "answer": "Θ(∛N)",
    "explanation": "The loop increments until i is the integer cube root."
  },
  {
    "title": "Triangular threshold",
    "prompt": "What is the running time?",
    "code": "int total=0;\nfor (int step=1; total<n; step++) total+=step;",
    "answer": "Θ(√n)",
    "explanation": "After k steps total equals k(k+1)/2. Reaching n requires order √n steps."
  },
  {
    "title": "Fibonacci threshold",
    "prompt": "What is the time to reach n?",
    "code": "int a=1,b=1;\nwhile (b<n) { int t=a+b; a=b; b=t; }",
    "answer": "Θ(log n)",
    "explanation": "Successive Fibonacci numbers grow exponentially in their index, so crossing n needs logarithmically many updates."
  },
  {
    "title": "Reduce by two thirds",
    "prompt": "How many updates for x = 81?",
    "code": "while (x>1) x-=2*(x/3);",
    "answer": "4",
    "explanation": "For these powers of three, updates give 27, 9, 3 and 1."
  },
  {
    "title": "Mixed countdown",
    "prompt": "How many iterations starting at n = 13?",
    "code": "while (n>0) { if (n%2) n--; else n/=2; }",
    "answer": "6",
    "explanation": "The successive results are 12, 6, 3, 2, 1 and 0."
  },
  {
    "title": "Round up to a page",
    "prompt": "How many increments in the worst case for page size b ≥ 1?",
    "code": "while (pos%b!=0) pos++;",
    "answer": "b − 1",
    "explanation": "A starting remainder of one requires b−1 steps to the next multiple."
  },
  {
    "title": "Greatest power below target",
    "prompt": "How many failed candidates for n = 50, counting tick calls?",
    "code": "for (int v=3; v<50; v*=3) tick();",
    "answer": "3",
    "explanation": "The candidates below 50 are 3, 9 and 27."
  },
  {
    "title": "Binary lifting",
    "prompt": "How many table entries are filled for n = 8?",
    "code": "for (int span=1; span<=8; span*=2)\n    for (int v=0; v<8; v++) fill(v,span);",
    "answer": "32",
    "explanation": "Four spans are processed for each of eight vertices."
  },
  {
    "title": "Fenwick prefix",
    "prompt": "Starting at index 14, how many tree entries are read?",
    "code": "while (i>0) { total+=tree[i]; i-=i & -i; }",
    "answer": "3",
    "explanation": "The read indices are 14, 12 and 8, then i becomes zero."
  },
  {
    "title": "Flatten a bit table",
    "prompt": "What is the time for n words each having exactly b examined bits?",
    "code": "for (int i=0; i<n; i++)\n    for (int bit=0; bit<b; bit++) emit((word[i]>>bit)&1u);",
    "answer": "Θ(nb)",
    "explanation": "Every word produces exactly b output bits."
  },
  {
    "title": "Enumerate submasks",
    "prompt": "How many nonzero submasks are visited when mask has 5 set bits?",
    "code": "for (unsigned s=mask; s; s=(s-1)&mask) tick();",
    "answer": "31",
    "explanation": "Each subset of five positions gives one submask. Exclude the empty subset from 32."
  },
  {
    "title": "Graph neighbors",
    "prompt": "For a simple undirected graph with 13 edges, how many emit calls?",
    "code": "for (int u=0; u<V; u++)\n    for (int k=0; k<degree[u]; k++) emit(adj[u][k]);",
    "answer": "26",
    "explanation": "Each undirected edge appears in both endpoint lists."
  },
  {
    "title": "Adjacency matrix edges",
    "prompt": "What is the worst-case time for this graph representation?",
    "code": "for (int u=0; u<V; u++) for (int v=u+1; v<V; v++)\n    if (edge[u][v]) emit(u,v);",
    "answer": "Θ(V²)",
    "explanation": "Every unordered vertex pair is tested even in an empty graph."
  },
  {
    "title": "Breadth-first queue",
    "prompt": "For a connected graph with 17 vertices, how many successful enqueues occur including the source?",
    "code": "seen[s]=1; push(s);\nwhile (!empty()) {\n    int u=pop();\n    for_each_neighbor(u,v) if (!seen[v]) { seen[v]=1; push(v); }\n}",
    "answer": "17",
    "explanation": "Marking before enqueue ensures that each reachable vertex enters exactly once."
  },
  {
    "title": "Repeated edge relaxation",
    "prompt": "How many relax calls for V = 8 and E = 12?",
    "code": "for (int pass=1; pass<V; pass++)\n    for (int e=0; e<E; e++) relax(e);",
    "answer": "84",
    "explanation": "Seven passes each examine twelve edges."
  },
  {
    "title": "All-pairs paths",
    "prompt": "What is the time on V vertices?",
    "code": "for (int k=0; k<V; k++) for (int i=0; i<V; i++)\n    for (int j=0; j<V; j++) d[i][j]=min(d[i][j],d[i][k]+d[k][j]);",
    "answer": "Θ(V³)",
    "explanation": "There is one bounded relaxation for every ordered triple of vertices."
  },
  {
    "title": "Indegree initialization",
    "prompt": "What is the time with V vertices and E directed edges?",
    "code": "for (int v=0; v<V; v++) deg[v]=0;\nfor (int e=0; e<E; e++) deg[dest[e]]++;",
    "answer": "Θ(V + E)",
    "explanation": "One pass clears V counters and the other reads E endpoints."
  },
  {
    "title": "Parent chain",
    "prompt": "In a rooted tree of height h, what is the worst-case time?",
    "code": "while (parent[v]!=v) v=parent[v];",
    "answer": "Θ(h + 1)",
    "explanation": "A deepest vertex follows h edges and checks the root once."
  },
  {
    "title": "List midpoint",
    "prompt": "How many fast-pointer advances by two on a list of 11 nodes?",
    "code": "while (fast && fast->next) {\n    slow=slow->next; fast=fast->next->next;\n}",
    "answer": "5",
    "explanation": "Five two-edge jumps reach the eleventh node, whose next link is null."
  },
  {
    "title": "Reverse a linked list",
    "prompt": "How many next-field writes for 14 nodes?",
    "code": "while (p) { Node *t=p->next; p->next=prev; prev=p; p=t; }",
    "answer": "14",
    "explanation": "Each node has its link reversed exactly once."
  },
  {
    "title": "List append without tail",
    "prompt": "What is the time to append n items starting with one node?",
    "code": "for (int i=0; i<n; i++) {\n    Node *p=head; while (p->next) p=p->next;\n    p->next=new_node(i);\n}",
    "answer": "Θ(n²)",
    "explanation": "The traversals grow from zero through n−1 links. Their sum is quadratic."
  },
  {
    "title": "Stack cancellation",
    "prompt": "What is the time for n tokens, with constant-time stack operations?",
    "code": "for (int i=0; i<n; i++) {\n    if (!empty() && top()==a[i]) pop(); else push(a[i]);\n}",
    "answer": "Θ(n)",
    "explanation": "Each token causes one push or one pop plus a bounded test."
  },
  {
    "title": "Monotonic stack",
    "prompt": "What is the total time across all n insertions?",
    "code": "for (int i=0; i<n; i++) {\n    while (!empty() && top()<a[i]) pop();\n    push(a[i]);\n}",
    "answer": "Θ(n)",
    "explanation": "Every value is pushed once and popped at most once across all iterations."
  },
  {
    "title": "Dynamic array expansion",
    "prompt": "Starting with capacity 1, how many old elements are copied to reach capacity 16?",
    "code": "while (cap<16) { copy_old(cap); cap*=2; }",
    "answer": "15",
    "explanation": "Expansion copies 1+2+4+8 entries."
  },
  {
    "title": "Linear probing",
    "prompt": "For a cluster of 12 occupied slots followed by an empty slot, how many occupancy tests starting at its first slot?",
    "code": "while (occupied[h]) h=(h+1)%capacity;",
    "answer": "13",
    "explanation": "Twelve true tests advance the probe and a thirteenth false test stops it."
  },
  {
    "title": "Queue by two stacks",
    "prompt": "How many pushes onto out occur when transferring 9 items?",
    "code": "while (!empty(in)) push(out,pop(in));",
    "answer": "9",
    "explanation": "Each transfer removes one of the nine items and pushes it once."
  },
  {
    "title": "AVL height limit",
    "prompt": "If height is bounded by c log n and Θ(log n) paths occur, what is worst-case search time?",
    "code": "while (p && p->key!=key) p=key<p->key?p->left:p->right;",
    "answer": "Θ(log n)",
    "explanation": "Every comparison descends one level and a deepest search traverses logarithmically many levels."
  },
  {
    "title": "Tournament matches",
    "prompt": "How many matches reduce 32 players to one winner?",
    "code": "for (int live=32; live>1; live/=2)\n    for (int i=0; i<live; i+=2) play(i,i+1);",
    "answer": "31",
    "explanation": "Each match eliminates one player. Exactly 31 eliminations are needed."
  },
  {
    "title": "Pairing batches",
    "prompt": "How many complete groups of 4 are emitted from 23 records?",
    "code": "for (int i=0; i+4<=23; i+=4) emit_group(i);",
    "answer": "5",
    "explanation": "Five full groups consume twenty records. Three remain."
  },
  {
    "title": "Round-robin rounds",
    "prompt": "How many turns for remaining quotas 2, 4 and 1?",
    "code": "while (remaining_total>0) for (int i=0; i<3; i++)\n    if (quota[i]>0) { turn(i); quota[i]--; remaining_total--; }",
    "answer": "7",
    "explanation": "Every turn consumes exactly one quota unit from the original total of seven."
  },
  {
    "title": "Skip-list level scan",
    "prompt": "If a search scans at most 3 nodes per level across L levels, what is the time including visiting each level?",
    "code": "for (int level=L-1; level>=0; level--) {\n    while (can_advance(level)) advance(level);\n}",
    "answer": "Θ(L)",
    "explanation": "Each level has one mandatory check and at most three constant-time moves."
  },
  {
    "title": "Coin-change table",
    "prompt": "How many updates for denominations 1, 3, 4 and target 6?",
    "code": "for (int c=0; c<3; c++)\n    for (int s=coin[c]; s<=6; s++) ways[s]+=ways[s-coin[c]];",
    "answer": "13",
    "explanation": "The lengths are 6, 4 and 3, totaling 13."
  },
  {
    "title": "Knapsack capacity",
    "prompt": "For n items of weight one and capacity W ≥ 1, what is the time?",
    "code": "for (int i=0; i<n; i++)\n    for (int w=W; w>=weight[i]; w--) update(i,w);",
    "answer": "Θ(nW)",
    "explanation": "Each item visits W positive capacities."
  },
  {
    "title": "Edit distance cells",
    "prompt": "How many interior updates for strings of lengths 5 and 7?",
    "code": "for (int i=1; i<=5; i++) for (int j=1; j<=7; j++) update(i,j);",
    "answer": "35",
    "explanation": "There is one interior cell per pair of prefix lengths."
  },
  {
    "title": "Interval DP",
    "prompt": "How many length-at-least-two intervals exist for 6 elements?",
    "code": "for (int len=2; len<=6; len++)\n    for (int l=0; l+len<=6; l++) solve_interval(l,len);",
    "answer": "15",
    "explanation": "Lengths 2 through 6 have 5, 4, 3, 2 and 1 possible starts."
  },
  {
    "title": "Matrix-chain splits",
    "prompt": "How many split candidates are examined for four matrices?",
    "code": "for (int len=2; len<=4; len++) for (int l=0; l+len<=4; l++)\n    for (int k=l; k<l+len-1; k++) try_split(l,k,len);",
    "answer": "10",
    "explanation": "Length two contributes 3×1, length three 2×2, and length four 1×3."
  },
  {
    "title": "Subset DP transitions",
    "prompt": "How many update calls for 4 items?",
    "code": "for (unsigned m=0; m<16; m++) for (int j=0; j<4; j++)\n    if (m & (1u<<j)) update(m,j);",
    "answer": "32",
    "explanation": "Each of four bits is set in eight of the sixteen masks."
  },
  {
    "title": "Rolling Fibonacci",
    "prompt": "How many additions produce F(12) from F(0) and F(1)?",
    "code": "for (int i=2; i<=12; i++) { int t=a+b; a=b; b=t; }",
    "answer": "11",
    "explanation": "There is one addition for each index from 2 through 12."
  },
  {
    "title": "Greedy scheduling",
    "prompt": "After sorting by finish time, what is the selection pass time?",
    "code": "for (int i=0; i<n; i++)\n    if (start[i]>=last) { select_job(i); last=finish[i]; }",
    "answer": "Θ(n)",
    "explanation": "Each sorted job is tested once with at most one constant-time selection."
  },
  {
    "title": "Binary exponent table",
    "prompt": "How many multiplications fill powers indexed 0 through 9 when index 0 is ready?",
    "code": "for (int i=1; i<10; i++) p[i]=p[i-1]*p[i-1];",
    "answer": "9",
    "explanation": "One squaring fills each of the nine remaining slots."
  },
  {
    "title": "Polynomial evaluation",
    "prompt": "How many multiplications does Horner evaluation use for degree 8?",
    "code": "int y=c[8];\nfor (int i=7; i>=0; i--) y=y*x+c[i];",
    "answer": "8",
    "explanation": "Each of the eight remaining coefficients introduces one multiplication."
  },
  {
    "title": "Polynomial product",
    "prompt": "How many coefficient multiplications for degrees 3 and 5?",
    "code": "for (int i=0; i<=3; i++) for (int j=0; j<=5; j++)\n    result[i+j]+=a[i]*b[j];",
    "answer": "24",
    "explanation": "The polynomials have four and six coefficients, so their product uses 24 pairs."
  },
  {
    "title": "Binary partition",
    "prompt": "How many times is the predicate called on 21 values?",
    "code": "for (int i=0; i<21; i++) if (keep(a[i])) swap(a+i,a+w++);",
    "answer": "21",
    "explanation": "Every index evaluates keep once whether or not a swap follows."
  },
  {
    "title": "Reservoir sampling",
    "prompt": "How many random draws for n = 24 and k = 5?",
    "code": "for (int i=k; i<n; i++) { int j=uniform(i+1); if (j<k) pool[j]=a[i]; }",
    "answer": "19",
    "explanation": "The first k entries are already in the pool. Each remaining entry needs one draw."
  },
  {
    "title": "Shuffle",
    "prompt": "How many calls to swap occur on a 12-element array, including self-swaps?",
    "code": "for (int j=11; j>0; j--) swap(a+j,a+uniform(j+1));",
    "answer": "11",
    "explanation": "The loop processes indices 11 down to 1 and calls swap unconditionally."
  },
  {
    "title": "Top two values",
    "prompt": "On strictly increasing input with first element already largest-so-far, how many comparisons with second occur?",
    "code": "for (int i=1; i<n; i++) {\n    if (a[i]>first) { second=first; first=a[i]; }\n    else if (a[i]>second) second=a[i];\n}",
    "answer": "0",
    "explanation": "Each new value exceeds the previous maximum, so execution skips the else-if."
  },
  {
    "title": "Bucket pairs",
    "prompt": "For bucket sizes 2, 3 and 4, how many pairs are emitted?",
    "code": "for (int b=0; b<3; b++) for (int i=0; i<size[b]; i++)\n    for (int j=i+1; j<size[b]; j++) emit_pair(b,i,j);",
    "answer": "10",
    "explanation": "The three buckets contribute 1, 3 and 6 unordered pairs."
  },
  {
    "title": "Meet-in-the-middle lists",
    "prompt": "For even n, what is the time to visit every mask of each half separately?",
    "code": "for (int half=0; half<2; half++)\n    for (unsigned m=0; m<(1u<<(n/2)); m++) visit(half,m);",
    "answer": "Θ(2^(n/2))",
    "explanation": "Each half has 2^(n/2) masks. The factor of two leaves the growth class unchanged."
  },
  {
    "title": "Binary reflected codes",
    "prompt": "How many XOR operations produce Gray codes for b-bit strings?",
    "code": "for (unsigned i=0; i<(1u<<b); i++) emit(i^(i>>1));",
    "answer": "2ᵇ",
    "explanation": "There is one XOR for each of the 2ᵇ possible indices."
  },
  {
    "title": "Exponentially growing batches",
    "prompt": "How many excess slots remain after expanding capacity from 1 to fit 19 records?",
    "code": "while (cap<19) cap*=2;",
    "answer": "13",
    "explanation": "Capacity reaches 32. Subtracting 19 leaves 13 unused slots."
  },
  {
    "title": "Two-pointer pair sum",
    "prompt": "What is the worst-case time on n sorted values?",
    "code": "int l=0,r=n-1;\nwhile (l<r) {\n    int s=a[l]+a[r]; if (s==target) break;\n    if (s<target) l++; else r--;\n}",
    "answer": "Θ(n)",
    "explanation": "On each miss the distance between pointers decreases by one. An absent target can require all n−1 iterations."
  }
];
