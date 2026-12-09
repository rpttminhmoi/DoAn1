import type {
  CourseLevel,
  CourseStatus,
  Difficulty,
  ProgrammingLanguage,
  SubmissionStatus,
  TestCase,
  User,
  Verdict,
} from '@/types/api';

export const STARTER_CODE: Record<ProgrammingLanguage, string> = {
  c: `#include <stdio.h>

int main(void) {
    return 0;
}
`,
  cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long a, b;
    if (cin >> a >> b) {
        cout << a + b << "\\n";
    }
    return 0;
}
`,
  python: `import sys

def solve():
    data = sys.stdin.read().strip().split()
    if len(data) >= 2:
        a, b = int(data[0]), int(data[1])
        print(a + b)

if __name__ == "__main__":
    solve()
`,
  java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (sc.hasNextLong()) {
            long a = sc.nextLong();
            long b = sc.nextLong();
            System.out.println(a + b);
        }
    }
}
`,
};

export interface StoredUser extends User {
  passwordPlain: string;
}

export interface StoredCourse {
  id: string;
  ownerId: string;
  slug: string;
  title: string;
  description: string;
  level: CourseLevel;
  thumbnailUrl?: string | null;
  status: CourseStatus;
  orderIndex: number;
  sequentialLock?: boolean;
}

export interface StoredChapter {
  id: string;
  courseId: string;
  title: string;
  orderIndex: number;
}

export interface StoredLesson {
  id: string;
  chapterId: string;
  title: string;
  contentMarkdown: string;
  videoUrl?: string | null;
  problemId?: string | null;
  orderIndex: number;
}

export interface StoredProblem {
  id: string;
  ownerId: string;
  code: string;
  title: string;
  statementMarkdown: string;
  editorialMarkdown?: string | null;
  difficulty: Difficulty;
  timeLimitMs: number;
  memoryLimitKb: number;
  tags: string[];
  isPublic: boolean;
}

export interface StoredComment {
  id: string;
  problemId: string;
  userId: string;
  content: string;
  createdAt: string;
}

export interface StoredSubmission {
  id: string;
  userId: string;
  problemId: string;
  language: ProgrammingLanguage;
  sourceCode: string;
  status: SubmissionStatus;
  verdict: Verdict | null;
  passedCount: number;
  totalCount: number;
  maxTimeMs: number;
  maxMemoryKb: number;
  compileOutput?: string | null;
  createdAt: string;
  judgingStartMs: number;
  doneAtMs: number;
  pendingResults: Array<{
    id: string;
    testCaseId: string;
    orderIndex: number;
    isSample: boolean;
    verdict: Verdict;
    timeMs: number;
    memoryKb: number;
  }>;
  pendingCompileOutput?: string | null;
  pendingVerdict: Verdict;
}

export interface MockDbState {
  users: StoredUser[];
  courses: StoredCourse[];
  chapters: StoredChapter[];
  lessons: StoredLesson[];
  problems: StoredProblem[];
  testCases: TestCase[];
  submissions: StoredSubmission[];
  lessonProgress: Array<{ userId: string; lessonId: string; completedAt: string }>;
  enrollments?: Array<{ userId: string; courseId: string; enrolledAt: string }>;
  comments?: StoredComment[];
}

export function createInitialMockDb(): MockDbState {
  const users: StoredUser[] = [
    {
      id: 'u-admin',
      email: 'admin@bkcode.vn',
      displayName: 'Đức (Admin)',
      role: 'Admin',
      createdAt: '2026-12-04T08:00:00Z',
      passwordPlain: 'Admin@123',
    },
    {
      id: 'u-author',
      email: 'author@bkcode.vn',
      displayName: 'Miz (Author)',
      role: 'Author',
      createdAt: '2026-12-04T08:15:00Z',
      passwordPlain: 'Author@123',
    },
    {
      id: 'u-learner',
      email: 'learner@bkcode.vn',
      displayName: 'Moi (Learner)',
      role: 'Learner',
      createdAt: '2026-12-04T09:00:00Z',
      passwordPlain: 'Learner@123',
    },
    {
      id: 'u-l2',
      email: 'minh.k68@hust.edu.vn',
      displayName: 'Trần Quang Minh',
      role: 'Learner',
      createdAt: '2026-12-04T10:00:00Z',
      passwordPlain: '123456',
    },
    {
      id: 'u-l3',
      email: 'linh.seee@hust.edu.vn',
      displayName: 'Nguyễn Phương Linh',
      role: 'Learner',
      createdAt: '2026-12-04T10:30:00Z',
      passwordPlain: '123456',
    },
    {
      id: 'u-author2',
      email: 'thaygiaotre@bkcode.vn',
      displayName: 'Hoàng Nam (Author)',
      role: 'Author',
      createdAt: '2026-12-04T11:00:00Z',
      passwordPlain: 'Author@123',
    },
  ];

  const problems: StoredProblem[] = [
    {
      id: 'p-hello',
      ownerId: 'u-author',
      code: 'HELLO',
      title: 'Xin chào thế giới lập trình',
      difficulty: 'Easy',
      timeLimitMs: 1000,
      memoryLimitKb: 262144,
      tags: ['Nhập xuất', 'Cơ bản'],
      isPublic: true,
      statementMarkdown: `## Đề bài

Viết chương trình in ra dòng chữ chính xác sau trên một dòng duy nhất:

\`\`\`
Hello, CodeForge!
\`\`\`

### Dữ liệu vào (Input)
Không có dữ liệu vào.

### Kết quả (Output)
In ra dòng chữ \`Hello, CodeForge!\`.
`,
      editorialMarkdown: `### Phân tích lời giải

Bài toán kiểm tra thao tác xuất chuẩn cơ bản. Chỉ cần in chính xác chuỗi \`Hello, CodeForge!\` (phân biệt chữ hoa/thường và dấu chấm than).

- **Độ phức tạp thời gian:** $O(1)$
- **Độ phức tạp bộ nhớ:** $O(1)$

\`\`\`cpp
#include <iostream>
int main() {
    std::cout << "Hello, CodeForge!\\n";
    return 0;
}
\`\`\`
`,
    },
    {
      id: 'p-sum2',
      ownerId: 'u-author',
      code: 'SUM2',
      title: 'Tổng hai số nguyên lớn',
      difficulty: 'Easy',
      timeLimitMs: 1000,
      memoryLimitKb: 262144,
      tags: ['Nhập xuất', 'Số học'],
      isPublic: true,
      statementMarkdown: `## Đề bài

Cho hai số nguyên $a$ và $b$. Hãy tính và in ra tổng $a + b$.

> **Lưu ý:** Giá trị tuyệt đối của $a, b$ có thể lên tới $10^{15}$, hãy sử dụng kiểu \`long long\` trong C++ hoặc \`long\` trong Java để tránh tràn số.

### Dữ liệu vào (Input)
Một dòng duy nhất chứa hai số nguyên $a$ và $b$ ($-10^{15} \\le a, b \\le 10^{15}$).

### Kết quả (Output)
Một số nguyên duy nhất là tổng $a + b$.
`,
      editorialMarkdown: `### Phân tích & Bẫy thường gặp

Với $|a|, |b| \\le 10^{15}$, tổng $|a + b|$ có thể đạt $2 \\times 10^{15}$, vượt quá giới hạn kiểu \`int\` 32-bit ($\\approx 2.14 \\times 10^9$).

1. **Trong C++:** Khai báo \`long long a, b;\` (64-bit có dấu, tối đa $\\approx 9.22 \\times 10^{18}$).
2. **Trong Java:** Dùng \`long a = sc.nextLong();\`.
3. **Trong Python:** Kiểu \`int\` tự động mở rộng độ chính xác tùy ý nên cộng trực tiếp.

- **Độ phức tạp:** Thời gian $O(1)$, Bộ nhớ $O(1)$.
`,
    },
    {
      id: 'p-evenodd',
      ownerId: 'u-author',
      code: 'EVENODD',
      title: 'Kiểm tra số chẵn hay số lẻ',
      difficulty: 'Easy',
      timeLimitMs: 1000,
      memoryLimitKb: 262144,
      tags: ['Rẽ nhánh', 'Cơ bản'],
      isPublic: true,
      statementMarkdown: `## Đề bài

Cho một số nguyên $n$. Hãy kiểm tra xem $n$ là số chẵn hay số lẻ.

### Dữ liệu vào (Input)
Một dòng duy nhất chứa số nguyên $n$ ($-10^9 \\le n \\le 10^9$).

### Kết quả (Output)
In ra \`EVEN\` nếu $n$ là số chẵn, ngược lại in ra \`ODD\`.
`,
    },
    {
      id: 'p-maxarr',
      ownerId: 'u-author',
      code: 'MAXARR',
      title: 'Tìm giá trị lớn nhất trong mảng',
      difficulty: 'Easy',
      timeLimitMs: 1000,
      memoryLimitKb: 262144,
      tags: ['Mảng', 'Vòng lặp'],
      isPublic: true,
      statementMarkdown: `## Đề bài

Cho mảng gồm $N$ số nguyên $a_1, a_2, \\dots, a_N$. Hãy tìm giá trị lớn nhất trong mảng.

### Dữ liệu vào (Input)
- Dòng đầu tiên chứa số nguyên dương $N$ ($1 \\le N \\le 10^5$).
- Dòng thứ hai chứa $N$ số nguyên $a_i$ ($-10^9 \\le a_i \\le 10^9$).

### Kết quả (Output)
In ra giá trị lớn nhất tìm được.
`,
    },
    {
      id: 'p-prime',
      ownerId: 'u-author',
      code: 'PRIME',
      title: 'Kiểm tra số nguyên tố tối ưu',
      difficulty: 'Medium',
      timeLimitMs: 1000,
      memoryLimitKb: 262144,
      tags: ['Số học', 'Toán học'],
      isPublic: true,
      statementMarkdown: `## Đề bài

Một số nguyên dương $n > 1$ được gọi là **số nguyên tố** nếu nó chỉ có đúng hai ước dương là $1$ và chính nó.
Cho số nguyên $n$, hãy kiểm tra xem $n$ có phải là số nguyên tố hay không.

### Dữ liệu vào (Input)
Một dòng chứa số nguyên $n$ ($0 \\le n \\le 10^{12}$).

### Kết quả (Output)
In ra \`YES\` nếu $n$ là số nguyên tố, ngược lại in ra \`NO\`.

### Gợi ý độ phức tạp
Chỉ cần duyệt ước từ $2$ đến $\\sqrt{n}$ với độ phức tạp $O(\\sqrt{n})$. Nếu duyệt đến $n$ sẽ bị **TLE**!
`,
      editorialMarkdown: `### Phân tích thuật toán $O(\\sqrt{N})$

- Đặc biệt chú ý biên $n < 2$ (\`n = 0\` và \`n = 1\`) **không phải** số nguyên tố $\\Rightarrow$ in \`NO\`.
- Nếu $n$ là hợp số, tồn tại ước $d$ sao cho $2 \\le d \\le \\sqrt{n}$. Với $n \\le 10^{12}$, $\\sqrt{n} \\le 10^6$ phép chia — chạy trong chưa đầy \`15 ms\`.
- Dùng điều kiện lặp \`i * i <= n\` với biến \`long long i\` để tránh sai số dấu phẩy động của \`sqrt()\`.
`,
    },
    {
      id: 'p-palin',
      ownerId: 'u-author',
      code: 'PALIN',
      title: 'Kiểm tra xâu đối xứng',
      difficulty: 'Medium',
      timeLimitMs: 1000,
      memoryLimitKb: 262144,
      tags: ['Chuỗi', 'Hai con trỏ'],
      isPublic: true,
      statementMarkdown: `## Đề bài

Cho một xâu ký tự $S$ chỉ gồm các chữ cái thường không có khoảng trắng. Xâu $S$ được gọi là **đối xứng (Palindrome)** nếu đọc từ trái sang phải hay từ phải sang trái đều giống nhau.

### Dữ liệu vào (Input)
Một dòng duy nhất chứa xâu $S$ ($1 \\le |S| \\le 2 \\times 10^5$).

### Kết quả (Output)
In ra \`YES\` nếu $S$ đối xứng, ngược lại in ra \`NO\`.
`,
    },
    {
      id: 'p-twosum',
      ownerId: 'u-author2',
      code: 'TWOSUM',
      title: 'Đếm cặp số có tổng bằng K',
      difficulty: 'Hard',
      timeLimitMs: 1500,
      memoryLimitKb: 262144,
      tags: ['Bảng băm', 'Hai con trỏ', 'Sắp xếp'],
      isPublic: true,
      statementMarkdown: `## Đề bài

Cho dãy $N$ số nguyên $a_1, a_2, \\dots, a_N$ và số nguyên $K$. Hãy đếm số cặp chỉ số $(i, j)$ sao cho $1 \\le i < j \\le N$ và $a_i + a_j = K$.

### Dữ liệu vào (Input)
- Dòng 1: Hai số nguyên $N$ và $K$ ($1 \\le N \\le 2 \\times 10^5$, $-10^9 \\le K \\le 10^9$).
- Dòng 2: $N$ số nguyên $a_1, a_2, \\dots, a_N$ ($|a_i| \\le 10^9$).

### Kết quả (Output)
Một số nguyên duy nhất là số cặp thỏa mãn.
`,
    },
  ];

  const testCases: TestCase[] = [
    // HELLO
    { id: 'tc-hello-1', problemId: 'p-hello', input: '', expectedOutput: 'Hello, CodeForge!', isSample: true, orderIndex: 1 },
    { id: 'tc-hello-2', problemId: 'p-hello', input: '', expectedOutput: 'Hello, CodeForge!', isSample: false, orderIndex: 2 },
    // SUM2
    { id: 'tc-sum2-1', problemId: 'p-sum2', input: '3 5', expectedOutput: '8', isSample: true, orderIndex: 1 },
    { id: 'tc-sum2-2', problemId: 'p-sum2', input: '-10 25', expectedOutput: '15', isSample: true, orderIndex: 2 },
    { id: 'tc-sum2-3', problemId: 'p-sum2', input: '1000000000000 2000000000000', expectedOutput: '3000000000000', isSample: false, orderIndex: 3 },
    { id: 'tc-sum2-4', problemId: 'p-sum2', input: '0 0', expectedOutput: '0', isSample: false, orderIndex: 4 },
    { id: 'tc-sum2-5', problemId: 'p-sum2', input: '-999999999999 -1', expectedOutput: '-1000000000000', isSample: false, orderIndex: 5 },
    // EVENODD
    { id: 'tc-eo-1', problemId: 'p-evenodd', input: '4', expectedOutput: 'EVEN', isSample: true, orderIndex: 1 },
    { id: 'tc-eo-2', problemId: 'p-evenodd', input: '7', expectedOutput: 'ODD', isSample: true, orderIndex: 2 },
    { id: 'tc-eo-3', problemId: 'p-evenodd', input: '0', expectedOutput: 'EVEN', isSample: false, orderIndex: 3 },
    { id: 'tc-eo-4', problemId: 'p-evenodd', input: '-13', expectedOutput: 'ODD', isSample: false, orderIndex: 4 },
    // MAXARR
    { id: 'tc-ma-1', problemId: 'p-maxarr', input: '5\n1 9 3 7 2', expectedOutput: '9', isSample: true, orderIndex: 1 },
    { id: 'tc-ma-2', problemId: 'p-maxarr', input: '4\n-5 -2 -10 -3', expectedOutput: '-2', isSample: true, orderIndex: 2 },
    { id: 'tc-ma-3', problemId: 'p-maxarr', input: '1\n42', expectedOutput: '42', isSample: false, orderIndex: 3 },
    { id: 'tc-ma-4', problemId: 'p-maxarr', input: '6\n100 200 300 999999999 0 -1', expectedOutput: '999999999', isSample: false, orderIndex: 4 },
    // PRIME
    { id: 'tc-pr-1', problemId: 'p-prime', input: '17', expectedOutput: 'YES', isSample: true, orderIndex: 1 },
    { id: 'tc-pr-2', problemId: 'p-prime', input: '15', expectedOutput: 'NO', isSample: true, orderIndex: 2 },
    { id: 'tc-pr-3', problemId: 'p-prime', input: '1', expectedOutput: 'NO', isSample: false, orderIndex: 3 },
    { id: 'tc-pr-4', problemId: 'p-prime', input: '2', expectedOutput: 'YES', isSample: false, orderIndex: 4 },
    { id: 'tc-pr-5', problemId: 'p-prime', input: '9999999967', expectedOutput: 'YES', isSample: false, orderIndex: 5 },
    // PALIN
    { id: 'tc-pa-1', problemId: 'p-palin', input: 'racecar', expectedOutput: 'YES', isSample: true, orderIndex: 1 },
    { id: 'tc-pa-2', problemId: 'p-palin', input: 'hust', expectedOutput: 'NO', isSample: true, orderIndex: 2 },
    { id: 'tc-pa-3', problemId: 'p-palin', input: 'abba', expectedOutput: 'YES', isSample: false, orderIndex: 3 },
    { id: 'tc-pa-4', problemId: 'p-palin', input: 'a', expectedOutput: 'YES', isSample: false, orderIndex: 4 },
    // TWOSUM
    { id: 'tc-ts-1', problemId: 'p-twosum', input: '5 6\n1 5 7 -1 5', expectedOutput: '3', isSample: true, orderIndex: 1 },
    { id: 'tc-ts-2', problemId: 'p-twosum', input: '4 2\n1 1 1 1', expectedOutput: '6', isSample: true, orderIndex: 2 },
    { id: 'tc-ts-3', problemId: 'p-twosum', input: '3 100\n1 2 3', expectedOutput: '0', isSample: false, orderIndex: 3 },
  ];

  const courses: StoredCourse[] = [
    {
      id: 'c-cpp',
      ownerId: 'u-author',
      slug: 'cpp-co-ban',
      title: 'C++ Cơ bản & Lập trình thi đấu nhập môn',
      description:
        'Làm chủ cú pháp C++ hiện đại, nhập xuất tốc độ cao, cấu trúc rẽ nhánh, vòng lặp, mảng và kỹ thuật tối ưu độ phức tạp qua hệ thống bài tập chấm tự động.',
      level: 'Beginner',
      thumbnailUrl: null,
      status: 'Published',
      orderIndex: 1,
      sequentialLock: true,
    },
    {
      id: 'c-py',
      ownerId: 'u-author',
      slug: 'python-co-ban',
      title: 'Python Cơ bản & Xử lý chuỗi, dữ liệu',
      description:
        'Khóa học Python 3.12 thực chiến từ con số 0: cú pháp ngắn gọn, kiểu dữ liệu danh sách, chuỗi ký tự và giải quyết bài toán thuật toán nền tảng.',
      level: 'Beginner',
      thumbnailUrl: null,
      status: 'Published',
      orderIndex: 2,
      sequentialLock: false,
    },
    {
      id: 'c-dsa-draft',
      ownerId: 'u-author2',
      slug: 'cau-truc-du-lieu-nang-cao',
      title: 'Cấu trúc dữ liệu & Giải thuật nâng cao (Bản nháp)',
      description:
        'Khóa học đang ở trạng thái Nháp (Draft) của Hoàng Nam — dùng để kiểm thử phân quyền không hiển thị cho Learner.',
      level: 'Intermediate',
      thumbnailUrl: null,
      status: 'Draft',
      orderIndex: 3,
    },
  ];

  const chapters: StoredChapter[] = [
    { id: 'ch-cpp-1', courseId: 'c-cpp', title: 'Chương 1: Làm quen C++ & Nhập xuất chuẩn', orderIndex: 1 },
    { id: 'ch-cpp-2', courseId: 'c-cpp', title: 'Chương 2: Rẽ nhánh, Vòng lặp & Mảng một chiều', orderIndex: 2 },
    { id: 'ch-cpp-3', courseId: 'c-cpp', title: 'Chương 3: Số học & Tư duy tối ưu thời gian', orderIndex: 3 },
    { id: 'ch-py-1', courseId: 'c-py', title: 'Chương 1: Khởi đầu với Python 3.12', orderIndex: 1 },
    { id: 'ch-py-2', courseId: 'c-py', title: 'Chương 2: Xâu ký tự & Hai con trỏ', orderIndex: 2 },
    { id: 'ch-dsa-1', courseId: 'c-dsa-draft', title: 'Chương 1: Bảng băm & Tìm kiếm', orderIndex: 1 },
  ];

  const lessons: StoredLesson[] = [
    {
      id: 'l-cpp-1',
      chapterId: 'ch-cpp-1',
      title: 'Bài 1: Cấu trúc chương trình C++ đầu tiên',
      videoUrl: 'https://www.youtube.com/watch?v=vLnPwxZdW4Y',
      problemId: 'p-hello',
      orderIndex: 1,
      contentMarkdown: `# Cấu trúc chương trình C++ đầu tiên

Chào mừng bạn đến với khóa học **C++ Cơ bản**! Trong hệ thống chấm tự động (Online Judge), chương trình của bạn đọc dữ liệu từ luồng vào chuẩn (\`stdin\`) và in kết quả ra luồng ra chuẩn (\`stdout\`).

## Ví dụ mẫu

\`\`\`cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Hello, CodeForge!\\n";
    return 0;
}
\`\`\`

## Các lưu ý quan trọng khi nộp bài

1. **Không in câu nhắc thừa** như \`"Nhap n: "\` vì máy chấm so khớp từng dòng output với đáp án chuẩn.
2. Luôn trả về \`return 0;\` ở cuối hàm \`main()\` để tránh lỗi **RE (Runtime Error)**.

Hãy bấm vào bài tập đính kèm bên dưới để nộp chương trình đầu tiên của bạn!
`,
    },
    {
      id: 'l-cpp-2',
      chapterId: 'ch-cpp-1',
      title: 'Bài 2: Kiểu dữ liệu số nguyên & Tràn số 64-bit',
      videoUrl: null,
      problemId: 'p-sum2',
      orderIndex: 2,
      contentMarkdown: `# Kiểu dữ liệu số nguyên & Hiện tượng tràn số

Trong C++, kiểu \`int\` chỉ lưu trữ được giá trị trong khoảng xấp xỉ $[-2 \\times 10^9, 2 \\times 10^9]$. Khi tổng hai số vượt ngưỡng này, kết quả sẽ bị **tràn số (overflow)** dẫn đến kết quả sai (**WA**).

| Kiểu dữ liệu | Kích thước | Khoảng giá trị xấp xỉ |
|---|---|---|
| \`int\` | 4 bytes | $\\pm 2.14 \\times 10^9$ |
| \`long long\` | 8 bytes | $\\pm 9.22 \\times 10^{18}$ |

## Tăng tốc nhập xuất trong C++

\`\`\`cpp
ios::sync_with_stdio(false);
cin.tie(nullptr);
\`\`\`

Hai dòng lệnh trên giúp \`cin\` / \`cout\` đạt tốc độ tương đương \`scanf\` / \`printf\` khi đọc hàng trăm nghìn số!
`,
    },
    {
      id: 'l-cpp-3',
      chapterId: 'ch-cpp-2',
      title: 'Bài 3: Câu lệnh điều kiện if - else',
      videoUrl: null,
      problemId: 'p-evenodd',
      orderIndex: 1,
      contentMarkdown: `# Câu lệnh điều kiện rẽ nhánh

Để kiểm tra tính chẵn lẻ của một số nguyên $n$ (kể cả số âm!), ta kiểm tra phần dư cho $2$:

\`\`\`cpp
if (n % 2 == 0) {
    cout << "EVEN\\n";
} else {
    cout << "ODD\\n";
}
\`\`\`

> **Mẹo nhỏ:** Với số âm trong C++, \`(-13) % 2\` bằng \`-1\` (khác \`1\`), nên luôn ưu tiên viết \`n % 2 == 0\` thay vì \`n % 2 == 1\`!
`,
    },
    {
      id: 'l-cpp-4',
      chapterId: 'ch-cpp-2',
      title: 'Bài 4: Duyệt mảng một chiều & Tìm cực trị',
      videoUrl: null,
      problemId: 'p-maxarr',
      orderIndex: 2,
      contentMarkdown: `# Duyệt mảng & Tìm phần tử lớn nhất

Sai lầm phổ biến nhất của người mới là khởi tạo \`int ans = 0;\` khi mảng toàn số âm! Hãy luôn khởi tạo bằng phần tử đầu tiên \`a[0]\` hoặc \`LLONG_MIN\`:

\`\`\`cpp
long long maxVal = LLONG_MIN;
for (int i = 0; i < n; i++) {
    long long x;
    cin >> x;
    maxVal = max(maxVal, x);
}
cout << maxVal << "\\n";
\`\`\`
`,
    },
    {
      id: 'l-cpp-5',
      chapterId: 'ch-cpp-3',
      title: 'Bài 5: Độ phức tạp thuật toán & Kiểm tra số nguyên tố',
      videoUrl: null,
      problemId: 'p-prime',
      orderIndex: 1,
      contentMarkdown: `# Tối ưu từ $O(N)$ xuống $O(\\sqrt{N})$

Máy chấm thường xử lý khoảng $10^8$ phép tính mỗi giây. Với $n \\le 10^{12}$:
- Duyệt từ $2 \\to n-1$ mất $10^{12}$ bước $\\Rightarrow$ chắc chắn bị **TLE (Time Limit Exceeded)**.
- Nhận xét: nếu $n = a \\times b$ thì một trong hai ước phải $\\le \\sqrt{n}$. Duyệt tới $i \\times i \\le n$ chỉ mất tối đa $10^6$ bước (~0.01 giây)!

\`\`\`cpp
bool isPrime(long long n) {
    if (n < 2) return false;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}
\`\`\`
`,
    },
    {
      id: 'l-py-1',
      chapterId: 'ch-py-1',
      title: 'Bài 1: Nhập xuất dữ liệu nhanh trong Python',
      videoUrl: null,
      problemId: 'p-sum2',
      orderIndex: 1,
      contentMarkdown: `# Nhập xuất trong Python cho Online Judge

Ưu điểm lớn của Python là kiểu \`int\` có độ chính xác tùy ý — bạn không bao giờ lo tràn số 64-bit!
Khi đọc dữ liệu nhiều dòng hoặc nhiều số cách nhau bởi khoảng trắng, dùng \`sys.stdin.read().split()\`:

\`\`\`python
import sys

tokens = sys.stdin.read().split()
a, b = int(tokens[0]), int(tokens[1])
print(a + b)
\`\`\`
`,
    },
    {
      id: 'l-py-2',
      chapterId: 'ch-py-2',
      title: 'Bài 2: Kỹ thuật cắt chuỗi (Slicing) & Xâu đối xứng',
      videoUrl: null,
      problemId: 'p-palin',
      orderIndex: 1,
      contentMarkdown: `# Kiểm tra xâu đối xứng trong Python

Trong Python, cú pháp \`s[::-1]\` tạo ra bản sao đảo ngược của xâu \`s\` cực kỳ ngắn gọn:

\`\`\`python
s = input().strip()
print("YES" if s == s[::-1] else "NO")
\`\`\`
`,
    },
    {
      id: 'l-dsa-1',
      chapterId: 'ch-dsa-1',
      title: 'Bài 1: Ứng dụng Hash Map giải bài toán Two Sum',
      videoUrl: null,
      problemId: 'p-twosum',
      orderIndex: 1,
      contentMarkdown: `# Bài học nháp: Đếm cặp tổng bằng K với Hash Map

Sử dụng \`unordered_map\` giúp giảm độ phức tạp từ $O(N^2)$ xuống $O(N)$.
`,
    },
  ];

  const submissions: StoredSubmission[] = [
    {
      id: 'sub-1001',
      userId: 'u-learner',
      problemId: 'p-hello',
      language: 'cpp',
      sourceCode: `#include <iostream>\nusing namespace std;\nint main() {\n    cout << "Hello, CodeForge!\\n";\n    return 0;\n}`,
      status: 'Done',
      verdict: 'AC',
      passedCount: 2,
      totalCount: 2,
      maxTimeMs: 12,
      maxMemoryKb: 3420,
      createdAt: '2026-12-05T14:10:00Z',
      judgingStartMs: 0,
      doneAtMs: 0,
      pendingVerdict: 'AC',
      pendingResults: [
        { id: 'sr-1', testCaseId: 'tc-hello-1', orderIndex: 1, isSample: true, verdict: 'AC', timeMs: 10, memoryKb: 3400 },
        { id: 'sr-2', testCaseId: 'tc-hello-2', orderIndex: 2, isSample: false, verdict: 'AC', timeMs: 12, memoryKb: 3420 },
      ],
    },
    {
      id: 'sub-1002',
      userId: 'u-learner',
      problemId: 'p-sum2',
      language: 'cpp',
      sourceCode: `#include <iostream>\nusing namespace std;\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << a + b;\n}`,
      status: 'Done',
      verdict: 'WA',
      passedCount: 2,
      totalCount: 5,
      maxTimeMs: 18,
      maxMemoryKb: 3480,
      createdAt: '2026-12-05T14:25:00Z',
      judgingStartMs: 0,
      doneAtMs: 0,
      pendingVerdict: 'WA',
      pendingResults: [
        { id: 'sr-3', testCaseId: 'tc-sum2-1', orderIndex: 1, isSample: true, verdict: 'AC', timeMs: 11, memoryKb: 3450 },
        { id: 'sr-4', testCaseId: 'tc-sum2-2', orderIndex: 2, isSample: true, verdict: 'AC', timeMs: 12, memoryKb: 3460 },
        { id: 'sr-5', testCaseId: 'tc-sum2-3', orderIndex: 3, isSample: false, verdict: 'WA', timeMs: 18, memoryKb: 3480 },
        { id: 'sr-6', testCaseId: 'tc-sum2-4', orderIndex: 4, isSample: false, verdict: 'AC', timeMs: 10, memoryKb: 3440 },
        { id: 'sr-7', testCaseId: 'tc-sum2-5', orderIndex: 5, isSample: false, verdict: 'WA', timeMs: 15, memoryKb: 3470 },
      ],
    },
    {
      id: 'sub-1003',
      userId: 'u-l2',
      problemId: 'p-hello',
      language: 'python',
      sourceCode: `print("Hello, CodeForge!")`,
      status: 'Done',
      verdict: 'AC',
      passedCount: 2,
      totalCount: 2,
      maxTimeMs: 38,
      maxMemoryKb: 9200,
      createdAt: '2026-12-05T11:00:00Z',
      judgingStartMs: 0,
      doneAtMs: 0,
      pendingVerdict: 'AC',
      pendingResults: [],
    },
    {
      id: 'sub-1004',
      userId: 'u-l2',
      problemId: 'p-sum2',
      language: 'python',
      sourceCode: `a, b = map(int, input().split())\nprint(a + b)`,
      status: 'Done',
      verdict: 'AC',
      passedCount: 5,
      totalCount: 5,
      maxTimeMs: 42,
      maxMemoryKb: 9400,
      createdAt: '2026-12-05T11:20:00Z',
      judgingStartMs: 0,
      doneAtMs: 0,
      pendingVerdict: 'AC',
      pendingResults: [],
    },
    {
      id: 'sub-1005',
      userId: 'u-l2',
      problemId: 'p-prime',
      language: 'cpp',
      sourceCode: `// AC solution`,
      status: 'Done',
      verdict: 'AC',
      passedCount: 5,
      totalCount: 5,
      maxTimeMs: 19,
      maxMemoryKb: 3560,
      createdAt: '2026-12-05T12:00:00Z',
      judgingStartMs: 0,
      doneAtMs: 0,
      pendingVerdict: 'AC',
      pendingResults: [],
    },
    {
      id: 'sub-1006',
      userId: 'u-l3',
      problemId: 'p-hello',
      language: 'java',
      sourceCode: `public class Main { public static void main(String[] a){ System.out.println("Hello, CodeForge!"); } }`,
      status: 'Done',
      verdict: 'AC',
      passedCount: 2,
      totalCount: 2,
      maxTimeMs: 95,
      maxMemoryKb: 34200,
      createdAt: '2026-12-05T13:00:00Z',
      judgingStartMs: 0,
      doneAtMs: 0,
      pendingVerdict: 'AC',
      pendingResults: [],
    },
    {
      id: 'sub-1007',
      userId: 'u-l3',
      problemId: 'p-sum2',
      language: 'java',
      sourceCode: `// AC solution`,
      status: 'Done',
      verdict: 'AC',
      passedCount: 5,
      totalCount: 5,
      maxTimeMs: 110,
      maxMemoryKb: 35100,
      createdAt: '2026-12-05T13:15:00Z',
      judgingStartMs: 0,
      doneAtMs: 0,
      pendingVerdict: 'AC',
      pendingResults: [],
    },
    {
      id: 'sub-1008',
      userId: 'u-l3',
      problemId: 'p-evenodd',
      language: 'python',
      sourceCode: `n = int(input())\nprint("EVEN" if n % 2 == 0 else "ODD")`,
      status: 'Done',
      verdict: 'AC',
      passedCount: 4,
      totalCount: 4,
      maxTimeMs: 40,
      maxMemoryKb: 9120,
      createdAt: '2026-12-05T13:45:00Z',
      judgingStartMs: 0,
      doneAtMs: 0,
      pendingVerdict: 'AC',
      pendingResults: [],
    },
  ];

  const lessonProgress = [
    { userId: 'u-learner', lessonId: 'l-cpp-1', completedAt: '2026-12-05T14:10:00Z' },
  ];

  const enrollments = [
    { userId: 'u-learner', courseId: 'c-cpp', enrolledAt: '2026-12-05T13:55:00Z' },
    { userId: 'u-l2', courseId: 'c-cpp', enrolledAt: '2026-12-05T10:30:00Z' },
    { userId: 'u-l3', courseId: 'c-py', enrolledAt: '2026-12-05T12:45:00Z' },
  ];

  const comments: StoredComment[] = [
    {
      id: 'cmt-1',
      problemId: 'p-sum2',
      userId: 'u-l2',
      content: 'Mọi người nhớ dùng kiểu 64-bit (long long) nhé, mình để int bị WA ở test #3!',
      createdAt: '2026-12-05T14:30:00Z',
    },
    {
      id: 'cmt-2',
      problemId: 'p-sum2',
      userId: 'u-author',
      content: 'Đúng rồi nhé, giới hạn đề lên tới 10^15 để rèn thói quen kiểm tra tràn số trước khi code.',
      createdAt: '2026-12-05T15:00:00Z',
    },
    {
      id: 'cmt-3',
      problemId: 'p-prime',
      userId: 'u-l3',
      content: 'Cẩn thận trường hợp biên n = 0 và n = 1 không phải là số nguyên tố nha các bạn.',
      createdAt: '2026-12-05T16:10:00Z',
    },
  ];

  return {
    users,
    courses,
    chapters,
    lessons,
    problems,
    testCases,
    submissions,
    lessonProgress,
    enrollments,
    comments,
  };
}
