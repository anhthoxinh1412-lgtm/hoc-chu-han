// Cách dùng NGOÀI SÁCH cho từ của quyển 1 (tự soạn, tầm HSK 1 đến 3). Cùng định dạng với uses.js.
// từ | từ loại | điểm ngữ pháp | cấu trúc | cách dùng | câu;pinyin;nghĩa | ...
{
let M = `
你|đại từ|Câu có hai tân ngữ|给 hoặc 告诉 + 你 + điều gì|Đứng ngay sau động từ cho, bảo, hỏi.|我 告诉 你 一 件 事;wǒ gàosu nǐ yí jiàn shì;Tôi nói cho bạn một chuyện.|这 个 给 你;zhè ge gěi nǐ;Cái này cho bạn.
好|phó từ|Mức độ với 好|好 + tính từ|Khẩu ngữ, nghĩa là "thật là, rất", có cảm xúc.|今天 好 热;jīntiān hǎo rè;Hôm nay nóng thật.|这儿 好 漂亮;zhèr hǎo piàoliang;Chỗ này đẹp quá.
好|tính từ|Bổ ngữ kết quả|Động từ + 好 + 了|Làm xong và đạt yêu cầu.|饭 做 好 了;fàn zuò hǎo le;Cơm nấu xong rồi.|你 准备 好 了 吗;nǐ zhǔnbèi hǎo le ma;Bạn chuẩn bị xong chưa?
好|tính từ|Tính từ 好 + động từ|好 + động từ|Ghép thành tính từ: dễ hoặc thú vị khi làm. 好写 dễ viết, 好听 hay.|这 个 字 不 好 写;zhè ge zì bù hǎo xiě;Chữ này khó viết.|这 首 歌 很 好 听;zhè shǒu gē hěn hǎo tīng;Bài hát này rất hay.
您|đại từ|Lời nói lịch sự|您 + 几 位|Nhân viên nhà hàng hỏi số khách. 位 là lượng từ lịch sự.|您 几 位;nín jǐ wèi;Quý khách đi mấy người ạ?|您 慢走;nín màn zǒu;Quý khách đi thong thả.
老师|danh từ|Đại từ nhân xưng|老师 (gọi trực tiếp)|Gọi thẳng 老师 thay cho 你. Trong nghề nghiệp, người ta cũng gọi đồng nghiệp lớn tuổi là 老师.|老师 我 有 一 个 问题;lǎoshī wǒ yǒu yí ge wèntí;Thưa cô, em có một câu hỏi.|老师 您 今天 来 吗;lǎoshī nín jīntiān lái ma;Hôm nay cô có đến không ạ?
你们|đại từ|Đại từ nhân xưng|你们 + số + 个|Đi kèm số người: "hai bạn, ba bạn".|你们 两 个 去 哪儿;nǐmen liǎng ge qù nǎr;Hai bạn đi đâu?|你们 几 个 人;nǐmen jǐ ge rén;Các bạn có mấy người?
一|số từ|Động tác ngắn|Động từ + 一 + động từ|Làm thử một chút, giọng nhẹ. 一 đọc nhẹ.|你 看 一 看;nǐ kàn yi kàn;Bạn xem thử đi.|我 想 一 想;wǒ xiǎng yi xiǎng;Để tôi nghĩ một chút.
一|phó từ|Cấu trúc 一 A 就 B|一 + động từ 1 + 就 + động từ 2|"Hễ... là...", "vừa... đã...".|我 一 到 家 就 吃 饭;wǒ yí dào jiā jiù chī fàn;Tôi vừa về đến nhà là ăn cơm.|他 一 喝 酒 就 脸 红;tā yì hē jiǔ jiù liǎn hóng;Anh ấy cứ uống rượu là đỏ mặt.
二|số từ|Số thứ tự|第 + 二|Thứ hai. Tầng hai là 二楼, chị hai là 二姐.|这 是 第 二 课;zhè shì dì èr kè;Đây là bài thứ hai.|我 住 在 二 楼;wǒ zhù zài èr lóu;Tôi ở tầng hai.
三|số từ|Giờ giấc|三 + 点|Nói giờ: 三点, 三点半.|我们 三 点 见;wǒmen sān diǎn jiàn;Ba giờ chúng ta gặp.|现在 三 点 半;xiànzài sān diǎn bàn;Bây giờ ba rưỡi.
四|số từ|Giờ giấc|四 + 点 + số + 分|Phút dưới 10 đọc thêm 零.|现在 四 点 零 五 分;xiànzài sì diǎn líng wǔ fēn;Bây giờ bốn giờ năm phút.|我 四 点 下 课;wǒ sì diǎn xià kè;Bốn giờ tôi tan học.
五|số từ|Khoảng thời gian|五 + 分钟, 天, 年|Độ dài thời gian đứng SAU động từ.|我 等 了 五 分钟;wǒ děng le wǔ fēnzhōng;Tôi đã đợi năm phút.|他 学 了 五 年;tā xué le wǔ nián;Anh ấy học năm năm rồi.
六|số từ|Giờ giấc|早上 hoặc 晚上 + 六 + 点|Buổi đứng trước giờ.|我 早上 六 点 起床;wǒ zǎoshang liù diǎn qǐchuáng;Tôi dậy lúc sáu giờ sáng.|晚上 六 点 吃 饭;wǎnshang liù diǎn chī fàn;Sáu giờ tối ăn cơm.
七|số từ|Ước lượng số|七八 + lượng từ|Hai số liền nhau để nói ước chừng.|来 了 七 八 个 人;lái le qī bā ge rén;Có bảy tám người đến.|他 七 八 岁;tā qī bā suì;Cậu bé bảy tám tuổi.
八|số từ|Giảm giá|打 + 八 + 折|打八折 là giảm 20%, tức trả 80%, không phải giảm 80%.|今天 打 八 折;jīntiān dǎ bā zhé;Hôm nay giảm 20%.|能 打 八 折 吗;néng dǎ bā zhé ma;Giảm 20% được không?
九|số từ|Phân số và số lẻ|九 + 点 + số|Số thập phân đọc 点.|三 点 九 元;sān diǎn jiǔ yuán;Ba phẩy chín tệ.|现在 九 点;xiànzài jiǔ diǎn;Bây giờ chín giờ.
十|số từ|Ước lượng số|十 + 几 hoặc 多 + lượng từ|"Mười mấy".|他 十 几 岁;tā shí jǐ suì;Cậu ấy mười mấy tuổi.|我们 有 十 多 个 学生;wǒmen yǒu shí duō ge xuésheng;Chúng tôi có hơn mười học sinh.
叫|động từ|Câu sai khiến|叫 + người + động từ|Bảo ai làm gì.|妈妈 叫 我 回 家;māma jiào wǒ huí jiā;Mẹ bảo tôi về nhà.|老师 叫 你 写 字;lǎoshī jiào nǐ xiě zì;Cô bảo bạn viết chữ.
叫|động từ|Câu động từ có tân ngữ|叫 + xe hoặc đồ ăn|Gọi xe, gọi đồ ăn, gọi người.|我 叫 了 一 辆 车;wǒ jiào le yí liàng chē;Tôi đã gọi một chiếc xe.|有 人 叫 你;yǒu rén jiào nǐ;Có người gọi bạn.
什么|đại từ|Đại từ phiếm chỉ|什么 + 都 + động từ|Không phải câu hỏi: "cái gì cũng".|他 什么 都 吃;tā shénme dōu chī;Cái gì anh ấy cũng ăn.|我 什么 都 不 知道;wǒ shénme dōu bù zhīdào;Tôi không biết gì cả.
什么|đại từ|Câu hỏi với từ để hỏi|什么 + 时候|Hỏi thời gian: "khi nào", đứng trước động từ.|你 什么 时候 去;nǐ shénme shíhou qù;Khi nào bạn đi?|我们 什么 时候 吃 饭;wǒmen shénme shíhou chī fàn;Khi nào chúng ta ăn cơm?
名字|danh từ|Câu có hai tân ngữ|给 + người + 起 + 名字|Đặt tên cho ai. Tên của phim, sách cũng dùng 名字.|老师 给 我 起 了 中文 名字;lǎoshī gěi wǒ qǐ le Zhōngwén míngzi;Cô giáo đặt tên tiếng Trung cho tôi.|这 本 书 叫 什么 名字;zhè běn shū jiào shénme míngzi;Quyển sách này tên là gì?
我|đại từ|Đại từ nhân xưng|我 + 自己|Tự mình.|我 自己 去;wǒ zìjǐ qù;Tôi tự đi.|我 自己 做 饭;wǒ zìjǐ zuò fàn;Tôi tự nấu cơm.
呢|trợ từ|Hành động đang diễn ra|(在) + động từ + 呢|Cuối câu, nhấn mạnh việc đang diễn ra.|他 看 电视 呢;tā kàn diànshì ne;Anh ấy đang xem tivi mà.|我 在 吃 饭 呢;wǒ zài chī fàn ne;Tôi đang ăn cơm đây.
呢|trợ từ|Câu hỏi rút gọn với 呢|Vật hoặc người + 呢|Không có câu trước thì nghĩa là "đâu rồi?".|我 的 手机 呢;wǒ de shǒujī ne;Điện thoại của tôi đâu rồi?|你 妈妈 呢;nǐ māma ne;Mẹ bạn đâu?
是|động từ|Nhấn mạnh với 是...的|是 + thời gian, nơi, cách + động từ + 的|Nhấn mạnh việc ĐÃ xảy ra lúc nào, ở đâu, bằng cách nào.|我 是 昨天 来 的;wǒ shì zuótiān lái de;Tôi đến từ hôm qua.|他 是 坐 飞机 来 的;tā shì zuò fēijī lái de;Anh ấy đến bằng máy bay.
哪|đại từ|Đại từ phiếm chỉ|哪 + lượng từ + 都|"Cái nào cũng".|哪 个 都 行;nǎ ge dōu xíng;Cái nào cũng được.|我 哪 天 都 有 空儿;wǒ nǎ tiān dōu yǒu kòngr;Hôm nào tôi cũng rảnh.
国|danh từ|Danh từ làm định ngữ|国 + danh từ (từ ghép)|出国 ra nước ngoài, 回国 về nước, 国家 đất nước.|他 明年 回 国;tā míngnián huí guó;Sang năm anh ấy về nước.|我 没 出 过 国;wǒ méi chū guo guó;Tôi chưa từng ra nước ngoài.
人|danh từ|Đại từ phiếm chỉ|有 + 人 + động từ|有人 là "có ai đó", 没人 là "không ai", 别人 là "người khác".|有 人 吗;yǒu rén ma;Có ai không?|没 人 知道;méi rén zhīdào;Không ai biết.
他|đại từ|Đại từ nhân xưng|他 + 自己|Tự anh ấy. 其他 là "khác".|他 自己 做 的;tā zìjǐ zuò de;Anh ấy tự làm đấy.|让 他 说;ràng tā shuō;Để anh ấy nói.
中国|danh từ riêng|Kinh nghiệm với 过|去 + 过 + 中国|过 sau động từ: đã từng. Phủ định dùng 没.|你 去 过 中国 吗;nǐ qù guo Zhōngguó ma;Bạn từng đi Trung Quốc chưa?|我 没 去 过 中国;wǒ méi qù guo Zhōngguó;Tôi chưa từng đi Trung Quốc.
请问|động từ|Lời nói lịch sự|请问 + 一下|Thêm 一下 cho nhẹ nhàng.|请问 一下 地铁站 怎么 走;qǐngwèn yíxià dìtiězhàn zěnme zǒu;Cho hỏi chút, đến ga tàu điện đi thế nào?|请问 有 人 吗;qǐngwèn yǒu rén ma;Xin hỏi có ai không ạ?
问|động từ|Câu có hai tân ngữ|问 + người + 问题|Hỏi ai câu gì, không cần giới từ. 问题 là câu hỏi, vấn đề.|我 问 你 一 个 问题;wǒ wèn nǐ yí ge wèntí;Tôi hỏi bạn một câu.|他 问 我 去 不 去;tā wèn wǒ qù bu qù;Anh ấy hỏi tôi có đi không.
贵姓|danh từ|Hỏi và nói tên|免贵 + 姓 + họ|Câu đáp khiêm tốn khi được hỏi 贵姓.|免贵 姓 王;miǎnguì xìng Wáng;Dạ, tôi họ Vương.
贵|tính từ|So sánh với 比|A + 比 + B + 贵|So sánh hơn. Không thêm 很 trước tính từ.|这 个 比 那 个 贵;zhè ge bǐ nà ge guì;Cái này đắt hơn cái kia.|出租车 比 地铁 贵 很 多;chūzūchē bǐ dìtiě guì hěn duō;Taxi đắt hơn tàu điện ngầm nhiều.
姓|danh từ|Danh từ chỉ người|Số hoặc 这 + 个 + 姓|Danh từ: họ.|这 个 姓 很 少;zhè ge xìng hěn shǎo;Họ này rất hiếm.|王 是 大 姓;Wáng shì dà xìng;Vương là họ phổ biến.
这|đại từ chỉ định|Nói thêm về thời gian|这 + 几 天, 个 星期, 次|"Mấy hôm nay, tuần này, lần này".|这 几 天 我 很 忙;zhè jǐ tiān wǒ hěn máng;Mấy hôm nay tôi rất bận.|这 次 我 请 你;zhè cì wǒ qǐng nǐ;Lần này tôi mời bạn.
这|đại từ chỉ định|Phó từ 就|这 + 就 + động từ|"Ngay bây giờ đây".|我 这 就 去;wǒ zhè jiù qù;Tôi đi ngay đây.
的|trợ từ|Cụm động từ làm định ngữ|Động từ + 的 + danh từ|Cả cụm động từ bổ nghĩa cho danh từ phía sau: ngược trật tự tiếng Việt.|这 是 我 买 的 书;zhè shì wǒ mǎi de shū;Đây là sách tôi mua.|喝 茶 的 人 是 我 爸爸;hē chá de rén shì wǒ bàba;Người uống trà là bố tôi.
的|trợ từ|Cụm danh từ hóa với 的|Tính từ hoặc động từ + 的|Thay cho danh từ: "cái đỏ", "đồ ăn".|我 要 大 的;wǒ yào dà de;Tôi muốn cái to.|有 吃 的 吗;yǒu chī de ma;Có gì ăn không?
名片|danh từ|Câu có hai tân ngữ|给 + người + 名片|Lượng từ 张. Đưa bằng hai tay.|我 给 您 一 张 名片;wǒ gěi nín yì zhāng míngpiàn;Tôi gửi ông một tấm danh thiếp.|名片 上 有 他 的 地址;míngpiàn shàng yǒu tā de dìzhǐ;Trên danh thiếp có địa chỉ của anh ấy.
对不起|động từ|Câu động từ có tân ngữ|对不起 + người|Có lỗi với ai.|我 对不起 你;wǒ duìbuqǐ nǐ;Tôi có lỗi với bạn.|对不起 我 来 晚 了;duìbuqǐ wǒ lái wǎn le;Xin lỗi, tôi đến muộn.
没有|phó từ|Phủ định quá khứ với 没|没有 + động từ|Chưa làm, đã không làm. Không dùng 了 cùng câu.|我 没有 吃 饭;wǒ méiyǒu chī fàn;Tôi chưa ăn cơm.|他 昨天 没有 来;tā zuótiān méiyǒu lái;Hôm qua anh ấy không đến.
没有|động từ|So sánh với 没有|A + 没有 + B + tính từ|"A không bằng B".|我 没有 他 高;wǒ méiyǒu tā gāo;Tôi không cao bằng anh ấy.|地铁 没有 出租车 贵;dìtiě méiyǒu chūzūchē guì;Tàu điện ngầm không đắt bằng taxi.
有|động từ|Ước lượng số|有 + số lượng + tính từ|Nói độ cao, độ xa, độ lớn đạt tới mức nào.|他 有 一 米 八;tā yǒu yì mǐ bā;Anh ấy cao một mét tám.|你 有 多 高;nǐ yǒu duō gāo;Bạn cao bao nhiêu?
有|động từ|Đại từ phiếm chỉ|有的 + danh từ + ..., 有的...|"Có người..., có người...".|有的 人 喝 茶 有的 人 喝 咖啡;yǒude rén hē chá yǒude rén hē kāfēi;Có người uống trà, có người uống cà phê.
没关系|cụm từ|Quan hệ với 跟|A + 跟 + B + 没关系|Không liên quan.|这 件 事 跟 你 没关系;zhè jiàn shì gēn nǐ méi guānxi;Việc này không liên quan đến bạn.|没关系 慢慢 来;méi guānxi mànmàn lái;Không sao, cứ từ từ.
很|phó từ|Bổ ngữ trạng thái với 得|Động từ + 得 + 很 + tính từ|Nhận xét làm việc gì thế nào.|他 说 得 很 好;tā shuō de hěn hǎo;Anh ấy nói rất tốt.|她 写 得 很 漂亮;tā xiě de hěn piàoliang;Cô ấy viết rất đẹp.
很|phó từ|Phó từ 很|很 + động từ tâm lý|Trước 想, 喜欢, 爱 thì nghĩa đúng là "rất".|我 很 想 你;wǒ hěn xiǎng nǐ;Tôi rất nhớ bạn.|他 很 爱 吃 鱼;tā hěn ài chī yú;Anh ấy rất thích ăn cá.
高兴|tính từ|Bổ ngữ trạng thái với 得|Động từ + 得 + 很 + 高兴|Đứng sau 得 để nói làm gì đó rất vui.|他们 玩 得 很 高兴;tāmen wán de hěn gāoxìng;Họ chơi rất vui.|你们 玩 得 高兴 吗;nǐmen wán de gāoxìng ma;Các bạn chơi có vui không?
认识|động từ|Khoảng thời gian|认识 + (了) + khoảng thời gian|Quen nhau bao lâu.|我们 认识 三 年 了;wǒmen rènshi sān nián le;Chúng tôi quen nhau ba năm rồi.|你们 怎么 认识 的;nǐmen zěnme rènshi de;Các bạn quen nhau thế nào?
先生|danh từ|Danh từ chỉ người|我 + 先生|Chồng (cách nói lịch sự).|我 先生 在 银行 工作;wǒ xiānsheng zài yínháng gōngzuò;Chồng tôi làm ở ngân hàng.|这 位 先生 找 谁;zhè wèi xiānsheng zhǎo shéi;Vị này tìm ai ạ?
也|phó từ|Cấu trúc 一...也 không|一 + lượng từ + (danh từ) + 也 + 不 hoặc 没|"Một... cũng không".|我 一 个 字 也 不 认识;wǒ yí ge zì yě bú rènshi;Tôi không biết một chữ nào.|他 一 口 也 没 吃;tā yì kǒu yě méi chī;Anh ấy không ăn một miếng nào.
也|phó từ|Phó từ 也|也 + 许 (cũng) / A 也 B 也|"A cũng..., B cũng...".|他 也 会 唱 也 会 跳;tā yě huì chàng yě huì tiào;Anh ấy biết cả hát cả nhảy.
吗|trợ từ|Câu hỏi với 吗|好 吗, 行 吗, 可以 吗|Đặt sau câu đề nghị để xin ý kiến.|我们 一起 去 好 吗;wǒmen yìqǐ qù hǎo ma;Chúng ta cùng đi, được không?|我 可以 坐 这儿 吗;wǒ kěyǐ zuò zhèr ma;Tôi ngồi đây được không?
不|phó từ|Bổ ngữ khả năng|Động từ + 不 + kết quả|Không làm nổi: 看不懂 (đọc không hiểu), 听不懂 (nghe không hiểu).|我 听 不 懂;wǒ tīng bu dǒng;Tôi nghe không hiểu.|这 个 字 我 看 不 清楚;zhè ge zì wǒ kàn bu qīngchu;Chữ này tôi nhìn không rõ.
不|phó từ|Mức độ với 太|不 + 太 + tính từ|"Không... lắm", nói giảm nhẹ.|我 不 太 饿;wǒ bú tài è;Tôi không đói lắm.|这 个 不 太 贵;zhè ge bú tài guì;Cái này không đắt lắm.
师傅|danh từ|Danh từ chỉ người|Họ + 师傅|Người thợ có tay nghề, người dạy nghề.|王 师傅 做 的 菜 很 好吃;Wáng shīfu zuò de cài hěn hǎochī;Món đầu bếp Vương nấu rất ngon.|师傅 请 在 这儿 停;shīfu qǐng zài zhèr tíng;Bác tài, xin dừng ở đây.
去|động từ|Bổ ngữ xu hướng|Động từ + 去|Hướng ra xa người nói: 上去, 回去, 出去.|他 出 去 了;tā chū qù le;Anh ấy ra ngoài rồi.|我 想 回 去;wǒ xiǎng huí qù;Tôi muốn về.
去|danh từ thời gian|Thời gian đứng trước động từ|去年 + động từ|去年 là năm ngoái, khác 今年, 明年.|我 去年 去 中国;wǒ qùnián qù Zhōngguó;Năm ngoái tôi đi Trung Quốc.
哪儿|đại từ|Đại từ phiếm chỉ|哪儿 + 都 hoặc 也|"Đâu cũng".|我 哪儿 都 不 去;wǒ nǎr dōu bú qù;Tôi không đi đâu cả.|哪儿 都 有 人;nǎr dōu yǒu rén;Đâu cũng có người.
哪儿|đại từ|Lời nói lịch sự|哪儿 啊 hoặc 哪里 哪里|Đáp khiêm tốn khi được khen.|哪儿 啊 我 说 得 不 好;nǎr a wǒ shuō de bù hǎo;Đâu có, tôi nói không giỏi.
人民|danh từ|Danh từ làm định ngữ|人民 + 医院, 公园, 路|Tên đặt cho nơi công cộng ở hầu hết thành phố.|人民 医院 在 前面;Rénmín Yīyuàn zài qiánmiàn;Bệnh viện Nhân dân ở phía trước.|人民 公园 不 要 钱;Rénmín Gōngyuán bú yào qián;Công viên Nhân dân không mất tiền.
广场|danh từ|Nơi chốn đứng trước động từ|在 + 广场 + 上 + động từ|跳广场舞 là nhảy tập thể ở quảng trường.|很 多 人 在 广场 上 跳舞;hěn duō rén zài guǎngchǎng shàng tiàowǔ;Nhiều người nhảy ở quảng trường.
知道|động từ|Trợ từ 了|知道 + 了|"Biết rồi, vâng", đáp khi được dặn.|好 我 知道 了;hǎo wǒ zhīdào le;Vâng, tôi biết rồi.|你 怎么 知道 的;nǐ zěnme zhīdào de;Sao bạn biết?
远|tính từ|Khoảng cách với 离|A + 离 + B + 远|Khoảng cách giữa hai nơi dùng 离, không dùng 从.|我 家 离 公司 很 远;wǒ jiā lí gōngsī hěn yuǎn;Nhà tôi cách công ty rất xa.|火车站 离 这儿 远 吗;huǒchēzhàn lí zhèr yuǎn ma;Ga tàu cách đây xa không?
近|tính từ|Khoảng cách với 离|A + 离 + B + 近|最近 lại có nghĩa là "dạo này".|学校 离 我 家 很 近;xuéxiào lí wǒ jiā hěn jìn;Trường gần nhà tôi.|你 最近 忙 吗;nǐ zuìjìn máng ma;Dạo này bạn bận không?
到|giới từ|Khoảng từ A đến B|从 + A + 到 + B|Từ đâu đến đâu, từ lúc nào đến lúc nào.|从 八 点 到 十 点 上 课;cóng bā diǎn dào shí diǎn shàng kè;Học từ tám giờ đến mười giờ.|从 我 家 到 学校 很 近;cóng wǒ jiā dào xuéxiào hěn jìn;Từ nhà tôi đến trường rất gần.
到|động từ|Bổ ngữ kết quả|Động từ + 到|Đạt được kết quả: 找到 tìm thấy, 看到 nhìn thấy, 买到 mua được.|我 找 到 手机 了;wǒ zhǎo dào shǒujī le;Tôi tìm thấy điện thoại rồi.|我 看 到 他 了;wǒ kàn dào tā le;Tôi nhìn thấy anh ấy rồi.
了|trợ từ|Hành động hoàn thành với 了|Động từ + 了 + số lượng + danh từ|Đặt ngay sau động từ, việc đã xong.|我 买 了 三 本 书;wǒ mǎi le sān běn shū;Tôi đã mua ba quyển sách.|他 喝 了 两 杯 茶;tā hē le liǎng bēi chá;Anh ấy đã uống hai cốc trà.
了|trợ từ|Sắp xảy ra với 要...了|要 hoặc 快 + động từ + 了|Việc sắp xảy ra.|要 下雨 了;yào xiàyǔ le;Sắp mưa rồi.|我 快 到 了;wǒ kuài dào le;Tôi sắp đến rồi.
了|trợ từ|Trợ từ 了|不 + động từ + 了|Không làm nữa, thay đổi ý định.|我 不 吃 了;wǒ bù chī le;Tôi không ăn nữa.|他 不 来 了;tā bù lái le;Anh ấy không đến nữa.
多少|đại từ|Ước lượng số|没 + 有 + 多少|"Chẳng bao nhiêu".|我 没 有 多少 钱;wǒ méi yǒu duōshao qián;Tôi chẳng có bao nhiêu tiền.|要 多少 给 多少;yào duōshao gěi duōshao;Muốn bao nhiêu cho bấy nhiêu.
钱|danh từ|Câu động từ có tân ngữ|花 + 钱|花钱 tiêu tiền, 换钱 đổi tiền, 找钱 trả lại tiền thừa, 有钱 giàu.|今天 花 了 很 多 钱;jīntiān huā le hěn duō qián;Hôm nay tiêu rất nhiều tiền.|我 想 换 钱;wǒ xiǎng huàn qián;Tôi muốn đổi tiền.
块|lượng từ|Lượng từ|Số + 块 + bánh, thịt, xà phòng|Đếm vật có hình miếng, cục. Cả đồng hồ: 一块表.|我 吃 了 一 块 蛋糕;wǒ chī le yí kuài dàngāo;Tôi ăn một miếng bánh ngọt.|他 买 了 一 块 手表;tā mǎi le yí kuài shǒubiǎo;Anh ấy mua một chiếc đồng hồ.
谢谢|động từ|Cảm ơn vì việc gì|谢谢 + 你 + động từ|Cảm ơn ai đã làm gì, cả câu đứng sau 谢谢.|谢谢 你 来 看 我;xièxie nǐ lái kàn wǒ;Cảm ơn bạn đến thăm tôi.|谢谢 大家;xièxie dàjiā;Cảm ơn mọi người.
不客气|cụm từ|Câu vị ngữ tính từ|对 + người + 不客气|Nghĩa đen: không lịch sự, thẳng thừng.|他 说话 很 不客气;tā shuōhuà hěn bú kèqi;Anh ấy nói chuyện rất thiếu lịch sự.
客气|động từ|Mệnh lệnh phủ định với 别|别 + 客气|"Đừng khách sáo", nói khi mời khách.|别 客气 多 吃 点儿;bié kèqi duō chī diǎnr;Đừng khách sáo, ăn nhiều vào.|大家 都 别 客气;dàjiā dōu bié kèqi;Mọi người đừng khách sáo.
小姐|danh từ|Danh từ chỉ người|Chức danh + 小姐|空中小姐 (空姐) là tiếp viên hàng không nữ.|这 位 小姐 是 谁;zhè wèi xiǎojiě shì shéi;Cô này là ai?|小姐 您 的 咖啡;xiǎojiě nín de kāfēi;Thưa cô, cà phê của cô đây.
再|phó từ|Trình tự hành động|先 + A + 再 + B|"Làm A trước rồi hãy B".|我们 先 吃 饭 再 走;wǒmen xiān chī fàn zài zǒu;Chúng ta ăn cơm trước rồi hãy đi.|你 想 好 再 说;nǐ xiǎng hǎo zài shuō;Bạn nghĩ kỹ rồi hãy nói.
再|phó từ|Phủ định với 不|不 + 再 + động từ + (了)|Không bao giờ hoặc không còn nữa.|我 不 再 喝 酒 了;wǒ bú zài hē jiǔ le;Tôi không uống rượu nữa.
再见|động từ|Lời nói lịch sự|下次, 明天 + 再见|Cũng nói 回头见, 拜拜 với bạn bè.|我们 明天 再见;wǒmen míngtiān zàijiàn;Mai chúng ta gặp lại.|跟 奶奶 说 再见;gēn nǎinai shuō zàijiàn;Chào tạm biệt bà đi.
饿|tính từ|Bổ ngữ mức độ 死了|饿 + 死 + 了|"Đói chết mất". Dùng được với 累死了, 热死了.|我 饿 死 了;wǒ è sǐ le;Tôi đói chết mất.|孩子 饿 了;háizi è le;Con đói rồi.
要|động từ|Câu động từ có tân ngữ|要 + thời gian hoặc tiền|Cần mất bao nhiêu.|去 机场 要 一 个 小时;qù jīchǎng yào yí ge xiǎoshí;Đi sân bay mất một tiếng.|办 护照 要 多少 钱;bàn hùzhào yào duōshao qián;Làm hộ chiếu mất bao nhiêu tiền?
要|động từ năng nguyện|Mệnh lệnh phủ định với 别|不要 + động từ|Đừng, bảo ai không làm. Nghĩa như 别.|不要 说话;bú yào shuōhuà;Đừng nói chuyện.|你 不要 去;nǐ bú yào qù;Bạn đừng đi.
要|động từ năng nguyện|Động từ năng nguyện|要 + động từ (lời khuyên)|Phải, cần làm.|你 要 多 喝 水;nǐ yào duō hē shuǐ;Bạn phải uống nhiều nước.
吃|động từ|Câu động từ có tân ngữ|吃 + 药 / 吃 + 了 + bữa|Uống thuốc trong tiếng Trung là 吃药, không phải 喝药.|你 吃 药 了 吗;nǐ chī yào le ma;Bạn uống thuốc chưa?|你 吃 了 吗;nǐ chī le ma;Bạn ăn chưa? (câu chào thân mật)
喝|động từ|Bổ ngữ kết quả|喝 + 醉, 完, 多|喝多了 là say, uống quá nhiều.|他 喝 多 了;tā hē duō le;Anh ấy uống say rồi.|我 喝 完 了;wǒ hē wán le;Tôi uống hết rồi.
碗|danh từ|Câu động từ có tân ngữ|洗 + 碗|Danh từ: cái bát. Lúc này đếm bằng 个.|我 洗 碗 你 做 饭;wǒ xǐ wǎn nǐ zuò fàn;Tôi rửa bát, bạn nấu cơm.|桌子 上 有 三 个 碗;zhuōzi shàng yǒu sān ge wǎn;Trên bàn có ba cái bát.
个|lượng từ|Động tác ngắn|Động từ + 个 + danh từ|Làm nhẹ nhàng, thoải mái: 吃个饭, 洗个澡.|我们 一起 吃 个 饭 吧;wǒmen yìqǐ chī ge fàn ba;Mình cùng ăn bữa cơm nhé.|我 去 洗 个 澡;wǒ qù xǐ ge zǎo;Tôi đi tắm cái.
个|lượng từ|Khoảng thời gian|Số + 个 + 月, 星期, 小时|月, 星期, 小时 cần 个. 天, 年 thì không.|我 学 了 三 个 月;wǒ xué le sān ge yuè;Tôi đã học ba tháng.|等 我 两 个 小时;děng wǒ liǎng ge xiǎoshí;Đợi tôi hai tiếng.
杯|danh từ|Lượng từ|杯 + 子|Danh từ là 杯子 (cái cốc). 干杯 là cạn ly.|这 个 杯子 是 新 的;zhè ge bēizi shì xīn de;Cái cốc này mới.|来 干杯;lái gānbēi;Nào, cạn ly.
两|số từ|Giờ giấc|两 + 点|Hai giờ là 两点, không nói 二点.|现在 两 点;xiànzài liǎng diǎn;Bây giờ hai giờ.|我 下午 两 点 去;wǒ xiàwǔ liǎng diǎn qù;Hai giờ chiều tôi đi.
两|số từ|Động tác ngắn|Động từ + 两 + 句, 口, 天|Không hẳn là hai: "vài ba".|我 说 两 句;wǒ shuō liǎng jù;Tôi nói vài câu.|过 两 天 我 去 看 你;guò liǎng tiān wǒ qù kàn nǐ;Vài hôm nữa tôi đến thăm bạn.
牛肉|danh từ|Lượng từ|Số + 斤, 块, 份 + 牛肉|Mua theo cân: 斤 = nửa ký.|我 买 一 斤 牛肉;wǒ mǎi yì jīn niúròu;Tôi mua nửa ký thịt bò.|牛肉 比 鸡肉 贵;niúròu bǐ jīròu guì;Thịt bò đắt hơn thịt gà.
米饭|danh từ|Bổ ngữ kết quả|把 + 米饭 + động từ + 完|把 đưa tân ngữ lên trước động từ.|你 把 米饭 吃 完;nǐ bǎ mǐfàn chī wán;Bạn ăn hết cơm đi.|米饭 要 不 要 加;mǐfàn yào bu yào jiā;Có cần thêm cơm không?
青菜|danh từ|Lời khuyên với 多|多 + 吃 + 青菜|多 trước động từ: làm nhiều hơn.|你 要 多 吃 青菜;nǐ yào duō chī qīngcài;Bạn phải ăn nhiều rau.|青菜 对 身体 好;qīngcài duì shēntǐ hǎo;Rau tốt cho sức khỏe.
茶|danh từ|Câu động từ có tân ngữ|泡 hoặc 倒 + 茶|泡茶 pha trà, 倒茶 rót trà, 茶馆 quán trà.|我 给 你 倒 茶;wǒ gěi nǐ dào chá;Tôi rót trà cho bạn.|爷爷 在 泡 茶;yéye zài pào chá;Ông đang pha trà.
咖啡|danh từ|Lựa chọn khi gọi đồ|冰 hoặc 热 + 咖啡|Đồ lạnh là 冰的, đồ nóng là 热的, không đường là 不加糖.|我 要 冰 咖啡 不 加 糖;wǒ yào bīng kāfēi bù jiā táng;Tôi muốn cà phê đá không đường.|你 的 咖啡 要 热 的 吗;nǐ de kāfēi yào rè de ma;Cà phê của bạn lấy nóng không?
奶茶|danh từ|Lựa chọn khi gọi đồ|奶茶 + 少糖, 去冰|少糖 ít đường, 无糖 không đường, 去冰 không đá.|奶茶 要 少 糖;nǎichá yào shǎo táng;Trà sữa ít đường.|我 的 奶茶 不 要 冰;wǒ de nǎichá bú yào bīng;Trà sữa của tôi không lấy đá.
还|phó từ|Phó từ 还|还 + 没 + động từ + (呢)|"Vẫn chưa".|我 还 没 吃 饭;wǒ hái méi chī fàn;Tôi vẫn chưa ăn cơm.|他 还 没 来 呢;tā hái méi lái ne;Anh ấy vẫn chưa đến.
还|phó từ|Phó từ 还|还 + 在 + động từ|Vẫn đang tiếp tục.|他 还 在 睡觉;tā hái zài shuìjiào;Anh ấy vẫn đang ngủ.
还|động từ|Câu có hai tân ngữ|还 + (người) + vật|Đọc huán: trả lại đồ.|我 去 还 书;wǒ qù huán shū;Tôi đi trả sách.|他 还 我 钱 了;tā huán wǒ qián le;Anh ấy trả tiền tôi rồi.
还是|phó từ|Trợ từ 吧|还是 + động từ + 吧|Sau khi cân nhắc: "thôi cứ... thì hơn".|我们 还是 坐 地铁 吧;wǒmen háishi zuò dìtiě ba;Thôi mình đi tàu điện ngầm vậy.|你 还是 休息 吧;nǐ háishi xiūxi ba;Bạn nên nghỉ thì hơn.
大|tính từ|So sánh tuổi|A + 比 + B + 大 + số + 岁|Chỉ tuổi: lớn tuổi hơn.|我 比 他 大 三 岁;wǒ bǐ tā dà sān suì;Tôi lớn hơn anh ấy ba tuổi.|他 比 我 大;tā bǐ wǒ dà;Anh ấy lớn tuổi hơn tôi.
大|tính từ|Câu vị ngữ tính từ|雨, 风, 声音 + 很 + 大|Mưa to, gió to, tiếng to.|外面 雨 很 大;wàimiàn yǔ hěn dà;Ngoài trời mưa rất to.|声音 太 大 了;shēngyīn tài dà le;Tiếng to quá.
小|tính từ|Danh từ chỉ người|小 + họ|Gọi thân mật người trẻ hơn: 小王. Người lớn hơn gọi 老王.|小 王 今天 没 来;Xiǎo Wáng jīntiān méi lái;Tiểu Vương hôm nay không đến.|我 小 时候 住 在 这儿;wǒ xiǎo shíhou zhù zài zhèr;Hồi nhỏ tôi sống ở đây.
小|tính từ|So sánh tuổi|A + 比 + B + 小 + số + 岁|Nhỏ tuổi hơn.|妹妹 比 我 小 两 岁;mèimei bǐ wǒ xiǎo liǎng suì;Em gái nhỏ hơn tôi hai tuổi.
快|phó từ|Sắp xảy ra với 要...了|快 (要) + động từ + 了|Sắp.|火车 快 开 了;huǒchē kuài kāi le;Tàu sắp chạy rồi.|他 快 三十 岁 了;tā kuài sānshí suì le;Anh ấy sắp ba mươi tuổi rồi.
快|tính từ|Bổ ngữ trạng thái với 得|Động từ + 得 + 很 + 快|Làm gì nhanh.|他 走 得 很 快;tā zǒu de hěn kuài;Anh ấy đi rất nhanh.|你 说 得 太 快 了;nǐ shuō de tài kuài le;Bạn nói nhanh quá.
一点儿|số lượng từ|Cấu trúc 一...也 không|一点儿 + 也 hoặc 都 + 不|"Không... chút nào".|我 一点儿 也 不 累;wǒ yìdiǎnr yě bú lèi;Tôi không mệt chút nào.|这 个 一点儿 都 不 贵;zhè ge yìdiǎnr dōu bú guì;Cái này chẳng đắt chút nào.
一共|phó từ|Khoảng thời gian|一共 + động từ + 了 + số lượng|Tổng số lần, số ngày đã làm.|我 一共 学 了 八 课;wǒ yígòng xué le bā kè;Tôi đã học tổng cộng tám bài.|他们 一共 来 了 三 次;tāmen yígòng lái le sān cì;Họ đến tổng cộng ba lần.
在|giới từ|Khung thời gian, phạm vi|在 + ... + 的 时候, 上, 中|Trong lúc, về mặt.|我 在 上 课 的 时候 不 看 手机;wǒ zài shàng kè de shíhou bú kàn shǒujī;Trong giờ học tôi không xem điện thoại.
在|giới từ|Bổ ngữ nơi chốn|Động từ + 在 + nơi chốn|Sau 住, 坐, 放, 写: kết quả ở lại nơi đó.|我 住 在 河内;wǒ zhù zài Hénèi;Tôi sống ở Hà Nội.|书 放 在 桌子 上;shū fàng zài zhuōzi shàng;Sách để trên bàn.
这儿|đại từ chỉ nơi chốn|Nơi chốn hóa danh từ người|Người + 这儿|Biến người thành nơi chốn: "chỗ tôi". Ở xa thì 那儿.|你 来 我 这儿 吧;nǐ lái wǒ zhèr ba;Bạn đến chỗ tôi đi.|老师 这儿 有 书;lǎoshī zhèr yǒu shū;Chỗ cô có sách.
学习|danh từ|Danh từ làm định ngữ|学习 + danh từ|Danh từ: việc học.|他 的 学习 很 好;tā de xuéxí hěn hǎo;Cậu ấy học rất tốt.|学习 时间 是 晚上;xuéxí shíjiān shì wǎnshang;Thời gian học là buổi tối.
学习|động từ|Giới từ 跟|向 hoặc 跟 + người + 学习|Học hỏi ai.|我 要 向 你 学习;wǒ yào xiàng nǐ xuéxí;Tôi phải học hỏi bạn.
学|động từ|Bổ ngữ kết quả|学 + 会 + (kỹ năng)|Học được, học xong đã biết làm.|我 学 会 骑 自行车 了;wǒ xué huì qí zìxíngchē le;Tôi học được đi xe đạp rồi.|他 学 做 中国 菜;tā xué zuò Zhōngguó cài;Anh ấy học nấu món Trung Quốc.
汉语|danh từ|Cách dùng công cụ với 用|用 + 汉语 + động từ|Dùng tiếng Trung để làm gì. Còn gọi là 中文.|请 用 汉语 说;qǐng yòng Hànyǔ shuō;Xin nói bằng tiếng Trung.|你 的 汉语 真 好;nǐ de Hànyǔ zhēn hǎo;Tiếng Trung của bạn giỏi thật.
英语|danh từ|Cách dùng công cụ với 用|用 + 英语 + 怎么 说|Hỏi cách nói bằng tiếng Anh.|这 个 用 英语 怎么 说;zhè ge yòng Yīngyǔ zěnme shuō;Cái này tiếng Anh nói thế nào?|我 的 英语 不 太 好;wǒ de Yīngyǔ bú tài hǎo;Tiếng Anh của tôi không tốt lắm.
对|giới từ|Giới từ 对|对 + người + động từ hoặc tính từ|"Đối với, với".|他 对 我 很 好;tā duì wǒ hěn hǎo;Anh ấy rất tốt với tôi.|喝 水 对 身体 好;hē shuǐ duì shēntǐ hǎo;Uống nước tốt cho sức khỏe.
对|tính từ|Bổ ngữ kết quả|Động từ + 对 + 了|Làm đúng. Làm sai là 错.|你 写 对 了;nǐ xiě duì le;Bạn viết đúng rồi.|这 个 字 我 说 对 了 吗;zhè ge zì wǒ shuō duì le ma;Chữ này tôi đọc đúng chưa?
学生|danh từ|Danh từ làm định ngữ|学生 + 证, 票|学生证 thẻ sinh viên, 学生票 vé học sinh, sinh viên.|我 有 学生 证;wǒ yǒu xuésheng zhèng;Tôi có thẻ sinh viên.|学生 票 便宜 一点儿;xuésheng piào piányi yìdiǎnr;Vé sinh viên rẻ hơn một chút.
留学生|danh từ|Danh từ làm định ngữ|留学生 + 宿舍, 楼|宿舍 là ký túc xá. Động từ "đi du học" là 去 + nước + 留学.|他 住 在 留学生 宿舍;tā zhù zài liúxuéshēng sùshè;Anh ấy ở ký túc xá du học sinh.|我们 班 有 三 个 留学生;wǒmen bān yǒu sān ge liúxuéshēng;Lớp tôi có ba du học sinh.
大学|danh từ|Khoảng thời gian|上 + 大学|上大学 học đại học, 大学毕业 tốt nghiệp đại học.|我 大学 毕业 两 年 了;wǒ dàxué bìyè liǎng nián le;Tôi tốt nghiệp đại học hai năm rồi.|弟弟 明年 上 大学;dìdi míngnián shàng dàxué;Sang năm em trai vào đại học.
中学|danh từ|Khoảng thời gian|上 + 中学 + 的 时候|"Hồi học trung học". Cấp hai là 初中, cấp ba là 高中.|我 上 中学 的 时候 学 过 英语;wǒ shàng zhōngxué de shíhou xué guo Yīngyǔ;Hồi trung học tôi có học tiếng Anh.|他们 是 中学 同学;tāmen shì zhōngxué tóngxué;Họ là bạn học trung học.
朋友|danh từ|Giới từ 跟|跟 + người + 交 或 做 + 朋友|Kết bạn.|我 想 跟 你 做 朋友;wǒ xiǎng gēn nǐ zuò péngyou;Tôi muốn làm bạn với bạn.|他 在 这儿 交 了 很 多 朋友;tā zài zhèr jiāo le hěn duō péngyou;Anh ấy kết được nhiều bạn ở đây.
男|tính từ phân biệt|Cụm danh từ hóa với 的|男 + 的|"Người nam", thay cho danh từ.|那 个 男 的 是 谁;nà ge nán de shì shéi;Người đàn ông kia là ai?|男 厕所 在 左面;nán cèsuǒ zài zuǒmiàn;Nhà vệ sinh nam ở bên trái.
女|tính từ phân biệt|Cụm danh từ hóa với 的|女 + 的|"Người nữ". 女儿 là con gái.|穿 红 衣服 的 女 的 是 我 姐姐;chuān hóng yīfu de nǚ de shì wǒ jiějie;Người nữ mặc áo đỏ là chị tôi.|她 有 一 个 女儿;tā yǒu yí ge nǚ'ér;Cô ấy có một con gái.
男朋友|danh từ|Giới từ 跟|跟 + 男朋友 + động từ|Làm gì cùng bạn trai. Chia tay là 分手.|她 跟 男朋友 去 旅游;tā gēn nánpéngyou qù lǚyóu;Cô ấy đi du lịch với bạn trai.|她 男朋友 对 她 很 好;tā nánpéngyou duì tā hěn hǎo;Bạn trai rất tốt với cô ấy.
女朋友|danh từ|Câu có hai tân ngữ|给 + 女朋友 + 买 + vật|Mua gì cho bạn gái.|他 给 女朋友 买 花;tā gěi nǚpéngyou mǎi huā;Anh ấy mua hoa cho bạn gái.|他 跟 女朋友 认识 一 年 了;tā gēn nǚpéngyou rènshi yì nián le;Anh ấy quen bạn gái một năm rồi.
她|đại từ|Đại từ nhân xưng|她 + 们|Nhóm toàn nữ là 她们. Có nam lẫn nữ thì dùng 他们.|她们 都 是 我 同学;tāmen dōu shì wǒ tóngxué;Họ (nữ) đều là bạn học của tôi.|这 是 她 的 书;zhè shì tā de shū;Đây là sách của cô ấy.
做|động từ|Danh từ chỉ người|做 + nghề hoặc vai trò|Làm nghề, làm ai.|我 想 做 老师;wǒ xiǎng zuò lǎoshī;Tôi muốn làm giáo viên.|她 做 了 妈妈;tā zuò le māma;Cô ấy đã làm mẹ.
做|động từ|Bổ ngữ kết quả|做 + 完 hoặc 错|做作业 là làm bài tập.|我 做 完 作业 了;wǒ zuò wán zuòyè le;Tôi làm xong bài tập rồi.|这 个 题 做 错 了;zhè ge tí zuò cuò le;Câu này làm sai rồi.
工作|động từ|Khoảng thời gian|工作 + (了) + thời gian|Đã làm việc bao lâu.|我 工作 三 年 了;wǒ gōngzuò sān nián le;Tôi đi làm ba năm rồi.|他 每 天 工作 八 个 小时;tā měi tiān gōngzuò bā ge xiǎoshí;Mỗi ngày anh ấy làm việc tám tiếng.
工作|danh từ|Câu động từ có tân ngữ|找 + 工作|找工作 tìm việc, 换工作 đổi việc.|她 在 找 工作;tā zài zhǎo gōngzuò;Cô ấy đang tìm việc.|我 想 换 工作;wǒ xiǎng huàn gōngzuò;Tôi muốn đổi việc.
公司|danh từ|Hai động từ liên tiếp|去 hoặc 开 + 公司|开公司 mở công ty, 分公司 chi nhánh.|他 开 了 一 家 公司;tā kāi le yì jiā gōngsī;Anh ấy mở một công ty.|公司 派 我 去 中国;gōngsī pài wǒ qù Zhōngguó;Công ty cử tôi đi Trung Quốc.
教|động từ|Câu có hai tân ngữ|教 + người + động từ|Dạy ai làm gì.|妈妈 教 我 做 饭;māma jiāo wǒ zuò fàn;Mẹ dạy tôi nấu cơm.|你 教 我 写 汉字 吧;nǐ jiāo wǒ xiě Hànzì ba;Bạn dạy tôi viết chữ Hán đi.
苹果|danh từ|Lượng từ|Số + 斤 + 苹果|Mua theo cân. Còn là tên hãng: 苹果手机 (iPhone).|我 买 两 斤 苹果;wǒ mǎi liǎng jīn píngguǒ;Tôi mua một ký táo.|他 用 苹果 手机;tā yòng Píngguǒ shǒujī;Anh ấy dùng iPhone.
北京|danh từ riêng|Khoảng từ A đến B|从 + 北京 + 到 + nơi khác|Từ Bắc Kinh đến đâu.|从 北京 到 上海 坐 火车 要 五 个 小时;cóng Běijīng dào Shànghǎi zuò huǒchē yào wǔ ge xiǎoshí;Từ Bắc Kinh đến Thượng Hải đi tàu mất năm tiếng.|北京 的 冬天 很 冷;Běijīng de dōngtiān hěn lěng;Mùa đông Bắc Kinh rất lạnh.
上海|danh từ riêng|So sánh với 比|上海 + 比 + nơi khác + tính từ|So sánh hai nơi.|上海 比 北京 热;Shànghǎi bǐ Běijīng rè;Thượng Hải nóng hơn Bắc Kinh.|你 去 过 上海 吗;nǐ qù guo Shànghǎi ma;Bạn từng đến Thượng Hải chưa?
附近|danh từ nơi chốn|Danh từ làm định ngữ|附近 + 的 + danh từ|"... ở gần đây".|附近 的 饭馆 都 很 贵;fùjìn de fànguǎn dōu hěn guì;Quán ăn gần đây đều đắt.|我 在 附近 等 你;wǒ zài fùjìn děng nǐ;Tôi đợi bạn ở gần đây.
银行|danh từ|Hai động từ liên tiếp|去 + 银行 + 取钱 或 换钱|取钱 rút tiền, 存钱 gửi tiền, 银行卡 thẻ ngân hàng.|我 去 银行 取 钱;wǒ qù yínháng qǔ qián;Tôi đi ngân hàng rút tiền.|能 用 银行 卡 吗;néng yòng yínháng kǎ ma;Dùng thẻ ngân hàng được không?
超市|danh từ|Nơi chốn đứng trước động từ|在 + 超市 + 买 + đồ|Mua gì ở siêu thị.|我 在 超市 买 东西;wǒ zài chāoshì mǎi dōngxi;Tôi mua đồ ở siêu thị.|超市 几 点 关门;chāoshì jǐ diǎn guānmén;Siêu thị mấy giờ đóng cửa?
书店|danh từ|Nơi chốn đứng trước động từ|在 + 书店 + động từ|网上书店 là hiệu sách trên mạng.|我 在 书店 看 书;wǒ zài shūdiàn kàn shū;Tôi đọc sách ở hiệu sách.|这 本 书 书店 没有 卖;zhè běn shū shūdiàn méiyǒu mài;Quyển này hiệu sách không bán.
饭店|danh từ|Bổ ngữ nơi chốn|住 + 在 + 饭店|Nghĩa khách sạn: ở, đặt phòng.|我们 住 在 北京 饭店;wǒmen zhù zài Běijīng Fàndiàn;Chúng tôi ở Khách sạn Bắc Kinh.|他 在 饭店 做 服务员;tā zài fàndiàn zuò fúwùyuán;Anh ấy làm phục vụ ở nhà hàng.
家|danh từ|Hai động từ liên tiếp|回 + 家|回家 là về nhà, không nói 回在家 hay 去家.|我 六 点 回 家;wǒ liù diǎn huí jiā;Sáu giờ tôi về nhà.|你 到 家 了 吗;nǐ dào jiā le ma;Bạn về đến nhà chưa?
家|hậu tố|Danh từ chỉ người|Lĩnh vực + 家|Người thành danh: 作家 nhà văn, 画家 họa sĩ.|他 是 有名 的 画家;tā shì yǒumíng de huàjiā;Ông ấy là họa sĩ nổi tiếng.
对面|danh từ nơi chốn|Danh từ làm định ngữ|对面 + 的 + danh từ|"... ở phía đối diện".|对面 的 饭馆 很 好吃;duìmiàn de fànguǎn hěn hǎochī;Quán đối diện rất ngon.|他 坐 在 我 对面;tā zuò zài wǒ duìmiàn;Anh ấy ngồi đối diện tôi.
面|danh từ|Lượng từ|Số + 碗 + 面|Món mì: 牛肉面, 方便面 (mì gói).|我 吃 方便 面;wǒ chī fāngbiàn miàn;Tôi ăn mì gói.|我 要 一 碗 面;wǒ yào yì wǎn miàn;Tôi muốn một bát mì.
面|danh từ|Câu động từ có tân ngữ|见 + 面|Gặp mặt. Từ ly hợp, không có tân ngữ sau: 跟他见面, không nói 见面他.|我 跟 朋友 见 面;wǒ gēn péngyou jiàn miàn;Tôi gặp bạn.
从|giới từ|Khoảng thời gian|从 + thời điểm + 开始|Từ lúc nào trở đi.|我 从 明天 开始 学习;wǒ cóng míngtiān kāishǐ xuéxí;Tôi bắt đầu học từ ngày mai.|从 小 我 就 喜欢 狗;cóng xiǎo wǒ jiù xǐhuan gǒu;Từ nhỏ tôi đã thích chó.
从|giới từ|Giới từ chỉ hướng|从 + nơi + 来|Đến từ đâu.|你 从 哪儿 来;nǐ cóng nǎr lái;Bạn từ đâu đến?
往|giới từ|Giới từ chỉ hướng|往 + 里, 外, 上, 下 + động từ|Vào trong, ra ngoài, lên, xuống.|请 往 里 走;qǐng wǎng lǐ zǒu;Mời đi vào trong.|别 往 下 看;bié wǎng xià kàn;Đừng nhìn xuống.
前|danh từ phương vị|Mốc thời gian|Khoảng thời gian + 前|"... trước". Ba năm trước là 三年前.|三 天 前 我 见 过 他;sān tiān qián wǒ jiàn guo tā;Ba hôm trước tôi có gặp anh ấy.|睡觉 前 要 刷牙;shuìjiào qián yào shuāyá;Trước khi ngủ phải đánh răng.
走|động từ|Bổ ngữ kết quả|Động từ + 走|Mang đi, dời đi khỏi chỗ cũ.|他 拿 走 了 我 的 书;tā ná zǒu le wǒ de shū;Anh ấy cầm sách của tôi đi rồi.|我 的 自行车 被 人 骑 走 了;wǒ de zìxíngchē bèi rén qí zǒu le;Xe đạp của tôi bị người ta lấy đi rồi.
拐|động từ|Bổ ngữ xu hướng|拐 + 弯 / 拐 + 过去|拐弯 là rẽ vào khúc cua. 转 dùng tương tự.|前面 拐弯 就 到 了;qiánmiàn guǎiwān jiù dào le;Rẽ ở phía trước là đến.|车 拐 过 去 了;chē guǎi guòqù le;Xe rẽ sang kia rồi.
左|danh từ phương vị|Danh từ làm định ngữ|左 + 手, 边|Tay trái 左手, bên trái 左边.|他 用 左 手 写 字;tā yòng zuǒ shǒu xiě zì;Anh ấy viết bằng tay trái.|左 边 的 是 我 姐姐;zuǒbian de shì wǒ jiějie;Người bên trái là chị tôi.
右|danh từ phương vị|Danh từ làm định ngữ|右 + 手, 边|Tay phải 右手. 左右 đứng sau số là "khoảng".|请 用 右 手;qǐng yòng yòu shǒu;Xin dùng tay phải.|三十 岁 左右;sānshí suì zuǒyòu;Khoảng ba mươi tuổi.
然后|liên từ|Trình tự hành động|先 + A, 再 + B, 然后 + C|Ba bước liên tiếp.|先 洗 手 再 吃 饭 然后 喝 茶;xiān xǐ shǒu zài chī fàn ránhòu hē chá;Rửa tay trước, rồi ăn cơm, sau đó uống trà.|然后 呢;ránhòu ne;Rồi sao nữa?
就|phó từ|Phó từ 就|Thời gian sớm + 就 + động từ + 了|Sớm, nhanh hơn dự kiến. Muộn thì dùng 才.|他 六 点 就 来 了;tā liù diǎn jiù lái le;Mới sáu giờ anh ấy đã đến.|我 五 分钟 就 到;wǒ wǔ fēnzhōng jiù dào;Năm phút là tôi đến.
就|phó từ|Phó từ 就|就 + số lượng ít|Chỉ có.|我 就 有 十 块 钱;wǒ jiù yǒu shí kuài qián;Tôi chỉ có mười tệ.|就 我 一 个 人;jiù wǒ yí ge rén;Chỉ có mình tôi.
今天|danh từ thời gian|Danh từ làm định ngữ|今天 + 的 + danh từ|"... của hôm nay".|今天 的 作业 很 多;jīntiān de zuòyè hěn duō;Bài tập hôm nay rất nhiều.|从 今天 开始 我 不 喝 酒;cóng jīntiān kāishǐ wǒ bù hē jiǔ;Từ hôm nay tôi không uống rượu.
几|số từ|Ước lượng số|几 + lượng từ + danh từ (câu kể)|Không hỏi, nghĩa là "vài".|我 买 了 几 本 书;wǒ mǎi le jǐ běn shū;Tôi mua vài quyển sách.|这 几 天 很 冷;zhè jǐ tiān hěn lěng;Mấy hôm nay rất lạnh.
月|danh từ|Khoảng thời gian|Số + 个 + 月|三个月 là ba tháng (độ dài), 三月 là tháng ba.|我 学 了 两 个 月 汉语;wǒ xué le liǎng ge yuè Hànyǔ;Tôi học tiếng Trung hai tháng rồi.|下 个 月 我 去 旅游;xià ge yuè wǒ qù lǚyóu;Tháng sau tôi đi du lịch.
月|danh từ|Danh từ làm định ngữ|月 + 亮, 饼|月亮 mặt trăng, 月饼 bánh trung thu.|今晚 的 月亮 很 圆;jīn wǎn de yuèliang hěn yuán;Trăng tối nay rất tròn.
号|danh từ|Số thứ tự|Số + 号 (楼, 线, phòng)|Số nhà, số phòng, tuyến tàu, cỡ áo.|坐 二 号 线;zuò èr hào xiàn;Đi tuyến số hai.|我 住 五 号 楼;wǒ zhù wǔ hào lóu;Tôi ở tòa nhà số năm.
号|danh từ|Lựa chọn khi mua đồ|大, 中, 小 + 号|Cỡ L, M, S.|有 大 号 的 吗;yǒu dà hào de ma;Có cỡ to không?
星期|danh từ|Nói thêm về thời gian|上, 这, 下 + 个 + 星期|Tuần trước, tuần này, tuần sau.|下 个 星期 我 很 忙;xià ge xīngqī wǒ hěn máng;Tuần sau tôi rất bận.|一 个 星期 有 七 天;yí ge xīngqī yǒu qī tiān;Một tuần có bảy ngày.
星期五|danh từ thời gian|Nói thêm về thời gian|每 个 / 下 个 + 星期五|Mỗi thứ sáu, thứ sáu tuần sau.|我 每 个 星期五 上 课;wǒ měi ge xīngqīwǔ shàng kè;Thứ sáu nào tôi cũng đi học.|下 个 星期五 是 他 生日;xià ge xīngqīwǔ shì tā shēngrì;Thứ sáu tuần sau là sinh nhật anh ấy.
生日|danh từ|Câu động từ có tân ngữ|过 + 生日|Đón sinh nhật. Bánh là 生日蛋糕, quà là 生日礼物.|你 怎么 过 生日;nǐ zěnme guò shēngrì;Bạn đón sinh nhật thế nào?|这 是 你 的 生日 礼物;zhè shì nǐ de shēngrì lǐwù;Đây là quà sinh nhật của bạn.
快乐|tính từ|Lời chúc với 祝|祝 + người + ngày lễ + 快乐|新年快乐 chúc mừng năm mới, 节日快乐 chúc ngày lễ vui vẻ.|祝 大家 新年 快乐;zhù dàjiā xīnnián kuàilè;Chúc mọi người năm mới vui vẻ.|他 有 一 个 快乐 的 家;tā yǒu yí ge kuàilè de jiā;Anh ấy có một gia đình hạnh phúc.
晚上|danh từ thời gian|Lời nói lịch sự|晚上 + 好|Chào buổi tối. 早上好 chào buổi sáng, 晚安 chúc ngủ ngon.|老师 晚上 好;lǎoshī wǎnshang hǎo;Chào cô buổi tối.|昨天 晚上 我 没 睡 好;zuótiān wǎnshang wǒ méi shuì hǎo;Tối qua tôi ngủ không ngon.
晚饭|danh từ|Mốc thời gian|晚饭 + 前 hoặc 后|Trước, sau bữa tối.|晚饭 后 我们 去 散步;wǎnfàn hòu wǒmen qù sànbù;Sau bữa tối chúng tôi đi dạo.|晚饭 吃 什么;wǎnfàn chī shénme;Bữa tối ăn gì?
空儿|danh từ|Câu chữ 有|有 + 空儿 + 的 时候|"Khi rảnh".|有 空儿 的 时候 来 玩儿;yǒu kòngr de shíhou lái wánr;Khi rảnh đến chơi nhé.|他 一点儿 空儿 也 没有;tā yìdiǎnr kòngr yě méiyǒu;Anh ấy không rảnh chút nào.
有空儿|cụm động từ|Câu điều kiện|有空儿 + 就 + động từ|"Rảnh thì...".|我 有空儿 就 看 书;wǒ yǒu kòngr jiù kàn shū;Rảnh là tôi đọc sách.|有空儿 吗 我 想 问 你;yǒu kòngr ma wǒ xiǎng wèn nǐ;Rảnh không? Tôi muốn hỏi bạn.
事|danh từ|Lượng từ|Số hoặc 这, 那 + 件 + 事|Đếm bằng 件. 出事 là xảy ra chuyện, 同事 đồng nghiệp.|这 件 事 我 不 知道;zhè jiàn shì wǒ bù zhīdào;Việc này tôi không biết.|没 事 我 来 帮 你;méi shì wǒ lái bāng nǐ;Không sao, để tôi giúp.
想|động từ|Câu có mệnh đề|我 + 想 + câu|Nghĩ rằng, cho rằng.|我 想 他 不 来 了;wǒ xiǎng tā bù lái le;Tôi nghĩ anh ấy không đến nữa.|你 在 想 什么;nǐ zài xiǎng shénme;Bạn đang nghĩ gì vậy?
请|động từ|Câu động từ có tân ngữ|请 + 客 / 请 + 假|请客 đãi khách, bao; 请假 xin nghỉ phép.|今天 我 请 客;jīntiān wǒ qǐng kè;Hôm nay tôi bao.|他 请 了 一 天 假;tā qǐng le yì tiān jià;Anh ấy xin nghỉ một ngày.
看|động từ|Câu có mệnh đề|我 + 看 + câu / 你 看 + câu|Theo tôi thấy. 你看 còn để hỏi ý kiến.|我 看 他 不 高兴;wǒ kàn tā bù gāoxìng;Tôi thấy anh ấy không vui.|你 看 怎么样;nǐ kàn zěnmeyàng;Bạn thấy thế nào?
看|động từ|Câu động từ có tân ngữ|看 + 病 / 看 + người|看病 khám bệnh, 看朋友 thăm bạn.|我 去 医院 看 病;wǒ qù yīyuàn kàn bìng;Tôi đi bệnh viện khám.|我 去 看 奶奶;wǒ qù kàn nǎinai;Tôi đi thăm bà.
看|trợ từ|Động tác ngắn|Động từ lặp + 看|Thử làm xem sao: 试试看, 吃吃看.|你 吃 吃 看;nǐ chī chi kàn;Bạn ăn thử xem.
电影|danh từ|Lượng từ|Số + 场 或 部 + 电影|部 đếm bộ phim, 场 đếm suất chiếu, 张 đếm vé 电影票.|我 买 了 两 张 电影 票;wǒ mǎi le liǎng zhāng diànyǐng piào;Tôi mua hai vé xem phim.|电影 几 点 开始;diànyǐng jǐ diǎn kāishǐ;Phim mấy giờ bắt đầu?
太|phó từ|Mức độ với 太|太 + động từ tâm lý + 了|Quá thích, quá nhớ.|我 太 喜欢 这儿 了;wǒ tài xǐhuan zhèr le;Tôi thích chỗ này quá.|他 太 想 家 了;tā tài xiǎng jiā le;Anh ấy nhớ nhà quá.
为什么|đại từ nghi vấn|Đề nghị nhẹ với 为什么不|为什么 + 不 + động từ|"Sao không...", có ý khuyên.|你 为什么 不 问 老师;nǐ wèi shénme bú wèn lǎoshī;Sao bạn không hỏi cô?|我 不 知道 为什么;wǒ bù zhīdào wèi shénme;Tôi không biết vì sao.
那|đại từ chỉ định|Mốc thời gian|那 + 时候, 天, 年|Lúc đó, hôm đó, năm đó.|那 时候 我 很 小;nà shíhou wǒ hěn xiǎo;Khi đó tôi còn rất nhỏ.|那 天 你 在 哪儿;nà tiān nǐ zài nǎr;Hôm đó bạn ở đâu?
真|phó từ|Xác nhận với 真的|真 + 的|"Thật à, thật sự".|真 的 吗;zhēn de ma;Thật à?|我 真 的 不 知道;wǒ zhēn de bù zhīdào;Tôi thật sự không biết.
漂亮|tính từ|Bổ ngữ trạng thái với 得|Động từ + 得 + 很 + 漂亮|Làm rất đẹp, rất giỏi.|你 的 字 写 得 很 漂亮;nǐ de zì xiě de hěn piàoliang;Chữ bạn viết rất đẹp.|她 穿 漂亮 的 衣服;tā chuān piàoliang de yīfu;Cô ấy mặc quần áo đẹp.
见|động từ|Bổ ngữ kết quả|看, 听 + 见|看见 nhìn thấy, 听见 nghe thấy.|我 看 见 你 了;wǒ kàn jiàn nǐ le;Tôi nhìn thấy bạn rồi.|你 听 见 了 吗;nǐ tīng jiàn le ma;Bạn nghe thấy không?
见|động từ|Câu động từ có tân ngữ|见 + 过 + người|Đã từng gặp.|我 见 过 他 一 次;wǒ jiàn guo tā yí cì;Tôi gặp anh ấy một lần rồi.
学校|danh từ|Khoảng cách với 离|A + 离 + 学校 + 远 / 近|Trong khuôn viên trường: 学校里.|学校 里 有 一 个 超市;xuéxiào lǐ yǒu yí ge chāoshì;Trong trường có một siêu thị.|我 家 离 学校 不 远;wǒ jiā lí xuéxiào bù yuǎn;Nhà tôi cách trường không xa.
喜欢|động từ|Bày tỏ tình cảm|喜欢 + 上 + 了 + người|Đem lòng thích ai, bắt đầu thích.|他 喜欢 上 了 一 个 女孩儿;tā xǐhuan shàng le yí ge nǚháir;Anh ấy đem lòng thích một cô gái.|我 最 喜欢 夏天;wǒ zuì xǐhuan xiàtiān;Tôi thích mùa hè nhất.
菜|danh từ|Câu động từ có tân ngữ|点 hoặc 买 或 做 + 菜|点菜 gọi món, 买菜 đi chợ, 做菜 nấu ăn.|服务员 我们 点 菜;fúwùyuán wǒmen diǎn cài;Em ơi, cho gọi món.|奶奶 每 天 去 买 菜;nǎinai měi tiān qù mǎi cài;Ngày nào bà cũng đi chợ.
好吃|tính từ|Cụm danh từ hóa với 的|好吃 + 的|"Đồ ngon".|妈妈 给 我 做 好吃 的;māma gěi wǒ zuò hǎochī de;Mẹ nấu món ngon cho tôi.|哪儿 有 好吃 的;nǎr yǒu hǎochī de;Ở đâu có đồ ngon?
便宜|tính từ|Mặc cả|便宜 + (一)点儿 + 吧 / 能 便宜 吗|Câu mặc cả khi mua đồ, đi du lịch hay dùng.|能 不 能 便宜 点儿;néng bu néng piányi diǎnr;Có thể rẻ chút không?|太 贵 了 便宜 十 块 吧;tài guì le piányi shí kuài ba;Đắt quá, bớt mười tệ đi.
又|phó từ|Lặp lại với 又|又 + động từ + 了|Lại làm lần nữa, việc ĐÃ xảy ra. Chưa xảy ra thì dùng 再.|他 又 来 晚 了;tā yòu lái wǎn le;Anh ấy lại đến muộn rồi.|今天 又 下雨 了;jīntiān yòu xiàyǔ le;Hôm nay lại mưa.
非常|phó từ|Bổ ngữ trạng thái với 得|Động từ + 得 + 非常 + tính từ|Nhấn mạnh hơn 很.|她 说 得 非常 好;tā shuō de fēicháng hǎo;Cô ấy nói vô cùng tốt.|非常 感谢;fēicháng gǎnxiè;Vô cùng cảm ơn.
有名|tính từ|So sánh nhất với 最|最 + 有名 + 的 + danh từ|最 đứng trước tính từ: "nhất".|这儿 最 有名 的 菜 是 什么;zhèr zuì yǒumíng de cài shì shénme;Món nổi tiếng nhất ở đây là gì?|他 在 越南 很 有名;tā zài Yuènán hěn yǒumíng;Anh ấy rất nổi tiếng ở Việt Nam.
都|phó từ|Phó từ 都|都 + thời gian hoặc mức độ + 了|"Đã... rồi", ý muộn hoặc nhiều.|都 十 点 了;dōu shí diǎn le;Đã mười giờ rồi.|他 都 三十 岁 了;tā dōu sānshí suì le;Anh ấy đã ba mươi tuổi rồi.
都|phó từ|Phó từ 都|每 + lượng từ + danh từ + 都|"Mỗi... đều".|我 每 天 都 学习;wǒ měi tiān dōu xuéxí;Ngày nào tôi cũng học.|每 个 人 都 有 名字;měi ge rén dōu yǒu míngzi;Ai cũng có tên.
吧|trợ từ|Trợ từ 吧|好 吧, 行 吧|Đồng ý miễn cưỡng: "thôi được".|好 吧 我 去;hǎo ba wǒ qù;Thôi được, tôi đi.|那 就 这样 吧;nà jiù zhèyàng ba;Vậy cứ thế nhé.
明天|danh từ thời gian|Danh từ làm định ngữ|明天 + buổi|明天早上, 明天下午: ngày trước, buổi sau.|明天 早上 八 点 见;míngtiān zǎoshang bā diǎn jiàn;Tám giờ sáng mai gặp.|明天 的 课 很 难;míngtiān de kè hěn nán;Bài ngày mai rất khó.
怎么|đại từ nghi vấn|Hỏi lý do ngạc nhiên|怎么 + 不, 没, 这么|"Sao lại", có ý ngạc nhiên.|你 怎么 不 吃;nǐ zěnme bù chī;Sao bạn không ăn?|今天 怎么 这么 冷;jīntiān zěnme zhème lěng;Hôm nay sao lạnh thế?
怎么|đại từ nghi vấn|Hỏi tình trạng|怎么 + 了|"Sao vậy, bị làm sao".|你 怎么 了;nǐ zěnme le;Bạn sao vậy?|手 怎么 了;shǒu zěnme le;Tay bị sao thế?
怎么样|đại từ nghi vấn|Phủ định với 不|不 + 怎么样|"Chẳng ra sao", chê nhẹ.|这 个 电影 不 怎么样;zhè ge diànyǐng bù zěnmeyàng;Phim này chẳng ra sao.|你 最近 怎么样;nǐ zuìjìn zěnmeyàng;Dạo này bạn thế nào?
坐|động từ|Bổ ngữ xu hướng|坐 + 下 / 坐 + 在 + chỗ|Ngồi xuống, ngồi ở đâu.|你 坐 下 吧;nǐ zuò xià ba;Bạn ngồi xuống đi.|他 坐 在 我 前面;tā zuò zài wǒ qiánmiàn;Anh ấy ngồi trước tôi.
地铁|danh từ|Câu động từ có tân ngữ|换 或 下 + 地铁|换地铁 đổi tuyến, 地铁票 vé tàu, 地铁站 ga tàu.|在 这儿 换 地铁;zài zhèr huàn dìtiě;Đổi tàu ở đây.|地铁 里 人 很 多;dìtiě lǐ rén hěn duō;Trong tàu điện rất đông.
公交车|danh từ|Lượng từ|Số + 路 + 公交车|Tuyến xe dùng 路: 5路公交车.|坐 五 路 公交车;zuò wǔ lù gōngjiāochē;Đi xe buýt tuyến 5.|公交车 站 在 哪儿;gōngjiāochē zhàn zài nǎr;Bến xe buýt ở đâu?
出租车|danh từ|Câu động từ có tân ngữ|叫 hoặc 打 + 出租车|Gọi taxi.|请 帮 我 叫 一 辆 出租车;qǐng bāng wǒ jiào yí liàng chūzūchē;Xin gọi giúp tôi một chiếc taxi.|打 出租车 去 要 多少 钱;dǎ chūzūchē qù yào duōshao qián;Đi taxi mất bao nhiêu tiền?
走路|động từ|Khoảng thời gian|走路 + 要 + thời gian|Đi bộ mất bao lâu.|走路 要 十 分钟;zǒulù yào shí fēnzhōng;Đi bộ mất mười phút.|孩子 会 走路 了;háizi huì zǒulù le;Em bé biết đi rồi.
电影院|danh từ|Nơi chốn đứng trước động từ|在 + 电影院 + (门口) + động từ|门口 là trước cửa, chỗ hay hẹn nhau.|我们 在 电影院 门口 见;wǒmen zài diànyǐngyuàn ménkǒu jiàn;Gặp nhau trước cửa rạp nhé.|电影院 里 不 能 打 电话;diànyǐngyuàn lǐ bù néng dǎ diànhuà;Trong rạp không được gọi điện.
那儿|đại từ chỉ nơi chốn|Nơi chốn hóa danh từ người|Người + 那儿|"Chỗ anh ấy".|我 去 朋友 那儿;wǒ qù péngyou nàr;Tôi đến chỗ bạn.|你 的 手机 在 我 那儿;nǐ de shǒujī zài wǒ nàr;Điện thoại của bạn ở chỗ tôi.
照片|danh từ|Câu động từ có tân ngữ|拍 hoặc 照 + 照片|Chụp ảnh. Chụp chung là 合影.|我 拍 了 很 多 照片;wǒ pāi le hěn duō zhàopiàn;Tôi chụp rất nhiều ảnh.|可以 帮 我们 拍 张 照片 吗;kěyǐ bāng wǒmen pāi zhāng zhàopiàn ma;Chụp giúp chúng tôi tấm ảnh được không?
家人|danh từ|Giới từ 跟|跟 + 家人 + 一起 + động từ|Cùng người nhà.|我 跟 家人 一起 过年;wǒ gēn jiārén yìqǐ guònián;Tôi ăn Tết cùng người nhà.|他 给 家人 打 电话;tā gěi jiārén dǎ diànhuà;Anh ấy gọi điện cho người nhà.
口|danh từ|Danh từ làm định ngữ|Nơi + 口|Lối ra vào: 门口 cửa, 出口 lối ra, 入口 lối vào, 路口 ngã tư.|请问 出口 在 哪儿;qǐngwèn chūkǒu zài nǎr;Xin hỏi lối ra ở đâu?|到 路口 往 左 拐;dào lùkǒu wǎng zuǒ guǎi;Đến ngã tư thì rẽ trái.
口|lượng từ|Động tác ngắn|Động từ + 一 + 口|Một miếng, một ngụm.|我 吃 一 口;wǒ chī yì kǒu;Tôi ăn một miếng.|他 喝 了 一 口 水;tā hē le yì kǒu shuǐ;Anh ấy uống một ngụm nước.
爸爸|danh từ|So sánh giống nhau với 一样|跟 + 爸爸 + 一样 + tính từ|Giống như bố.|他 跟 爸爸 一样 高;tā gēn bàba yíyàng gāo;Cậu ấy cao bằng bố.|他 像 爸爸;tā xiàng bàba;Cậu ấy giống bố.
妈妈|danh từ|Giới từ 帮, 给|帮 hoặc 给 + 妈妈 + động từ|Giúp mẹ, làm cho mẹ.|我 帮 妈妈 洗 碗;wǒ bāng māma xǐ wǎn;Tôi giúp mẹ rửa bát.|我 给 妈妈 买 衣服;wǒ gěi māma mǎi yīfu;Tôi mua quần áo cho mẹ.
哥哥|danh từ|So sánh tuổi|哥哥 + 比 + 我 + 大 + số + 岁|Hơn kém tuổi.|哥哥 比 我 大 五 岁;gēge bǐ wǒ dà wǔ suì;Anh trai hơn tôi năm tuổi.|哥哥 结婚 了;gēge jiéhūn le;Anh trai kết hôn rồi.
姐姐|danh từ|So sánh giống nhau với 一样|跟 + 姐姐 + 一样 + tính từ|Giống như chị.|妹妹 跟 姐姐 一样 漂亮;mèimei gēn jiějie yíyàng piàoliang;Em gái đẹp như chị.|姐姐 教 我 唱歌;jiějie jiāo wǒ chànggē;Chị dạy tôi hát.
弟弟|danh từ|Câu sai khiến|让 或 叫 + 弟弟 + động từ|Bảo em trai làm gì.|妈妈 让 弟弟 去 睡觉;māma ràng dìdi qù shuìjiào;Mẹ bảo em trai đi ngủ.|弟弟 比 我 高;dìdi bǐ wǒ gāo;Em trai cao hơn tôi.
妹妹|danh từ|Hành động đang diễn ra|妹妹 + (正)在 + động từ|Em gái đang làm gì.|妹妹 在 写 作业;mèimei zài xiě zuòyè;Em gái đang làm bài tập.|我 送 妹妹 去 学校;wǒ sòng mèimei qù xuéxiào;Tôi đưa em gái đến trường.
他们|đại từ|Đại từ nhân xưng|他们 + 俩 或 số + 个|Hai người họ là 他们俩.|他们 俩 是 同学;tāmen liǎ shì tóngxué;Hai người họ là bạn học.|他们 家 很 大;tāmen jiā hěn dà;Nhà họ rất to.
和|giới từ|Giới từ 跟|和 + người + (一起) + động từ|Cùng với ai, dùng như 跟.|我 和 朋友 一起 学习;wǒ hé péngyou yìqǐ xuéxí;Tôi học cùng bạn.|这 个 和 那 个 一样;zhè ge hé nà ge yíyàng;Cái này giống cái kia.
谁|đại từ|Đại từ phiếm chỉ|谁 + 都|"Ai cũng".|谁 都 喜欢 他;shéi dōu xǐhuan tā;Ai cũng thích anh ấy.|谁 都 不 知道;shéi dōu bù zhīdào;Không ai biết cả.
谁|đại từ nghi vấn|Sở hữu với 的|谁 + 的 + danh từ|Của ai.|这 是 谁 的 手机;zhè shì shéi de shǒujī;Đây là điện thoại của ai?
多大|cụm từ nghi vấn|Lựa chọn khi mua đồ|多大 + 号, 的|Không chỉ tuổi: hỏi cỡ, độ lớn.|你 穿 多大 号 的 鞋;nǐ chuān duō dà hào de xié;Bạn đi giày cỡ bao nhiêu?|你 家 多大;nǐ jiā duō dà;Nhà bạn rộng bao nhiêu?
今年|danh từ thời gian|So sánh với 比|今年 + 比 + 去年 + tính từ|So với năm ngoái. 明年 là sang năm.|今年 比 去年 热;jīnnián bǐ qùnián rè;Năm nay nóng hơn năm ngoái.|今年 的 春节 在 二 月;jīnnián de Chūnjié zài èr yuè;Tết năm nay vào tháng hai.
岁|lượng từ|Mốc thời gian|Số + 岁 + 的 时候|"Hồi ... tuổi".|我 六 岁 的 时候 上 学;wǒ liù suì de shíhou shàng xué;Tôi đi học lúc sáu tuổi.|他 比 我 小 一 岁;tā bǐ wǒ xiǎo yí suì;Anh ấy kém tôi một tuổi.
医生|danh từ|Câu sai khiến|医生 + 让 或 叫 + người + động từ|Bác sĩ bảo làm gì.|医生 让 我 多 喝 水;yīshēng ràng wǒ duō hē shuǐ;Bác sĩ bảo tôi uống nhiều nước.|医生 我 头 疼;yīshēng wǒ tóu téng;Thưa bác sĩ, tôi đau đầu.
律师|danh từ|Câu động từ có tân ngữ|请 hoặc 找 + 律师|Thuê luật sư. 律师事务所 là văn phòng luật.|他 想 请 一 位 律师;tā xiǎng qǐng yí wèi lǜshī;Anh ấy muốn thuê một luật sư.|你 可以 问 律师;nǐ kěyǐ wèn lǜshī;Bạn có thể hỏi luật sư.
狗|danh từ|Câu động từ có tân ngữ|养 hoặc 遛 + 狗|养狗 nuôi chó, 遛狗 dắt chó đi dạo.|他 家 养 了 三 只 狗;tā jiā yǎng le sān zhī gǒu;Nhà anh ấy nuôi ba con chó.|爷爷 去 遛 狗 了;yéye qù liù gǒu le;Ông đi dắt chó rồi.
只|phó từ|Phó từ 只|只 + động từ + số lượng|Đọc zhǐ (thanh 3): "chỉ".|我 只 喝 水;wǒ zhǐ hē shuǐ;Tôi chỉ uống nước.|他 只 有 一 个 弟弟;tā zhǐ yǒu yí ge dìdi;Anh ấy chỉ có một em trai.
只|lượng từ|Lượng từ|Số + 只 + 手, 眼睛, 鞋|Một chiếc trong một đôi. Cả đôi là 双.|他 用 两 只 手 拿;tā yòng liǎng zhī shǒu ná;Anh ấy cầm bằng hai tay.
可爱|tính từ|Cụm động từ làm định ngữ|可爱 + 的 + danh từ|Hai âm tiết đứng trước danh từ cần 的.|她 是 可爱 的 孩子;tā shì kě'ài de háizi;Bé là đứa trẻ đáng yêu.|小 猫 可爱 极 了;xiǎo māo kě'ài jí le;Mèo con đáng yêu cực kỳ.
水|danh từ|Lựa chọn khi gọi đồ|热, 冰, 温 + 水|Quán Trung Quốc hay mời nước nóng. 水果 là hoa quả.|请 给 我 一 杯 热 水;qǐng gěi wǒ yì bēi rè shuǐ;Cho tôi xin cốc nước nóng.|我 想 买 水果;wǒ xiǎng mǎi shuǐguǒ;Tôi muốn mua hoa quả.
书|danh từ|Câu động từ có tân ngữ|读 hoặc 念 或 看 + 书|读书 còn có nghĩa là đi học.|他 在 北京 读 书;tā zài Běijīng dú shū;Anh ấy học ở Bắc Kinh.|我 喜欢 看 书;wǒ xǐhuan kàn shū;Tôi thích đọc sách.
姓名|danh từ|Lời nói lịch sự|填 hoặc 写 + 姓名|Dùng trong giấy tờ, trang trọng hơn 名字.|请 在 这儿 填 姓名;qǐng zài zhèr tián xìngmíng;Xin điền họ tên ở đây.
电话|danh từ|Câu động từ có tân ngữ|打, 接 + 电话|打电话 gọi điện, 接电话 nghe máy. Lượng từ 个.|他 没 接 电话;tā méi jiē diànhuà;Anh ấy không nghe máy.|我 给 你 打 电话;wǒ gěi nǐ dǎ diànhuà;Tôi gọi điện cho bạn.
电话号码|danh từ|Câu có hai tân ngữ|告诉 + người + 电话号码|Cho ai số điện thoại.|你 能 告诉 我 你 的 电话号码 吗;nǐ néng gàosu wǒ nǐ de diànhuà hàomǎ ma;Bạn cho tôi số điện thoại được không?
地址|danh từ|Câu có hai tân ngữ|把 + 地址 + 发 + 给 + người|Gửi địa chỉ cho ai, cho tài xế.|你 把 地址 发 给 我;nǐ bǎ dìzhǐ fā gěi wǒ;Bạn gửi địa chỉ cho tôi.|师傅 这 是 地址;shīfu zhè shì dìzhǐ;Bác tài, đây là địa chỉ.
邮箱|danh từ|Câu có hai tân ngữ|发 + 到 + 邮箱|Gửi vào email. Thư điện tử là 邮件.|请 发 到 我 的 邮箱;qǐng fā dào wǒ de yóuxiāng;Xin gửi vào email của tôi.
少|phó từ|Lời khuyên với 多|少 + động từ + (一点儿)|Làm ít đi. Ngược với 多.|你 少 喝 一点儿 酒;nǐ shǎo hē yìdiǎnr jiǔ;Bạn uống ít rượu thôi.|少 说话 多 做 事;shǎo shuōhuà duō zuò shì;Nói ít làm nhiều.
日|danh từ|Danh từ làm định ngữ|日 + danh từ (từ ghép)|生日 sinh nhật, 节日 ngày lễ, 日出 mặt trời mọc.|我们 去 看 日 出;wǒmen qù kàn rì chū;Chúng tôi đi ngắm mặt trời mọc.
山|danh từ|Câu động từ có tân ngữ|爬 + 山|Leo núi.|星期天 我们 去 爬 山;xīngqītiān wǒmen qù pá shān;Chủ nhật chúng tôi đi leo núi.|山 上 很 冷;shān shàng hěn lěng;Trên núi rất lạnh.
河|danh từ|Câu chữ 在|河 + 边, 里|Bờ sông, dưới sông.|他们 在 河 边 散步;tāmen zài hé biān sànbù;Họ đi dạo ở bờ sông.|河 里 有 很 多 鱼;hé lǐ yǒu hěn duō yú;Dưới sông có nhiều cá.
上|danh từ phương vị|Nói thêm về thời gian|上 + 个 + 月, 星期 / 上 + 次|Trước, vừa qua: tháng trước, lần trước.|上 个 月 我 很 忙;shàng ge yuè wǒ hěn máng;Tháng trước tôi rất bận.|上 次 我们 没 见 到;shàng cì wǒmen méi jiàn dào;Lần trước chúng ta không gặp được.
上|động từ|Bổ ngữ kết quả|Động từ + 上|Mặc vào, đóng vào: 穿上, 关上.|请 关 上 门;qǐng guān shàng mén;Xin đóng cửa lại.
下|danh từ phương vị|Nói thêm về thời gian|下 + 个 + 月, 星期 / 下 + 次|Sau, tới.|下 次 我 请 你;xià cì wǒ qǐng nǐ;Lần sau tôi mời bạn.|下 个 星期 见;xià ge xīngqī jiàn;Tuần sau gặp.
下|động từ|Câu động từ có tân ngữ|下 + 雨, 雪|Mưa, tuyết rơi.|外面 下 雨 了;wàimiàn xià yǔ le;Bên ngoài mưa rồi.
下|danh từ phương vị|Câu chữ 在|Vật + 下 (面)|Bên dưới.|猫 在 桌子 下面;māo zài zhuōzi xiàmiàn;Con mèo ở dưới bàn.
休息|động từ|Động tác ngắn|休息 + 休息 / 休息 + thời gian|Lặp kiểu ABAB.|我们 休息 休息 吧;wǒmen xiūxi xiūxi ba;Chúng ta nghỉ chút đi.|休息 十 分钟;xiūxi shí fēnzhōng;Nghỉ mười phút.
饭|danh từ|Mốc thời gian|早, 午, 晚 + 饭|早饭 bữa sáng, 午饭 bữa trưa, 晚饭 bữa tối.|你 吃 早 饭 了 吗;nǐ chī zǎo fàn le ma;Bạn ăn sáng chưa?|饭 后 要 吃 药;fàn hòu yào chī yào;Sau bữa ăn phải uống thuốc.
时间|danh từ|Khoảng thời gian|多 长 + 时间|"Bao lâu".|你 学 了 多 长 时间;nǐ xué le duō cháng shíjiān;Bạn học bao lâu rồi?|时间 不 早 了;shíjiān bù zǎo le;Không còn sớm nữa.
大概|phó từ|Phó từ 大概|大概 + động từ|"Có lẽ", đoán.|他 大概 不 来 了;tā dàgài bù lái le;Có lẽ anh ấy không đến.|大概 要 多 长 时间;dàgài yào duō cháng shíjiān;Mất khoảng bao lâu?
打车|động từ|Khoảng thời gian|打车 + 要 + thời gian, tiền|打 và 车 tách được: 打个车.|打车 要 二十 分钟;dǎchē yào èrshí fēnzhōng;Bắt taxi mất hai mươi phút.|这儿 不 好 打车;zhèr bù hǎo dǎchē;Ở đây khó bắt taxi.
百|số từ|Số đếm|百 + 分 + 之 + số|Phần trăm: 百分之五十 là 50%.|百 分 之 五十 的 学生 是 女 的;bǎi fēn zhī wǔshí de xuésheng shì nǚ de;50% học sinh là nữ.
零|số từ|Câu vị ngữ danh từ|零 + 下 + số + 度|Âm độ. 零食 là đồ ăn vặt, 零钱 tiền lẻ.|今天 零 下 五 度;jīntiān líng xià wǔ dù;Hôm nay âm năm độ.|你 有 零 钱 吗;nǐ yǒu líng qián ma;Bạn có tiền lẻ không?
多|phó từ|Lời khuyên với 多|多 + động từ|Hãy làm nhiều hơn.|你 要 多 休息;nǐ yào duō xiūxi;Bạn phải nghỉ nhiều.|多 听 多 说;duō tīng duō shuō;Nghe nhiều nói nhiều.
多|phó từ|Câu hỏi với từ để hỏi|多 + 长, 高, 远, 大|Hỏi mức độ.|这儿 到 机场 多 远;zhèr dào jīchǎng duō yuǎn;Từ đây đến sân bay bao xa?|你 多 高;nǐ duō gāo;Bạn cao bao nhiêu?
人民币|danh từ|Câu động từ có tân ngữ|换 + 人民币|Đổi sang nhân dân tệ.|我 想 换 一 千 块 人民币;wǒ xiǎng huàn yì qiān kuài rénmínbì;Tôi muốn đổi một nghìn tệ.
元|danh từ|Mốc thời gian|元 + 旦|元旦 là Tết dương lịch 1/1.|元 旦 快乐;Yuán Dàn kuàilè;Chúc mừng năm mới dương lịch.
毛|danh từ|Danh từ làm định ngữ|毛 + danh từ|Lông, len: 毛衣 áo len, 毛巾 khăn mặt.|这 件 毛 衣 很 漂亮;zhè jiàn máo yī hěn piàoliang;Chiếc áo len này rất đẹp.
角|danh từ|Lượng từ|Số + 个 + 角|Góc, sừng.|桌子 有 四 个 角;zhuōzi yǒu sì ge jiǎo;Cái bàn có bốn góc.
分|lượng từ|Giờ giấc|Số + 点 + số + 分|Phút, điểm số.|现在 八 点 十 分;xiànzài bā diǎn shí fēn;Bây giờ tám giờ mười phút.|他 考 了 九十 分;tā kǎo le jiǔshí fēn;Cậu ấy thi được chín mươi điểm.
分|động từ|Câu có hai tân ngữ|分 + 给 + người|Chia cho.|我 分 你 一 半;wǒ fēn nǐ yí bàn;Tôi chia bạn một nửa.
菜单|danh từ|Lời nói lịch sự|有 + tiếng + 菜单|Hỏi thực đơn ngoại ngữ khi du lịch.|有 英文 菜单 吗;yǒu Yīngwén càidān ma;Có thực đơn tiếng Anh không?
鱼|danh từ|Câu động từ có tân ngữ|钓 + 鱼|Câu cá. 年年有余 nói lái với 鱼.|爸爸 喜欢 钓 鱼;bàba xǐhuan diào yú;Bố thích câu cá.
汤|danh từ|Lựa chọn khi gọi đồ|Món + 汤|鸡汤 canh gà, 汤面 mì nước.|妈妈 给 我 做 鸡 汤;māma gěi wǒ zuò jī tāng;Mẹ nấu canh gà cho tôi.
瓶|danh từ|Danh từ làm định ngữ|瓶 + 子 / 花 + 瓶|Cái chai 瓶子, lọ hoa 花瓶.|这 个 花 瓶 很 贵;zhè ge huā píng hěn guì;Lọ hoa này rất đắt.
酸|tính từ|Tả cơ thể|Bộ phận + 酸|Mỏi, nhức.|我 的 腿 很 酸;wǒ de tuǐ hěn suān;Chân tôi rất mỏi.|酸 奶 对 身体 好;suān nǎi duì shēntǐ hǎo;Sữa chua tốt cho sức khỏe.
甜|tính từ|Bổ ngữ trạng thái với 得|笑 得 + 很 + 甜|Ngọt ngào (nụ cười, giọng nói).|她 笑 得 很 甜;tā xiào de hěn tián;Cô ấy cười rất ngọt.|我 要 甜 一点儿 的;wǒ yào tián yìdiǎnr de;Tôi muốn loại ngọt hơn chút.
苦|tính từ|Câu vị ngữ tính từ|日子, 工作 + 很 + 苦|Vất vả, khổ cực. 辛苦了 là "vất vả rồi".|他 的 工作 很 苦;tā de gōngzuò hěn kǔ;Công việc của anh ấy rất vất vả.|你 辛苦 了;nǐ xīnkǔ le;Bạn vất vả rồi.
辣|tính từ|Lựa chọn khi gọi đồ|微, 中, 不 + 辣|微辣 cay nhẹ, 不要辣 không cay. Câu cần khi gọi món.|我 要 微 辣;wǒ yào wēi là;Tôi muốn cay nhẹ.|请 不 要 放 辣;qǐng bú yào fàng là;Xin đừng cho cay.
有点儿|phó từ|Phó từ 有点儿|有点儿 + 不 + tính từ hoặc động từ|"Hơi không...".|我 有点儿 不 舒服;wǒ yǒudiǎnr bù shūfu;Tôi hơi khó chịu.|他 有点儿 不 高兴;tā yǒudiǎnr bù gāoxìng;Anh ấy hơi không vui.
忙|động từ|Hành động đang diễn ra|忙 + (着) + động từ|Bận làm gì. 帮忙 là giúp đỡ.|他 在 忙 工作;tā zài máng gōngzuò;Anh ấy đang bận việc.|你 能 帮 个 忙 吗;nǐ néng bāng ge máng ma;Bạn giúp một việc được không?
高|tính từ|So sánh với 比|A + 比 + B + 高 + (số lượng)|Hơn bao nhiêu thì đặt sau tính từ.|他 比 我 高 五 厘米;tā bǐ wǒ gāo wǔ límǐ;Anh ấy cao hơn tôi năm xăng ti mét.|他 的 汉语 水平 很 高;tā de Hànyǔ shuǐpíng hěn gāo;Trình độ tiếng Trung của anh ấy rất cao.
如果|liên từ|Câu điều kiện|如果 + ... + 的话|Thêm 的话 ở cuối vế điều kiện, khẩu ngữ.|如果 下雨 的话 我们 不 去;rúguǒ xiàyǔ dehuà wǒmen bú qù;Nếu mưa thì chúng ta không đi.
国籍|danh từ|Lời nói lịch sự|填 + 国籍|Mục trên tờ khai, visa.|请 在 这儿 写 国籍;qǐng zài zhèr xiě guójí;Xin viết quốc tịch ở đây.
说|động từ|Câu có mệnh đề|Người + 说 + câu|Tường thuật lời nói: "nói rằng".|他 说 他 不 来;tā shuō tā bù lái;Anh ấy nói anh ấy không đến.|听 说 你 要 去 中国;tīng shuō nǐ yào qù Zhōngguó;Nghe nói bạn sắp đi Trung Quốc.
会|động từ năng nguyện|Khả năng tương lai|会 + động từ + (的)|Sẽ, khả năng xảy ra.|明天 会 下雨;míngtiān huì xiàyǔ;Ngày mai sẽ mưa.|他 会 来 的;tā huì lái de;Anh ấy sẽ đến mà.
会|danh từ|Câu động từ có tân ngữ|开 + 会|Họp. 等一会儿 là đợi một lát.|经理 在 开 会;jīnglǐ zài kāi huì;Giám đốc đang họp.|请 等 一 会儿;qǐng děng yíhuìr;Xin đợi một lát.
新|phó từ|Danh từ làm định ngữ|新 + động từ + 的|Vừa mới.|这 是 我 新 买 的 手机;zhè shì wǒ xīn mǎi de shǒujī;Đây là điện thoại tôi mới mua.|新 年 快乐;xīn nián kuàilè;Chúc mừng năm mới.
地方|danh từ|Đại từ phiếm chỉ|有的 或 有 + 地方|"Có chỗ", một phần.|这 课 我 有 地方 不 懂;zhè kè wǒ yǒu dìfang bù dǒng;Bài này có chỗ tôi không hiểu.|我们 换 个 地方 吧;wǒmen huàn ge dìfang ba;Mình đổi chỗ khác đi.
法语|danh từ|Cách dùng công cụ với 用|用 + 法语 + động từ|Làm gì bằng tiếng Pháp.|她 用 法语 唱歌;tā yòng Fǎyǔ chànggē;Cô ấy hát bằng tiếng Pháp.
纽约|danh từ riêng|Kinh nghiệm với 过|去 + 过 + 纽约|Đã từng đến.|你 去 过 纽约 吗;nǐ qù guo Niǔyuē ma;Bạn từng đến New York chưa?
后|danh từ phương vị|Mốc thời gian|Khoảng thời gian hoặc việc + 后|"Sau khi". 以后 dùng giống vậy.|下 课 后 我 去 找 你;xià kè hòu wǒ qù zhǎo nǐ;Tan học tôi đi tìm bạn.|三 天 后 见;sān tiān hòu jiàn;Ba ngày nữa gặp.
后面|danh từ nơi chốn|Danh từ làm định ngữ|后面 + 的 + danh từ|"... ở phía sau, phần sau".|后面 的 人 是 谁;hòumiàn de rén shì shéi;Người phía sau là ai?|请 看 后面;qǐng kàn hòumiàn;Xin xem phần sau.
里面|danh từ nơi chốn|Danh từ làm định ngữ|里面 + 的 + danh từ|"... ở bên trong". Nói gọn: 里.|里面 的 房间 很 大;lǐmiàn de fángjiān hěn dà;Phòng bên trong rất to.|包 里面 有 什么;bāo lǐmiàn yǒu shénme;Trong túi có gì?
药店|danh từ|Hai động từ liên tiếp|去 + 药店 + 买药|Mua thuốc.|我 去 药店 买 感冒 药;wǒ qù yàodiàn mǎi gǎnmào yào;Tôi đi hiệu thuốc mua thuốc cảm.
常常|phó từ|Phó từ 常常|不 + 常 + động từ|Phủ định bỏ một chữ 常. 经常 nghĩa tương tự.|我 常常 忘 他 的 名字;wǒ chángcháng wàng tā de míngzi;Tôi hay quên tên anh ấy.|这儿 常常 下雨;zhèr chángcháng xiàyǔ;Ở đây hay mưa.
字|danh từ|Câu động từ có tân ngữ|写 hoặc 认 或 打 + 字|写字 viết chữ, 打字 gõ chữ, 签字 ký tên.|请 在 这儿 签 字;qǐng zài zhèr qiān zì;Xin ký tên ở đây.|我 每 天 写 二十 个 字;wǒ měi tiān xiě èrshí ge zì;Mỗi ngày tôi viết hai mươi chữ.
床|danh từ|Câu động từ có tân ngữ|起 + 床|Thức dậy.|我 七 点 起 床;wǒ qī diǎn qǐ chuáng;Tôi dậy lúc bảy giờ.|他 还 没 起 床;tā hái méi qǐ chuáng;Anh ấy vẫn chưa dậy.
打|động từ|Câu động từ có tân ngữ|打 + môn bóng, trò chơi|打篮球 bóng rổ, 打游戏 chơi game. Bóng đá thì 踢足球.|他 喜欢 打 篮球;tā xǐhuan dǎ lánqiú;Anh ấy thích chơi bóng rổ.
打|động từ|Bổ ngữ xu hướng|打 + 开|Mở ra.|请 打 开 书;qǐng dǎ kāi shū;Xin mở sách ra.
年|danh từ|Nói thêm về thời gian|每, 明, 去 + 年|每年 mỗi năm, 明年 sang năm, 过年 ăn Tết.|明 年 我 去 北京 学习;míng nián wǒ qù Běijīng xuéxí;Sang năm tôi đi Bắc Kinh học.|你 回 家 过 年 吗;nǐ huí jiā guò nián ma;Bạn về nhà ăn Tết không?
因为|liên từ|Nguyên nhân với 因为|因为 + lý do + 所以 + kết quả|Tiếng Trung dùng cả cặp 因为... 所以....|因为 下雨 所以 我 没 去;yīnwèi xiàyǔ suǒyǐ wǒ méi qù;Vì mưa nên tôi không đi.
热|động từ|Động tác ngắn|热 + 一下 + đồ ăn|Hâm nóng.|我 去 热 一下 菜;wǒ qù rè yíxià cài;Tôi đi hâm lại món ăn.|天 热 了;tiān rè le;Trời nóng rồi.
渴|tính từ|Bổ ngữ mức độ 死了|渴 + 死 + 了|Khát chết mất.|渴 死 了 有 水 吗;kě sǐ le yǒu shuǐ ma;Khát chết mất, có nước không?
江|danh từ|Câu chữ 在|江 + 边|Bờ sông.|我们 去 江 边 走走;wǒmen qù jiāng biān zǒuzou;Chúng ta ra bờ sông đi dạo.
眼睛|danh từ|Lượng từ|Số + 只 或 双 + 眼睛|Một con mắt 只, một đôi mắt 双.|她 有 一 双 大 眼睛;tā yǒu yì shuāng dà yǎnjing;Cô ấy có đôi mắt to.|闭 上 眼睛;bì shàng yǎnjing;Nhắm mắt lại.
晚|tính từ|Bổ ngữ kết quả|来, 起 + 晚 + 了|Đến muộn, dậy muộn.|我 今天 起 晚 了;wǒ jīntiān qǐ wǎn le;Hôm nay tôi dậy muộn.|早 睡 晚 起;zǎo shuì wǎn qǐ;Ngủ sớm dậy muộn.
平时|danh từ thời gian|So sánh với 比|比 + 平时 + tính từ|So với thường ngày.|今天 比 平时 冷;jīntiān bǐ píngshí lěng;Hôm nay lạnh hơn ngày thường.
骑|động từ|Câu động từ có tân ngữ|骑 + 马, 摩托车|Cưỡi ngựa, đi xe máy.|越南 人 常常 骑 摩托车;Yuènán rén chángcháng qí mótuōchē;Người Việt hay đi xe máy.|我 没 骑 过 马;wǒ méi qí guo mǎ;Tôi chưa từng cưỡi ngựa.
自行车|danh từ|Câu động từ có tân ngữ|租 hoặc 修 + 自行车|Thuê, sửa xe đạp. 共享单车 là xe đạp công cộng.|哪儿 可以 租 自行车;nǎr kěyǐ zū zìxíngchē;Ở đâu thuê được xe đạp?
可是|liên từ|Nối ý trái ngược với 可是|虽然 + A + 可是 + B|"Tuy... nhưng...".|虽然 很 累 可是 我 很 高兴;suīrán hěn lèi kěshì wǒ hěn gāoxìng;Tuy rất mệt nhưng tôi rất vui.
好看|tính từ|Bổ ngữ trạng thái với 得|Động từ + 得 + 很 + 好看|Khen quần áo, chữ viết, người.|你 穿 这 件 很 好看;nǐ chuān zhè jiàn hěn hǎokàn;Bạn mặc cái này rất đẹp.
路|danh từ|Câu động từ có tân ngữ|迷 或 问 + 路|迷路 lạc đường, 问路 hỏi đường, 路上 trên đường.|我 迷 路 了;wǒ mí lù le;Tôi bị lạc đường.|我 在 路 上;wǒ zài lù shàng;Tôi đang trên đường.
跟|giới từ|So sánh giống nhau với 一样|A + 跟 + B + 一样|Giống nhau.|我 的 手机 跟 你 的 一样;wǒ de shǒujī gēn nǐ de yíyàng;Điện thoại của tôi giống của bạn.
跟|động từ|Mệnh lệnh nhẹ|跟 + 着 + người + động từ|Theo sau.|请 跟 我 来;qǐng gēn wǒ lái;Xin đi theo tôi.|跟 着 老师 读;gēn zhe lǎoshī dú;Đọc theo cô giáo.
身份|danh từ|Danh từ làm định ngữ|身份 + 证|Chứng minh thư, căn cước.|请 给 我 看 一下 身份 证;qǐng gěi wǒ kàn yíxià shēnfèn zhèng;Cho tôi xem căn cước.
职业|danh từ|Danh từ làm định ngữ|职业 + danh từ|Chuyên nghiệp.|他 是 职业 运动员;tā shì zhíyè yùndòngyuán;Anh ấy là vận động viên chuyên nghiệp.
年龄|danh từ|Câu vị ngữ tính từ|年龄 + 大, 小|Tuổi lớn, tuổi nhỏ.|他 年龄 太 小 了;tā niánlíng tài xiǎo le;Cậu ấy còn nhỏ tuổi quá.
爱好|động từ|Câu động từ có tân ngữ|爱好 + hoạt động|Động từ: yêu thích, văn viết.|他 从 小 爱好 音乐;tā cóng xiǎo àihào yīnyuè;Anh ấy yêu âm nhạc từ nhỏ.
家庭|danh từ|Danh từ làm định ngữ|家庭 + 作业, 医生, 主妇|家庭作业 bài tập về nhà.|今天 没有 家庭 作业;jīntiān méiyǒu jiātíng zuòyè;Hôm nay không có bài tập về nhà.
父母|danh từ|Giới từ 跟|跟 + 父母 + 一起 + 住|Sống cùng bố mẹ.|我 跟 父母 一起 住;wǒ gēn fùmǔ yìqǐ zhù;Tôi sống cùng bố mẹ.
兄弟姐妹|danh từ|Câu vị ngữ tính từ|兄弟姐妹 + 都 + ...|Nói chung về anh chị em.|我们 兄弟姐妹 都 很 高;wǒmen xiōngdì jiěmèi dōu hěn gāo;Anh chị em chúng tôi đều cao.
大学生|danh từ|Câu chữ 有 chỉ tồn tại|Nơi chốn + 有 + 大学生|Sinh viên năm nhất là 大一学生.|这儿 有 很 多 大学生;zhèr yǒu hěn duō dàxuéshēng;Ở đây có rất nhiều sinh viên.
中学生|danh từ|Lượng từ|Số + 名 + 中学生|名 là lượng từ trang trọng cho người.|他 是 一 名 中学生;tā shì yì míng zhōngxuéshēng;Cậu ấy là một học sinh trung học.
猫|danh từ|Câu động từ có tân ngữ|养 + 猫|Nuôi mèo. 熊猫 là gấu trúc.|我 想 养 一 只 猫;wǒ xiǎng yǎng yì zhī māo;Tôi muốn nuôi một con mèo.|大 熊 猫 很 可爱;dà xióng māo hěn kě'ài;Gấu trúc rất đáng yêu.
功夫|danh từ|Câu chữ 有|没 + 功夫 + động từ|Thời gian rảnh.|我 今天 没 功夫 去;wǒ jīntiān méi gōngfu qù;Hôm nay tôi không rảnh để đi.
`;
// Khuôn chung cho tên nước, món ăn, đồ uống, địa điểm, thứ trong tuần
const T = [
  ['美国 英国 韩国 越南 澳大利亚 巴西 埃及 法国 德国 俄罗斯 日本 菲律宾 南非 西班牙 泰国 新西兰', (h, p, m) => [
    ['danh từ riêng', 'Kinh nghiệm với 过', `去 + 过 + ${h}`, '过 đứng sau động từ: đã từng. Phủ định dùng 没.', `你 去 过 ${h} 吗;nǐ qù guo ${p} ma;Bạn từng đi ${m} chưa?`, `我 没 去 过 ${h};wǒ méi qù guo ${p};Tôi chưa từng đi ${m}.`],
    ['danh từ riêng', 'Giới từ chỉ hướng', `从 + ${h} + 来`, 'Nói ai đến từ nước nào.', `他 是 从 ${h} 来 的;tā shì cóng ${p} lái de;Anh ấy đến từ ${m}.`]]],
  ['鸡肉 羊肉 糖醋鱼 糖醋排骨 麻婆豆腐 西红柿炒蛋 鱼香肉丝 北京烤鸭 炒饭 炒面 面条儿 饺子', (h, p, m) => [
    ['danh từ', 'Gọi món với 来', `来 + 一 + 份 + ${h}`, '来 khi gọi món nghĩa là "cho tôi". 份 là một suất.', `来 一 份 ${h};lái yí fèn ${p};Cho một suất ${m}.`],
    ['danh từ', 'Kinh nghiệm với 过', `吃 + 过 + ${h}`, 'Đã từng ăn chưa.', `你 吃 过 ${h} 吗;nǐ chī guo ${p} ma;Bạn từng ăn ${m} chưa?`]]],
  ['饮料 啤酒 可乐 绿茶 红茶', (h, p, m) => [
    ['danh từ', 'Lựa chọn khi gọi đồ', `冰 + 的 + ${h}`, 'Hỏi đồ lạnh: 有冰的吗.', `有 冰 ${h} 吗;yǒu bīng ${p} ma;Có ${m} lạnh không?`],
    ['danh từ', 'Lời khuyên với 多', `少 + 喝 + ${h}`, '少 trước động từ: làm ít đi.', `晚上 少 喝 ${h};wǎnshang shǎo hē ${p};Buổi tối uống ít ${m} thôi.`]]],
  ['公园 机场 火车站 博物馆 公安局 邮局 饭馆儿 宾馆 厕所 洗手间 药店 取款机 地铁站', (h, p, m) => [
    ['danh từ', 'Hỏi đường', `去 + ${h} + 怎么 走`, 'Câu hỏi đường hay dùng nhất khi du lịch.', `请问 去 ${h} 怎么 走;qǐngwèn qù ${p} zěnme zǒu;Xin hỏi đến ${m} đi thế nào?`],
    ['danh từ', 'Khoảng cách với 离', `${h} + 离 + 这儿 + 远 / 近`, 'Hỏi khoảng cách dùng 离.', `${h} 离 这儿 远 吗;${p} lí zhèr yuǎn ma;${m[0].toUpperCase() + m.slice(1)} cách đây xa không?`]]],
  ['公园 机场 火车站 博物馆', (h, p, m) => [
    ['danh từ', 'Khoảng thời gian', `到 + ${h} + 要 + thời gian`, '要 ở đây là "mất" bao lâu.', `到 ${h} 要 多 长 时间;dào ${p} yào duō cháng shíjiān;Đến ${m} mất bao lâu?`]]],
  ['星期一 星期二 星期三 星期四 星期六 星期天', (h, p, m) => [
    ['danh từ thời gian', 'Phó từ 都', `每 + 个 + ${h} + 都`, 'Lặp lại hằng tuần.', `我 每 个 ${h} 都 学 汉语;wǒ měi ge ${p} dōu xué Hànyǔ;${m[0].toUpperCase() + m.slice(1)} nào tôi cũng học tiếng Trung.`],
    ['danh từ thời gian', 'Nói thêm về thời gian', `上 或 下 + 个 + ${h}`, '上个 là tuần trước, 下个 là tuần sau.', `下 个 ${h} 你 有 时间 吗;xià ge ${p} nǐ yǒu shíjiān ma;${m[0].toUpperCase() + m.slice(1)} tuần sau bạn có thời gian không?`]]],
  ['公共汽车', (h, p, m) => [['danh từ', 'Câu động từ có tân ngữ', `等 + ${h}`, 'Chờ xe. 上车 lên xe, 下车 xuống xe.', `我 在 等 ${h};wǒ zài děng ${p};Tôi đang đợi ${m}.`]]]
];
const info = { 越南: ['Yuènán', 'Việt Nam'] };
for (const l of window.BOOK.split('\n')) { const [, h, p, m] = l.split('|'); if (p) info[h] = [p, m.replace(/^nước /, '').split(/[,(]/)[0].trim()]; }
for (const [hs, f] of T) for (const h of hs.split(' ')) if (info[h]) for (const u of f(h, ...info[h])) M += [h, ...u].join('|') + '\n';
window.MORE = M.replace(/ 或 /g, ' hoặc ');
}
