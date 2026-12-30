// Từ mở rộng quyển 1: lấy ở phần khởi động, hoạt động, chữ Hán, bài đọc của từng bài (không lấy phần ngữ âm).
// bài | từ | pinyin | nghĩa | Hán Việt | mã khuôn, hoặc từ loại~điểm ngữ pháp~cấu trúc~cách dùng | câu;pinyin;nghĩa | câu;pinyin;nghĩa
{
const KH = {
  nuoc: 'danh từ riêng~Danh từ làm định ngữ~Tên nước + danh từ~Thêm 人 phía sau để nói quốc tịch. Đứng trước danh từ khác thì không cần 的.',
  noi: 'danh từ~Câu chữ 在~Địa điểm + 在 + vị trí~Đứng trước 在 để nói nó ở đâu, đứng sau 去 để nói đi đến đó.',
  mon: 'danh từ~Câu động từ có tân ngữ~要 hoặc 吃 + món ăn~Khi gọi món, nói 我要 + số + lượng từ + tên món.',
  uong: 'danh từ~Lượng từ~Số + 杯 hoặc 瓶 + đồ uống~Đếm theo cốc dùng 杯, theo chai dùng 瓶.',
  tt: 'tính từ~Câu vị ngữ tính từ~Chủ ngữ + 很 + tính từ~Nối thẳng với chủ ngữ qua 很, không dùng 是.',
  thu: 'danh từ thời gian~Ngày tháng và thứ~星期 + số~Lệch một số so với tiếng Việt. Đứng trước động từ.',
  tn: 'danh từ~Sở hữu với 的~Người + 的 + danh từ~Nói thông tin của ai thì người đó đứng trước 的.'
};
const X = `
2|越南
2|姓名|xìngmíng|họ tên|tính danh|tn|请 写 你 的 姓名;qǐng xiě nǐ de xìngmíng;Xin viết họ tên của bạn.|这 是 他 的 姓名;zhè shì tā de xìngmíng;Đây là họ tên của anh ấy.
2|澳大利亚|Àodàlìyà|nước Úc|Úc Đại Lợi Á|nuoc|她 是 澳大利亚 人;tā shì Àodàlìyà rén;Cô ấy là người Úc.|澳大利亚 很 大;Àodàlìyà hěn dà;Nước Úc rất rộng.
2|巴西|Bāxī|nước Brazil|Ba Tây|nuoc|他 是 巴西 人;tā shì Bāxī rén;Anh ấy là người Brazil.|巴西 咖啡 很 有名;Bāxī kāfēi hěn yǒumíng;Cà phê Brazil rất nổi tiếng.
2|埃及|Āijí|nước Ai Cập|Ai Cập|nuoc|我 想 去 埃及;wǒ xiǎng qù Āijí;Tôi muốn đi Ai Cập.|他 不 是 埃及 人;tā bú shì Āijí rén;Anh ấy không phải người Ai Cập.
2|法国|Fǎguó|nước Pháp|Pháp Quốc|nuoc|大卫 是 法国 人;Dàwèi shì Fǎguó rén;David là người Pháp.|我 喜欢 法国 菜;wǒ xǐhuan Fǎguó cài;Tôi thích món ăn Pháp.
2|德国|Déguó|nước Đức|Đức Quốc|nuoc|我们 老师 是 德国 人;wǒmen lǎoshī shì Déguó rén;Thầy giáo chúng tôi là người Đức.|德国 啤酒 很 好喝;Déguó píjiǔ hěn hǎohē;Bia Đức rất ngon.
2|俄罗斯|Éluósī|nước Nga|Nga La Tư|nuoc|他 有 俄罗斯 朋友;tā yǒu Éluósī péngyou;Anh ấy có bạn người Nga.|俄罗斯 很 远;Éluósī hěn yuǎn;Nước Nga rất xa.
2|日本|Rìběn|nước Nhật|Nhật Bản|nuoc|你 是 日本 人 吗;nǐ shì Rìběn rén ma;Bạn là người Nhật à?|我 喜欢 日本 电影;wǒ xǐhuan Rìběn diànyǐng;Tôi thích phim Nhật.
2|菲律宾|Fēilǜbīn|nước Philippines|Phi Luật Tân|nuoc|她 是 菲律宾 人;tā shì Fēilǜbīn rén;Cô ấy là người Philippines.|菲律宾 在 越南 对面;Fēilǜbīn zài Yuènán duìmiàn;Philippines ở phía đối diện Việt Nam.
2|南非|Nánfēi|nước Nam Phi|Nam Phi|nuoc|他 从 南非 来;tā cóng Nánfēi lái;Anh ấy đến từ Nam Phi.|我 认识 一 个 南非 人;wǒ rènshi yí ge Nánfēi rén;Tôi quen một người Nam Phi.
2|西班牙|Xībānyá|nước Tây Ban Nha|Tây Ban Nha|nuoc|玛丽 是 西班牙 人;Mǎlì shì Xībānyá rén;Mary là người Tây Ban Nha.|你 去 西班牙 吗;nǐ qù Xībānyá ma;Bạn đi Tây Ban Nha à?
2|泰国|Tàiguó|nước Thái Lan|Thái Quốc|nuoc|泰国 很 近;Tàiguó hěn jìn;Thái Lan rất gần.|泰国 菜 有点儿 辣;Tàiguó cài yǒudiǎnr là;Món Thái hơi cay.
2|新西兰|Xīnxīlán|nước New Zealand|Tân Tây Lan|nuoc|他 是 新西兰 留学生;tā shì Xīnxīlán liúxuéshēng;Anh ấy là du học sinh New Zealand.|新西兰 很 漂亮;Xīnxīlán hěn piàoliang;New Zealand rất đẹp.
3|电话|diànhuà|điện thoại|điện thoại|tn|这 是 我 的 电话;zhè shì wǒ de diànhuà;Đây là số điện thoại của tôi.|他 没有 电话;tā méiyǒu diànhuà;Anh ấy không có điện thoại.
3|电话号码|diànhuà hàomǎ|số điện thoại|điện thoại hiệu mã|tn|你 的 电话号码 是 多少;nǐ de diànhuà hàomǎ shì duōshao;Số điện thoại của bạn là bao nhiêu?|我 有 他 的 电话号码;wǒ yǒu tā de diànhuà hàomǎ;Tôi có số điện thoại của anh ấy.
3|地址|dìzhǐ|địa chỉ|địa chỉ|tn|请问 你们 公司 的 地址 是 什么;qǐngwèn nǐmen gōngsī de dìzhǐ shì shénme;Xin hỏi địa chỉ công ty các bạn là gì?|这 是 学校 的 地址;zhè shì xuéxiào de dìzhǐ;Đây là địa chỉ của trường.
3|邮箱|yóuxiāng|hòm thư, email|bưu sương|tn|这 是 我 的 邮箱;zhè shì wǒ de yóuxiāng;Đây là email của tôi.|你 有 邮箱 吗;nǐ yǒu yóuxiāng ma;Bạn có email không?
3|少|shǎo|ít|thiểu|tt|今天 人 很 少;jīntiān rén hěn shǎo;Hôm nay rất ít người.|这 碗 面 太 少 了;zhè wǎn miàn tài shǎo le;Bát mì này ít quá.
3|日|rì|ngày, mặt trời|nhật|danh từ~Ngày tháng và thứ~Số + 月 + số + 日~Dùng khi viết ngày. Khi nói thì dùng 号.|今天 七 月 二十 日;jīntiān qī yuè èrshí rì;Hôm nay ngày 20 tháng 7.|他 三 月 二 日 去 北京;tā sān yuè èr rì qù Běijīng;Ngày 2 tháng 3 anh ấy đi Bắc Kinh.
3|山|shān|núi|sơn|danh từ~Câu chữ 有 chỉ tồn tại~Nơi chốn + 有 + 山~Hình ba ngọn núi. Lượng từ là 座.|学校 后面 有 山;xuéxiào hòumiàn yǒu shān;Phía sau trường có núi.|那 儿 的 山 很 高;nàr de shān hěn gāo;Núi ở đó rất cao.
3|河|hé|sông|hà|danh từ~Câu chữ 有 chỉ tồn tại~Nơi chốn + 有 + 河~氵(nước) gợi nghĩa, 可 gợi âm. Lượng từ là 条.|我 家 附近 有 河;wǒ jiā fùjìn yǒu hé;Gần nhà tôi có sông.|这 条 河 很 长;zhè tiáo hé hěn cháng;Con sông này rất dài.
3|上|shàng|trên, lên|thượng|danh từ phương vị~Câu chữ 在~Vật + 上~Đứng SAU vật: trên bàn là 桌子上.|书 在 桌子 上;shū zài zhuōzi shàng;Sách ở trên bàn.|名片 上 有 电话号码;míngpiàn shàng yǒu diànhuà hàomǎ;Trên danh thiếp có số điện thoại.
3|上|shàng|trên, lên|thượng|động từ~Câu động từ có tân ngữ~上 + xe, lớp, trường~Lên xe là 上车, đi học là 上学, lên lớp là 上课.|他 在 英国 上 大学;tā zài Yīngguó shàng dàxué;Anh ấy học đại học ở Anh.|请 上 车;qǐng shàng chē;Mời lên xe.
3|下|xià|dưới, xuống|hạ|động từ~Câu động từ có tân ngữ~下 + xe, lớp~Xuống xe là 下车, tan học là 下课.|我 在 这儿 下 车;wǒ zài zhèr xià chē;Tôi xuống xe ở đây.|我们 下 课 了;wǒmen xià kè le;Chúng tôi tan học rồi.
3|休息|xiūxi|nghỉ ngơi|hưu tức|động từ~Thời gian đứng trước động từ~Thời gian + 休息~休 = 亻 (người) dựa vào 木 (cây): nghỉ.|我 星期天 休息;wǒ xīngqītiān xiūxi;Chủ nhật tôi nghỉ.|你 休息 一下 吧;nǐ xiūxi yíxià ba;Bạn nghỉ một chút đi.
3|饭|fàn|cơm, bữa ăn|phạn|danh từ~Câu động từ có tân ngữ~吃 hoặc 做 + 饭~吃饭 là ăn cơm nói chung. Cơm trắng là 米饭.|我们 去 吃 饭 吧;wǒmen qù chī fàn ba;Chúng ta đi ăn cơm đi.|爸爸 在 做 饭;bàba zài zuò fàn;Bố đang nấu cơm.
3|时间|shíjiān|thời gian|thời gian|danh từ~Câu chữ 有~有 hoặc 没有 + 时间~Nói có hay không có thời gian.|你 有 时间 吗;nǐ yǒu shíjiān ma;Bạn có thời gian không?|我 今天 没有 时间;wǒ jīntiān méiyǒu shíjiān;Hôm nay tôi không có thời gian.
4|公园|gōngyuán|công viên|công viên|noi|公园 在 学校 附近;gōngyuán zài xuéxiào fùjìn;Công viên ở gần trường.|我们 去 公园 吧;wǒmen qù gōngyuán ba;Chúng ta đi công viên đi.
4|机场|jīchǎng|sân bay|cơ trường|noi|师傅 我 去 机场;shīfu wǒ qù jīchǎng;Bác tài, tôi đến sân bay.|机场 远 不 远;jīchǎng yuǎn bu yuǎn;Sân bay có xa không?
4|火车站|huǒchēzhàn|ga tàu hỏa|hỏa xa trạm|noi|请问 火车站 在 哪儿;qǐngwèn huǒchēzhàn zài nǎr;Xin hỏi ga tàu ở đâu?|我 坐 地铁 去 火车站;wǒ zuò dìtiě qù huǒchēzhàn;Tôi đi tàu điện ngầm đến ga tàu.
4|博物馆|bówùguǎn|viện bảo tàng|bác vật quán|noi|博物馆 在 人民 广场;bówùguǎn zài Rénmín Guǎngchǎng;Bảo tàng ở Quảng trường Nhân dân.|你 想 去 博物馆 吗;nǐ xiǎng qù bówùguǎn ma;Bạn muốn đi bảo tàng không?
4|公安局|gōng'ānjú|đồn công an|công an cục|noi|公安局 在 银行 对面;gōng'ānjú zài yínháng duìmiàn;Đồn công an ở đối diện ngân hàng.|请问 公安局 怎么 走;qǐngwèn gōng'ānjú zěnme zǒu;Xin hỏi đến đồn công an đi thế nào?
4|邮局|yóujú|bưu điện|bưu cục|noi|书店 在 邮局 对面;shūdiàn zài yóujú duìmiàn;Hiệu sách ở đối diện bưu điện.|附近 有 没有 邮局;fùjìn yǒu méiyǒu yóujú;Gần đây có bưu điện không?
4|饭馆儿|fànguǎnr|quán ăn|phạn quán nhi|noi|那 家 饭馆儿 很 便宜;nà jiā fànguǎnr hěn piányi;Quán ăn kia rất rẻ.|饭馆儿 就 在 前面;fànguǎnr jiù zài qiánmiàn;Quán ăn ở ngay phía trước.
4|宾馆|bīnguǎn|khách sạn|tân quán|noi|我们 的 宾馆 在 这儿;wǒmen de bīnguǎn zài zhèr;Khách sạn của chúng tôi ở đây.|这 家 宾馆 贵 不 贵;zhè jiā bīnguǎn guì bu guì;Khách sạn này có đắt không?
4|厕所|cèsuǒ|nhà vệ sinh|xí sở|noi|请问 厕所 在 哪儿;qǐngwèn cèsuǒ zài nǎr;Xin hỏi nhà vệ sinh ở đâu?|这儿 没有 厕所;zhèr méiyǒu cèsuǒ;Ở đây không có nhà vệ sinh.
4|洗手间|xǐshǒujiān|phòng vệ sinh (lịch sự)|tẩy thủ gian|noi|洗手间 在 右面;xǐshǒujiān zài yòumiàn;Phòng vệ sinh ở bên phải.|我 去 一下 洗手间;wǒ qù yíxià xǐshǒujiān;Tôi đi vệ sinh một lát.
4|公共汽车|gōnggòng qìchē|xe buýt|công cộng khí xa|danh từ~Hai động từ liên tiếp~坐 + phương tiện + 去 + nơi chốn~Cách nói đầy đủ của 公交车.|我 坐 公共汽车 去 公园;wǒ zuò gōnggòng qìchē qù gōngyuán;Tôi đi xe buýt đến công viên.|公共汽车 来 了;gōnggòng qìchē lái le;Xe buýt đến rồi.
4|打车|dǎchē|bắt taxi|đả xa|động từ~Hai động từ liên tiếp~打车 + 去 + nơi chốn~Khẩu ngữ, gồm cả gọi xe qua app.|我们 打车 去 机场;wǒmen dǎchē qù jīchǎng;Chúng tôi bắt taxi đến sân bay.|打车 太 贵 了;dǎchē tài guì le;Bắt taxi đắt quá.
4|大概|dàgài|khoảng, có lẽ|đại khái|phó từ~Hỏi giá tiền~大概 + số lượng~Đứng trước con số để nói ước chừng.|大概 五十 块 钱;dàgài wǔshí kuài qián;Khoảng năm mươi tệ.|他 大概 三十 岁;tā dàgài sānshí suì;Anh ấy khoảng ba mươi tuổi.
4|百|bǎi|trăm|bách|số từ~Số đếm~Số + 百~Một trăm phải nói đủ 一百, không nói trống 百.|这 个 一 百 块;zhè ge yì bǎi kuài;Cái này một trăm tệ.|学校 有 两 百 个 学生;xuéxiào yǒu liǎng bǎi ge xuésheng;Trường có hai trăm học sinh.
4|零|líng|số không|linh|số từ~Số đếm~百 + 零 + số~Số không ở giữa phải đọc: 105 là 一百零五.|一共 一 百 零 五 块;yígòng yì bǎi líng wǔ kuài;Tổng cộng một trăm linh năm tệ.|我 的 电话 有 两 个 零;wǒ de diànhuà yǒu liǎng ge líng;Số điện thoại của tôi có hai số không.
4|多|duō|nhiều|đa|tính từ~Câu vị ngữ tính từ~很 + 多 + (danh từ)~Trước danh từ phải nói 很多, không nói trống 多.|公园 人 很 多;gōngyuán rén hěn duō;Công viên rất đông người.|我 有 很 多 书;wǒ yǒu hěn duō shū;Tôi có rất nhiều sách.
4|人民币|rénmínbì|nhân dân tệ|nhân dân tệ|danh từ~Hỏi giá tiền~有 hoặc 要 + 人民币~Tên đồng tiền Trung Quốc.|我 没有 人民币;wǒ méiyǒu rénmínbì;Tôi không có nhân dân tệ.|这 是 五十 块 人民币;zhè shì wǔshí kuài rénmínbì;Đây là năm mươi tệ.
4|元|yuán|tệ, đồng (khi viết)|nguyên|lượng từ~Hỏi giá tiền~Số + 元~Dùng khi viết, trên bảng giá. Khi nói dùng 块.|一 碗 面 十五 元;yì wǎn miàn shíwǔ yuán;Một bát mì mười lăm tệ.|这 本 书 三十 元;zhè běn shū sānshí yuán;Quyển sách này ba mươi tệ.
4|毛|máo|hào (1/10 tệ), khi nói|mao|lượng từ~Hỏi giá tiền~Số + 块 + số + 毛~Khi viết là 角. 10 毛 = 1 块.|苹果 三 块 五 毛;píngguǒ sān kuài wǔ máo;Táo ba tệ năm hào.|一共 八 毛 钱;yígòng bā máo qián;Tổng cộng tám hào.
4|角|jiǎo|hào (1/10 tệ), khi viết|giác|lượng từ~Hỏi giá tiền~Số + 元 + số + 角~In trên tiền. Khi nói dùng 毛.|两 元 五 角;liǎng yuán wǔ jiǎo;Hai tệ năm hào.|这 是 五 角 钱;zhè shì wǔ jiǎo qián;Đây là năm hào.
4|分|fēn|xu (1/100 tệ)|phân|lượng từ~Hỏi giá tiền~Số + 分~10 分 = 1 毛. Còn có nghĩa là phút, điểm.|我 一 分 钱 也 没有;wǒ yì fēn qián yě méiyǒu;Tôi không có lấy một xu.|十 分 是 一 毛;shí fēn shì yì máo;Mười xu là một hào.
5|水
5|菜单|càidān|thực đơn|thái đơn|danh từ~Câu động từ có tân ngữ~看 hoặc 要 + 菜单~Từ cần nhất khi vào quán ăn.|请 给 我 菜单;qǐng gěi wǒ càidān;Xin đưa tôi thực đơn.|我 看 一下 菜单;wǒ kàn yíxià càidān;Tôi xem thực đơn một chút.
5|鸡肉|jīròu|thịt gà|kê nhục|mon|我 喜欢 吃 鸡肉;wǒ xǐhuan chī jīròu;Tôi thích ăn thịt gà.|你 要 鸡肉 还是 牛肉;nǐ yào jīròu háishi niúròu;Bạn muốn thịt gà hay thịt bò?
5|羊肉|yángròu|thịt cừu, thịt dê|dương nhục|mon|他 不 吃 羊肉;tā bù chī yángròu;Anh ấy không ăn thịt cừu.|羊肉 多少 钱;yángròu duōshao qián;Thịt cừu bao nhiêu tiền?
5|鱼|yú|cá|ngư|danh từ~Lượng từ~Số + 条 + 鱼~Con cá đếm bằng 条.|妈妈 做 的 鱼 很 好吃;māma zuò de yú hěn hǎochī;Món cá mẹ nấu rất ngon.|我 要 一 条 鱼;wǒ yào yì tiáo yú;Tôi muốn một con cá.
5|糖醋鱼|tángcùyú|cá sốt chua ngọt|đường thố ngư|mon|我们 要 一 个 糖醋鱼;wǒmen yào yí ge tángcùyú;Cho chúng tôi một món cá sốt chua ngọt.|糖醋鱼 又 酸 又 甜;tángcùyú yòu suān yòu tián;Cá sốt chua ngọt vừa chua vừa ngọt.
5|糖醋排骨|tángcù páigǔ|sườn xào chua ngọt|đường thố bài cốt|mon|我 要 一 个 糖醋排骨;wǒ yào yí ge tángcù páigǔ;Cho tôi một món sườn xào chua ngọt.|妹妹 喜欢 吃 糖醋排骨;mèimei xǐhuan chī tángcù páigǔ;Em gái thích ăn sườn xào chua ngọt.
5|麻婆豆腐|mápó dòufu|đậu phụ Tứ Xuyên|ma bà đậu hủ|mon|麻婆豆腐 很 辣;mápó dòufu hěn là;Đậu phụ Tứ Xuyên rất cay.|你 吃 麻婆豆腐 吗;nǐ chī mápó dòufu ma;Bạn ăn đậu phụ Tứ Xuyên không?
5|西红柿炒蛋|xīhóngshì chǎodàn|trứng xào cà chua|tây hồng thị sao đản|mon|西红柿炒蛋 不 贵;xīhóngshì chǎodàn bú guì;Trứng xào cà chua không đắt.|我 会 做 西红柿炒蛋;wǒ huì zuò xīhóngshì chǎodàn;Tôi biết nấu trứng xào cà chua.
5|鱼香肉丝|yúxiāng ròusī|thịt sợi xào kiểu Tứ Xuyên|ngư hương nhục ty|mon|鱼香肉丝 好吃 吗;yúxiāng ròusī hǎochī ma;Thịt sợi xào Tứ Xuyên ngon không?|鱼香肉丝 里 没有 鱼;yúxiāng ròusī lǐ méiyǒu yú;Trong món thịt sợi này không có cá.
5|北京烤鸭|Běijīng kǎoyā|vịt quay Bắc Kinh|Bắc Kinh khảo áp|mon|北京烤鸭 非常 有名;Běijīng kǎoyā fēicháng yǒumíng;Vịt quay Bắc Kinh vô cùng nổi tiếng.|我 想 吃 北京烤鸭;wǒ xiǎng chī Běijīng kǎoyā;Tôi muốn ăn vịt quay Bắc Kinh.
5|炒饭|chǎofàn|cơm rang|sao phạn|mon|我 要 一 碗 炒饭;wǒ yào yì wǎn chǎofàn;Tôi muốn một bát cơm rang.|蛋 炒饭 多少 钱;dàn chǎofàn duōshao qián;Cơm rang trứng bao nhiêu tiền?
5|炒面|chǎomiàn|mì xào|sao miến|mon|他 吃 炒面 我 吃 炒饭;tā chī chǎomiàn wǒ chī chǎofàn;Anh ấy ăn mì xào, tôi ăn cơm rang.|这儿 的 炒面 很 有名;zhèr de chǎomiàn hěn yǒumíng;Mì xào ở đây rất nổi tiếng.
5|面条儿|miàntiáor|mì sợi|miến điều nhi|mon|我 吃 一 碗 面条儿;wǒ chī yì wǎn miàntiáor;Tôi ăn một bát mì.|你 喜欢 面条儿 还是 米饭;nǐ xǐhuan miàntiáor háishi mǐfàn;Bạn thích mì hay cơm?
5|饺子|jiǎozi|sủi cảo|giảo tử|mon|我们 都 喜欢 吃 饺子;wǒmen dōu xǐhuan chī jiǎozi;Chúng tôi đều thích ăn sủi cảo.|我 要 十 个 饺子;wǒ yào shí ge jiǎozi;Tôi muốn mười cái sủi cảo.
5|汤|tāng|canh, súp|thang|danh từ~Lượng từ~Số + 碗 + 汤~Tiếng Trung nói 喝汤 (uống canh), không nói 吃汤.|我 想 喝 汤;wǒ xiǎng hē tāng;Tôi muốn ăn canh.|再 要 一 碗 汤;zài yào yì wǎn tāng;Cho thêm một bát canh.
5|饮料|yǐnliào|đồ uống|ẩm liệu|uong|你 喝 什么 饮料;nǐ hē shénme yǐnliào;Bạn uống đồ uống gì?|我 不 要 饮料;wǒ bú yào yǐnliào;Tôi không cần đồ uống.
5|啤酒|píjiǔ|bia|ti tửu|uong|我们 要 两 瓶 啤酒;wǒmen yào liǎng píng píjiǔ;Chúng tôi muốn hai chai bia.|他 不 喝 啤酒;tā bù hē píjiǔ;Anh ấy không uống bia.
5|可乐|kělè|coca cola|khả lạc|uong|我 要 一 杯 可乐;wǒ yào yì bēi kělè;Tôi muốn một cốc coca.|你 喝 可乐 还是 喝 水;nǐ hē kělè háishi hē shuǐ;Bạn uống coca hay uống nước?
5|绿茶|lǜchá|trà xanh|lục trà|uong|爸爸 喜欢 喝 绿茶;bàba xǐhuan hē lǜchá;Bố thích uống trà xanh.|绿茶 有点儿 苦;lǜchá yǒudiǎnr kǔ;Trà xanh hơi đắng.
5|红茶|hóngchá|trà đen, hồng trà|hồng trà|uong|我 要 一 杯 红茶;wǒ yào yì bēi hóngchá;Tôi muốn một cốc hồng trà.|你 喜欢 红茶 还是 绿茶;nǐ xǐhuan hóngchá háishi lǜchá;Bạn thích hồng trà hay trà xanh?
5|瓶|píng|chai, lọ|bình|lượng từ~Lượng từ~Số + 瓶 + đồ uống~Đếm đồ uống theo chai.|我 要 一 瓶 水;wǒ yào yì píng shuǐ;Tôi muốn một chai nước.|一 瓶 可乐 三 块 钱;yì píng kělè sān kuài qián;Một chai coca ba tệ.
5|酸|suān|chua|toan|tt|这 个 苹果 很 酸;zhè ge píngguǒ hěn suān;Quả táo này rất chua.|我 不 喜欢 吃 酸 的;wǒ bù xǐhuan chī suān de;Tôi không thích ăn đồ chua.
5|甜|tián|ngọt|điềm|tt|奶茶 太 甜 了;nǎichá tài tián le;Trà sữa ngọt quá.|这 个 不 甜;zhè ge bù tián;Cái này không ngọt.
5|苦|kǔ|đắng, khổ|khổ|tt|咖啡 很 苦;kāfēi hěn kǔ;Cà phê rất đắng.|这 杯 茶 苦 不 苦;zhè bēi chá kǔ bu kǔ;Cốc trà này có đắng không?
5|辣|là|cay|lạt|tt|四川 菜 很 辣;Sìchuān cài hěn là;Món Tứ Xuyên rất cay.|我 不 吃 辣 的;wǒ bù chī là de;Tôi không ăn đồ cay.
5|有点儿|yǒudiǎnr|hơi, có chút|hữu điểm nhi|phó từ~Phó từ 有点儿~有点儿 + tính từ~Đứng TRƯỚC tính từ, thường chê nhẹ. Khác 一点儿 đứng sau.|这 个 菜 有点儿 辣;zhè ge cài yǒudiǎnr là;Món này hơi cay.|我 有点儿 饿;wǒ yǒudiǎnr è;Tôi hơi đói.
5|忙|máng|bận|mang|tt|老师 今天 很 忙;lǎoshī jīntiān hěn máng;Hôm nay cô giáo rất bận.|你 忙 不 忙;nǐ máng bu máng;Bạn có bận không?
5|高|gāo|cao|cao|tt|我 哥哥 很 高;wǒ gēge hěn gāo;Anh trai tôi rất cao.|你 弟弟 高 不 高;nǐ dìdi gāo bu gāo;Em trai bạn có cao không?
6|如果|rúguǒ|nếu|như quả|liên từ~Câu điều kiện~如果 + điều kiện, (就) + kết quả~Vế 如果 luôn đứng trước. Vế sau hay có 就.|如果 你 有 空儿 我们 去 看 电影;rúguǒ nǐ yǒu kòngr wǒmen qù kàn diànyǐng;Nếu bạn rảnh, chúng ta đi xem phim.|如果 太 远 我 就 不 去;rúguǒ tài yuǎn wǒ jiù bú qù;Nếu xa quá thì tôi không đi.
6|国籍|guójí|quốc tịch|quốc tịch|tn|他 的 国籍 是 什么;tā de guójí shì shénme;Quốc tịch của anh ấy là gì?|我 是 越南 国籍;wǒ shì Yuènán guójí;Tôi quốc tịch Việt Nam.
6|说|shuō|nói|thuyết|động từ~Câu động từ có tân ngữ~说 + ngôn ngữ hoặc lời nói~Nói tiếng gì, nói điều gì.|他 说 英语;tā shuō Yīngyǔ;Anh ấy nói tiếng Anh.|这 个 汉语 怎么 说;zhè ge Hànyǔ zěnme shuō;Cái này tiếng Trung nói thế nào?
6|会|huì|biết (làm gì), sẽ|hội|động từ năng nguyện~Động từ năng nguyện~会 + động từ~Biết làm nhờ học: ngôn ngữ, nấu ăn, lái xe.|我 会 说 一点儿 汉语;wǒ huì shuō yìdiǎnr Hànyǔ;Tôi biết nói một chút tiếng Trung.|他 不 会 做 饭;tā bú huì zuò fàn;Anh ấy không biết nấu cơm.
6|新|xīn|mới|tân|tính từ~Tính từ làm định ngữ~新 + danh từ~Đứng ngay trước danh từ, không cần 的.|她 是 我 的 新 朋友;tā shì wǒ de xīn péngyou;Cô ấy là bạn mới của tôi.|我们 有 一 个 新 老师;wǒmen yǒu yí ge xīn lǎoshī;Chúng tôi có một giáo viên mới.
6|地方|dìfang|nơi, chỗ|địa phương|danh từ~Câu hỏi với từ để hỏi~什么 + 地方~什么地方 là "nơi nào", nghĩa như 哪儿.|你 在 什么 地方 工作;nǐ zài shénme dìfang gōngzuò;Bạn làm việc ở nơi nào?|这 个 地方 很 漂亮;zhè ge dìfang hěn piàoliang;Chỗ này rất đẹp.
6|法语|Fǎyǔ|tiếng Pháp|Pháp ngữ|danh từ~Câu động từ có tân ngữ~学, 教, 说 + 法语~Tên ngôn ngữ là tên nước + 语.|他 在 大学 教 法语;tā zài dàxué jiāo Fǎyǔ;Anh ấy dạy tiếng Pháp ở trường đại học.|你 会 说 法语 吗;nǐ huì shuō Fǎyǔ ma;Bạn biết nói tiếng Pháp không?
6|纽约|Niǔyuē|New York|Nữu Ước|danh từ riêng~Câu chữ 在~在 hoặc 去 + địa danh~Tên địa danh đứng thẳng sau 在, 去.|他 家 在 纽约;tā jiā zài Niǔyuē;Nhà anh ấy ở New York.|她 在 纽约 学习;tā zài Niǔyuē xuéxí;Cô ấy học ở New York.
7|后|hòu|sau, phía sau|hậu|danh từ phương vị~Giới từ chỉ hướng~往 + 后 + động từ~Trái nghĩa với 前. Chỉ vị trí thì nói 后面.|请 往 后 走;qǐng wǎng hòu zǒu;Xin đi về phía sau.|往 后 看 就 是 银行;wǎng hòu kàn jiù shì yínháng;Nhìn ra sau là thấy ngân hàng.
7|后面|hòumiàn|phía sau|hậu diện|danh từ nơi chốn~Câu chữ 在~A + 在 + B + 后面~Đứng SAU mốc: sau trường là 学校后面.|超市 在 书店 后面;chāoshì zài shūdiàn hòumiàn;Siêu thị ở phía sau hiệu sách.|后面 有 一 个 公园;hòumiàn yǒu yí ge gōngyuán;Phía sau có một công viên.
7|里面|lǐmiàn|bên trong|lý diện|danh từ nơi chốn~Câu chữ 在~A + 在 + B + 里面~Đứng SAU mốc: trong trường là 学校里面.|书店 在 大学 里面;shūdiàn zài dàxué lǐmiàn;Hiệu sách ở bên trong trường đại học.|里面 有 很 多 人;lǐmiàn yǒu hěn duō rén;Bên trong có rất nhiều người.
7|药店|yàodiàn|hiệu thuốc|dược điếm|noi|药店 在 超市 左面;yàodiàn zài chāoshì zuǒmiàn;Hiệu thuốc ở bên trái siêu thị.|附近 有 药店 吗;fùjìn yǒu yàodiàn ma;Gần đây có hiệu thuốc không?
7|取款机|qǔkuǎnjī|máy rút tiền, ATM|thủ khoản cơ|noi|取款机 在 银行 里面;qǔkuǎnjī zài yínháng lǐmiàn;Máy rút tiền ở trong ngân hàng.|请问 哪儿 有 取款机;qǐngwèn nǎr yǒu qǔkuǎnjī;Xin hỏi ở đâu có máy rút tiền?
7|地铁站|dìtiězhàn|ga tàu điện ngầm|địa thiết trạm|noi|地铁站 就 在 对面;dìtiězhàn jiù zài duìmiàn;Ga tàu điện ngầm ở ngay đối diện.|从 地铁站 往 右 拐;cóng dìtiězhàn wǎng yòu guǎi;Từ ga tàu điện ngầm rẽ phải.
7|常常|chángcháng|thường xuyên|thường thường|phó từ~Phó từ 常常~常常 + động từ~Đứng trước động từ. Phủ định là 不常, ít nói 不常常.|我们 常常 去 那 家 饭店;wǒmen chángcháng qù nà jiā fàndiàn;Chúng tôi thường đến nhà hàng đó.|他 常常 看 中国 电影;tā chángcháng kàn Zhōngguó diànyǐng;Anh ấy thường xem phim Trung Quốc.
7|字|zì|chữ|tự|danh từ~Lượng từ~Số hoặc 这, 那 + 个 + 字~宀 (mái nhà) + 子 (con).|这 个 字 怎么 写;zhè ge zì zěnme xiě;Chữ này viết thế nào?|你 认识 这 个 字 吗;nǐ rènshi zhè ge zì ma;Bạn biết chữ này không?
7|床|chuáng|giường|sàng|danh từ~Lượng từ~Số + 张 + 床~广 (mái che) + 木 (gỗ).|这 张 床 很 大;zhè zhāng chuáng hěn dà;Cái giường này rất to.|他 在 床 上 看 书;tā zài chuáng shàng kàn shū;Anh ấy đọc sách trên giường.
7|打|dǎ|đánh, chơi, gọi (điện)|đả|động từ~Câu động từ có tân ngữ~打 + 电话, 球, 车~Nghĩa đổi theo tân ngữ: 打电话 gọi điện, 打车 bắt xe.|我 给 妈妈 打 电话;wǒ gěi māma dǎ diànhuà;Tôi gọi điện cho mẹ.|他 在 打 电话;tā zài dǎ diànhuà;Anh ấy đang gọi điện thoại.
8|书
8|年|nián|năm|niên|danh từ~Ngày tháng và thứ~Từng chữ số + 年~Đọc rời từng số: 2027 là 二零二七年. Đếm năm không cần 个.|今年 是 二零二七 年;jīnnián shì èr líng èr qī nián;Năm nay là năm 2027.|我 学 了 一 年 汉语;wǒ xué le yì nián Hànyǔ;Tôi đã học tiếng Trung một năm.
8|星期一|xīngqīyī|thứ hai|tinh kỳ nhất|thu|我 星期一 工作;wǒ xīngqīyī gōngzuò;Thứ hai tôi làm việc.|星期一 见;xīngqīyī jiàn;Thứ hai gặp nhé.
8|星期二|xīngqī'èr|thứ ba|tinh kỳ nhị|thu|星期二 我 有 汉语 课;xīngqī'èr wǒ yǒu Hànyǔ kè;Thứ ba tôi có tiết tiếng Trung.|今天 不 是 星期二;jīntiān bú shì xīngqī'èr;Hôm nay không phải thứ ba.
8|星期三|xīngqīsān|thứ tư|tinh kỳ tam|thu|今天 星期三;jīntiān xīngqīsān;Hôm nay thứ tư.|他 星期三 去 上海;tā xīngqīsān qù Shànghǎi;Thứ tư anh ấy đi Thượng Hải.
8|星期四|xīngqīsì|thứ năm|tinh kỳ tứ|thu|你 星期四 晚上 有 空儿 吗;nǐ xīngqīsì wǎnshang yǒu kòngr ma;Tối thứ năm bạn rảnh không?|明天 星期四;míngtiān xīngqīsì;Ngày mai thứ năm.
8|星期六|xīngqīliù|thứ bảy|tinh kỳ lục|thu|我们 星期六 去 公园;wǒmen xīngqīliù qù gōngyuán;Thứ bảy chúng tôi đi công viên.|星期六 你 做 什么;xīngqīliù nǐ zuò shénme;Thứ bảy bạn làm gì?
8|星期天|xīngqītiān|chủ nhật|tinh kỳ thiên|thu|我 星期天 在 家;wǒ xīngqītiān zài jiā;Chủ nhật tôi ở nhà.|星期天 我 请 你 吃 饭;xīngqītiān wǒ qǐng nǐ chī fàn;Chủ nhật tôi mời bạn ăn cơm.
8|因为|yīnwèi|bởi vì|nhân vị|liên từ~Nguyên nhân với 因为~因为 + lý do~Trả lời câu hỏi 为什么. Vế kết quả hay có 所以.|因为 今天 是 我 的 生日;yīnwèi jīntiān shì wǒ de shēngrì;Vì hôm nay là sinh nhật tôi.|因为 我 想 去 中国;yīnwèi wǒ xiǎng qù Zhōngguó;Vì tôi muốn đi Trung Quốc.
8|热|rè|nóng|nhiệt|tt|今天 太 热 了;jīntiān tài rè le;Hôm nay nóng quá.|这 杯 咖啡 很 热;zhè bēi kāfēi hěn rè;Cốc cà phê này rất nóng.
8|渴|kě|khát|khát|tt|我 很 渴 想 喝 水;wǒ hěn kě xiǎng hē shuǐ;Tôi rất khát, muốn uống nước.|你 渴 吗;nǐ kě ma;Bạn khát không?
8|江|jiāng|sông lớn|giang|danh từ~Danh từ làm định ngữ~Tên + 江~Sông lớn, hay gặp trong tên sông như 长江.|长江 在 中国;Chángjiāng zài Zhōngguó;Sông Trường Giang ở Trung Quốc.|这 条 江 很 大;zhè tiáo jiāng hěn dà;Con sông này rất lớn.
8|眼睛|yǎnjing|mắt|nhãn tình|danh từ~Sở hữu với 的~Người + 的 + 眼睛~Hai chữ đều có 目 (mắt) ở bên trái.|她 的 眼睛 很 漂亮;tā de yǎnjing hěn piàoliang;Mắt cô ấy rất đẹp.|他 的 眼睛 很 大;tā de yǎnjing hěn dà;Mắt anh ấy rất to.
8|晚|wǎn|muộn, tối|vãn|tt|太 晚 了 我们 走 吧;tài wǎn le wǒmen zǒu ba;Muộn quá rồi, chúng ta đi thôi.|现在 不 晚;xiànzài bù wǎn;Bây giờ chưa muộn.
9|平时|píngshí|ngày thường, thường ngày|bình thời|danh từ thời gian~Thời gian đứng trước động từ~Chủ ngữ + 平时 + động từ~Nói thói quen, đứng trước động từ.|你 平时 怎么 去 学校;nǐ píngshí zěnme qù xuéxiào;Ngày thường bạn đi học bằng gì?|我 平时 不 喝 咖啡;wǒ píngshí bù hē kāfēi;Ngày thường tôi không uống cà phê.
9|骑|qí|cưỡi, đi (xe đạp, xe máy)|kỵ|động từ~Hai động từ liên tiếp~骑 + xe + 去 + nơi chốn~Dùng cho xe phải ngồi vắt chân. Ô tô, tàu thì dùng 坐.|我 骑 自行车 去 学校;wǒ qí zìxíngchē qù xuéxiào;Tôi đi xe đạp đến trường.|你 会 骑 自行车 吗;nǐ huì qí zìxíngchē ma;Bạn biết đi xe đạp không?
9|自行车|zìxíngchē|xe đạp|tự hành xa|danh từ~Lượng từ~Số + 辆 + 自行车~Đi xe đạp dùng 骑, không dùng 坐.|这 是 谁 的 自行车;zhè shì shéi de zìxíngchē;Đây là xe đạp của ai?|我 有 一 辆 自行车;wǒ yǒu yí liàng zìxíngchē;Tôi có một chiếc xe đạp.
9|可是|kěshì|nhưng|khả thị|liên từ~Nối ý trái ngược với 可是~Câu 1, 可是 + câu 2~Đứng đầu vế thứ hai. Nghĩa như 但是.|我 想 去 可是 没有 空儿;wǒ xiǎng qù kěshì méiyǒu kòngr;Tôi muốn đi nhưng không rảnh.|地铁 很 快 可是 人 很 多;dìtiě hěn kuài kěshì rén hěn duō;Tàu điện ngầm rất nhanh nhưng rất đông người.
9|好看|hǎokàn|đẹp, hay (phim, sách)|hảo khán|tt|这 个 电影 很 好看;zhè ge diànyǐng hěn hǎokàn;Phim này rất hay.|中国 电影 好看 吗;Zhōngguó diànyǐng hǎokàn ma;Phim Trung Quốc có hay không?
9|路|lù|đường|lộ|danh từ~Lượng từ~Số hoặc 这, 那 + 条 + 路~足 (chân) + 各. Tên đường đứng trước 路.|这 条 路 很 长;zhè tiáo lù hěn cháng;Con đường này rất dài.|我 家 在 北京 路;wǒ jiā zài Běijīng Lù;Nhà tôi ở đường Bắc Kinh.
9|跟|gēn|với, cùng|cân|giới từ~Giới từ 跟~跟 + người + (一起) + động từ~Cùng ai làm gì: cụm 跟 đứng trước động từ.|我 跟 朋友 去 看 电影;wǒ gēn péngyou qù kàn diànyǐng;Tôi đi xem phim với bạn.|你 跟 谁 学 汉语;nǐ gēn shéi xué Hànyǔ;Bạn học tiếng Trung với ai?
10|身份|shēnfèn|thân phận, vai trò|thân phận|tn|他 的 身份 是 留学生;tā de shēnfèn shì liúxuéshēng;Anh ấy là du học sinh.|你 的 身份 是 什么;nǐ de shēnfèn shì shénme;Bạn đang là gì (học sinh, đi làm)?
10|职业|zhíyè|nghề nghiệp|chức nghiệp|tn|你 的 职业 是 什么;nǐ de zhíyè shì shénme;Nghề nghiệp của bạn là gì?|我 爸爸 的 职业 是 医生;wǒ bàba de zhíyè shì yīshēng;Nghề của bố tôi là bác sĩ.
10|年龄|niánlíng|tuổi tác|niên linh|tn|请 写 你 的 年龄;qǐng xiě nǐ de niánlíng;Xin viết tuổi của bạn.|我 不 知道 他 的 年龄;wǒ bù zhīdào tā de niánlíng;Tôi không biết tuổi của anh ấy.
10|爱好|àihào|sở thích|ái hiếu|tn|你 的 爱好 是 什么;nǐ de àihào shì shénme;Sở thích của bạn là gì?|我 的 爱好 是 看 电影;wǒ de àihào shì kàn diànyǐng;Sở thích của tôi là xem phim.
10|家庭|jiātíng|gia đình|gia đình|danh từ~Danh từ làm định ngữ~家庭 + danh từ~Trang trọng hơn 家. Nhà có mấy người vẫn hỏi bằng 你家.|我 有 一 个 大 家庭;wǒ yǒu yí ge dà jiātíng;Tôi có một gia đình lớn.|他 的 家庭 很 快乐;tā de jiātíng hěn kuàilè;Gia đình anh ấy rất vui vẻ.
10|父母|fùmǔ|bố mẹ|phụ mẫu|danh từ~Sở hữu với 的~Đại từ + 父母~Cách nói trang trọng của 爸爸妈妈. Bỏ 的 được.|我 父母 都 在 越南;wǒ fùmǔ dōu zài Yuènán;Bố mẹ tôi đều ở Việt Nam.|你 父母 做 什么 工作;nǐ fùmǔ zuò shénme gōngzuò;Bố mẹ bạn làm nghề gì?
10|兄弟姐妹|xiōngdì jiěmèi|anh chị em|huynh đệ tỷ muội|danh từ~Lượng từ~Số + 个 + 兄弟姐妹~Gọi chung tất cả anh chị em ruột.|你 有 几 个 兄弟姐妹;nǐ yǒu jǐ ge xiōngdì jiěmèi;Bạn có mấy anh chị em?|我 没有 兄弟姐妹;wǒ méiyǒu xiōngdì jiěmèi;Tôi không có anh chị em.
10|大学生|dàxuéshēng|sinh viên|đại học sinh|danh từ~Câu chữ 是~Chủ ngữ + 是 + 大学生~大学 + 生 (người học).|我 弟弟 是 大学生;wǒ dìdi shì dàxuéshēng;Em trai tôi là sinh viên.|他们 都 是 大学生 吗;tāmen dōu shì dàxuéshēng ma;Họ đều là sinh viên à?
10|中学生|zhōngxuéshēng|học sinh trung học|trung học sinh|danh từ~Câu chữ 是~Chủ ngữ + 是 + 中学生~Gồm học sinh cấp hai và cấp ba.|妹妹 是 中学生;mèimei shì zhōngxuéshēng;Em gái là học sinh trung học.|我 不 是 中学生;wǒ bú shì zhōngxuéshēng;Tôi không phải học sinh trung học.
10|猫|māo|con mèo|miêu|danh từ~Lượng từ~Số + 只 + 猫~犭 (con thú) + 苗 (miáo) gợi âm.|我 家 有 两 只 猫;wǒ jiā yǒu liǎng zhī māo;Nhà tôi có hai con mèo.|你 喜欢 猫 还是 狗;nǐ xǐhuan māo háishi gǒu;Bạn thích mèo hay chó?
10|功夫|gōngfu|võ thuật, công phu|công phu|danh từ~Danh từ làm định ngữ~中国 + 功夫~Còn có nghĩa là thời gian, công sức.|我 喜欢 看 功夫 电影;wǒ xǐhuan kàn gōngfu diànyǐng;Tôi thích xem phim võ thuật.|中国 功夫 很 有名;Zhōngguó gōngfu hěn yǒumíng;Võ thuật Trung Quốc rất nổi tiếng.
`;
const bk = [], us = [], seen = {};
for (const l of X.trim().split('\n')) {
  const [n, h, p, m, hv, k, ...ex] = l.split('|');
  if (!seen[h]) bk.push([n + '+', h, ...(p ? [p, m, hv] : [])].join('|')); seen[h] = 1;
  if (k) us.push([h, ...(KH[k] || k).split('~'), ...ex].join('|'));
}
window.BOOK += bk.join('\n') + '\n'; window.USES += '\n' + us.join('\n') + '\n';
}
// Điểm ngữ pháp theo bài: tên | bài | giải thích ngắn bằng tiếng Việt
window.GRAM = Object.fromEntries(`
Câu động từ có tân ngữ|2|Chủ ngữ, động từ, tân ngữ xếp giống tiếng Việt. Phủ định thì thêm 不 ngay trước động từ.
Câu chữ 是|2|是 nối hai danh từ, nghĩa là "là". Phủ định 不是. Câu hỏi thêm 吗 ở cuối.
Câu hỏi với từ để hỏi|2|什么, 哪, 谁, 哪儿 đặt đúng chỗ của câu trả lời. Không đảo lên đầu câu và không thêm 吗.
Câu hỏi rút gọn với 呢|2|Danh từ hoặc đại từ cộng 呢 để hỏi lại cùng một chuyện: "còn bạn?".
Sở hữu với 的|3|Người đứng trước, vật đứng sau: 我的名片. Ngược với tiếng Việt. Người thân, trường, công ty thì bỏ 的 được.
Câu vị ngữ tính từ|3|Tính từ làm vị ngữ thì đặt 很 ở trước, không dùng 是. Phủ định thay 很 bằng 不.
Câu hỏi với 吗|3|Giữ nguyên câu kể, thêm 吗 vào cuối để hỏi có hay không.
Phó từ 也|3|也 nghĩa là "cũng", đứng sau chủ ngữ và trước động từ. Nếu có 不 hoặc 很 thì 也 đứng trước chúng.
Câu hỏi chính phản|4|Lặp động từ hoặc tính từ ở dạng khẳng định và phủ định: 远不远, 去不去, 有没有. Không thêm 吗.
Số đếm|4|Từ 11 đến 99 ghép như tiếng Việt: 十一, 二十, 三十五. Một trăm là 一百.
Hỏi giá tiền|4|Hỏi 多少钱. Trả lời bằng số cộng 块 (nói) hoặc 元 (viết), hào là 毛 hoặc 角.
Lượng từ|5|Giữa số (hoặc 这, 那, 几) và danh từ phải có lượng từ. Số 2 đi với lượng từ là 两.
Câu hỏi lựa chọn với 还是|5|Đưa ra hai lựa chọn, đặt 还是 ở giữa. Không thêm 吗.
Nơi chốn đứng trước động từ|6|Làm gì ở đâu thì nói nơi trước: chủ ngữ, 在, nơi chốn, động từ. Đây là lỗi người Việt hay mắc nhất.
Câu chữ 有 chỉ tồn tại|7|Nơi chốn đứng đầu, rồi 有, rồi người hoặc vật chưa xác định. Phủ định 没有. Hỏi bằng 吗 hoặc 有没有.
Câu chữ 在|7|Người hoặc vật đã biết đứng đầu, rồi 在, rồi vị trí. Từ chỉ vị trí như 对面, 附近 đứng SAU mốc.
Phó từ 就|7|Đứng trước 在 hoặc 是 để nhấn mạnh "ngay, chính là", ý nói rất dễ thấy.
Giới từ chỉ hướng|7|往 cộng hướng, rồi mới đến động từ: 往前走, 往左拐. Điểm xuất phát dùng 从.
Câu vị ngữ danh từ|8|Thời gian, giá tiền, tuổi, quê quán làm vị ngữ trực tiếp, không cần 是. Phủ định thì phải dùng 不是.
Ngày tháng và thứ|8|Nói từ lớn đến nhỏ: năm, tháng, ngày, thứ. Ngày nói 号, viết 日. Năm đọc rời từng chữ số.
Thời gian đứng trước động từ|8|Từ chỉ thời gian đứng trước động từ hoặc ở đầu câu, không để cuối câu như tiếng Việt.
Câu kiêm ngữ với 请|8|请 cộng người cộng động từ: mời ai làm gì.
Trợ từ 吧|9|Cuối câu, để rủ rê, đề nghị nhẹ, hoặc đoán khá chắc và chờ xác nhận.
Cấu trúc 又 A 又 B|9|"Vừa A vừa B". Hai tính từ phải cùng khen hoặc cùng chê.
Hai động từ liên tiếp|9|Phương tiện hoặc nơi đến nói trước, mục đích nói sau: 坐地铁去学校, 去电影院看电影.
Phó từ 都|9|"Đều", gom những người hoặc vật đứng trước nó. Luôn đứng trước động từ.
Nối hai danh từ|10|和 chỉ nối danh từ và đại từ, không dùng để nối hai câu.
`.trim().split('\n').map(l => { const [g, n, t] = l.split('|'); return [g, { n: +n, t }]; }));
