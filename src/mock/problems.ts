import { Problem } from '../types';

export const PROBLEMS: Problem[] = [
  {
    id: 'A',
    title: 'A. Minimum Coins for Exact Change',
    difficulty: 'Beginner',
    points: 100,
    timeLimit: '5s',
    memoryLimit: '256MB',
    intro: 'A vending machine stocks `N` different coin denominations with an unlimited supply of each coin. You need to dispense an exact target amount `X`. A greedy choice (always picking the largest coin that fits) does not always produce the fewest coins. Your task: print the minimum number of coins required to make exact change for `X`, or `-1` if it is impossible.',
    description: 'Each coin denomination may be used any number of times. If no combination of the given coins sums to `X`, output `-1`.',
    task: 'Print one integer: the minimum number of coins needed to sum to `X`, or `-1` if impossible.',
    inputFormat: 'Line 1: N and X.\nLine 2: N space-separated integers — the available coin denominations.',
    outputFormat: 'One integer: the minimum number of coins required, or -1 if exact change cannot be made.',
    constraints: [
      '1 <= N <= 100',
      '1 <= X <= 10000',
      '1 <= coin[i] <= 10000'
    ],
    examples: [
      {
        id: 1,
        input: '3 11\n1 5 6',
        output: '2',
        explanation: 'Picking 5 + 6 uses 2 coins, whereas greedy (6 + 1 + 1 + 1 + 1 + 1) uses 6 coins.'
      },
      {
        id: 2,
        input: '2 7\n2 4',
        output: '-1',
        explanation: 'All available coins are even, so an odd amount 7 cannot be formed.'
      }
    ],
    explanationCallout: 'For `X = 11` with coins `{1, 5, 6}`, picking `5 + 6` uses 2 coins (whereas greedy `6 + 1 + 1 + 1 + 1 + 1` uses 6). For `X = 7` with only even coins `{2, 4}`, no exact sum exists, so the answer is `-1`.',
    starterCode: {
      Python: `import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, x = data[0], data[1]
    coins = data[2:2 + n]

    # TODO: print the minimum number of coins to make amount x, or -1 if impossible


main()
`,
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);

    int n, x;
    if (!(cin >> n >> x)) return 0;
    vector<int> coins(n);
    for (int i = 0; i < n; i++) cin >> coins[i];

    // TODO: print the minimum number of coins to make amount x, or -1 if impossible
    return 0;
}`,
      Java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int x = sc.nextInt();
        // TODO: print the minimum number of coins to make amount x, or -1 if impossible
    }
}`,
      SQL: `-- Minimum coins DP simulation
SELECT 2;`
    },
    sampleTestCases: [
      {
        id: 1,
        input: '3 11\n1 5 6',
        expectedOutput: '2',
        label: 'Greedy fails, DP picks 5 + 6',
        isSample: true
      },
      {
        id: 2,
        input: '2 7\n2 4',
        expectedOutput: '-1',
        label: 'Impossible odd target from even coins',
        isSample: true
      }
    ],
    hiddenTestCases: [
      {
        id: 3,
        input: '1 1\n1',
        expectedOutput: '1',
        label: 'Single coin exact match',
        isSample: false
      },
      {
        id: 4,
        input: '1 10\n3',
        expectedOutput: '-1',
        label: 'Single coin indivisible target',
        isSample: false
      },
      {
        id: 5,
        input: '4 63\n1 5 10 25',
        expectedOutput: '6',
        label: 'US coins for 63 cents',
        isSample: false
      },
      {
        id: 6,
        input: '3 30\n1 15 25',
        expectedOutput: '2',
        label: 'Non-greedy 15 + 15 = 30',
        isSample: false
      },
      {
        id: 7,
        input: '3 6\n1 3 4',
        expectedOutput: '2',
        label: 'Non-greedy 3 + 3 = 6',
        isSample: false
      },
      {
        id: 8,
        input: '3 10000\n2 5 10',
        expectedOutput: '1000',
        label: 'Max target X = 10000',
        isSample: false
      },
      {
        id: 9,
        input: '2 5\n6 10',
        expectedOutput: '-1',
        label: 'All coins larger than X',
        isSample: false
      },
      {
        id: 10,
        input: '4 14\n1 2 7 10',
        expectedOutput: '2',
        label: 'Non-greedy 7 + 7 = 14',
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
    inputFormat: 'Line 1: An integer Q (1 <= Q <= 100,000), the number of operations.\nNext Q lines: One operation per line: VISIT <id>, BACK, or CURRENT, where 1 <= id <= 1,000,000.',
    outputFormat: 'For every BACK and every CURRENT operation in the input order, print the page ID or "No History Available" on its own line.',
    constraints: [
      '1 <= Q <= 100,000',
      '1 <= page_id <= 1,000,000',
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
    inputFormat: 'The first line contains an integer N (1 <= N <= 30,000). The second line contains N space-separated integers.',
    outputFormat: 'Print the maximum possible contiguous subarray sum.',
    constraints: [
      '1 <= N <= 30,000',
      '-30,000 <= A[i] <= 30,000'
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
  }
];
