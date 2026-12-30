// Từ mới theo bài của Msutong sơ cấp quyển 1 (đối chiếu bảng từ cuối sách). Nghĩa, Hán Việt và câu mẫu tự soạn.
// bài | từ | pinyin | nghĩa | Hán Việt. Dòng chỉ có bài và từ thì lấy từ bộ có sẵn.
window.BOOK = `
1|你
1|好
1|您|nín|ông, bà (kính trọng)|nâm
1|老师
1|你们|nǐmen|các bạn|nhĩ môn
1|一|yī|một|nhất
1|二|èr|hai|nhị
1|三|sān|ba|tam
1|四|sì|bốn|tứ
1|五|wǔ|năm (số 5)|ngũ
1|六|liù|sáu|lục
1|七|qī|bảy|thất
1|八|bā|tám|bát
1|九|jiǔ|chín|cửu
1|十|shí|mười|thập
2|叫
2|什么
2|名字
2|我
2|呢|ne|còn... thì sao?|ni
2|是
2|哪|nǎ|nào|na
2|国|guó|nước, quốc gia|quốc
2|人
2|他
2|中国
2|美国|Měiguó|nước Mỹ|Mỹ Quốc
3|请问|qǐngwèn|xin hỏi|thỉnh vấn
3|问|wèn|hỏi|vấn
3|贵姓|guìxìng|quý danh, họ (hỏi lịch sự)|quý tính
3|贵|guì|đắt, quý|quý
3|姓
3|这|zhè|đây, này|giá
3|的|de|của (trợ từ)|đích
3|名片|míngpiàn|danh thiếp|danh phiến
3|对不起|duìbuqǐ|xin lỗi|đối bất khởi
3|没有|méiyǒu|không có|một hữu
3|有
3|没关系|méi guānxi|không sao|một quan hệ
3|很
3|高兴|gāoxìng|vui mừng|cao hứng
3|认识|rènshi|quen, biết (người, chữ)|nhận thức
3|先生|xiānsheng|ông, ngài|tiên sinh
3|也|yě|cũng|dã
3|吗
3|不
3|英国|Yīngguó|nước Anh|Anh Quốc
4|师傅|shīfu|bác tài, bác thợ|sư phó
4|去
4|哪儿|nǎr|đâu, ở đâu|na nhi
4|人民|rénmín|nhân dân|nhân dân
4|广场|guǎngchǎng|quảng trường|quảng trường
4|知道|zhīdào|biết (thông tin)|tri đạo
4|远|yuǎn|xa|viễn
4|近|jìn|gần|cận
4|到|dào|đến, tới|đáo
4|了|le|rồi (trợ từ)|liễu
4|多少
4|钱
4|块|kuài|đồng, tệ (tiền)|khối
4|谢谢
4|不客气|bú kèqi|không có gì|bất khách khí
4|客气|kèqi|khách sáo|khách khí
4|小姐|xiǎojiě|cô (cách gọi)|tiểu thư
4|再|zài|lại, nữa|tái
4|再见
5|饿|è|đói|ngạ
5|要|yào|muốn, cần|yếu
5|吃
5|喝
5|碗|wǎn|bát, tô|oản
5|个|gè|cái, người (lượng từ)|cá
5|杯|bēi|cốc, chén|bôi
5|两|liǎng|hai (đi với lượng từ)|lưỡng
5|牛肉|niúròu|thịt bò|ngưu nhục
5|米饭|mǐfàn|cơm|mễ phạn
5|青菜|qīngcài|rau xanh|thanh thái
5|茶
5|咖啡|kāfēi|cà phê|ca phê
5|奶茶|nǎichá|trà sữa|nãi trà
5|还|hái|còn, vẫn|hoàn
5|还是|háishi|hay là|hoàn thị
5|大
5|小
5|快|kuài|nhanh|khoái
5|一点儿|yìdiǎnr|một chút|nhất điểm nhi
5|一共|yígòng|tổng cộng|nhất cộng
6|在
6|这儿|zhèr|đây, ở đây|giá nhi
6|学习|xuéxí|học, học tập|học tập
6|学|xué|học|học
6|汉语
6|英语|Yīngyǔ|tiếng Anh|Anh ngữ
6|对|duì|đúng|đối
6|学生
6|留学生|liúxuéshēng|du học sinh|lưu học sinh
6|大学|dàxué|đại học|đại học
6|中学|zhōngxué|trường trung học|trung học
6|朋友|péngyou|bạn bè|bằng hữu
6|男|nán|nam|nam
6|女|nǚ|nữ|nữ
6|男朋友|nánpéngyou|bạn trai|nam bằng hữu
6|女朋友|nǚpéngyou|bạn gái|nữ bằng hữu
6|她
6|做|zuò|làm|tố
6|工作|gōngzuò|làm việc, công việc|công tác
6|公司|gōngsī|công ty|công ty
6|教|jiāo|dạy|giáo
6|苹果|píngguǒ|quả táo|bình quả
6|北京|Běijīng|Bắc Kinh|Bắc Kinh
6|上海|Shànghǎi|Thượng Hải|Thượng Hải
7|附近|fùjìn|gần đây, vùng lân cận|phụ cận
7|银行|yínháng|ngân hàng|ngân hàng
7|超市|chāoshì|siêu thị|siêu thị
7|书店|shūdiàn|hiệu sách|thư điếm
7|饭店|fàndiàn|nhà hàng, khách sạn|phạn điếm
7|家
7|对面|duìmiàn|đối diện|đối diện
7|面|miàn|mặt, phía|diện
7|从|cóng|từ|tòng
7|往|wǎng|về phía|vãng
7|前|qián|trước|tiền
7|走|zǒu|đi bộ, rời đi|tẩu
7|拐|guǎi|rẽ|quải
7|左|zuǒ|trái (bên trái)|tả
7|右|yòu|phải (bên phải)|hữu
7|然后|ránhòu|sau đó|nhiên hậu
7|就|jiù|chính là, ngay|tựu
8|今天
8|几|jǐ|mấy|kỷ
8|月|yuè|tháng, mặt trăng|nguyệt
8|号|hào|ngày (trong tháng), số|hiệu
8|星期|xīngqī|tuần, thứ|tinh kỳ
8|星期五|xīngqīwǔ|thứ sáu|tinh kỳ ngũ
8|生日|shēngrì|sinh nhật|sinh nhật
8|快乐|kuàilè|vui vẻ, hạnh phúc|khoái lạc
8|晚上|wǎnshang|buổi tối|vãn thượng
8|晚饭|wǎnfàn|bữa tối|vãn phạn
8|空儿|kòngr|thời gian rảnh|không nhi
8|有空儿|yǒu kòngr|rảnh, có thời gian|hữu không nhi
8|事|shì|việc|sự
8|想|xiǎng|muốn, nhớ, nghĩ|tưởng
8|请|qǐng|mời|thỉnh
8|看
8|电影|diànyǐng|phim|điện ảnh
8|太|tài|quá|thái
8|为什么|wèi shénme|tại sao|vị thập ma
8|那|nà|kia, đó|na
8|真|zhēn|thật là|chân
8|漂亮|piàoliang|đẹp|phiêu lượng
8|见|jiàn|gặp|kiến
8|学校
9|喜欢|xǐhuan|thích|hỉ hoan
9|菜|cài|món ăn, rau|thái
9|好吃|hǎochī|ngon|hảo ngật
9|便宜|piányi|rẻ|tiện nghi
9|又|yòu|vừa, lại|hựu
9|非常|fēicháng|vô cùng, rất|phi thường
9|有名|yǒumíng|nổi tiếng|hữu danh
9|都|dōu|đều|đô
9|吧|ba|nhé, đi (trợ từ)|ba
9|明天
9|怎么|zěnme|thế nào, bằng cách nào|chẩm ma
9|怎么样|zěnmeyàng|thế nào, ra sao|chẩm ma dạng
9|坐|zuò|ngồi, đi (xe)|tọa
9|地铁|dìtiě|tàu điện ngầm|địa thiết
9|公交车|gōngjiāochē|xe buýt|công giao xa
9|出租车|chūzūchē|xe taxi|xuất tô xa
9|走路|zǒulù|đi bộ|tẩu lộ
9|电影院|diànyǐngyuàn|rạp chiếu phim|điện ảnh viện
9|那儿|nàr|chỗ kia, ở đó|na nhi
9|韩国|Hánguó|Hàn Quốc|Hàn Quốc
10|照片|zhàopiàn|bức ảnh|chiếu phiến
10|家人|jiārén|người nhà|gia nhân
10|口|kǒu|miệng, người (lượng từ)|khẩu
10|爸爸
10|妈妈
10|哥哥|gēge|anh trai|ca ca
10|姐姐|jiějie|chị gái|thư thư
10|弟弟|dìdi|em trai|đệ đệ
10|妹妹|mèimei|em gái|muội muội
10|他们|tāmen|họ, bọn họ|tha môn
10|和|hé|và, với|hòa
10|谁|shéi|ai|thùy
10|多大|duō dà|bao nhiêu tuổi, to cỡ nào|đa đại
10|今年|jīnnián|năm nay|kim niên
10|岁|suì|tuổi|tuế
10|医生|yīshēng|bác sĩ|y sinh
10|律师|lǜshī|luật sư|luật sư
10|狗|gǒu|con chó|cẩu
10|只|zhī|con (lượng từ)|chích
10|可爱|kě'ài|đáng yêu|khả ái
`;
window.USES += `
您|đại từ|Đại từ nhân xưng|您 + động từ|Dùng với người lớn tuổi, thầy cô, khách. Không nói 您们 trong khẩu ngữ.|您 是 王 老师 吗;nín shì Wáng lǎoshī ma;Cô là cô Vương phải không ạ?|您 喝 茶 吗;nín hē chá ma;Ông uống trà không ạ?
你们|đại từ|Đại từ nhân xưng|Đại từ + 们|们 tạo số nhiều cho người: 我们, 你们, 他们.|你们 好;nǐmen hǎo;Chào các bạn.|你们 是 学生 吗;nǐmen shì xuésheng ma;Các bạn là học sinh à?
一|số từ|Số đếm|一 + lượng từ + danh từ|Đọc yí trước thanh 4, đọc yì trước thanh 1, 2, 3.|我 要 一 杯 咖啡;wǒ yào yì bēi kāfēi;Tôi muốn một cốc cà phê.|他 有 一 个 哥哥;tā yǒu yí ge gēge;Anh ấy có một anh trai.
二|số từ|Số đếm|Số đếm, số thứ tự|Dùng khi đếm và trong số lớn: 十二, 二十. Trước lượng từ thì dùng 两.|今天 二 号;jīntiān èr hào;Hôm nay ngày mùng hai.|一共 二十 块;yígòng èrshí kuài;Tổng cộng hai mươi tệ.
三|số từ|Số đếm|三 + lượng từ + danh từ|Giữa số và danh từ phải có lượng từ.|我 要 三 碗 米饭;wǒ yào sān wǎn mǐfàn;Tôi muốn ba bát cơm.|他 有 三 个 朋友;tā yǒu sān ge péngyou;Anh ấy có ba người bạn.
四|số từ|Số đếm|四 + lượng từ + danh từ|Phân biệt 四 sì với 十 shí.|我 家 有 四 口 人;wǒ jiā yǒu sì kǒu rén;Nhà tôi có bốn người.|今天 四 月 四 号;jīntiān sì yuè sì hào;Hôm nay mùng 4 tháng 4.
五|số từ|Số đếm|五 + lượng từ + danh từ|Ghép 星期五 là thứ sáu, không phải thứ năm.|一 杯 茶 五 块 钱;yì bēi chá wǔ kuài qián;Một cốc trà năm tệ.|他 五 岁;tā wǔ suì;Cậu bé năm tuổi.
六|số từ|Số đếm|六 + lượng từ + danh từ|星期六 là thứ bảy.|明天 六 号;míngtiān liù hào;Ngày mai mùng sáu.|我们 有 六 个 人;wǒmen yǒu liù ge rén;Chúng tôi có sáu người.
七|số từ|Số đếm|七 + lượng từ + danh từ|Số đếm hàng chục: 七十, 七十五.|我 妹妹 七 岁;wǒ mèimei qī suì;Em gái tôi bảy tuổi.|一共 七十 块;yígòng qīshí kuài;Tổng cộng bảy mươi tệ.
八|số từ|Số đếm|八 + lượng từ + danh từ|Số đếm hàng chục: 八十, 八十八.|他 的 生日 是 八 月;tā de shēngrì shì bā yuè;Sinh nhật anh ấy vào tháng tám.|这 个 八 块 钱;zhè ge bā kuài qián;Cái này tám tệ.
九|số từ|Số đếm|九 + lượng từ + danh từ|Số đếm hàng chục: 九十, 九十九.|今天 九 月 九 号;jīntiān jiǔ yuè jiǔ hào;Hôm nay mùng 9 tháng 9.|我 有 九 本 书;wǒ yǒu jiǔ běn shū;Tôi có chín quyển sách.
十|số từ|Số đếm|(2 đến 9) + 十 + (1 đến 9)|十五 là 15, 五十 là 50. Đứng sau thì cộng, đứng trước thì nhân.|他 今年 十五 岁;tā jīnnián shíwǔ suì;Cậu ấy năm nay mười lăm tuổi.|一共 五十 块 钱;yígòng wǔshí kuài qián;Tổng cộng năm mươi tệ.
呢|trợ từ|Câu hỏi rút gọn với 呢|Danh từ hoặc đại từ + 呢|Hỏi lại cùng nội dung vừa nói, khỏi lặp cả câu.|我 是 越南 人 你 呢;wǒ shì Yuènán rén nǐ ne;Tôi là người Việt Nam, còn bạn?|我 喝 茶 他 呢;wǒ hē chá tā ne;Tôi uống trà, còn anh ấy?
哪|đại từ nghi vấn|Câu hỏi với từ để hỏi|哪 + (lượng từ) + danh từ|Nghĩa là "nào", chọn trong một nhóm. Khác 那 (kia) ở thanh điệu.|他 是 哪 国 人;tā shì nǎ guó rén;Anh ấy là người nước nào?|你 要 哪 个;nǐ yào nǎ ge;Bạn muốn cái nào?
国|danh từ|Câu hỏi với từ để hỏi|哪 + 国 + 人|Thường nằm trong từ ghép: 中国, 哪国.|你 老师 是 哪 国 人;nǐ lǎoshī shì nǎ guó rén;Cô giáo bạn là người nước nào?|他们 是 哪 国 人;tāmen shì nǎ guó rén;Họ là người nước nào?
美国|danh từ riêng|Danh từ làm định ngữ|美国 + danh từ|Đứng trước danh từ để bổ nghĩa, không cần 的.|他 是 美国 人;tā shì Měiguó rén;Anh ấy là người Mỹ.|我 喜欢 美国 电影;wǒ xǐhuan Měiguó diànyǐng;Tôi thích phim Mỹ.
请问|động từ|Lời nói lịch sự|请问 + câu hỏi|Mở đầu câu hỏi cho lịch sự.|请问 银行 在 哪儿;qǐngwèn yínháng zài nǎr;Xin hỏi ngân hàng ở đâu?|请问 你 是 老师 吗;qǐngwèn nǐ shì lǎoshī ma;Xin hỏi bạn là giáo viên à?
问|động từ|Câu động từ có tân ngữ|Chủ ngữ + 问 + người|Người được hỏi đứng ngay sau 问.|我 问 老师;wǒ wèn lǎoshī;Tôi hỏi cô giáo.|你 问 谁;nǐ wèn shéi;Bạn hỏi ai?
贵姓|danh từ|Hỏi và nói tên|您 + 贵姓|Chỉ dùng để hỏi người khác. Trả lời: 我姓..., không nói 我贵姓.|请问 您 贵姓;qǐngwèn nín guìxìng;Xin hỏi ông họ gì ạ?|先生 您 贵姓;xiānsheng nín guìxìng;Thưa ông, ông họ gì ạ?
贵|tính từ|Câu vị ngữ tính từ|Chủ ngữ + 很 + 贵|Nghĩa thường gặp là "đắt". Trái nghĩa: 便宜.|这 个 很 贵;zhè ge hěn guì;Cái này rất đắt.|奶茶 不 贵;nǎichá bú guì;Trà sữa không đắt.
这|đại từ chỉ định|Câu chữ 是|这 + 是 + danh từ|Chỉ người, vật ở gần. Xa thì dùng 那.|这 是 我 的 名片;zhè shì wǒ de míngpiàn;Đây là danh thiếp của tôi.|这 是 谁 的 书;zhè shì shéi de shū;Đây là sách của ai?
这|đại từ chỉ định|Lượng từ|这 + lượng từ + danh từ|Trước danh từ phải có lượng từ: 这个人, 这本书.|这 个 人 是 谁;zhè ge rén shì shéi;Người này là ai?|这 碗 面 很 好吃;zhè wǎn miàn hěn hǎochī;Bát mì này rất ngon.
的|trợ từ|Sở hữu với 的|Người + 的 + vật|Trật tự ngược tiếng Việt: chủ sở hữu đứng trước. Người thân thì bỏ 的 được.|他 的 朋友 是 律师;tā de péngyou shì lǜshī;Bạn của anh ấy là luật sư.|这 是 老师 的 咖啡;zhè shì lǎoshī de kāfēi;Đây là cà phê của cô giáo.
的|trợ từ|Sở hữu với 的|Người + 的|Bỏ được danh từ phía sau khi đã rõ.|这 杯 茶 是 我 的;zhè bēi chá shì wǒ de;Cốc trà này là của tôi.|那 不 是 他 的;nà bú shì tā de;Đó không phải của anh ấy.
名片|danh từ|Sở hữu với 的|Người + 的 + 名片|Đếm bằng lượng từ 张 (tấm).|这 是 他 的 名片;zhè shì tā de míngpiàn;Đây là danh thiếp của anh ấy.|对不起 我 没有 名片;duìbuqǐ wǒ méiyǒu míngpiàn;Xin lỗi, tôi không có danh thiếp.
对不起|động từ|Lời nói lịch sự|对不起 + câu|Xin lỗi. Người nghe đáp: 没关系.|对不起 我 不 知道;duìbuqǐ wǒ bù zhīdào;Xin lỗi, tôi không biết.|对不起 我 没有 空儿;duìbuqǐ wǒ méiyǒu kòngr;Xin lỗi, tôi không rảnh.
没有|động từ|Phủ định với 没|Chủ ngữ + 没有 + danh từ|Phủ định của 有. Không bao giờ nói 不有.|我 没有 弟弟;wǒ méiyǒu dìdi;Tôi không có em trai.|附近 没有 超市;fùjìn méiyǒu chāoshì;Gần đây không có siêu thị.
有|động từ|Câu chữ 有 chỉ tồn tại|Nơi chốn + 有 + vật|Nơi chốn đứng đầu câu, không thêm 在. Vật thường chưa xác định.|附近 有 银行 吗;fùjìn yǒu yínháng ma;Gần đây có ngân hàng không?|对面 有 一 家 书店;duìmiàn yǒu yì jiā shūdiàn;Đối diện có một hiệu sách.
没关系|cụm từ|Lời nói lịch sự|没关系 + (câu)|Đáp lại 对不起, nghĩa là "không sao".|没关系 我 有 空儿;méi guānxi wǒ yǒu kòngr;Không sao, tôi rảnh.|没关系 我们 走路 去;méi guānxi wǒmen zǒulù qù;Không sao, chúng ta đi bộ.
高兴|tính từ|Câu vị ngữ tính từ|Chủ ngữ + 很 + 高兴|Tả tâm trạng. Không dùng 是 trước tính từ.|妈妈 今天 很 高兴;māma jīntiān hěn gāoxìng;Hôm nay mẹ rất vui.|他 不 高兴;tā bù gāoxìng;Anh ấy không vui.
高兴|tính từ|Hai động từ liên tiếp|很 高兴 + động từ|Vui vì được làm gì.|我 很 高兴 认识 你;wǒ hěn gāoxìng rènshi nǐ;Tôi rất vui được quen bạn.|认识 您 我 也 很 高兴;rènshi nín wǒ yě hěn gāoxìng;Được quen ông tôi cũng rất vui.
认识|động từ|Câu động từ có tân ngữ|Chủ ngữ + 认识 + người hoặc chữ|Quen biết người, nhận ra chữ, biết đường. Biết thông tin thì dùng 知道.|你 认识 他 吗;nǐ rènshi tā ma;Bạn quen anh ấy không?|我 不 认识 这 个 字;wǒ bú rènshi zhè ge zì;Tôi không biết chữ này.
先生|danh từ|Danh từ chỉ người|Họ + 先生|Họ đứng trước, ngược tiếng Việt: ông Vương là 王先生.|王 先生 是 医生;Wáng xiānsheng shì yīshēng;Ông Vương là bác sĩ.|马 先生 在 家 吗;Mǎ xiānsheng zài jiā ma;Ông Mã có nhà không?
也|phó từ|Phó từ 也|Chủ ngữ + 也 + động từ hoặc tính từ|Luôn đứng sau chủ ngữ, trước động từ, 不, 很.|我 也 是 留学生;wǒ yě shì liúxuéshēng;Tôi cũng là du học sinh.|他 也 不 喝 咖啡;tā yě bù hē kāfēi;Anh ấy cũng không uống cà phê.
英国|danh từ riêng|Danh từ làm định ngữ|英国 + danh từ|Đứng trước danh từ, không cần 的.|她 不 是 英国 人;tā bú shì Yīngguó rén;Cô ấy không phải người Anh.|我 有 英国 朋友;wǒ yǒu Yīngguó péngyou;Tôi có bạn người Anh.
师傅|danh từ|Lời nói lịch sự|师傅 + câu|Gọi tài xế, thợ, người có tay nghề.|师傅 我 去 人民 广场;shīfu wǒ qù Rénmín Guǎngchǎng;Bác tài, tôi đến Quảng trường Nhân dân.|谢谢 师傅;xièxie shīfu;Cảm ơn bác tài.
哪儿|đại từ nghi vấn|Câu hỏi với từ để hỏi|Động từ 去 hoặc 在 + 哪儿|Hỏi nơi chốn, đặt đúng chỗ câu trả lời. Miền Nam Trung Quốc hay nói 哪里.|你 明天 去 哪儿;nǐ míngtiān qù nǎr;Ngày mai bạn đi đâu?|地铁 在 哪儿;dìtiě zài nǎr;Tàu điện ngầm ở đâu?
哪儿|đại từ nghi vấn|Nơi chốn đứng trước động từ|在 + 哪儿 + động từ|Hỏi làm gì ở đâu: cụm 在哪儿 đứng trước động từ.|你 在 哪儿 工作;nǐ zài nǎr gōngzuò;Bạn làm việc ở đâu?|他 在 哪儿 学习 汉语;tā zài nǎr xuéxí Hànyǔ;Anh ấy học tiếng Trung ở đâu?
人民|danh từ|Danh từ làm định ngữ|人民 + danh từ|Hay gặp trong tên địa điểm và tiền: 人民币.|人民 广场 在 上海;Rénmín Guǎngchǎng zài Shànghǎi;Quảng trường Nhân dân ở Thượng Hải.|我们 去 人民 广场 吧;wǒmen qù Rénmín Guǎngchǎng ba;Chúng ta đến Quảng trường Nhân dân đi.
广场|danh từ|Câu chữ 在|Địa điểm + 在 + nơi chốn|Trung tâm thương mại lớn cũng hay gọi là 广场.|广场 在 银行 对面;guǎngchǎng zài yínháng duìmiàn;Quảng trường ở đối diện ngân hàng.|广场 很 大;guǎngchǎng hěn dà;Quảng trường rất rộng.
知道|động từ|Câu động từ có tân ngữ|Chủ ngữ + 知道 + danh từ hoặc câu|Biết một thông tin. Quen người thì dùng 认识.|我 知道 他 的 名字;wǒ zhīdào tā de míngzi;Tôi biết tên anh ấy.|你 知道 银行 在 哪儿 吗;nǐ zhīdào yínháng zài nǎr ma;Bạn có biết ngân hàng ở đâu không?
远|tính từ|Câu hỏi chính phản|Tính từ + 不 + tính từ|Lặp dạng khẳng định và phủ định để hỏi, cuối câu không thêm 吗.|你 家 远 不 远;nǐ jiā yuǎn bu yuǎn;Nhà bạn có xa không?|学校 很 远;xuéxiào hěn yuǎn;Trường rất xa.
近|tính từ|Câu hỏi chính phản|Tính từ + 不 + tính từ|Hỏi có hay không: 近不近. Trái nghĩa: 远.|超市 近 不 近;chāoshì jìn bu jìn;Siêu thị có gần không?|我 家 很 近;wǒ jiā hěn jìn;Nhà tôi rất gần.
到|động từ|Câu động từ có tân ngữ|到 + nơi chốn|Nghĩa là đến nơi. 到了 là "đến nơi rồi".|广场 到 了;guǎngchǎng dào le;Đến quảng trường rồi.|我 明天 到 北京;wǒ míngtiān dào Běijīng;Ngày mai tôi đến Bắc Kinh.
了|trợ từ|Trợ từ 了|Câu + 了|Đặt cuối câu, báo tình huống mới xảy ra hoặc thay đổi.|我 饿 了;wǒ è le;Tôi đói rồi.|他 去 学校 了;tā qù xuéxiào le;Anh ấy đi đến trường rồi.
块|lượng từ|Hỏi giá tiền|Số + 块 + (钱)|Đơn vị tiền khi nói. Khi viết là 元.|一 杯 奶茶 十 块 钱;yì bēi nǎichá shí kuài qián;Một cốc trà sữa mười tệ.|一共 三十五 块;yígòng sānshíwǔ kuài;Tổng cộng ba mươi lăm tệ.
不客气|cụm từ|Lời nói lịch sự|不客气 (đáp lại 谢谢)|Trả lời khi được cảm ơn.|不客气 再见;bú kèqi zàijiàn;Không có gì, tạm biệt.|不客气 我们 是 朋友;bú kèqi wǒmen shì péngyou;Không có gì, chúng ta là bạn mà.
客气|tính từ|Câu vị ngữ tính từ|Chủ ngữ + (太) + 客气|Lịch sự, khách sáo. 太客气了 là "khách sáo quá".|你 太 客气 了;nǐ tài kèqi le;Bạn khách sáo quá.|他 很 客气;tā hěn kèqi;Anh ấy rất lịch sự.
小姐|danh từ|Danh từ chỉ người|Họ + 小姐|Gọi phụ nữ trẻ, lịch sự nhất khi đi với họ. Có nơi gọi 小姐 trống không bị coi là khiếm nhã.|王 小姐 是 律师;Wáng xiǎojiě shì lǜshī;Cô Vương là luật sư.|李 小姐 您 好;Lǐ xiǎojiě nín hǎo;Chào cô Lý.
再|phó từ|Phó từ 再|再 + động từ + (số lượng)|Làm thêm lần nữa, việc CHƯA xảy ra. Đã xảy ra thì dùng 又.|请 再 说 一 遍;qǐng zài shuō yí biàn;Xin nói lại một lần nữa.|我 再 要 一 碗 米饭;wǒ zài yào yì wǎn mǐfàn;Cho tôi thêm một bát cơm.
饿|tính từ|Câu vị ngữ tính từ|Chủ ngữ + 很 + 饿|Tính từ, không nói 我是饿.|我 很 饿;wǒ hěn è;Tôi rất đói.|你 饿 不 饿;nǐ è bu è;Bạn có đói không?
要|động từ|Câu động từ có tân ngữ|Chủ ngữ + 要 + vật|Muốn có, gọi món, mua.|我 要 一 碗 牛肉 面;wǒ yào yì wǎn niúròu miàn;Tôi muốn một bát mì bò.|我 不 要 咖啡;wǒ bú yào kāfēi;Tôi không cần cà phê.
要|động từ năng nguyện|Động từ năng nguyện|Chủ ngữ + 要 + động từ|Muốn, định làm gì. Phủ định thường dùng 不想, vì 不要 nghĩa là "đừng".|我 要 去 超市;wǒ yào qù chāoshì;Tôi muốn đi siêu thị.|你 要 喝 什么;nǐ yào hē shénme;Bạn muốn uống gì?
碗|lượng từ|Lượng từ|Số + 碗 + món ăn|Đếm cơm, mì, canh.|他 吃 两 碗 米饭;tā chī liǎng wǎn mǐfàn;Anh ấy ăn hai bát cơm.|一 碗 面 多少 钱;yì wǎn miàn duōshao qián;Một bát mì bao nhiêu tiền?
个|lượng từ|Lượng từ|Số hoặc 这, 那 + 个 + danh từ|Lượng từ thông dụng nhất. Chưa biết lượng từ riêng thì dùng 个.|我 要 两 个 苹果;wǒ yào liǎng ge píngguǒ;Tôi muốn hai quả táo.|那 个 人 是 谁;nà ge rén shì shéi;Người kia là ai?
杯|lượng từ|Lượng từ|Số + 杯 + đồ uống|Đếm đồ uống theo cốc.|我们 要 三 杯 奶茶;wǒmen yào sān bēi nǎichá;Chúng tôi muốn ba cốc trà sữa.|他 喝 一 杯 咖啡;tā hē yì bēi kāfēi;Anh ấy uống một cốc cà phê.
两|số từ|Lượng từ|两 + lượng từ + danh từ|Số 2 trước lượng từ dùng 两, không dùng 二.|我 有 两 个 姐姐;wǒ yǒu liǎng ge jiějie;Tôi có hai chị gái.|两 杯 咖啡 多少 钱;liǎng bēi kāfēi duōshao qián;Hai cốc cà phê bao nhiêu tiền?
牛肉|danh từ|Câu động từ có tân ngữ|吃 hoặc 要 + 牛肉|Ghép với món: 牛肉面 (mì bò), 牛肉饭 (cơm bò).|他 不 吃 牛肉;tā bù chī niúròu;Anh ấy không ăn thịt bò.|这 个 牛肉 很 好吃;zhè ge niúròu hěn hǎochī;Món thịt bò này rất ngon.
米饭|danh từ|Lượng từ|Số + 碗 + 米饭|Cơm trắng. Bữa cơm nói chung là 饭.|我 要 一 碗 米饭;wǒ yào yì wǎn mǐfàn;Tôi muốn một bát cơm.|你 吃 米饭 还是 吃 面;nǐ chī mǐfàn háishi chī miàn;Bạn ăn cơm hay ăn mì?
青菜|danh từ|Câu động từ có tân ngữ|吃 hoặc 要 + 青菜|Rau lá xanh. 菜 đứng riêng còn có nghĩa là món ăn.|妈妈 喜欢 吃 青菜;māma xǐhuan chī qīngcài;Mẹ thích ăn rau.|我 要 一 个 青菜;wǒ yào yí ge qīngcài;Cho tôi một đĩa rau.
咖啡|danh từ|Lượng từ|Số + 杯 + 咖啡|Đếm bằng 杯.|你 喝 咖啡 吗;nǐ hē kāfēi ma;Bạn uống cà phê không?|这 杯 咖啡 是 谁 的;zhè bēi kāfēi shì shéi de;Cốc cà phê này của ai?
奶茶|danh từ|Lượng từ|Số + 杯 + 奶茶|Đếm bằng 杯.|妹妹 喜欢 喝 奶茶;mèimei xǐhuan hē nǎichá;Em gái thích uống trà sữa.|我 要 一 杯 奶茶;wǒ yào yì bēi nǎichá;Tôi muốn một cốc trà sữa.
还|phó từ|Phó từ 还|还 + động từ|Nói thêm vào: "còn... nữa".|你 还 要 什么;nǐ hái yào shénme;Bạn còn muốn gì nữa?|我 还 要 一 杯 茶;wǒ hái yào yì bēi chá;Tôi còn muốn một cốc trà nữa.
还是|liên từ|Câu hỏi lựa chọn với 还是|A + 还是 + B|"Hay là" trong câu hỏi. Không thêm 吗. Câu kể thì dùng 或者.|你 喝 茶 还是 喝 咖啡;nǐ hē chá háishi hē kāfēi;Bạn uống trà hay uống cà phê?|他 是 老师 还是 学生;tā shì lǎoshī háishi xuésheng;Anh ấy là giáo viên hay học sinh?
快|tính từ|Câu vị ngữ tính từ|Chủ ngữ + 很 + 快|Tả tốc độ nhanh.|地铁 很 快;dìtiě hěn kuài;Tàu điện ngầm rất nhanh.|出租车 快 还是 地铁 快;chūzūchē kuài háishi dìtiě kuài;Taxi nhanh hay tàu điện ngầm nhanh?
快|phó từ|Mệnh lệnh nhẹ|快 + động từ + (吧)|Giục ai làm gì: "mau... đi".|快 吃 吧;kuài chī ba;Mau ăn đi.|我们 快 走 吧;wǒmen kuài zǒu ba;Chúng ta mau đi thôi.
一点儿|số lượng từ|Lượng từ|Động từ + 一点儿 + danh từ|Một ít, đứng SAU động từ. Nói nhanh thì bỏ 一.|我 喝 一点儿 水;wǒ hē yìdiǎnr shuǐ;Tôi uống một chút nước.|你 吃 一点儿 青菜 吧;nǐ chī yìdiǎnr qīngcài ba;Bạn ăn một chút rau đi.
一点儿|số lượng từ|So sánh nhẹ|Tính từ + 一点儿|Nghĩa là "... hơn một chút".|请 快 一点儿;qǐng kuài yìdiǎnr;Xin nhanh hơn một chút.|便宜 一点儿 吧;piányi yìdiǎnr ba;Rẻ hơn một chút đi.
一共|phó từ|Hỏi giá tiền|一共 + số lượng|Đứng trước con số, có thể bỏ động từ.|一共 多少 钱;yígòng duōshao qián;Tổng cộng bao nhiêu tiền?|我们 一共 五 个 人;wǒmen yígòng wǔ ge rén;Chúng tôi tổng cộng năm người.
这儿|đại từ chỉ nơi chốn|Câu chữ 在|在 + 这儿|Chỗ này. Còn nói là 这里.|你 的 书 在 这儿;nǐ de shū zài zhèr;Sách của bạn ở đây.|我 在 这儿 工作;wǒ zài zhèr gōngzuò;Tôi làm việc ở đây.
学习|động từ|Nơi chốn đứng trước động từ|在 + nơi chốn + 学习|Nơi học đứng trước 学习.|我 在 北京 学习 汉语;wǒ zài Běijīng xuéxí Hànyǔ;Tôi học tiếng Trung ở Bắc Kinh.|他 在 大学 学习;tā zài dàxué xuéxí;Anh ấy học ở trường đại học.
学|động từ|Câu động từ có tân ngữ|学 + môn học|Nghĩa như 学习, thường phải có tân ngữ phía sau.|你 学 什么;nǐ xué shénme;Bạn học gì?|我 妹妹 学 英语;wǒ mèimei xué Yīngyǔ;Em gái tôi học tiếng Anh.
英语|danh từ|Câu động từ có tân ngữ|学, 教, 说 + 英语|Tên ngôn ngữ thường là tên nước + 语.|他 教 英语;tā jiāo Yīngyǔ;Anh ấy dạy tiếng Anh.|她 是 英语 老师;tā shì Yīngyǔ lǎoshī;Cô ấy là giáo viên tiếng Anh.
对|tính từ|Câu vị ngữ tính từ|对 (trả lời)|Đáp "đúng vậy". Hỏi lại: 对吗, 对不对.|对 我 是 留学生;duì wǒ shì liúxuéshēng;Đúng, tôi là du học sinh.|你 是 越南 人 对 吗;nǐ shì Yuènán rén duì ma;Bạn là người Việt Nam, đúng không?
留学生|danh từ|Câu chữ 是|Chủ ngữ + 是 + 留学生|Sinh viên nước ngoài đang học.|我们 都 是 留学生;wǒmen dōu shì liúxuéshēng;Chúng tôi đều là du học sinh.|他 是 越南 留学生;tā shì Yuènán liúxuéshēng;Anh ấy là du học sinh Việt Nam.
大学|danh từ|Nơi chốn đứng trước động từ|在 + 大学 + động từ|Trường đại học. Sinh viên là 大学生.|她 在 大学 教 汉语;tā zài dàxué jiāo Hànyǔ;Cô ấy dạy tiếng Trung ở trường đại học.|这 是 我 的 大学;zhè shì wǒ de dàxué;Đây là trường đại học của tôi.
中学|danh từ|Nơi chốn đứng trước động từ|在 + 中学 + động từ|Gồm cấp hai và cấp ba.|妈妈 在 中学 工作;māma zài zhōngxué gōngzuò;Mẹ làm việc ở trường trung học.|弟弟 在 中学 学习;dìdi zài zhōngxué xuéxí;Em trai học ở trường trung học.
朋友|danh từ|Sở hữu với 的|Người + 的 + 朋友|Đếm bằng 个.|他 是 我 的 朋友;tā shì wǒ de péngyou;Anh ấy là bạn của tôi.|我 有 很 多 中国 朋友;wǒ yǒu hěn duō Zhōngguó péngyou;Tôi có rất nhiều bạn Trung Quốc.
男|tính từ phân biệt|Danh từ làm định ngữ|男 + danh từ|Chỉ đứng trước danh từ, không nói 他很男.|他 是 我们 的 男 老师;tā shì wǒmen de nán lǎoshī;Thầy ấy là giáo viên nam của chúng tôi.|那 个 男 学生 是 谁;nà ge nán xuésheng shì shéi;Bạn học sinh nam kia là ai?
女|tính từ phân biệt|Danh từ làm định ngữ|女 + danh từ|Chỉ đứng trước danh từ, không đứng làm vị ngữ với 很.|她 是 女 医生;tā shì nǚ yīshēng;Cô ấy là bác sĩ nữ.|学校 有 很 多 女 老师;xuéxiào yǒu hěn duō nǚ lǎoshī;Trường có rất nhiều giáo viên nữ.
男朋友|danh từ|Sở hữu với 的|Người + (的) + 男朋友|Người yêu. Bạn bình thường là nam thì nói 男的朋友.|她 的 男朋友 很 高;tā de nánpéngyou hěn gāo;Bạn trai cô ấy rất cao.|你 有 男朋友 吗;nǐ yǒu nánpéngyou ma;Bạn có bạn trai chưa?
女朋友|danh từ|Sở hữu với 的|Người + (的) + 女朋友|Người yêu là nữ.|他 女朋友 是 韩国 人;tā nǚpéngyou shì Hánguó rén;Bạn gái anh ấy là người Hàn Quốc.|我 没有 女朋友;wǒ méiyǒu nǚpéngyou;Tôi không có bạn gái.
做|động từ|Câu hỏi với từ để hỏi|做 + 什么 + (工作)|Làm việc gì. 你做什么工作 là hỏi nghề nghiệp.|你 做 什么 工作;nǐ zuò shénme gōngzuò;Bạn làm nghề gì?|妈妈 做 晚饭;māma zuò wǎnfàn;Mẹ nấu bữa tối.
工作|động từ|Nơi chốn đứng trước động từ|在 + nơi chốn + 工作|Động từ: làm việc. Nơi làm đứng trước.|爸爸 在 银行 工作;bàba zài yínháng gōngzuò;Bố làm việc ở ngân hàng.|她 不 在 北京 工作;tā bú zài Běijīng gōngzuò;Cô ấy không làm việc ở Bắc Kinh.
工作|danh từ|Sở hữu với 的|Người + 的 + 工作|Danh từ: công việc.|我 很 喜欢 我 的 工作;wǒ hěn xǐhuan wǒ de gōngzuò;Tôi rất thích công việc của tôi.|他 没有 工作;tā méiyǒu gōngzuò;Anh ấy không có việc làm.
公司|danh từ|Nơi chốn đứng trước động từ|在 + 公司 + động từ|Đếm bằng 家 hoặc 个.|哥哥 在 公司 工作;gēge zài gōngsī gōngzuò;Anh trai làm việc ở công ty.|这 家 公司 很 有名;zhè jiā gōngsī hěn yǒumíng;Công ty này rất nổi tiếng.
教|động từ|Câu có hai tân ngữ|教 + người + môn học|Dạy ai cái gì, hai tân ngữ liền nhau, không cần giới từ.|王 老师 教 我们 汉语;Wáng lǎoshī jiāo wǒmen Hànyǔ;Cô Vương dạy chúng tôi tiếng Trung.|我 姐姐 教 英语;wǒ jiějie jiāo Yīngyǔ;Chị tôi dạy tiếng Anh.
苹果|danh từ|Lượng từ|Số + 个 + 苹果|Đếm bằng 个. 苹果公司 là hãng Apple.|我 吃 一 个 苹果;wǒ chī yí ge píngguǒ;Tôi ăn một quả táo.|苹果 多少 钱;píngguǒ duōshao qián;Táo bao nhiêu tiền?
北京|danh từ riêng|Câu chữ 在|在 hoặc 去 + 北京|Tên địa danh đứng thẳng sau 在, 去.|他 的 公司 在 北京;tā de gōngsī zài Běijīng;Công ty anh ấy ở Bắc Kinh.|我们 去 北京 吧;wǒmen qù Běijīng ba;Chúng ta đi Bắc Kinh đi.
上海|danh từ riêng|Câu chữ 在|在 hoặc 去 + 上海|Tên địa danh đứng thẳng sau 在, 去.|我 朋友 在 上海;wǒ péngyou zài Shànghǎi;Bạn tôi ở Thượng Hải.|你 去 上海 还是 北京;nǐ qù Shànghǎi háishi Běijīng;Bạn đi Thượng Hải hay Bắc Kinh?
附近|danh từ nơi chốn|Câu chữ 有 chỉ tồn tại|(Nơi chốn) + 附近 + 有 + vật|Đứng SAU mốc: gần trường là 学校附近.|学校 附近 有 地铁;xuéxiào fùjìn yǒu dìtiě;Gần trường có tàu điện ngầm.|我 家 在 银行 附近;wǒ jiā zài yínháng fùjìn;Nhà tôi ở gần ngân hàng.
银行|danh từ|Câu chữ 在|银行 + 在 + vị trí|行 ở đây đọc háng, không đọc xíng.|银行 在 超市 对面;yínháng zài chāoshì duìmiàn;Ngân hàng ở đối diện siêu thị.|附近 有 一 家 银行;fùjìn yǒu yì jiā yínháng;Gần đây có một ngân hàng.
超市|danh từ|Câu chữ 去|去 + 超市 + (động từ)|Đếm bằng 家 hoặc 个.|我 去 超市 买 青菜;wǒ qù chāoshì mǎi qīngcài;Tôi đi siêu thị mua rau.|那 家 超市 很 便宜;nà jiā chāoshì hěn piányi;Siêu thị kia rất rẻ.
书店|danh từ|Câu chữ 有 chỉ tồn tại|Nơi chốn + 有 + 书店|店 nghĩa là cửa hàng, ghép được nhiều từ: 饭店, 商店.|这儿 有 书店 吗;zhèr yǒu shūdiàn ma;Ở đây có hiệu sách không?|书店 在 前面;shūdiàn zài qiánmiàn;Hiệu sách ở phía trước.
饭店|danh từ|Lượng từ|Số hoặc 这, 那 + 家 + 饭店|Vừa là nhà hàng, vừa là khách sạn lớn.|这 家 饭店 的 菜 很 好吃;zhè jiā fàndiàn de cài hěn hǎochī;Món ăn của nhà hàng này rất ngon.|饭店 对面 是 银行;fàndiàn duìmiàn shì yínháng;Đối diện nhà hàng là ngân hàng.
对面|danh từ nơi chốn|Câu chữ 在|A + 在 + B + 对面|Đứng SAU mốc: đối diện ngân hàng là 银行对面.|书店 在 学校 对面;shūdiàn zài xuéxiào duìmiàn;Hiệu sách ở đối diện trường.|对面 有 一 家 超市;duìmiàn yǒu yì jiā chāoshì;Đối diện có một siêu thị.
面|hậu tố|Câu chữ 在|前, 左, 右 + 面|Ghép tạo từ chỉ phía: 前面, 后面, 左面. Riêng 面 còn là món mì.|银行 在 前面;yínháng zài qiánmiàn;Ngân hàng ở phía trước.|超市 在 书店 右面;chāoshì zài shūdiàn yòumiàn;Siêu thị ở bên phải hiệu sách.
从|giới từ|Giới từ chỉ hướng|从 + nơi chốn + động từ|Chỉ điểm xuất phát, đứng trước động từ.|从 这儿 往 前 走;cóng zhèr wǎng qián zǒu;Từ đây đi về phía trước.|他 从 北京 去 上海;tā cóng Běijīng qù Shànghǎi;Anh ấy từ Bắc Kinh đi Thượng Hải.
往|giới từ|Giới từ chỉ hướng|往 + hướng + động từ|Chỉ hướng đi. Hướng đứng trước động từ, ngược tiếng Việt.|往 右 拐;wǎng yòu guǎi;Rẽ phải.|请 往 前 走;qǐng wǎng qián zǒu;Xin đi về phía trước.
前|danh từ phương vị|Giới từ chỉ hướng|往 + 前 + động từ|Đứng riêng sau 往. Chỉ vị trí thì nói 前面.|一直 往 前 走;yìzhí wǎng qián zǒu;Đi thẳng về phía trước.|先 往 前 走 然后 往 左 拐;xiān wǎng qián zǒu ránhòu wǎng zuǒ guǎi;Trước tiên đi thẳng, sau đó rẽ trái.
走|động từ|Giới từ chỉ hướng|往 + hướng + 走|Đi bộ, đi theo hướng.|你 往 左 走;nǐ wǎng zuǒ zǒu;Bạn đi về bên trái.|从 这儿 走 很 近;cóng zhèr zǒu hěn jìn;Đi từ đây rất gần.
走|động từ|Trợ từ 了|Chủ ngữ + 走 + 了|Rời đi. Đi đến đâu thì dùng 去, không dùng 走.|他 走 了;tā zǒu le;Anh ấy đi rồi.|我们 走 吧;wǒmen zǒu ba;Chúng ta đi thôi.
拐|động từ|Giới từ chỉ hướng|往 + 左 hoặc 右 + 拐|Rẽ, quẹo khi chỉ đường.|往 左 拐 就 是 银行;wǎng zuǒ guǎi jiù shì yínháng;Rẽ trái là đến ngân hàng ngay.|师傅 请 往 右 拐;shīfu qǐng wǎng yòu guǎi;Bác tài, xin rẽ phải.
左|danh từ phương vị|Giới từ chỉ hướng|往 + 左 + động từ|Có 工 ở dưới, còn 右 có 口 ở dưới.|往 左 走 是 书店;wǎng zuǒ zǒu shì shūdiàn;Đi về bên trái là hiệu sách.|请 往 左 看;qǐng wǎng zuǒ kàn;Xin nhìn sang trái.
右|danh từ phương vị|Giới từ chỉ hướng|往 + 右 + động từ|Có 口 ở dưới: tay phải đưa cơm vào miệng.|到 超市 往 右 拐;dào chāoshì wǎng yòu guǎi;Đến siêu thị thì rẽ phải.|往 右 走 有 一 家 饭店;wǎng yòu zǒu yǒu yì jiā fàndiàn;Đi về bên phải có một nhà hàng.
然后|liên từ|Trình tự hành động|(先) A, 然后 + B|Nối hai việc theo thứ tự trước sau.|我们 吃 饭 然后 看 电影;wǒmen chī fàn ránhòu kàn diànyǐng;Chúng tôi ăn cơm, sau đó xem phim.|往 前 走 然后 往 右 拐;wǎng qián zǒu ránhòu wǎng yòu guǎi;Đi thẳng, sau đó rẽ phải.
就|phó từ|Phó từ 就|就 + 是 hoặc 在|Nhấn mạnh "chính là, ngay ở". Đứng trước động từ.|超市 就 在 前面;chāoshì jiù zài qiánmiàn;Siêu thị ở ngay phía trước.|我 就 是 王 老师;wǒ jiù shì Wáng lǎoshī;Tôi chính là thầy Vương.
几|đại từ nghi vấn|Câu hỏi với từ để hỏi|几 + lượng từ + danh từ|Hỏi số nhỏ, thường dưới 10. Phải có lượng từ, trừ 几月几号.|你 有 几 个 哥哥;nǐ yǒu jǐ ge gēge;Bạn có mấy anh trai?|你 家 有 几 口 人;nǐ jiā yǒu jǐ kǒu rén;Nhà bạn có mấy người?
几|đại từ nghi vấn|Ngày tháng và thứ|几 + 月 + 几 + 号|Hỏi ngày tháng, thứ: 几月几号, 星期几.|今天 几 月 几 号;jīntiān jǐ yuè jǐ hào;Hôm nay ngày mấy tháng mấy?|明天 星期 几;míngtiān xīngqī jǐ;Ngày mai thứ mấy?
月|danh từ|Ngày tháng và thứ|Số + 月 + số + 号|Tháng nói trước, ngày nói sau, ngược tiếng Việt.|今天 十二 月 三十 号;jīntiān shí'èr yuè sānshí hào;Hôm nay ngày 30 tháng 12.|他 五 月 去 中国;tā wǔ yuè qù Zhōngguó;Tháng năm anh ấy đi Trung Quốc.
号|danh từ|Ngày tháng và thứ|Số + 号|Ngày trong tháng khi nói. Khi viết dùng 日.|你 的 生日 是 几 号;nǐ de shēngrì shì jǐ hào;Sinh nhật bạn ngày bao nhiêu?|我 八 号 去 上海;wǒ bā hào qù Shànghǎi;Ngày mùng tám tôi đi Thượng Hải.
星期|danh từ|Ngày tháng và thứ|星期 + số 1 đến 6|Lệch 1 so với tiếng Việt: thứ hai là 星期一, thứ bảy là 星期六, chủ nhật là 星期天.|今天 星期 几;jīntiān xīngqī jǐ;Hôm nay thứ mấy?|我 星期 六 不 工作;wǒ xīngqī liù bù gōngzuò;Thứ bảy tôi không làm việc.
星期五|danh từ thời gian|Thời gian đứng trước động từ|Chủ ngữ + 星期五 + động từ|Là thứ SÁU. Đứng trước động từ.|我 星期五 有 空儿;wǒ xīngqīwǔ yǒu kòngr;Thứ sáu tôi rảnh.|明天 是 星期五;míngtiān shì xīngqīwǔ;Ngày mai là thứ sáu.
生日|danh từ|Sở hữu với 的|Người + 的 + 生日|Hỏi: 你的生日是几月几号.|今天 是 我 的 生日;jīntiān shì wǒ de shēngrì;Hôm nay là sinh nhật tôi.|祝 你 生日 快乐;zhù nǐ shēngrì kuàilè;Chúc bạn sinh nhật vui vẻ.
快乐|tính từ|Câu vị ngữ tính từ|Dịp lễ + 快乐|Dùng trong lời chúc. Vui nhất thời thì hay nói 高兴.|妈妈 生日 快乐;māma shēngrì kuàilè;Chúc mừng sinh nhật mẹ.|我 在 这儿 很 快乐;wǒ zài zhèr hěn kuàilè;Tôi rất vui khi ở đây.
晚上|danh từ thời gian|Thời gian đứng trước động từ|(今天) + 晚上 + động từ|Thời điểm lớn đứng trước nhỏ: 今天晚上.|你 晚上 做 什么;nǐ wǎnshang zuò shénme;Buổi tối bạn làm gì?|我 明天 晚上 没有 空儿;wǒ míngtiān wǎnshang méiyǒu kòngr;Tối mai tôi không rảnh.
晚饭|danh từ|Câu động từ có tân ngữ|吃 hoặc 做 + 晚饭|Bữa tối. Bữa sáng 早饭, bữa trưa 午饭.|我 请 你 吃 晚饭;wǒ qǐng nǐ chī wǎnfàn;Tôi mời bạn ăn tối.|爸爸 在 家 吃 晚饭;bàba zài jiā chī wǎnfàn;Bố ăn tối ở nhà.
空儿|danh từ|Câu chữ 有|有 hoặc 没有 + 空儿|空 ở đây đọc kòng (thanh 4), không phải kōng.|你 明天 有 空儿 吗;nǐ míngtiān yǒu kòngr ma;Ngày mai bạn rảnh không?|我 今天 没有 空儿;wǒ jīntiān méiyǒu kòngr;Hôm nay tôi không rảnh.
有空儿|cụm động từ|Thời gian đứng trước động từ|Chủ ngữ + thời gian + 有空儿|Rảnh rỗi. Phủ định: 没有空儿 hoặc 没空儿.|他 晚上 有空儿;tā wǎnshang yǒu kòngr;Buổi tối anh ấy rảnh.|你 星期五 有空儿 吗;nǐ xīngqīwǔ yǒu kòngr ma;Thứ sáu bạn rảnh không?
事|danh từ|Câu chữ 有|有 + 事|有事 là bận, có việc. 没事 là không sao, rảnh.|我 晚上 有 事;wǒ wǎnshang yǒu shì;Buổi tối tôi có việc.|你 有 什么 事;nǐ yǒu shénme shì;Bạn có việc gì?
想|động từ năng nguyện|Động từ năng nguyện|Chủ ngữ + 想 + động từ|Muốn làm gì, nhẹ hơn 要. Phủ định: 不想.|我 想 看 电影;wǒ xiǎng kàn diànyǐng;Tôi muốn xem phim.|他 不 想 吃 晚饭;tā bù xiǎng chī wǎnfàn;Anh ấy không muốn ăn tối.
想|động từ|Câu động từ có tân ngữ|想 + người hoặc nơi|Nhớ nhung.|我 很 想 妈妈;wǒ hěn xiǎng māma;Tôi rất nhớ mẹ.|你 想 家 吗;nǐ xiǎng jiā ma;Bạn có nhớ nhà không?
请|động từ|Câu kiêm ngữ với 请|请 + người + động từ|Mời, đãi ai làm gì.|他 请 我 看 电影;tā qǐng wǒ kàn diànyǐng;Anh ấy mời tôi xem phim.|我 请 你 喝 咖啡;wǒ qǐng nǐ hē kāfēi;Tôi mời bạn uống cà phê.
请|động từ|Lời nói lịch sự|请 + động từ|Đứng đầu câu yêu cầu: "xin, mời".|请 坐;qǐng zuò;Mời ngồi.|请 喝 茶;qǐng hē chá;Mời uống trà.
电影|danh từ|Câu động từ có tân ngữ|看 + 电影|Đếm bằng 个 hoặc 部.|你 喜欢 看 电影 吗;nǐ xǐhuan kàn diànyǐng ma;Bạn thích xem phim không?|这 个 电影 怎么样;zhè ge diànyǐng zěnmeyàng;Phim này thế nào?
太|phó từ|Mức độ với 太|太 + tính từ + 了|Quá mức, khen hoặc chê. Phủ định 不太 là "không... lắm", không có 了.|太 好 了;tài hǎo le;Tốt quá.|这 个 太 贵 了;zhè ge tài guì le;Cái này đắt quá.
为什么|đại từ nghi vấn|Câu hỏi với từ để hỏi|Chủ ngữ + 为什么 + động từ|Hỏi nguyên nhân, đứng trước động từ hoặc đầu câu.|你 为什么 学习 汉语;nǐ wèi shénme xuéxí Hànyǔ;Tại sao bạn học tiếng Trung?|他 为什么 不 去;tā wèi shénme bú qù;Tại sao anh ấy không đi?
那|đại từ chỉ định|Lượng từ|那 + lượng từ + danh từ|Chỉ người, vật ở xa.|那 个 人 是 我 哥哥;nà ge rén shì wǒ gēge;Người kia là anh trai tôi.|那 是 什么;nà shì shénme;Kia là cái gì?
那|liên từ|Nối ý|那 + câu|Đầu câu, nghĩa là "vậy thì".|那 我们 走 吧;nà wǒmen zǒu ba;Vậy chúng ta đi thôi.|那 明天 见;nà míngtiān jiàn;Vậy mai gặp nhé.
真|phó từ|Phó từ 真|真 + tính từ|Câu cảm thán: "thật là...". Không đứng trước danh từ như 很.|你 妹妹 真 可爱;nǐ mèimei zhēn kě'ài;Em gái bạn thật đáng yêu.|这 个 菜 真 好吃;zhè ge cài zhēn hǎochī;Món này ngon thật.
漂亮|tính từ|Câu vị ngữ tính từ|Chủ ngữ + 很 + 漂亮|Khen phụ nữ, đồ vật, nơi chốn. Khen nam thì dùng 帅.|你 姐姐 很 漂亮;nǐ jiějie hěn piàoliang;Chị gái bạn rất đẹp.|你们 学校 真 漂亮;nǐmen xuéxiào zhēn piàoliang;Trường các bạn đẹp thật.
见|động từ|Thời gian đứng trước động từ|Thời gian + 见|Hẹn gặp: 明天见, 星期五见.|星期五 见;xīngqīwǔ jiàn;Thứ sáu gặp nhé.|我们 晚上 见;wǒmen wǎnshang jiàn;Tối chúng ta gặp nhau.
喜欢|động từ|Câu động từ có tân ngữ|喜欢 + danh từ hoặc động từ|Thích gì hoặc thích làm gì. Nhấn mạnh: 很喜欢.|我 喜欢 中国 菜;wǒ xǐhuan Zhōngguó cài;Tôi thích món ăn Trung Quốc.|她 不 喜欢 喝 咖啡;tā bù xǐhuan hē kāfēi;Cô ấy không thích uống cà phê.
菜|danh từ|Danh từ làm định ngữ|Tên nước, vùng + 菜|Món ăn: 中国菜, 越南菜. Cũng có nghĩa là rau.|你 喜欢 吃 越南 菜 吗;nǐ xǐhuan chī Yuènán cài ma;Bạn thích ăn món Việt Nam không?|这 个 菜 多少 钱;zhè ge cài duōshao qián;Món này bao nhiêu tiền?
好吃|tính từ|Câu vị ngữ tính từ|Món ăn + 很 + 好吃|好 + động từ tạo tính từ: 好吃, 好喝, 好看.|妈妈 做 的 菜 很 好吃;māma zuò de cài hěn hǎochī;Món mẹ nấu rất ngon.|牛肉 面 好吃 不 好吃;niúròu miàn hǎochī bu hǎochī;Mì bò có ngon không?
便宜|tính từ|Câu vị ngữ tính từ|Chủ ngữ + 很 + 便宜|Trái nghĩa 贵. 便 ở đây đọc pián.|公交车 很 便宜;gōngjiāochē hěn piányi;Xe buýt rất rẻ.|这儿 的 苹果 不 便宜;zhèr de píngguǒ bù piányi;Táo ở đây không rẻ.
又|phó từ|Cấu trúc 又 A 又 B|又 + tính từ 1 + 又 + tính từ 2|"Vừa... vừa...". Hai tính từ cùng khen hoặc cùng chê.|这 个 菜 又 便宜 又 好吃;zhè ge cài yòu piányi yòu hǎochī;Món này vừa rẻ vừa ngon.|地铁 又 快 又 便宜;dìtiě yòu kuài yòu piányi;Tàu điện ngầm vừa nhanh vừa rẻ.
非常|phó từ|Câu vị ngữ tính từ|非常 + tính từ hoặc động từ tâm lý|Mức độ cao hơn 很.|这 家 饭店 非常 有名;zhè jiā fàndiàn fēicháng yǒumíng;Nhà hàng này vô cùng nổi tiếng.|我 非常 喜欢 狗;wǒ fēicháng xǐhuan gǒu;Tôi vô cùng thích chó.
有名|tính từ|Câu vị ngữ tính từ|Chủ ngữ + 很 + 有名|Phủ định là 没有名 hoặc 不有名, hay gặp 不太有名.|他 是 很 有名 的 医生;tā shì hěn yǒumíng de yīshēng;Anh ấy là bác sĩ rất nổi tiếng.|这 个 电影 很 有名;zhè ge diànyǐng hěn yǒumíng;Phim này rất nổi tiếng.
都|phó từ|Phó từ 都|Chủ ngữ số nhiều + 都 + động từ|Gom những người, vật đứng TRƯỚC nó. Đi cùng 也 thì nói 也都.|我们 都 喜欢 喝 茶;wǒmen dōu xǐhuan hē chá;Chúng tôi đều thích uống trà.|他们 都 不 在 家;tāmen dōu bú zài jiā;Họ đều không có nhà.
吧|trợ từ|Trợ từ 吧|Câu + 吧|Rủ rê, đề nghị nhẹ nhàng.|我们 坐 地铁 去 吧;wǒmen zuò dìtiě qù ba;Chúng ta đi tàu điện ngầm đi.|你 吃 一点儿 吧;nǐ chī yìdiǎnr ba;Bạn ăn một chút đi.
吧|trợ từ|Trợ từ 吧|Câu đoán + 吧|Đoán khá chắc, chờ xác nhận: "chắc là... nhỉ?".|你 是 越南 人 吧;nǐ shì Yuènán rén ba;Bạn là người Việt Nam nhỉ?|他 是 你 哥哥 吧;tā shì nǐ gēge ba;Anh ấy là anh trai bạn nhỉ?
怎么|đại từ nghi vấn|Câu hỏi với từ để hỏi|怎么 + động từ|Hỏi cách thức, phương tiện.|我们 怎么 去;wǒmen zěnme qù;Chúng ta đi bằng gì?|这 个 字 怎么 写;zhè ge zì zěnme xiě;Chữ này viết thế nào?
怎么样|đại từ nghi vấn|Câu hỏi với từ để hỏi|Chủ ngữ + 怎么样|Hỏi nhận xét hoặc hỏi ý kiến, đứng cuối câu.|那 家 饭店 怎么样;nà jiā fàndiàn zěnmeyàng;Nhà hàng kia thế nào?|我们 看 电影 怎么样;wǒmen kàn diànyǐng zěnmeyàng;Chúng ta xem phim nhé, thế nào?
坐|động từ|Hai động từ liên tiếp|坐 + phương tiện + 去 + (nơi chốn)|Phương tiện đứng trước 去: "ngồi xe gì đi đâu".|我 坐 公交车 去 学校;wǒ zuò gōngjiāochē qù xuéxiào;Tôi đi xe buýt đến trường.|他 坐 出租车 去 公司;tā zuò chūzūchē qù gōngsī;Anh ấy đi taxi đến công ty.
地铁|danh từ|Hai động từ liên tiếp|坐 + 地铁 + 去 + nơi chốn|Đi với động từ 坐.|你 坐 地铁 还是 坐 公交车;nǐ zuò dìtiě háishi zuò gōngjiāochē;Bạn đi tàu điện ngầm hay xe buýt?|附近 没有 地铁;fùjìn méiyǒu dìtiě;Gần đây không có tàu điện ngầm.
公交车|danh từ|Hai động từ liên tiếp|坐 + 公交车 + 去 + nơi chốn|Đi với động từ 坐.|我们 坐 公交车 去 吧;wǒmen zuò gōngjiāochē qù ba;Chúng ta đi xe buýt đi.|公交车 来 了;gōngjiāochē lái le;Xe buýt đến rồi.
出租车|danh từ|Hai động từ liên tiếp|坐 + 出租车 + 去 + nơi chốn|Bắt taxi còn nói là 打车.|坐 出租车 很 贵;zuò chūzūchē hěn guì;Đi taxi rất đắt.|他 爸爸 是 出租车 师傅;tā bàba shì chūzūchē shīfu;Bố anh ấy là tài xế taxi.
走路|động từ|Hai động từ liên tiếp|走路 + 去 + nơi chốn|Đi bộ. Từ ly hợp: 走 + 路.|我 走路 去 学校;wǒ zǒulù qù xuéxiào;Tôi đi bộ đến trường.|走路 去 很 近;zǒulù qù hěn jìn;Đi bộ đến rất gần.
电影院|danh từ|Câu chữ 去|去 + 电影院 + 看电影|院 chỉ nơi công cộng: 医院 (bệnh viện).|我们 去 电影院 看 电影;wǒmen qù diànyǐngyuàn kàn diànyǐng;Chúng tôi đến rạp xem phim.|电影院 就 在 对面;diànyǐngyuàn jiù zài duìmiàn;Rạp chiếu phim ở ngay đối diện.
那儿|đại từ chỉ nơi chốn|Câu chữ 在|在 + 那儿|Chỗ kia. Còn nói là 那里. Khác 哪儿 (đâu).|他 在 那儿;tā zài nàr;Anh ấy ở đằng kia.|那儿 的 菜 很 便宜;nàr de cài hěn piányi;Đồ ăn ở đó rất rẻ.
韩国|danh từ riêng|Danh từ làm định ngữ|韩国 + danh từ|Đứng trước danh từ, không cần 的.|我 喜欢 看 韩国 电影;wǒ xǐhuan kàn Hánguó diànyǐng;Tôi thích xem phim Hàn Quốc.|她 是 韩国 留学生;tā shì Hánguó liúxuéshēng;Cô ấy là du học sinh Hàn Quốc.
照片|danh từ|Sở hữu với 的|Người + 的 + 照片|Đếm bằng 张 (tấm).|这 是 我 家人 的 照片;zhè shì wǒ jiārén de zhàopiàn;Đây là ảnh của người nhà tôi.|你 有 他 的 照片 吗;nǐ yǒu tā de zhàopiàn ma;Bạn có ảnh của anh ấy không?
家人|danh từ|Sở hữu với 的|Đại từ + 家人|Người trong gia đình.|我 家人 都 在 越南;wǒ jiārén dōu zài Yuènán;Người nhà tôi đều ở Việt Nam.|他 很 想 家人;tā hěn xiǎng jiārén;Anh ấy rất nhớ người nhà.
口|lượng từ|Lượng từ|Số + 口 + 人|Chỉ đếm số người trong gia đình. Đếm người nơi khác dùng 个.|他 家 有 五 口 人;tā jiā yǒu wǔ kǒu rén;Nhà anh ấy có năm người.|你们 家 有 几 口 人;nǐmen jiā yǒu jǐ kǒu rén;Nhà các bạn có mấy người?
哥哥|danh từ|Lượng từ|Số + 个 + 哥哥|Quan hệ gia đình thường bỏ 的: 我哥哥.|我 哥哥 在 上海 工作;wǒ gēge zài Shànghǎi gōngzuò;Anh trai tôi làm việc ở Thượng Hải.|她 没有 哥哥;tā méiyǒu gēge;Cô ấy không có anh trai.
姐姐|danh từ|Lượng từ|Số + 个 + 姐姐|Quan hệ gia đình thường bỏ 的: 我姐姐.|他 姐姐 是 老师;tā jiějie shì lǎoshī;Chị gái anh ấy là giáo viên.|我 有 一 个 姐姐;wǒ yǒu yí ge jiějie;Tôi có một chị gái.
弟弟|danh từ|Lượng từ|Số + 个 + 弟弟|Quan hệ gia đình thường bỏ 的: 我弟弟.|你 弟弟 多大;nǐ dìdi duō dà;Em trai bạn bao nhiêu tuổi?|我 有 两 个 弟弟;wǒ yǒu liǎng ge dìdi;Tôi có hai em trai.
妹妹|danh từ|Lượng từ|Số + 个 + 妹妹|Quan hệ gia đình thường bỏ 的: 我妹妹.|我 妹妹 是 大学生;wǒ mèimei shì dàxuéshēng;Em gái tôi là sinh viên.|他 有 妹妹 吗;tā yǒu mèimei ma;Anh ấy có em gái không?
他们|đại từ|Đại từ nhân xưng|他们 + (都) + động từ|Nhóm có cả nam và nữ cũng dùng 他们.|他们 都 是 我 的 朋友;tāmen dōu shì wǒ de péngyou;Họ đều là bạn của tôi.|他们 在 哪儿;tāmen zài nǎr;Họ ở đâu?
和|liên từ|Nối hai danh từ|Danh từ + 和 + danh từ|Chỉ nối danh từ, đại từ. KHÔNG dùng để nối hai câu.|我 和 他 都 是 学生;wǒ hé tā dōu shì xuésheng;Tôi và anh ấy đều là học sinh.|我 要 咖啡 和 茶;wǒ yào kāfēi hé chá;Tôi muốn cà phê và trà.
谁|đại từ nghi vấn|Câu hỏi với từ để hỏi|谁 + động từ, hoặc động từ + 谁|Hỏi người, đặt đúng chỗ câu trả lời. Của ai: 谁的.|他 是 谁;tā shì shéi;Anh ấy là ai?|谁 教 你们 汉语;shéi jiāo nǐmen Hànyǔ;Ai dạy các bạn tiếng Trung?
多大|cụm từ nghi vấn|Câu vị ngữ danh từ|Người + (今年) + 多大|Hỏi tuổi người lớn. Trẻ nhỏ hỏi 几岁, người già hỏi 多大年纪.|你 今年 多大;nǐ jīnnián duō dà;Bạn năm nay bao nhiêu tuổi?|你 哥哥 多大;nǐ gēge duō dà;Anh trai bạn bao nhiêu tuổi?
今年|danh từ thời gian|Câu vị ngữ danh từ|Người + 今年 + số + 岁|Nói tuổi không cần 是.|我 今年 二十五 岁;wǒ jīnnián èrshíwǔ suì;Tôi năm nay hai mươi lăm tuổi.|他 今年 去 中国 学习;tā jīnnián qù Zhōngguó xuéxí;Năm nay anh ấy đi Trung Quốc học.
岁|lượng từ|Câu vị ngữ danh từ|Người + số + 岁|Con số làm vị ngữ trực tiếp, không thêm 是. Phủ định thì phải dùng 不是.|我 弟弟 十 岁;wǒ dìdi shí suì;Em trai tôi mười tuổi.|她 今年 几 岁;tā jīnnián jǐ suì;Bé năm nay mấy tuổi?
医生|danh từ|Câu chữ 是|Chủ ngữ + 是 + 医生|Bác sĩ. Khẩu ngữ còn gọi 大夫.|我 妈妈 是 医生;wǒ māma shì yīshēng;Mẹ tôi là bác sĩ.|他 不 是 医生;tā bú shì yīshēng;Anh ấy không phải bác sĩ.
律师|danh từ|Câu chữ 是|Chủ ngữ + 是 + 律师|Luật sư. 师 chỉ người có chuyên môn: 老师, 律师.|你 姐姐 是 律师 吗;nǐ jiějie shì lǜshī ma;Chị gái bạn là luật sư à?|他 想 做 律师;tā xiǎng zuò lǜshī;Anh ấy muốn làm luật sư.
狗|danh từ|Lượng từ|Số + 只 + 狗|Đếm bằng 只 hoặc 条.|我 家 有 一 只 狗;wǒ jiā yǒu yì zhī gǒu;Nhà tôi có một con chó.|这 只 狗 很 可爱;zhè zhī gǒu hěn kě'ài;Con chó này rất đáng yêu.
只|lượng từ|Lượng từ|Số + 只 + con vật|Đếm chó, mèo, chim. Đọc zhǐ thì nghĩa là "chỉ".|他 有 两 只 狗;tā yǒu liǎng zhī gǒu;Anh ấy có hai con chó.|那 只 狗 是 谁 的;nà zhī gǒu shì shéi de;Con chó kia của ai?
可爱|tính từ|Câu vị ngữ tính từ|Chủ ngữ + 很 + 可爱|Khen trẻ em, con vật, đồ vật dễ thương.|你 的 狗 真 可爱;nǐ de gǒu zhēn kě'ài;Con chó của bạn thật đáng yêu.|他 弟弟 很 可爱;tā dìdi hěn kě'ài;Em trai anh ấy rất đáng yêu.
`;
