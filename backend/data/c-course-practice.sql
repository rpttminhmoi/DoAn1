-- Apply to the local database containing the published C course, via psql.
-- Each problem has one public sample followed by private grading cases.
BEGIN;

CREATE TEMP TABLE course_practice (
    lesson_title text PRIMARY KEY,
    code text UNIQUE NOT NULL,
    title text NOT NULL,
    topic text NOT NULL,
    difficulty text NOT NULL,
    task text NOT NULL,
    input_format text NOT NULL,
    output_format text NOT NULL,
    cases jsonb NOT NULL
) ON COMMIT DROP;

INSERT INTO course_practice VALUES
('Bài 01. Mô tả bài toán và thuật toán', 'CBASE01', 'Đổi phút thành giờ và phút', 'Thuật toán', 'Easy',
 'Đổi thời lượng tính bằng phút sang số giờ trọn vẹn và số phút còn lại.',
 'Một số nguyên từ 0 đến 1 000 000.',
 'In số giờ và số phút còn lại, cách nhau bởi một dấu cách.',
 '[["61","1 1"],["0","0 0"],["59","0 59"],["60","1 0"],["1000000","16666 40"]]'::jsonb),
('Bài 02. Viết chương trình C đầu tiên', 'CBASE02', 'Chia nguyên và chia thực', 'Biểu thức', 'Easy',
 'Tính kết quả của hai phép chia cùng tử và mẫu, lần lượt với kiểu nguyên và kiểu thực.',
 'Hai số nguyên a, b với 0 ≤ a ≤ 10 000 và b thuộc {1, 2, 4}.',
 'In thương nguyên, một dấu cách, rồi thương thực với đúng hai chữ số sau dấu chấm.',
 '[["5 2","2 2.50"],["0 4","0 0.00"],["7 4","1 1.75"],["10000 1","10000 10000.00"],["6 2","3 3.00"]]'::jsonb),
('Bài 03. Thực hành biên dịch và nhập xuất', 'CBASE03', 'Diện tích tam giác', 'Nhập xuất', 'Easy',
 'Tính diện tích tam giác từ độ dài đáy và chiều cao tương ứng.',
 'Hai số nguyên dương không quá 10 000, lần lượt là đáy và chiều cao.',
 'In diện tích với đúng một chữ số sau dấu chấm.',
 '[["3 5","7.5"],["1 1","0.5"],["4 6","12.0"],["10000 10000","50000000.0"],["7 2","7.0"]]'::jsonb),
('Bài 04. Chương trình chọn nhánh như thế nào?', 'CBASE04', 'Menu hai phép tính', 'Rẽ nhánh', 'Easy',
 'Viết menu nhận lựa chọn 1 để cộng hoặc 2 để trừ hai số a, b. Xử lý cả lựa chọn ngoài menu.',
 'Ba số nguyên k, a, b, mỗi số nằm trong khoảng từ −1000 đến 1000.',
 'In a + b nếu k = 1, a − b nếu k = 2, còn lại in INVALID.',
 '[["2 3 7","-4"],["1 -3 7","4"],["0 2 5","INVALID"],["3 2 5","INVALID"],["2 -4 -4","0"]]'::jsonb),
('Bài 05. Thực hành xét đủ trường hợp', 'CBASE05', 'Đếm nghiệm thực', 'Rẽ nhánh', 'Easy',
 'Phân loại số nghiệm thực phân biệt của phương trình ax² + bx + c = 0. Xét cả trường hợp a bằng 0.',
 'Ba hệ số nguyên a, b, c có giá trị tuyệt đối không quá 100.',
 'In 0, 1 hoặc 2. Nếu mọi số thực đều là nghiệm, in INF.',
 '[["1 -3 2","2"],["1 2 1","1"],["1 0 1","0"],["0 2 -6","1"],["0 0 1","0"],["0 0 0","INF"]]'::jsonb),
('Bài 06. Chọn vòng lặp và điều kiện dừng', 'CBASE06', 'Cộng dãy số lẻ', 'Vòng lặp', 'Easy',
 'Duyệt các số từ 1 đến n và cộng những số lẻ.',
 'Một số nguyên n từ 0 đến 10 000.',
 'In tổng. Tổng của dãy rỗng bằng 0.',
 '[["6","9"],["0","0"],["1","1"],["7","16"],["10000","25000000"]]'::jsonb),
('Bài 07. Thực hành tìm ước chung lớn nhất', 'CBASE07', 'Ước chung lớn nhất', 'Vòng lặp', 'Easy',
 'Tính ước chung lớn nhất bằng thuật toán Euclid.',
 'Hai số nguyên a, b từ 0 đến 1 000 000 000, ít nhất một số khác 0.',
 'In ước chung lớn nhất của a và b.',
 '[["48 18","6"],["0 9","9"],["7 7","7"],["81 0","81"],["999999937 2","1"]]'::jsonb),
('Bài 08. Mảng, địa chỉ và con trỏ', 'CBASE08', 'Tra phần tử theo vị trí', 'Mảng và con trỏ', 'Easy',
 'Lưu một dãy trong mảng rồi đọc phần tử tại chỉ số k. Thử truy cập cùng giá trị bằng con trỏ.',
 'Dòng đầu gồm n và k với 1 ≤ n ≤ 100, 0 ≤ k < n. Dòng sau gồm n số nguyên từ −1000 đến 1000.',
 'In phần tử ở chỉ số k, tính từ 0.',
 '[["3 1\n4 7 9","7"],["1 0\n-6","-6"],["4 3\n1 2 3 -4","-4"],["3 0\n0 5 3","0"],["5 2\n3 3 8 3 3","8"]]'::jsonb),
('Bài 09. Thực hành duyệt mảng', 'CBASE09', 'Cực đại của dãy', 'Mảng', 'Easy',
 'Tìm giá trị lớn nhất trong một dãy không rỗng. Hãy thử cả cách duyệt bằng chỉ số và bằng con trỏ.',
 'Dòng đầu là n (1 ≤ n ≤ 1000). Dòng sau gồm n số nguyên từ −1 000 000 đến 1 000 000.',
 'In giá trị lớn nhất.',
 '[["3\n-8 -2 -5","-2"],["1\n-17","-17"],["4\n9 4 3 1","9"],["4\n1 0 2 7","7"],["3\n4 4 4","4"]]'::jsonb),
('Bài 10. Chuỗi ký tự trong C', 'CBASE10', 'Độ dài một dòng', 'Chuỗi', 'Easy',
 'Đọc trọn một dòng ASCII và đếm số ký tự, kể cả khoảng trắng. Ký tự xuống dòng dùng để kết thúc dữ liệu.',
 'Một dòng dài từ 0 đến 200 ký tự, chỉ gồm chữ cái tiếng Anh và dấu cách.',
 'In số ký tự của dòng, bỏ ký tự xuống dòng.',
 '[["lap C","5"],["\n","0"],["  a b ","6"],["X","1"],["abc  def","8"]]'::jsonb),
('Bài 11. Thực hành biến đổi chuỗi', 'CBASE11', 'Xoay trái chuỗi', 'Chuỗi', 'Easy',
 'Chuyển ký tự đầu tiên ra cuối chuỗi, giữ nguyên thứ tự các ký tự khác.',
 'Một dòng gồm 0 đến 200 chữ cái tiếng Anh.',
 'In chuỗi sau khi xoay. Với chuỗi rỗng, in một dòng trống.',
 '[["CODE","ODEC"],["\n",""],["Z","Z"],["AB","BA"],["AbcA","bcAA"]]'::jsonb),
('Bài 12. Hàm, phạm vi và đệ quy', 'CBASE12', 'Tổng bằng lời gọi hàm', 'Hàm và đệ quy', 'Easy',
 'Viết hàm tính tổng từ 1 đến n. Thử dùng đệ quy với trường hợp cơ sở n = 0.',
 'Một số nguyên n từ 0 đến 500.',
 'In tổng các số từ 1 đến n.',
 '[["3","6"],["0","0"],["1","1"],["10","55"],["500","125250"]]'::jsonb),
('Bài 13. Thực hành chia nhỏ bài toán hình học', 'CBASE13', 'Điểm và tam giác', 'Hàm và hình học', 'Medium',
 'Viết hàm tính tích có hướng để xác định vị trí của điểm P đối với tam giác ABC.',
 'Tám số nguyên theo thứ tự xA yA xB yB xC yC xP yP. Mỗi tọa độ có giá trị tuyệt đối ≤ 1000. Ba đỉnh không thẳng hàng.',
 'In INSIDE nếu P ở trong, BORDER nếu P trên cạnh hoặc trùng đỉnh, OUTSIDE trong trường hợp còn lại.',
 '[["0 0 4 0 0 4 1 1","INSIDE"],["0 0 4 0 0 4 2 2","BORDER"],["0 0 4 0 0 4 0 0","BORDER"],["0 0 4 0 0 4 5 0","OUTSIDE"],["0 4 4 0 0 0 1 1","INSIDE"]]'::jsonb),
('Bài 14. Bản ghi, ngăn xếp và hàng đợi', 'CBASE14', 'Hai thứ tự lấy dữ liệu', 'Cấu trúc dữ liệu', 'Easy',
 'Thêm từng phần tử vào một ngăn xếp và một hàng đợi. Lấy hết phần tử từ mỗi cấu trúc.',
 'Dòng đầu là n (1 ≤ n ≤ 100). Dòng sau chứa n số nguyên từ −1000 đến 1000 theo thứ tự thêm.',
 'Dòng đầu in thứ tự lấy từ ngăn xếp. Dòng sau in thứ tự lấy từ hàng đợi. Các số trên cùng dòng cách nhau một dấu cách.',
 '[["3\n1 2 3","3 2 1\n1 2 3"],["1\n7","7\n7"],["4\n2 -1 2 0","0 2 -1 2\n2 -1 2 0"],["2\n0 -1","-1 0\n0 -1"],["3\n8 8 8","8 8 8\n8 8 8"]]'::jsonb),
('Bài 15. Thực hành xây dựng kiểu phân số', 'CBASE15', 'Cộng và rút gọn phân số', 'Kiểu cấu trúc', 'Medium',
 'Biểu diễn hai phân số bằng struct và tính tổng. Chuẩn hóa kết quả về mẫu dương.',
 'Bốn số nguyên a b c d có giá trị tuyệt đối ≤ 1000 biểu diễn a/b và c/d.',
 'Nếu b hoặc d bằng 0, in INVALID. Nếu hợp lệ, in tử/mẫu tối giản, kể cả 0/1.',
 '[["1 6 1 3","1/2"],["2 -4 0 1","-1/2"],["1 2 -1 2","0/1"],["1 0 0 1","INVALID"],["2 3 4 0","INVALID"],["1 -3 1 -6","-1/2"]]'::jsonb),
('Bài 16. Tệp văn bản và tệp nhị phân', 'CBASE16', 'Đọc đến cuối luồng', 'Tệp văn bản', 'Easy',
 'Một tệp văn bản chứa các số đo, có thể có dòng trống. Hãy đếm số giá trị và tính tổng. Trên web, đọc nội dung tệp qua stdin. Trên máy, có thể thử chuyển hướng từ một tệp văn bản.',
 'Từ 0 đến 1000 số nguyên có giá trị tuyệt đối ≤ 1000, phân tách bởi khoảng trắng hoặc xuống dòng. Kết thúc khi gặp EOF.',
 'In số lượng và tổng, cách nhau bởi một dấu cách.',
 '[["5\n-2 7","3 10"],["","0 0"],["\n\n","0 0"],["0","1 0"],["10\n\n-10\n3  4","4 7"]]'::jsonb),
('Bài 17. Thực hành xử lý dữ liệu từ tệp', 'CBASE17', 'Kiểm tra hệ phương trình từ tệp', 'Tệp và hàm', 'Medium',
 'Đọc hai phương trình ax + by = c và dx + ey = f từ luồng văn bản. Trên web dùng stdin, trên máy có thể chuyển hướng từ tệp.',
 'Tối đa sáu số nguyên theo thứ tự a b c d e f, mỗi số có giá trị tuyệt đối ≤ 100. Dữ liệu có thể thiếu hệ số.',
 'In INVALID nếu thiếu số. Nếu đủ dữ liệu, in ONE, NONE hoặc MANY khi hệ lần lượt có một nghiệm, vô nghiệm hoặc vô số nghiệm.',
 '[["1 1 5\n1 -1 1","ONE"],["1 1 5\n2 2 10","MANY"],["1 1 5\n2 2 11","NONE"],["1 1 5\n1 -1","INVALID"],["0 0 1\n0 0 0","NONE"],["0 0 0\n0 0 0","MANY"]]'::jsonb),
('Bài 18. Cây, hàm băm và nguyên lý đồ họa', 'CBASE18', 'Đếm va chạm trong bảng băm', 'Hàm băm', 'Easy',
 'Chèn lần lượt các khóa vào bảng băm có m ô, dùng h(x) = x mod m. Mỗi lần chèn vào một ô đã có ít nhất một khóa được tính là một va chạm.',
 'Dòng đầu gồm n và m với 0 ≤ n ≤ 100, 1 ≤ m ≤ 100. Tiếp theo là n khóa nguyên từ 0 đến 10 000. Các khóa có thể lặp.',
 'In số lần va chạm.',
 '[["4 5\n2 7 12 3","2"],["0 5","0"],["3 1\n1 2 3","2"],["4 4\n0 1 2 3","0"],["4 3\n2 2 4 7","2"]]'::jsonb),
('Bài 19. Thực hành tìm kiếm và mô phỏng', 'CBASE19', 'Đường tìm trên cây nhị phân', 'Cây tìm kiếm', 'Medium',
 'Dựng cây tìm kiếm nhị phân theo thứ tự chèn, khóa nhỏ hơn đi trái, lớn hơn đi phải. In đường duyệt khi tìm x.',
 'Dòng đầu gồm n và x (1 ≤ n ≤ 100). Dòng sau gồm n khóa phân biệt theo thứ tự chèn. Các khóa và x có giá trị tuyệt đối ≤ 1000.',
 'Dòng đầu in lần lượt các khóa đã so sánh, cách nhau một dấu cách. Dòng sau in FOUND hoặc MISSING.',
 '[["3 8\n5 2 8","5 8\nFOUND"],["1 5\n5","5\nFOUND"],["3 7\n5 2 8","5 8\nMISSING"],["5 3\n5 2 8 4 3","5 2 4 3\nFOUND"],["3 -5\n0 -2 -4","0 -2 -4\nMISSING"]]'::jsonb),
('Bài 20. Ôn tập bằng một chương trình hoàn chỉnh', 'CBASE20', 'Báo cáo điểm cao nhất', 'Ôn tập', 'Medium',
 'Đọc danh sách điểm như một tệp văn bản qua stdin. In mã của tất cả người đạt điểm cao nhất theo thứ tự trong danh sách.',
 'Dòng đầu là n (0 ≤ n ≤ 100). Mỗi dòng tiếp theo gồm một mã duy nhất (1–12 chữ cái hoặc chữ số ASCII) và một điểm nguyên từ 0 đến 100.',
 'Nếu danh sách rỗng, in EMPTY. Nếu có bản ghi, in mỗi mã đạt điểm cao nhất trên một dòng.',
 '[["3\nA01 9\nB02 7\nC03 9","A01\nC03"],["0","EMPTY"],["1\nX7 0","X7"],["3\nZ 5\nA 100\nB 60","A"],["3\nB 0\nZ 0\nA 0","B\nZ\nA"]]'::jsonb);

DO $import$
DECLARE
    course courses%ROWTYPE;
    exercise course_practice%ROWTYPE;
    lesson lessons%ROWTYPE;
    problem_id_to_link uuid;
BEGIN
    SELECT * INTO STRICT course FROM courses
    WHERE slug = 'ky-thuat-lap-trinh-co-ban-voi-c' FOR UPDATE;

    FOR exercise IN SELECT * FROM course_practice ORDER BY code LOOP
        SELECT l.* INTO STRICT lesson FROM lessons l
        JOIN chapters ch ON ch.id = l.chapter_id
        WHERE ch.course_id = course.id AND l.title = exercise.lesson_title FOR UPDATE OF l;

        SELECT p.id INTO problem_id_to_link FROM problems p WHERE p.code = exercise.code;
        IF problem_id_to_link IS NOT NULL THEN
            IF lesson.problem_id IS DISTINCT FROM problem_id_to_link THEN
                RAISE EXCEPTION 'Problem code % already exists on a different link', exercise.code;
            END IF;
            CONTINUE;
        END IF;
        IF lesson.problem_id IS NOT NULL THEN
            RAISE EXCEPTION 'Lesson % already has a linked problem', lesson.title;
        END IF;

        INSERT INTO problems (id, owner_id, code, title, statement_markdown, difficulty,
                              time_limit_ms, memory_limit_kb, tags, is_public, created_at)
        VALUES (gen_random_uuid(), course.owner_id, exercise.code, exercise.title,
                concat_ws(E'\n\n', exercise.task, '## Dữ liệu vào', exercise.input_format,
                          '## Dữ liệu ra', exercise.output_format),
                exercise.difficulty, 1000, 262144, ARRAY['C17', exercise.topic], true, now())
        RETURNING id INTO problem_id_to_link;

        INSERT INTO test_cases (id, problem_id, input, expected_output, is_sample, order_index, created_at)
        SELECT gen_random_uuid(), problem_id_to_link, item->>0, item->>1, position = 1, position, now()
        FROM jsonb_array_elements(exercise.cases) WITH ORDINALITY AS tests(item, position);

        UPDATE lessons SET problem_id = problem_id_to_link, updated_at = now() WHERE id = lesson.id;
    END LOOP;
END
$import$;

COMMIT;
