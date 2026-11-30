import { Problem } from '../types';

export const PROBLEMS: Problem[] = [
  {
    id: 'A',
    title: 'A. String Palindrome Verification',
    difficulty: 'Beginner',
    points: 100,
    timeLimit: '5s',
    memoryLimit: '256MB',
    intro: 'Write a program to determine whether a given string is a palindrome by reversing its characters.',
    walkthrough: {
      title: 'Sample Walkthrough',
      traceText: `Input: "RADAR"
push R, A, D, A, R
stack (bottom -> top): R A D A R
reversed = "RADAR"
-> Palindrome`
    },
    description: 'A palindrome is a string that reads the same forwards and backwards. In this simulation, you must model a fixed-capacity character stack with a maximum depth of 50 elements. If the input string contains more than 50 characters, your stack simulator must report an overflow condition immediately without checking symmetry.',
    task: 'Given a single line uppercase alphanumeric string S, verify whether S is a palindrome using a stack. Output Stack Overflow if len(S) > 50. Otherwise, output Palindrome if symmetric, or Not a Palindrome if asymmetric.',
    inputFormat: 'A single line containing an uppercase string S (1 ≤ |S| ≤ 100) consisting of characters [A-Z]. There are no spaces.',
    outputFormat: 'Print a single line with one of the following exact string verdicts:\n- "Stack Overflow" (without quotes) if |S| > 50\n- "Palindrome" (without quotes) if S is a palindrome\n- "Not a Palindrome" (without quotes) otherwise',
    constraints: [
      '1 ≤ |S| ≤ 100',
      'S contains only uppercase English alphabet characters [A-Z]',
      'Stack capacity is strictly limited to 50 characters'
    ],
    examples: [
      {
        id: 1,
        input: 'RADAR',
        output: 'Palindrome',
        explanation: '"RADAR" reversed is "RADAR". Length is 5 ≤ 50, so stack does not overflow.'
      },
      {
        id: 2,
        input: 'DATA',
        output: 'Not a Palindrome',
        explanation: '"DATA" reversed is "ATAD", which differs from "DATA".'
      }
    ],
    explanationCallout: 'Notice that case sensitivity applies strictly. Characters are guaranteed to be uppercase [A-Z]. When testing strings longer than 50 characters (e.g. 51 "A"s), the program must output "Stack Overflow" rather than "Palindrome".',
    starterCode: {
      Python: `import sys


def main():
    data = sys.stdin.read().split()

    # Read the input
    s = data[0]

    # TODO


if __name__ == "__main__":
    main()
`,
      'C++': `#include <iostream>
#include <string>
#include <stack>

using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    
    string s;
    if (!(cin >> s)) return 0;
    
    // TODO: verify if string is a palindrome using a stack
    return 0;
}`,
      Java: `import java.util.Scanner;
import java.util.Stack;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        
        // TODO: verify if string is a palindrome using a stack
    }
}`,
      SQL: `-- Palindrome verification simulation
SELECT 'Not implemented';`
    },
    sampleTestCases: [
      {
        id: 1,
        input: 'RADAR',
        expectedOutput: 'Palindrome',
        label: 'Odd-length palindrome',
        isSample: true
      },
      {
        id: 2,
        input: 'DATA',
        expectedOutput: 'Not a Palindrome',
        label: 'Asymmetric 4-character string',
        isSample: true
      }
    ],
    hiddenTestCases: [
      {
        id: 3,
        input: 'A'.repeat(51),
        expectedOutput: 'Stack Overflow',
        label: 'Boundary overflow test (|S| = 51)',
        isSample: false
      },
      {
        id: 4,
        input: 'NOON',
        expectedOutput: 'Palindrome',
        label: 'Even-length symmetric',
        isSample: false
      },
      {
        id: 5,
        input: 'KAYAK',
        expectedOutput: 'Palindrome',
        label: 'Odd-length standard',
        isSample: false
      },
      {
        id: 6,
        input: 'ALGORITHM',
        expectedOutput: 'Not a Palindrome',
        label: 'Distinct characters',
        isSample: false
      },
      {
        id: 7,
        input: 'A'.repeat(50),
        expectedOutput: 'Palindrome',
        label: 'Max capacity boundary (|S| = 50)',
        isSample: false
      },
      {
        id: 8,
        input: 'DEIFIED',
        expectedOutput: 'Palindrome',
        label: '7-character palindrome',
        isSample: false
      },
      {
        id: 9,
        input: 'RACECAR',
        expectedOutput: 'Palindrome',
        label: 'Classic symmetric string',
        isSample: false
      },
      {
        id: 10,
        input: 'ROBOT',
        expectedOutput: 'Not a Palindrome',
        label: 'Single center mismatch',
        isSample: false
      }
    ]
  },
  {
    id: 'B',
    title: 'B. Browser History Back Button Simulator',
    difficulty: 'Beginner',
    points: 100,
    timeLimit: '5s',
    memoryLimit: '256MB',
    intro: 'Simulate a browser navigation history using a stack with commands VISIT id, BACK, and CURRENT.',
    walkthrough: {
      title: 'Sample Walkthrough',
      traceText: `Input: 6 commands
VISIT 101 -> stack: [101]
VISIT 102 -> stack: [101, 102]
CURRENT   -> print 102
BACK      -> pop & print 102 (stack: [101])
CURRENT   -> print 101
BACK      -> pop & print 101 (stack: [])`
    },
    description: 'You are to simulate the navigation history stack of a web browser. The simulator begins with an empty history stack and executes Q sequential operations. The three supported commands are:\n- VISIT <page_id>: Navigates to a page with integer ID page_id by pushing it onto the history stack (produces no output).\n- BACK: Pops and prints the most recent page_id from the stack. If the stack is empty, prints No History Available.\n- CURRENT: Prints the page_id currently at the top of the stack without removing it. If the stack is empty, prints No History Available.',
    task: 'Execute the Q commands sequentially. Print one line for every BACK and every CURRENT command in the exact order received.',
    inputFormat: 'Line 1: An integer Q (1 ≤ Q ≤ 100,000), the number of operations.\nNext Q lines: One operation per line: VISIT <id>, BACK, or CURRENT, where 1 ≤ id ≤ 1,000,000.',
    outputFormat: 'For every BACK and every CURRENT operation in the input order, print the page ID or "No History Available" on its own line.',
    constraints: [
      '1 ≤ Q ≤ 100,000',
      '1 ≤ page_id ≤ 1,000,000',
      'Commands are strictly uppercase: VISIT, BACK, CURRENT'
    ],
    examples: [
      {
        id: 1,
        input: '6\nVISIT 101\nVISIT 102\nCURRENT\nBACK\nCURRENT\nBACK',
        output: '102\n102\n101\n101',
        explanation: '102 is current; first BACK returns 102; next CURRENT is 101; final BACK returns 101.'
      },
      {
        id: 2,
        input: '4\nCURRENT\nBACK\nVISIT 50\nBACK',
        output: 'No History Available\nNo History Available\n50',
        explanation: 'History is empty initially, so CURRENT and BACK both produce "No History Available". After visiting 50, BACK returns 50.'
      }
    ],
    explanationCallout: 'Remember that VISIT commands never produce output. Only BACK and CURRENT produce lines of output. When the stack is empty, both must output "No History Available".',
    starterCode: {
      Python: `import sys

def main():
    data = sys.stdin.read().split()
    if not data:
        return

    # Read the input
    q = int(data[0])
    p = 1
    for _ in range(q):
        cmd = data[p]
        p += 1
        if cmd == "VISIT":
            page_id = int(data[p])
            p += 1
            # VISIT page_id
        elif cmd == "BACK":
            # BACK
            pass
        else:
            # CURRENT
            pass

    # TODO: keep the visited pages on a stack; BACK and CURRENT each print one line

if __name__ == "__main__":
    main()
`,
      'C++': `#include <iostream>
#include <string>
#include <vector>

using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);

    int q;
    if (!(cin >> q)) return 0;

    // TODO: maintain history stack with VISIT, BACK, and CURRENT
    return 0;
}`,
      Java: `import java.util.Scanner;
import java.util.Stack;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int q = sc.nextInt();

        // TODO: maintain history stack with VISIT, BACK, and CURRENT
    }
}`,
      SQL: `-- Browser history stack simulation
SELECT output_val FROM history_events ORDER BY seq;`
    },
    sampleTestCases: [
      {
        id: 1,
        input: '6\nVISIT 101\nVISIT 102\nCURRENT\nBACK\nCURRENT\nBACK',
        expectedOutput: '102\n102\n101\n101',
        isSample: true
      },
      {
        id: 2,
        input: '4\nCURRENT\nBACK\nVISIT 50\nBACK',
        expectedOutput: 'No History Available\nNo History Available\n50',
        isSample: true
      }
    ],
    hiddenTestCases: [
      {
        id: 3,
        input: '3\nVISIT 10\nVISIT 20\nVISIT 30',
        expectedOutput: '',
        label: 'Only visits (no output)',
        isSample: false
      },
      {
        id: 4,
        input: '5\nVISIT 1\nBACK\nBACK\nCURRENT\nVISIT 2',
        expectedOutput: '1\nNo History Available\nNo History Available',
        label: 'Back past empty stack',
        isSample: false
      },
      {
        id: 5,
        input: '6\nVISIT 7\nCURRENT\nCURRENT\nBACK\nCURRENT\nBACK',
        expectedOutput: '7\n7\n7\nNo History Available\nNo History Available',
        label: 'Repeated currents and empty back',
        isSample: false
      },
      {
        id: 6,
        input: '7\nVISIT 100\nVISIT 200\nVISIT 300\nBACK\nBACK\nBACK\nBACK',
        expectedOutput: '300\n200\n100\nNo History Available',
        label: 'Popping all elements then empty',
        isSample: false
      },
      {
        id: 7,
        input: '1\nCURRENT',
        expectedOutput: 'No History Available',
        label: 'Single CURRENT on empty history',
        isSample: false
      },
      {
        id: 8,
        input: '8\nVISIT 5\nVISIT 6\nBACK\nVISIT 7\nCURRENT\nBACK\nBACK\nBACK',
        expectedOutput: '6\n7\n7\n5\nNo History Available',
        label: 'Interleaved visits and backs',
        isSample: false
      },
      {
        id: 9,
        input: '4\nVISIT 999\nCURRENT\nBACK\nCURRENT',
        expectedOutput: '999\n999\nNo History Available',
        label: 'Single item cycle',
        isSample: false
      },
      {
        id: 10,
        input: '5\nBACK\nCURRENT\nBACK\nCURRENT\nBACK',
        expectedOutput: 'No History Available\nNo History Available\nNo History Available\nNo History Available\nNo History Available',
        label: 'All operations on empty stack',
        isSample: false
      }
    ]
  },
  {
    id: 'C',
    title: 'C. Maximum Circular Subarray Sum',
    difficulty: 'Intermediate',
    points: 100,
    timeLimit: '5s',
    memoryLimit: '256MB',
    intro: 'Given a circular integer array of N elements, find the maximum possible sum of a non-empty contiguous subarray.',
    walkthrough: {
      title: 'Sample Walkthrough',
      traceText: `Array: [5, -3, 5]
Linear max subarray: 5
Total sum = 7, min subarray = -3
Circular max = Total - Min = 7 - (-3) = 10
-> 10`
    },
    description: 'Given a circular integer array of N elements, find the maximum possible sum of a non-empty contiguous subarray. In a circular array, the end of the array connects to the beginning of the array.',
    task: 'Compute and print the maximum contiguous subarray sum in the circular array.',
    inputFormat: 'The first line contains an integer N (1 ≤ N ≤ 30,000). The second line contains N space-separated integers.',
    outputFormat: 'Print the maximum possible contiguous subarray sum.',
    constraints: [
      '1 ≤ N ≤ 30,000',
      '-30,000 ≤ A[i] ≤ 30,000'
    ],
    examples: [
      {
        id: 1,
        input: '4\n1 -2 3 -2',
        output: '3',
        explanation: 'Subarray [3] has maximum sum 3.'
      },
      {
        id: 2,
        input: '3\n5 -3 5',
        output: '10',
        explanation: 'Subarray [5, 5] spanning across the boundary has sum 5 + 5 = 10.'
      }
    ],
    explanationCallout: 'Remember that when all elements are negative, the maximum circular sum cannot be zero (an empty subarray is not allowed); it must be the maximum single negative element.',
    starterCode: {
      Python: `import sys


def main():
    data = sys.stdin.read().split()
    if not data:
        return

    # Read the input
    n = int(data[0])
    nums = [int(x) for x in data[1:1 + n]]

    # TODO: compute maximum circular subarray sum


if __name__ == "__main__":
    main()
`,
      'C++': `#include <iostream>
#include <vector>

using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);

    int n;
    if (!(cin >> n)) return 0;
    vector<int> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i];

    // TODO: compute maximum circular subarray sum
    return 0;
}`,
      Java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        // TODO: compute maximum circular subarray sum
    }
}`,
      SQL: `-- Kadane circular simulation
SELECT MAX(val) FROM telemetry_windows;`
    },
    sampleTestCases: [
      {
        id: 1,
        input: '4\n1 -2 3 -2',
        expectedOutput: '3',
        isSample: true
      },
      {
        id: 2,
        input: '3\n5 -3 5',
        expectedOutput: '10',
        isSample: true
      }
    ],
    hiddenTestCases: [
      {
        id: 3,
        input: '3\n-3 -2 -3',
        expectedOutput: '-2',
        isSample: false
      },
      {
        id: 4,
        input: '5\n3 -1 2 -1 4',
        expectedOutput: '8',
        isSample: false
      },
      {
        id: 5,
        input: '2\n3 -2',
        expectedOutput: '3',
        isSample: false
      },
      {
        id: 6,
        input: '4\n2 -1 1 2',
        expectedOutput: '4',
        isSample: false
      },
      {
        id: 7,
        input: '1\n-5',
        expectedOutput: '-5',
        isSample: false
      },
      {
        id: 8,
        input: '5\n-2 -3 -1 -5 -4',
        expectedOutput: '-1',
        isSample: false
      },
      {
        id: 9,
        input: '4\n3 1 3 2',
        expectedOutput: '9',
        isSample: false
      },
      {
        id: 10,
        input: '6\n1 -2 4 -5 1 5',
        expectedOutput: '7',
        isSample: false
      }
    ]
  },
  {
    id: 'D',
    title: 'D. Postfix Evaluation with Exponentiation',
    difficulty: 'Intermediate',
    points: 100,
    timeLimit: '5s',
    memoryLimit: '256MB',
    intro: 'Evaluate a valid postfix arithmetic expression with support for exponentiation.',
    walkthrough: {
      title: 'Sample Walkthrough',
      traceText: `Expression: 2 3 ^ 4 +
push 2, push 3 -> [2, 3]
^ -> pop 3, pop 2 -> 2^3 = 8 -> [8]
push 4 -> [8, 4]
+ -> pop 4, pop 8 -> 8 + 4 = 12 -> [12]
-> Evaluated Result = 12`
    },
    description: 'In postfix notation (Reverse Polish Notation), operators follow their operands. Your task is to evaluate a valid postfix expression containing single or multi-digit non-negative integers and operators +, -, *, /, ^. All divisions are integer divisions (truncating towards zero). Exponentiation a ^ b computes a raised to the power b.',
    task: 'Evaluate the expression and print the result in the exact format: Evaluated Result = <value>.',
    inputFormat: 'A single line containing space-separated tokens representing a valid postfix arithmetic expression.',
    outputFormat: 'Print "Evaluated Result = <value>" where <value> is the final integer result.',
    constraints: [
      'The expression is guaranteed to be a syntactically valid postfix expression',
      'Supported operators: +, -, *, /, ^',
      'All intermediate results fit within standard 64-bit integer limits',
      'Divisions by zero will not occur in the test cases'
    ],
    examples: [
      {
        id: 1,
        input: '2 3 ^ 4 +',
        output: 'Evaluated Result = 12',
        explanation: '2 ^ 3 = 8, then 8 + 4 = 12.'
      },
      {
        id: 2,
        input: '2 3 2 ^ ^',
        output: 'Evaluated Result = 512',
        explanation: '3 ^ 2 = 9, then 2 ^ 9 = 512.'
      }
    ],
    explanationCallout: 'Pay close attention to operand order during popping: the first popped value is op2, the second popped value is op1. Integer division / truncates toward zero (in Python, int(op1 / op2)).',
    starterCode: {
      Python: `import sys


def main():
    data = sys.stdin.read().split()
    if not data:
        return

    # Read the input tokens
    tokens = data

    # TODO: evaluate postfix expression with exponentiation using a stack


if __name__ == "__main__":
    main()
`,
      'C++': `#include <iostream>
#include <string>
#include <vector>

using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);

    string tok;
    // TODO: evaluate postfix expression with exponentiation using a stack
    return 0;
}`,
      Java: `import java.util.Scanner;
import java.util.Stack;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // TODO: evaluate postfix expression with exponentiation using a stack
    }
}`,
      SQL: `-- Postfix calculation expression
SELECT 'Evaluated Result = ' || evaluated_val FROM calculations;`
    },
    sampleTestCases: [
      {
        id: 1,
        input: '2 3 ^ 4 +',
        expectedOutput: 'Evaluated Result = 12',
        label: 'Exponentiation followed by addition',
        isSample: true
      },
      {
        id: 2,
        input: '2 3 2 ^ ^',
        expectedOutput: 'Evaluated Result = 512',
        label: 'Cascaded exponentiation',
        isSample: true
      }
    ],
    hiddenTestCases: [
      {
        id: 3,
        input: '10 4 2 - * 5 /',
        expectedOutput: 'Evaluated Result = 4',
        label: 'Mixed precedence operators',
        isSample: false
      },
      {
        id: 4,
        input: '5 1 2 + 4 * + 3 -',
        expectedOutput: 'Evaluated Result = 14',
        label: 'Standard multi-step RPN',
        isSample: false
      },
      {
        id: 5,
        input: '3 3 ^ 2 *',
        expectedOutput: 'Evaluated Result = 54',
        label: 'Power and multiplication',
        isSample: false
      },
      {
        id: 6,
        input: '8 2 / 3 +',
        expectedOutput: 'Evaluated Result = 7',
        label: 'Division and addition',
        isSample: false
      },
      {
        id: 7,
        input: '4 2 3 ^ ^',
        expectedOutput: 'Evaluated Result = 65536',
        label: 'Higher power',
        isSample: false
      },
      {
        id: 8,
        input: '100 20 - 5 / 2 ^',
        expectedOutput: 'Evaluated Result = 256',
        label: 'Subtract, divide, power',
        isSample: false
      },
      {
        id: 9,
        input: '7 7 - 10 +',
        expectedOutput: 'Evaluated Result = 10',
        label: 'Zero intermediate result',
        isSample: false
      },
      {
        id: 10,
        input: '9 3 / 3 /',
        expectedOutput: 'Evaluated Result = 1',
        label: 'Consecutive divisions',
        isSample: false
      }
    ]
  },
  {
    id: 'E',
    title: 'E. Queue-Based Card Deck Simulation',
    difficulty: 'Intermediate',
    points: 100,
    timeLimit: '5s',
    memoryLimit: '256MB',
    intro: 'Two players engage in an automated card duel using FIFO decks modeled by double-ended queues.',
    walkthrough: {
      title: 'Sample Walkthrough',
      traceText: `Deck A: [5, 2], Deck B: [3, 9], Limit: 2
Round 1: A plays 5, B plays 3 (5 > 3)
-> A wins: Deck A becomes [2, 5, 3], Deck B becomes [9]
Round 2: A plays 2, B plays 9 (9 > 2)
-> B wins: Deck A becomes [5, 3], Deck B becomes [9, 2]
Rounds finished: 2 (Limit reached)
-> Winner: DRAW`
    },
    description: 'Player A and Player B each possess a deck of numbered cards. In each round:\n1. Player A pops card c1 from the front of Deck A (popleft).\n2. Player B pops card c2 from the front of Deck B (popleft).\n3. If c1 > c2: Player A wins the round and appends c1 then c2 to the back of Deck A.\n4. If c2 > c1: Player B wins the round and appends c2 then c1 to the back of Deck B.\n5. If c1 == c2: Both cards are placed at the back of their respective decks (c1 back to A, c2 back to B).\n\nThe simulation stops as soon as:\n- Deck A is empty -> Output Winner: Player B\n- Deck B is empty -> Output Winner: Player A\n- L rounds have completed without an empty deck -> Output Winner: DRAW',
    task: 'Simulate the card battle and print the winner, the total number of rounds played, and the final deck sizes.',
    inputFormat: 'Line 1: An integer n1 (number of cards in Deck A)\nLine 2: n1 space-separated integers (cards from top to bottom)\nLine 3: An integer n2 (number of cards in Deck B)\nLine 4: n2 space-separated integers (cards from top to bottom)\nLine 5: An integer L (maximum rounds)',
    outputFormat: 'Print 3 lines:\nWinner: <Player A | Player B | DRAW>\nRounds played: <K>\nDeck sizes: A=<size_A>, B=<size_B>',
    constraints: [
      '1 ≤ n1, n2 ≤ 500',
      '1 ≤ Card values ≤ 10,000',
      '1 ≤ L ≤ 100,000'
    ],
    examples: [
      {
        id: 1,
        input: '2\n5 2\n2\n3 9\n2',
        output: 'Winner: DRAW\nRounds played: 2\nDeck sizes: A=2, B=2',
        explanation: 'After 2 rounds, limit L=2 is reached. Neither deck is empty, resulting in DRAW.'
      },
      {
        id: 2,
        input: '2\n10 8\n1\n3\n5',
        output: 'Winner: Player A\nRounds played: 1\nDeck sizes: A=3, B=0',
        explanation: 'Round 1: 10 > 3. Player A takes both cards. Player B has 0 cards left.'
      }
    ],
    explanationCallout: 'Using collections.deque gives O(1) pops and appends from both ends, which guarantees high throughput for up to 100,000 simulated rounds.',
    starterCode: {
      Python: `import sys
from collections import deque


def main():
    data = sys.stdin.read().split()
    if not data:
        return

    # Read the input
    n1 = int(data[0])
    deck_a = deque(map(int, data[1:1 + n1]))
    idx = 1 + n1

    n2 = int(data[idx])
    idx += 1
    deck_b = deque(map(int, data[idx:idx + n2]))
    idx += n2

    L = int(data[idx])

    # TODO: simulate the card deck game up to L rounds using deque


if __name__ == "__main__":
    main()
`,
      'C++': `#include <iostream>
#include <deque>

using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);

    int n1;
    if (!(cin >> n1)) return 0;
    deque<int> a;
    for (int i = 0; i < n1; ++i) { int x; cin >> x; a.push_back(x); }
    int n2; cin >> n2;
    deque<int> b;
    for (int i = 0; i < n2; ++i) { int x; cin >> x; b.push_back(x); }
    int L; cin >> L;

    // TODO: simulate the card deck game up to L rounds using deque
    return 0;
}`,
      Java: `import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n1 = sc.nextInt();
        Deque<Integer> a = new ArrayDeque<>();
        for (int i = 0; i < n1; i++) a.add(sc.nextInt());
        int n2 = sc.nextInt();
        Deque<Integer> b = new ArrayDeque<>();
        for (int i = 0; i < n2; i++) b.add(sc.nextInt());
        int L = sc.nextInt();

        // TODO: simulate the card deck game up to L rounds using deque
    }
}`,
      SQL: `-- Queue card simulation
SELECT winner, rounds_played, deck_sizes FROM simulation_results;`
    },
    sampleTestCases: [
      {
        id: 1,
        input: '2\n5 2\n2\n3 9\n2',
        expectedOutput: 'Winner: DRAW\nRounds played: 2\nDeck sizes: A=2, B=2',
        isSample: true
      },
      {
        id: 2,
        input: '2\n10 8\n1\n3\n5',
        expectedOutput: 'Winner: Player A\nRounds played: 1\nDeck sizes: A=3, B=0',
        isSample: true
      }
    ],
    hiddenTestCases: [
      {
        id: 3,
        input: '1\n4\n2\n7 9\n5',
        expectedOutput: 'Winner: Player B\nRounds played: 1\nDeck sizes: A=0, B=3',
        isSample: false
      },
      {
        id: 4,
        input: '3\n1 2 3\n3\n1 2 3\n2',
        expectedOutput: 'Winner: DRAW\nRounds played: 2\nDeck sizes: A=3, B=3',
        isSample: false
      },
      {
        id: 5,
        input: '1\n8\n1\n5\n10',
        expectedOutput: 'Winner: Player A\nRounds played: 1\nDeck sizes: A=2, B=0',
        isSample: false
      },
      {
        id: 6,
        input: '1\n5\n1\n8\n10',
        expectedOutput: 'Winner: Player B\nRounds played: 1\nDeck sizes: A=0, B=2',
        isSample: false
      },
      {
        id: 7,
        input: '2\n5 5\n2\n5 5\n1',
        expectedOutput: 'Winner: DRAW\nRounds played: 1\nDeck sizes: A=2, B=2',
        isSample: false
      },
      {
        id: 8,
        input: '3\n9 8 7\n1\n1\n3',
        expectedOutput: 'Winner: Player A\nRounds played: 1\nDeck sizes: A=4, B=0',
        isSample: false
      },
      {
        id: 9,
        input: '2\n4 2\n3\n6 8 1\n1',
        expectedOutput: 'Winner: DRAW\nRounds played: 1\nDeck sizes: A=1, B=4',
        isSample: false
      },
      {
        id: 10,
        input: '2\n2 1\n2\n8 9\n2',
        expectedOutput: 'Winner: Player B\nRounds played: 2\nDeck sizes: A=0, B=4',
        isSample: false
      }
    ]
  },
  {
    id: 'F',
    title: 'F. Search and Count Target Key in a Circular Buffer',
    difficulty: 'Beginner',
    points: 100,
    timeLimit: '5s',
    memoryLimit: '256MB',
    intro: 'Circular buffers (ring buffers) are core data structures in operating systems, audio playback pipelines, and network packet queues. When new data arrives and the buffer is at maximum capacity, the oldest value is overwritten.',
    walkthrough: {
      title: 'Sample Walkthrough',
      traceText: `Capacity: 3, Values: [15, 15, 20, 30, 15], Key: 15
insert 15 -> buffer: [15]
insert 15 -> buffer: [15, 15]
insert 20 -> buffer: [15, 15, 20] (Full)
insert 30 -> overwrites oldest 15 -> buffer: [15, 20, 30]
insert 15 -> overwrites oldest 15 -> buffer: [20, 30, 15]
Key 15 occurrences in buffer = 1
-> Element 15 found 1 time(s) in buffer`
    },
    description: 'You are given a circular buffer of fixed capacity C. A sequence of M integers is inserted into the buffer one by one in the given order. If the buffer is already full (contains C elements) when an insertion occurs, the oldest element in the buffer is overwritten and removed. After all M elements are processed, you must search the buffer and count how many times a given integer key appears among the active elements currently residing in the buffer.',
    task: 'Simulate the circular buffer insertion and output the frequency of the search key in the exact format: Element <key> found <count> time(s) in buffer.',
    inputFormat: 'Line 1: Two space-separated integers C (capacity) and M (number of elements to insert), where C ≥ 1, M ≥ 0.\nLine 2: M space-separated integers representing the sequence to insert (this line is empty if M = 0).\nLine 3: An integer key (the search target).',
    outputFormat: 'Print a single line in the format:\nElement <key> found <count> time(s) in buffer',
    constraints: [
      '1 ≤ C ≤ 10,000',
      '0 ≤ M ≤ 50,000',
      '-10^9 ≤ values[i], key ≤ 10^9'
    ],
    examples: [
      {
        id: 1,
        input: '5 5\n15 20 15 30 15\n15',
        output: 'Element 15 found 3 time(s) in buffer',
        explanation: 'Capacity is 5 and 5 elements are inserted. None are overwritten. The elements are [15, 20, 15, 30, 15], which contains 15 three times.'
      },
      {
        id: 2,
        input: '3 5\n15 15 20 30 15\n15',
        output: 'Element 15 found 1 time(s) in buffer',
        explanation: 'Capacity is 3. After inserting all 5 values, the 3 most recent values in the buffer are [20, 30, 15]. The key 15 appears 1 time.'
      }
    ],
    explanationCallout: 'Notice that if M = 0, no elements were inserted, so the buffer is empty and the count is 0. If M > C, only the last C elements inserted remain in the buffer.',
    starterCode: {
      Python: `import sys


def main():
    data = sys.stdin.read().split()
    if not data:
        return

    # Read the input
    cap, m = int(data[0]), int(data[1])
    values = [int(x) for x in data[2:2 + m]]
    key = int(data[2 + m])

    # TODO: insert the values into a circular buffer of capacity cap and count occurrences of key


if __name__ == "__main__":
    main()
`,
      'C++': `#include <iostream>
#include <vector>

using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);

    int cap, m;
    if (!(cin >> cap >> m)) return 0;

    vector<int> values(m);
    for (int i = 0; i < m; ++i) cin >> values[i];

    int key;
    cin >> key;

    // TODO: insert values into circular buffer of capacity cap and count occurrences of key
    return 0;
}`,
      Java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;

        int cap = sc.nextInt();
        int m = sc.nextInt();

        int[] values = new int[m];
        for (int i = 0; i < m; i++) values[i] = sc.nextInt();

        int key = sc.nextInt();

        // TODO: insert values into circular buffer of capacity cap and count occurrences of key
    }
}`,
      SQL: `-- Circular buffer simulation query
SELECT 'Element ' || key || ' found ' || COUNT(*) || ' time(s) in buffer'
FROM active_buffer_view
WHERE val = key;`
    },
    sampleTestCases: [
      {
        id: 1,
        input: '5 5\n15 20 15 30 15\n15',
        expectedOutput: 'Element 15 found 3 time(s) in buffer',
        label: 'No overwrites (M = Cap)',
        isSample: true
      },
      {
        id: 2,
        input: '3 5\n15 15 20 30 15\n15',
        expectedOutput: 'Element 15 found 1 time(s) in buffer',
        label: 'Overwriting oldest elements (M > Cap)',
        isSample: true
      }
    ],
    hiddenTestCases: [
      {
        id: 3,
        input: '4 4\n1 2 3 4\n5',
        expectedOutput: 'Element 5 found 0 time(s) in buffer',
        label: 'Key not found in buffer',
        isSample: false
      },
      {
        id: 4,
        input: '2 6\n7 7 7 7 7 7\n7',
        expectedOutput: 'Element 7 found 2 time(s) in buffer',
        label: 'All values equal key with overwrites',
        isSample: false
      },
      {
        id: 5,
        input: '5 0\n10',
        expectedOutput: 'Element 10 found 0 time(s) in buffer',
        label: 'Empty insertion (M = 0)',
        isSample: false
      },
      {
        id: 6,
        input: '1 5\n10 20 30 40 50\n50',
        expectedOutput: 'Element 50 found 1 time(s) in buffer',
        label: 'Buffer capacity 1',
        isSample: false
      },
      {
        id: 7,
        input: '10 3\n5 10 15\n10',
        expectedOutput: 'Element 10 found 1 time(s) in buffer',
        label: 'Fewer items than capacity (M < Cap)',
        isSample: false
      },
      {
        id: 8,
        input: '4 8\n2 4 6 8 2 4 6 8\n2',
        expectedOutput: 'Element 2 found 1 time(s) in buffer',
        label: 'Cyclic sequence with cap 4',
        isSample: false
      },
      {
        id: 9,
        input: '3 6\n1 2 1 2 1 2\n1',
        expectedOutput: 'Element 1 found 1 time(s) in buffer',
        label: 'Alternating sequence with cap 3',
        isSample: false
      },
      {
        id: 10,
        input: '6 7\n9 9 9 9 9 9 8\n9',
        expectedOutput: 'Element 9 found 5 time(s) in buffer',
        label: '7 values with cap 6',
        isSample: false
      }
    ]
  }
];
