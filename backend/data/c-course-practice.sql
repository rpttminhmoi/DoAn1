-- Run with psql after the local Development API has migrated and seeded its database.
-- Each problem has one public sample followed by private grading cases.
BEGIN;

CREATE TEMP TABLE course_practice (
    chapter_index integer NOT NULL,
    chapter_title text NOT NULL,
    lesson_index integer NOT NULL,
    lesson_title text PRIMARY KEY,
    objective text NOT NULL,
    activity text NOT NULL,
    pages text NOT NULL,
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
(1, 'Chương 1. Từ bài toán đến chương trình đầu tiên', 1, 'Bài 01. Mô tả bài toán và thuật toán',
 'Xác định đầu vào, đầu ra và điều kiện hợp lệ. Biểu diễn các bước giải bằng giả mã hoặc lưu đồ.',
 'Viết giả mã đổi phút sang giờ và phút. Chạy tay với 59, 60 và 61 phút để kiểm tra thời điểm chuyển giờ.', '4–14',
 'CBASE01', 'Đổi phút thành giờ và phút', 'Thuật toán', 'Easy',
 'Đổi thời lượng tính bằng phút sang số giờ trọn vẹn và số phút còn lại.',
 'Một số nguyên từ 0 đến 1 000 000.',
 'In số giờ và số phút còn lại, cách nhau bởi một dấu cách.',
 '[["61","1 1"],["0","0 0"],["59","0 59"],["60","1 0"],["1000000","16666 40"]]'::jsonb),
(1, 'Chương 1. Từ bài toán đến chương trình đầu tiên', 2, 'Bài 02. Viết chương trình C đầu tiên',
 'Nhận biết vai trò của thư viện và hàm `main`. Chọn kiểu, khai báo biến, viết biểu thức và dùng `scanf`, `printf` đúng định dạng.',
 'Dự đoán rồi chạy hai biểu thức `5 / 2` và `5 / 2.0`. Giải thích vì sao một kết quả bằng 2, kết quả kia bằng 2,5.', '15–33',
 'CBASE02', 'Chia nguyên và chia thực', 'Biểu thức', 'Easy',
 'Tính kết quả của hai phép chia cùng tử và mẫu, lần lượt với kiểu nguyên và kiểu thực.',
 'Hai số nguyên a, b với 0 ≤ a ≤ 10 000 và b thuộc {1, 2, 4}.',
 'In thương nguyên, một dấu cách, rồi thương thực với đúng hai chữ số sau dấu chấm.',
 '[["5 2","2 2.50"],["0 4","0 0.00"],["7 4","1 1.75"],["10000 1","10000 10000.00"],["6 2","3 3.00"]]'::jsonb),
(1, 'Chương 1. Từ bài toán đến chương trình đầu tiên', 3, 'Bài 03. Thực hành biên dịch và nhập xuất',
 'Tạo tệp `.c`, biên dịch, đọc thông báo lỗi và chạy lại với dữ liệu khác.',
 'Nhập đáy và chiều cao, in diện tích tam giác với một chữ số thập phân. Đầu vào `3 5` phải cho `7.5`. Bỏ thử một dấu chấm phẩy, tìm vị trí lỗi rồi sửa.', '34–39',
 'CBASE03', 'Diện tích tam giác', 'Nhập xuất', 'Easy',
 'Tính diện tích tam giác từ độ dài đáy và chiều cao tương ứng.',
 'Hai số nguyên dương không quá 10 000, lần lượt là đáy và chiều cao.',
 'In diện tích với đúng một chữ số sau dấu chấm.',
 '[["3 5","7.5"],["1 1","0.5"],["4 6","12.0"],["10000 10000","50000000.0"],["7 2","7.0"]]'::jsonb),
(2, 'Chương 2. Chọn nhánh và lặp', 1, 'Bài 04. Chương trình chọn nhánh như thế nào?',
 'Theo dõi khối lệnh trong `if/else`, diễn đạt điều kiện ghép và dùng `switch` cho các lựa chọn rời rạc.',
 'Lập bảng quyết định cho menu có hai lựa chọn. Chạy cả hai nhánh và nhập một lựa chọn ngoài menu để kiểm tra `default`.', '40–48',
 'CBASE04', 'Menu hai phép tính', 'Rẽ nhánh', 'Easy',
 'Viết menu nhận lựa chọn 1 để cộng hoặc 2 để trừ hai số a, b. Xử lý cả lựa chọn ngoài menu.',
 'Ba số nguyên k, a, b, mỗi số nằm trong khoảng từ −1000 đến 1000.',
 'In a + b nếu k = 1, a − b nếu k = 2, còn lại in INVALID.',
 '[["2 3 7","-4"],["1 -3 7","4"],["0 2 5","INVALID"],["3 2 5","INVALID"],["2 -4 -4","0"]]'::jsonb),
(2, 'Chương 2. Chọn nhánh và lặp', 2, 'Bài 05. Thực hành xét đủ trường hợp',
 'Chuyển bảng quyết định thành chương trình và chọn dữ liệu để đi qua từng nhánh.',
 'Phân loại số nghiệm thực của phương trình bậc hai với hệ số nguyên nhỏ. Kiểm tra biệt thức âm, bằng 0 và dương. Mở rộng với hệ số bậc hai bằng 0.', '49–52',
 'CBASE05', 'Đếm nghiệm thực', 'Rẽ nhánh', 'Easy',
 'Phân loại số nghiệm thực phân biệt của phương trình ax² + bx + c = 0. Xét cả trường hợp a bằng 0.',
 'Ba hệ số nguyên a, b, c có giá trị tuyệt đối không quá 100.',
 'In 0, 1 hoặc 2. Nếu mọi số thực đều là nghiệm, in INF.',
 '[["1 -3 2","2"],["1 2 1","1"],["1 0 1","0"],["0 2 -6","1"],["0 0 1","0"],["0 0 0","INF"]]'::jsonb),
(2, 'Chương 2. Chọn nhánh và lặp', 3, 'Bài 06. Chọn vòng lặp và điều kiện dừng',
 'Chọn giữa `for`, `while`, `do…while`. Giải thích tác dụng của `break` và `continue`.',
 'Lập bảng giá trị biến sau mỗi lượt cộng các số từ 1 đến 3. Thay cận trên bằng 0 và dự đoán vòng lặp nào vẫn chạy lượt đầu.', '53–60',
 'CBASE06', 'Cộng dãy số lẻ', 'Vòng lặp', 'Easy',
 'Duyệt các số từ 1 đến n và cộng những số lẻ.',
 'Một số nguyên n từ 0 đến 10 000.',
 'In tổng. Tổng của dãy rỗng bằng 0.',
 '[["6","9"],["0","0"],["1","1"],["7","16"],["10000","25000000"]]'::jsonb),
(2, 'Chương 2. Chọn nhánh và lặp', 4, 'Bài 07. Thực hành tìm ước chung lớn nhất',
 'Cài đặt vòng lặp Euclid và giải thích vì sao vòng lặp dừng.',
 'Với hai số nguyên không âm, ít nhất một số khác 0, kiểm tra `48 18 → 6`, `7 7 → 7` và `0 9 → 9`.', '61–64',
 'CBASE07', 'Ước chung lớn nhất', 'Vòng lặp', 'Easy',
 'Tính ước chung lớn nhất bằng thuật toán Euclid.',
 'Hai số nguyên a, b từ 0 đến 1 000 000 000, ít nhất một số khác 0.',
 'In ước chung lớn nhất của a và b.',
 '[["48 18","6"],["0 9","9"],["7 7","7"],["81 0","81"],["999999937 2","1"]]'::jsonb),
(3, 'Chương 3. Lưu trữ và xử lý dãy dữ liệu', 1, 'Bài 08. Mảng, địa chỉ và con trỏ',
 'Duyệt mảng một và hai chiều, phân biệt địa chỉ với giá trị, xác định phạm vi chỉ số hợp lệ.',
 'Với `int a[] = {4, 7, 9}`, vẽ ba ô nhớ, dự đoán `a[1]` và `*(a + 1)` rồi chạy để đối chiếu.', '65–83',
 'CBASE08', 'Tra phần tử theo vị trí', 'Mảng và con trỏ', 'Easy',
 'Lưu một dãy trong mảng rồi đọc phần tử tại chỉ số k. Thử truy cập cùng giá trị bằng con trỏ.',
 'Dòng đầu gồm n và k với 1 ≤ n ≤ 100, 0 ≤ k < n. Dòng sau gồm n số nguyên từ −1000 đến 1000.',
 'In phần tử ở chỉ số k, tính từ 0.',
 '[["3 1\n4 7 9","7"],["1 0\n-6","-6"],["4 3\n1 2 3 -4","-4"],["3 0\n0 5 3","0"],["5 2\n3 3 8 3 3","8"]]'::jsonb),
(3, 'Chương 3. Lưu trữ và xử lý dãy dữ liệu', 2, 'Bài 09. Thực hành duyệt mảng',
 'Duyệt đúng số phần tử và chọn giá trị khởi tạo phù hợp khi tìm cực đại.',
 'Tìm cực đại bằng chỉ số rồi bằng con trỏ. Hai cách đều phải trả về −2 cho dãy −8, −2, −5 và trả về chính phần tử đó khi dãy chỉ có một số.', '84–88',
 'CBASE09', 'Cực đại của dãy', 'Mảng', 'Easy',
 'Tìm giá trị lớn nhất trong một dãy không rỗng. Hãy thử cả cách duyệt bằng chỉ số và bằng con trỏ.',
 'Dòng đầu là n (1 ≤ n ≤ 1000). Dòng sau gồm n số nguyên từ −1 000 000 đến 1 000 000.',
 'In giá trị lớn nhất.',
 '[["3\n-8 -2 -5","-2"],["1\n-17","-17"],["4\n9 4 3 1","9"],["4\n1 0 2 7","7"],["3\n4 4 4","4"]]'::jsonb),
(3, 'Chương 3. Lưu trữ và xử lý dãy dữ liệu', 3, 'Bài 10. Chuỗi ký tự trong C',
 'Phân biệt sức chứa của mảng, độ dài chuỗi và ký tự kết thúc. Đọc cả dòng bằng `fgets` và dùng `strlen` sau khi xử lý dấu xuống dòng.',
 'Vẽ cách lưu `"lap C"` trong sáu ô. Kiểm tra độ dài bằng 5, có tính khoảng trắng.', '89–95',
 'CBASE10', 'Độ dài một dòng', 'Chuỗi', 'Easy',
 'Đọc trọn một dòng ASCII và đếm số ký tự, kể cả khoảng trắng. Ký tự xuống dòng dùng để kết thúc dữ liệu.',
 'Một dòng dài từ 0 đến 200 ký tự, chỉ gồm chữ cái tiếng Anh và dấu cách.',
 'In số ký tự của dòng, bỏ ký tự xuống dòng.',
 '[["lap C","5"],["\n","0"],["  a b ","6"],["X","1"],["abc  def","8"]]'::jsonb),
(3, 'Chương 3. Lưu trữ và xử lý dãy dữ liệu', 4, 'Bài 11. Thực hành biến đổi chuỗi',
 'Di chuyển ký tự trong mảng mà vẫn giữ đúng độ dài và dấu kết thúc chuỗi.',
 'Xoay một chuỗi ASCII sang trái một vị trí. `CODE` thành `ODEC`. Kiểm tra thêm chuỗi rỗng và chuỗi một ký tự.', '96–99',
 'CBASE11', 'Xoay trái chuỗi', 'Chuỗi', 'Easy',
 'Chuyển ký tự đầu tiên ra cuối chuỗi, giữ nguyên thứ tự các ký tự khác.',
 'Một dòng gồm 0 đến 200 chữ cái tiếng Anh.',
 'In chuỗi sau khi xoay. Với chuỗi rỗng, in một dòng trống.',
 '[["CODE","ODEC"],["\n",""],["Z","Z"],["AB","BA"],["AbcA","bcAA"]]'::jsonb),
(4, 'Chương 4. Tổ chức lời giải thành hàm', 1, 'Bài 12. Hàm, phạm vi và đệ quy',
 'Viết nguyên mẫu hàm, chọn tham số và giá trị trả về. Theo dõi lời gọi đệ quy và nhận biết cách truyền một hàm qua con trỏ hàm.',
 'Viết hàm tính tổng từ 1 đến n với n không âm và nhỏ. Vẽ các lời gọi khi n = 3, chỉ ra trường hợp cơ sở, đối chiếu kết quả 6 với phiên bản lặp.', '100–130',
 'CBASE12', 'Tổng bằng lời gọi hàm', 'Hàm và đệ quy', 'Easy',
 'Viết hàm tính tổng từ 1 đến n. Thử dùng đệ quy với trường hợp cơ sở n = 0.',
 'Một số nguyên n từ 0 đến 500.',
 'In tổng các số từ 1 đến n.',
 '[["3","6"],["0","0"],["1","1"],["10","55"],["500","125250"]]'::jsonb),
(4, 'Chương 4. Tổ chức lời giải thành hàm', 2, 'Bài 13. Thực hành chia nhỏ bài toán hình học',
 'Tách phép tính dùng lại khỏi phần nhập xuất và kiểm tra từng hàm độc lập.',
 'Viết hàm tính hai lần diện tích tam giác từ tọa độ nguyên nhỏ. Dùng kết quả phân loại một điểm nằm trong, trên cạnh hoặc ngoài một tam giác không suy biến. Chọn một điểm cho mỗi trường hợp.', '131–134',
 'CBASE13', 'Điểm và tam giác', 'Hàm và hình học', 'Medium',
 'Viết hàm tính tích có hướng để xác định vị trí của điểm P đối với tam giác ABC.',
 'Tám số nguyên theo thứ tự xA yA xB yB xC yC xP yP. Mỗi tọa độ có giá trị tuyệt đối ≤ 1000. Ba đỉnh không thẳng hàng.',
 'In INSIDE nếu P ở trong, BORDER nếu P trên cạnh hoặc trùng đỉnh, OUTSIDE trong trường hợp còn lại.',
 '[["0 0 4 0 0 4 1 1","INSIDE"],["0 0 4 0 0 4 2 2","BORDER"],["0 0 4 0 0 4 0 0","BORDER"],["0 0 4 0 0 4 5 0","OUTSIDE"],["0 4 4 0 0 0 1 1","INSIDE"]]'::jsonb),
(5, 'Chương 5. Kiểu dữ liệu tự định nghĩa', 1, 'Bài 14. Bản ghi, ngăn xếp và hàng đợi',
 'Gom các trường liên quan vào `struct`. Mô tả thứ tự lấy phần tử của ngăn xếp và hàng đợi, nhận biết trạng thái rỗng.',
 'Thêm lần lượt A, B và C vào từng cấu trúc. Ghi thứ tự lấy ra, lần lượt là C–B–A và A–B–C. Xác định điều kiện cần kiểm tra trước lần lấy thứ tư.', '135–154',
 'CBASE14', 'Hai thứ tự lấy dữ liệu', 'Cấu trúc dữ liệu', 'Easy',
 'Thêm từng phần tử vào một ngăn xếp và một hàng đợi. Lấy hết phần tử từ mỗi cấu trúc.',
 'Dòng đầu là n (1 ≤ n ≤ 100). Dòng sau chứa n số nguyên từ −1000 đến 1000 theo thứ tự thêm.',
 'Dòng đầu in thứ tự lấy từ ngăn xếp. Dòng sau in thứ tự lấy từ hàng đợi. Các số trên cùng dòng cách nhau một dấu cách.',
 '[["3\n1 2 3","3 2 1\n1 2 3"],["1\n7","7\n7"],["4\n2 -1 2 0","0 2 -1 2\n2 -1 2 0"],["2\n0 -1","-1 0\n0 -1"],["3\n8 8 8","8 8 8\n8 8 8"]]'::jsonb),
(5, 'Chương 5. Kiểu dữ liệu tự định nghĩa', 2, 'Bài 15. Thực hành xây dựng kiểu phân số',
 'Tách phần biểu diễn phân số khỏi các hàm rút gọn và tính toán. Duy trì mẫu dương và khác 0.',
 'Rút gọn kết quả của `1/6 + 1/3` thành `1/2`. Kiểm tra dấu với `2/−4`, rồi kiểm tra chương trình xử lý đầu vào có mẫu bằng 0.', '155–161',
 'CBASE15', 'Cộng và rút gọn phân số', 'Kiểu cấu trúc', 'Medium',
 'Biểu diễn hai phân số bằng struct và tính tổng. Chuẩn hóa kết quả về mẫu dương.',
 'Bốn số nguyên a b c d có giá trị tuyệt đối ≤ 1000 biểu diễn a/b và c/d.',
 'Nếu b hoặc d bằng 0, in INVALID. Nếu hợp lệ, in tử/mẫu tối giản, kể cả 0/1.',
 '[["1 6 1 3","1/2"],["2 -4 0 1","-1/2"],["1 2 -1 2","0/1"],["1 0 0 1","INVALID"],["2 3 4 0","INVALID"],["1 -3 1 -6","-1/2"]]'::jsonb),
(6, 'Chương 6. Đọc và ghi tệp', 1, 'Bài 16. Tệp văn bản và tệp nhị phân',
 'Chọn chế độ mở tệp, kiểm tra kết quả đọc, phân biệt dữ liệu văn bản và nhị phân, đóng tệp sau khi dùng.',
 'Lưu ba số ở cả hai dạng rồi đọc lại bằng cách tương ứng. Kiểm tra cả tệp rỗng và trường hợp đường dẫn đầu vào không tồn tại.', '162–172',
 'CBASE16', 'Đọc đến cuối luồng', 'Tệp văn bản', 'Easy',
 'Một tệp văn bản chứa các số đo, có thể có dòng trống. Hãy đếm số giá trị và tính tổng. Trên web, đọc nội dung tệp qua stdin. Trên máy, có thể thử chuyển hướng từ một tệp văn bản.',
 'Từ 0 đến 1000 số nguyên có giá trị tuyệt đối ≤ 1000, phân tách bởi khoảng trắng hoặc xuống dòng. Kết thúc khi gặp EOF.',
 'In số lượng và tổng, cách nhau bởi một dấu cách.',
 '[["5\n-2 7","3 10"],["","0 0"],["\n\n","0 0"],["0","1 0"],["10\n\n-10\n3  4","4 7"]]'::jsonb),
(6, 'Chương 6. Đọc và ghi tệp', 2, 'Bài 17. Thực hành xử lý dữ liệu từ tệp',
 'Ghép các bước đọc hệ số, tính kết quả và ghi báo cáo. Tách phần xử lý dữ liệu để dễ kiểm tra.',
 'Đọc hệ hai phương trình bậc nhất từ tệp văn bản và ghi kết quả ra tệp khác. Thử hệ x + y = 5, x − y = 1 và đối chiếu x = 3, y = 2. Thêm một tệp thiếu hệ số.', '173–176',
 'CBASE17', 'Kiểm tra hệ phương trình từ tệp', 'Tệp và hàm', 'Medium',
 'Đọc hai phương trình ax + by = c và dx + ey = f từ luồng văn bản. Trên web dùng stdin, trên máy có thể chuyển hướng từ tệp.',
 'Tối đa sáu số nguyên theo thứ tự a b c d e f, mỗi số có giá trị tuyệt đối ≤ 100. Dữ liệu có thể thiếu hệ số.',
 'In INVALID nếu thiếu số. Nếu đủ dữ liệu, in ONE, NONE hoặc MANY khi hệ lần lượt có một nghiệm, vô nghiệm hoặc vô số nghiệm.',
 '[["1 1 5\n1 -1 1","ONE"],["1 1 5\n2 2 10","MANY"],["1 1 5\n2 2 11","NONE"],["1 1 5\n1 -1","INVALID"],["0 0 1\n0 0 0","NONE"],["0 0 0\n0 0 0","MANY"]]'::jsonb),
(7, 'Chương 7. Chủ đề mở rộng và ôn tập', 1, 'Bài 18. Cây, hàm băm và nguyên lý đồ họa',
 'Mô tả đường tìm kiếm trên cây nhị phân tìm kiếm, nhận biết va chạm băm và giải thích cách nhiều khung hình tạo chuyển động.',
 'Chèn 5, 2, 8 vào cây và vẽ đường tìm đến 8. Với hàm băm lấy dư cho 5, giải thích vì sao 2 và 7 cùng ô. Phác ba khung hình của một điểm đang di chuyển.', '177–197',
 'CBASE18', 'Đếm va chạm trong bảng băm', 'Hàm băm', 'Easy',
 'Chèn lần lượt các khóa vào bảng băm có m ô, dùng h(x) = x mod m. Mỗi lần chèn vào một ô đã có ít nhất một khóa được tính là một va chạm.',
 'Dòng đầu gồm n và m với 0 ≤ n ≤ 100, 1 ≤ m ≤ 100. Tiếp theo là n khóa nguyên từ 0 đến 10 000. Các khóa có thể lặp.',
 'In số lần va chạm.',
 '[["4 5\n2 7 12 3","2"],["0 5","0"],["3 1\n1 2 3","2"],["4 4\n0 1 2 3","0"],["4 3\n2 2 4 7","2"]]'::jsonb),
(7, 'Chương 7. Chủ đề mở rộng và ôn tập', 2, 'Bài 19. Thực hành tìm kiếm và mô phỏng',
 'Cài đặt thao tác thêm, tìm trên cây. Biểu diễn chuyển động bằng trạng thái thay đổi theo từng bước.',
 'Tìm một khóa có mặt và một khóa vắng mặt. Ở phần đồ họa tự chọn, vẽ từng vị trí của kim phút ở phút 0, 15 và 30, đối chiếu các hướng trên mặt đồng hồ.', '198',
 'CBASE19', 'Đường tìm trên cây nhị phân', 'Cây tìm kiếm', 'Medium',
 'Dựng cây tìm kiếm nhị phân theo thứ tự chèn, khóa nhỏ hơn đi trái, lớn hơn đi phải. In đường duyệt khi tìm x.',
 'Dòng đầu gồm n và x (1 ≤ n ≤ 100). Dòng sau gồm n khóa phân biệt theo thứ tự chèn. Các khóa và x có giá trị tuyệt đối ≤ 1000.',
 'Dòng đầu in lần lượt các khóa đã so sánh, cách nhau một dấu cách. Dòng sau in FOUND hoặc MISSING.',
 '[["3 8\n5 2 8","5 8\nFOUND"],["1 5\n5","5\nFOUND"],["3 7\n5 2 8","5 8\nMISSING"],["5 3\n5 2 8 4 3","5 2 4 3\nFOUND"],["3 -5\n0 -2 -4","0 -2 -4\nMISSING"]]'::jsonb),
(7, 'Chương 7. Chủ đề mở rộng và ôn tập', 3, 'Bài 20. Ôn tập bằng một chương trình hoàn chỉnh',
 'Kết hợp kiểu dữ liệu, hàm, vòng lặp và tệp để giải một yêu cầu mới. Giải thích cách chọn dữ liệu kiểm tra.',
 'Đọc danh sách mã và điểm từ tệp, in tất cả mã có điểm cao nhất. Nộp chương trình cùng ba ca tự kiểm tra gồm danh sách rỗng, một bản ghi và nhiều bản ghi đồng điểm cao nhất.', '199–200',
 'CBASE20', 'Báo cáo điểm cao nhất', 'Ôn tập', 'Medium',
 'Đọc danh sách điểm như một tệp văn bản qua stdin. In mã của tất cả người đạt điểm cao nhất theo thứ tự trong danh sách.',
 'Dòng đầu là n (0 ≤ n ≤ 100). Mỗi dòng tiếp theo gồm một mã duy nhất (1–12 chữ cái hoặc chữ số ASCII) và một điểm nguyên từ 0 đến 100.',
 'Nếu danh sách rỗng, in EMPTY. Nếu có bản ghi, in mỗi mã đạt điểm cao nhất trên một dòng.',
 '[["3\nA01 9\nB02 7\nC03 9","A01\nC03"],["0","EMPTY"],["1\nX7 0","X7"],["3\nZ 5\nA 100\nB 60","A"],["3\nB 0\nZ 0\nA 0","B\nZ\nA"]]'::jsonb);

DO $import$
DECLARE
    course courses%ROWTYPE;
    course_slug CONSTANT text := 'ky-thuat-lap-trinh-co-ban-voi-c';
    author_email CONSTANT text := 'author@bkcode.vn';
    author_id uuid;
    chapter_id_for_lesson uuid;
    exercise course_practice%ROWTYPE;
    lesson lessons%ROWTYPE;
    problem_id_to_link uuid;
BEGIN
    PERFORM pg_advisory_xact_lock(hashtextextended(course_slug, 0));
    SELECT id INTO author_id FROM users
    WHERE email = author_email AND role IN ('Author', 'Admin') FOR SHARE;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Cần tài khoản % có quyền Author hoặc Admin để nhập khóa học.', author_email;
    END IF;
    SELECT * INTO course FROM courses WHERE slug = course_slug FOR UPDATE;
    IF NOT FOUND THEN
        INSERT INTO courses (id, owner_id, slug, title, description, level, status,
                             order_index, sequential_lock, created_at)
        VALUES (gen_random_uuid(), author_id, course_slug, 'Kỹ thuật lập trình cơ bản với C',
                'Khóa học dành cho người mới bắt đầu, dựa trên Bài giảng Kỹ thuật lập trình (2013). Gồm 20 bài từ thuật toán, lập trình C và cấu trúc dữ liệu đến xử lý tệp và ôn tập.',
                'Beginner', 'Published', (SELECT coalesce(max(order_index), 0) + 1 FROM courses), false, now())
        RETURNING * INTO course;
    ELSIF course.owner_id <> author_id THEN
        UPDATE courses SET owner_id = author_id, updated_at = now() WHERE id = course.id;
    END IF;

    FOR exercise IN SELECT * FROM course_practice ORDER BY code LOOP
        SELECT p.id INTO problem_id_to_link FROM problems p WHERE p.code = exercise.code;
        IF problem_id_to_link IS NOT NULL THEN
            -- A previously imported lesson may have been renamed or moved by its author.
            IF NOT EXISTS (SELECT 1 FROM lessons l JOIN chapters ch ON ch.id = l.chapter_id
                           WHERE ch.course_id = course.id AND l.problem_id = problem_id_to_link) THEN
                RAISE EXCEPTION 'Problem code % already exists on a different link', exercise.code;
            END IF;
            UPDATE problems SET owner_id = author_id, updated_at = now()
            WHERE id = problem_id_to_link AND owner_id <> author_id;
            CONTINUE;
        END IF;

        SELECT (SELECT ch.id FROM chapters ch WHERE ch.course_id = course.id
                AND ch.title = exercise.chapter_title) INTO chapter_id_for_lesson;
        IF chapter_id_for_lesson IS NULL THEN
            INSERT INTO chapters (id, course_id, title, order_index, created_at)
            VALUES (gen_random_uuid(), course.id, exercise.chapter_title, exercise.chapter_index, now())
            RETURNING id INTO chapter_id_for_lesson;
        END IF;

        SELECT * INTO lesson FROM lessons WHERE id = (
            SELECT l.id FROM lessons l WHERE l.chapter_id = chapter_id_for_lesson
            AND l.title = exercise.lesson_title
        ) FOR UPDATE;
        IF NOT FOUND THEN
            INSERT INTO lessons (id, chapter_id, title, order_index, content_markdown, created_at)
            VALUES (gen_random_uuid(), chapter_id_for_lesson, exercise.lesson_title, exercise.lesson_index,
                    concat_ws(E'\n\n', '## Mục tiêu', exercise.objective, '## Thực hành và tự kiểm tra',
                              exercise.activity, '## Đọc thêm',
                              format('*Bài giảng Kỹ thuật lập trình*, Hà Đại Dương và Nguyễn Mậu Uyên (2013), trang %s.', exercise.pages)),
                    now())
            RETURNING * INTO lesson;
        END IF;
        IF lesson.problem_id IS NOT NULL THEN
            RAISE EXCEPTION 'Lesson % already has a linked problem', lesson.title;
        END IF;

        INSERT INTO problems (id, owner_id, code, title, statement_markdown, difficulty,
                              time_limit_ms, memory_limit_kb, tags, is_public, created_at)
        VALUES (gen_random_uuid(), author_id, exercise.code, exercise.title,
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
