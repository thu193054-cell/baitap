// Dữ liệu chuẩn Bài 53: 第五十三课 - 看电影，学文化 (Xem phim, học văn hóa)
// Bao gồm đầy đủ 32 câu chuẩn xác, Pinyin, Dịch tiếng Việt, Từ vựng & Mẹo bắt bẫy.

window.LESSON_53_DATA = {
  meta: {
    lessonNumber: 53,
    titleZh: "第五十三课：看电影，学文化",
    titlePy: "Dì-wǔshísān kè: Kàn diànyǐng, xué wénhuà",
    titleVi: "Bài 53: Xem phim, học văn hóa",
    totalCoreQuestions: 32
  },

  // =========================================================================
  // PHẦN 1: 听句子并选择正确答案 (10 câu)
  // =========================================================================
  part1: {
    id: "part1",
    badge: "Phần 1",
    titleZh: "听句子并选择正确答案",
    titlePy: "Tīng jùzi bìng xuǎnzé zhèngquè dá'àn",
    titleVi: "Nghe câu và chọn đáp án đúng (10 câu)",
    description: "Nghe từng câu tiếng Trung (kịch bản mặc định ẩn để luyện nghe thật), sau đó chọn đáp án đúng nhất.",
    questions: [
      {
        id: "p1_q1",
        num: 1,
        scriptZh: "我们一家的生活就靠爸爸的工资，在我们国家，这种情况很多。",
        scriptPy: "Wǒmen yì jiā de shēnghuó jiù kào bàba de gōngzī, zài wǒmen guójiā, zhè zhǒng qíngkuàng hěn duō.",
        scriptVi: "Cuộc sống của cả gia đình tôi đều dựa vào tiền lương của bố; ở đất nước chúng tôi, tình huống như thế này rất nhiều.",
        questionZh: "从这句话我们知道什么？",
        questionPy: "Cóng zhè jù huà wǒmen zhīdào shénme?",
        questionVi: "Từ câu nói này, chúng ta biết được điều gì?",
        options: [
          { key: "A", zh: "爸爸的收入只有工资", py: "Bàba de shōurù zhǐyǒu gōngzī", vi: "Thu nhập của bố chỉ có tiền lương" },
          { key: "B", zh: "爸爸工资很高", py: "Bàba gōngzī hěn gāo", vi: "Tiền lương của bố rất cao" },
          { key: "C", zh: "妈妈没有工作", py: "Māma méiyǒu gōngzuò", vi: "Mẹ không có việc làm" },
          { key: "D", zh: "我们家生活不好", py: "Wǒmen jiā shēnghuó bù hǎo", vi: "Cuộc sống gia đình tôi không tốt" }
        ],
        correct: "C",
        explanation: "Căn cứ câu \"我们一家的生活就靠爸爸的工资\" (cả nhà chỉ dựa vào lương bố) → Mẹ không có việc làm."
      },
      {
        id: "p1_q2",
        num: 2,
        scriptZh: "你凭什么不让我进去？你不是看过我的证件了吗？",
        scriptPy: "Nǐ píng shénme bú ràng wǒ jìnqù? Nǐ bú shì kànguo wǒ de zhèngjiàn le ma?",
        scriptVi: "Anh dựa vào đâu mà không cho tôi vào? Chẳng phải anh đã xem giấy tờ của tôi rồi sao?",
        questionZh: "说话人是什么语气？",
        questionPy: "Shuōhuàrén shì shénme yǔqì?",
        questionVi: "Người nói đang mang ngữ khí gì?",
        options: [
          { key: "A", zh: "气愤", py: "Qìfèn", vi: "Tức giận, phẫn nộ" },
          { key: "B", zh: "失望", py: "Shīwàng", vi: "Thất vọng" },
          { key: "C", zh: "怀疑", py: "Huáiyí", vi: "Nghi ngờ" },
          { key: "D", zh: "难过", py: "Nánguò", vi: "Buồn bã" }
        ],
        correct: "A",
        explanation: "Cấu trúc phản vấn \"凭什么...\" (dựa vào gì) và \"不是...了吗\" thể hiện ngữ khí tức giận (气愤)."
      },
      {
        id: "p1_q3",
        num: 3,
        scriptZh: "小王有事情自己不跟老板说，非把我推到前面去。",
        scriptPy: "Xiǎo Wáng yǒu shìqing zìjǐ bù gēn lǎobǎn shuō, fēi bǎ wǒ tuī dào qiánmian qù.",
        scriptVi: "Tiểu Vương có chuyện mà tự mình không nói với sếp, cứ nhất quyết đẩy tôi ra phía trước.",
        questionZh: "下面哪种说法是正确的？",
        questionPy: "Xiàmian nǎ zhǒng shuōfǎ shì zhèngquè de?",
        questionVi: "Cách nói nào dưới đây là đúng?",
        options: [
          { key: "A", zh: "小王把我推到老板前边", py: "Xiǎo Wáng bǎ wǒ tuī dào lǎobǎn qiánbian", vi: "Tiểu Vương xô tôi ra phía trước mặt sếp" },
          { key: "B", zh: "小王让我替他跟老板说事情", py: "Xiǎo Wáng ràng wǒ tì tā gēn lǎobǎn shuō shìqing", vi: "Tiểu Vương bảo tôi thay anh ấy nói chuyện với sếp" },
          { key: "C", zh: "小王不管自己的事情", py: "Xiǎo Wáng bù guǎn zìjǐ de shìqing", vi: "Tiểu Vương mặc kệ chuyện của bản thân" },
          { key: "D", zh: "我跟老板说自己的事情", py: "Wǒ gēn lǎobǎn shuō zìjǐ de shìqing", vi: "Tôi nói chuyện của mình với sếp" }
        ],
        correct: "B",
        explanation: "\"把我推到前面去\" nghĩa bóng là bắt tôi đi nói chuyện với sếp thay anh ấy."
      },
      {
        id: "p1_q4",
        num: 4,
        scriptZh: "他上课的时候总是不能集中精力，老师让他回答问题，他连问题是什么都不知道。",
        scriptPy: "Tā shàngkè de shíhou zǒngshì bù néng jízhōng jīnglì, lǎoshī ràng tā huídá wèntí, tā lián wèntí shì shénme dōu bù zhīdào.",
        scriptVi: "Lúc lên lớp cậu ấy luôn không thể tập trung tinh thần, giáo viên gọi trả lời câu hỏi mà cậu ấy đến câu hỏi là gì cũng không biết.",
        questionZh: "他上课的时候可能在做什么？",
        questionPy: "Tā shàngkè de shíhou kěnéng zài zuò shénme?",
        questionVi: "Lúc trên lớp cậu ấy có thể đang làm gì?",
        options: [
          { key: "A", zh: "认真听课", py: "Rènzhēn tīngkè", vi: "Chăm chú nghe giảng" },
          { key: "B", zh: "回答问题", py: "Huídá wèntí", vi: "Trả lời câu hỏi" },
          { key: "C", zh: "想别的事情", py: "Xiǎng bié de shìqing", vi: "Nghĩ chuyện khác" },
          { key: "D", zh: "自己学习", py: "Zìjǐ xuéxí", vi: "Tự học một mình" }
        ],
        correct: "C",
        explanation: "Không tập trung tinh thần (不能集中精力), đến câu hỏi cũng không biết → Đang nghĩ chuyện khác."
      },
      {
        id: "p1_q5",
        num: 5,
        scriptZh: "我的童年是在外婆家度过的，虽然没有电视电脑，但没有爸爸妈妈管，所以那时候每天都玩得很痛快。",
        scriptPy: "Wǒ de tóngnián shì zài wàipó jiā dùguò de, suīrán méiyǒu diànshì diànnǎo, dàn méiyǒu bàba māma guǎn, suǒyǐ nà shíhou měitiān dōu wán de hěn tòngkuai.",
        scriptVi: "Tuổi thơ của tôi trôi qua ở nhà bà ngoại; tuy không có tivi hay máy tính, nhưng không bị bố mẹ quản nên hồi đó ngày nào cũng chơi rất thỏa thích.",
        questionZh: "说话人是什么意思？",
        questionPy: "Shuōhuàrén shì shénme yìsi?",
        questionVi: "Ý của người nói là gì?",
        options: [
          { key: "A", zh: "外婆家很舒服", py: "Wàipó jiā hěn shūfu", vi: "Nhà bà ngoại rất tiện nghi, thoải mái" },
          { key: "B", zh: "外婆家的生活条件很好", py: "Wàipó jiā de shēnghuó tiáojiàn hěn hǎo", vi: "Điều kiện sống ở nhà bà ngoại rất tốt" },
          { key: "C", zh: "我一直在外婆家生活", py: "Wǒ yìzhí zài wàipó jiā shēnghuó", vi: "Tôi suốt từ trước đến nay sống ở nhà bà ngoại" },
          { key: "D", zh: "小时候在外婆家过得很好", py: "Xiǎoshíhou zài wàipó jiā guò de hěn hǎo", vi: "Hồi nhỏ sống ở nhà bà ngoại rất vui vẻ, tốt đẹp" }
        ],
        correct: "D",
        explanation: "Tuổi thơ ở nhà bà ngoại ngày nào cũng chơi rất vui (每天都玩得很痛快) → Hồi nhỏ sống ở nhà bà ngoại rất tốt."
      },
      {
        id: "p1_q6",
        num: 6,
        scriptZh: "我最讨厌那些乱传别人的事情的人。",
        scriptPy: "Wǒ zuì tǎoyàn nàxiē luànchuán biérén de shìqing de rén.",
        scriptVi: "Tôi ghét nhất là những người chuyên đồn thổi lung tung chuyện của người khác.",
        questionZh: "说话人不喜欢什么样的人？",
        questionPy: "Shuōhuàrén bù xǐhuan shénmeyàng de rén?",
        questionVi: "Người nói không thích kiểu người như thế nào?",
        options: [
          { key: "A", zh: "关心别人的人", py: "Guānxīn biérén de rén", vi: "Người quan tâm đến người khác" },
          { key: "B", zh: "乱说别人事情的人", py: "Luànshuō biérén shìqing de rén", vi: "Người nói lung tung chuyện của người khác" },
          { key: "C", zh: "家里很乱的人", py: "Jiālǐ hěn luàn de rén", vi: "Người có nhà cửa bừa bộn" },
          { key: "D", zh: "说话不清楚的人", py: "Shuōhuà bù qīngchu de rén", vi: "Người ăn nói không rõ ràng" }
        ],
        correct: "B",
        explanation: "\"乱传别人的事情\" (đồn lung tung chuyện người khác) đồng nghĩa với \"乱说别人事情\"."
      },
      {
        id: "p1_q7",
        num: 7,
        scriptZh: "昨天下午我从外边回到留学生宿舍，正好看到丽丽上了一辆汽车出去了，开车的是个中国小伙子。",
        scriptPy: "Zuótiān xiàwǔ wǒ cóng wàibian huídào liúxuéshēng sùshè, zhènghǎo kàndào Lìli shàngle yí liàng qìchē chūqù le, kāichē de shì ge Zhōngguó xiǎohuǒzi.",
        scriptVi: "Chiều hôm qua tôi từ bên ngoài trở về ký túc xá lưu học sinh, đúng lúc nhìn thấy Lệ Lệ lên một chiếc ô tô đi ra ngoài, người lái xe là một chàng trai Trung Quốc.",
        questionZh: "昨天下午有什么事情？",
        questionPy: "Zuótiān xiàwǔ yǒu shénme shìqing?",
        questionVi: "Chiều hôm qua có chuyện gì?",
        options: [
          { key: "A", zh: "我在宿舍里，没有出去", py: "Wǒ zài sùshè lǐ, méiyǒu chūqù", vi: "Tôi ở trong ký túc xá, không ra ngoài" },
          { key: "B", zh: "丽丽和一个中国人在一起", py: "Lìli hé yí ge Zhōngguórén zài yìqǐ", vi: "Lệ Lệ ở cùng với một người Trung Quốc" },
          { key: "C", zh: "丽丽坐出租车出去了", py: "Lìli zuò chūzūchē chūqù le", vi: "Lệ Lệ đi taxi ra ngoài" },
          { key: "D", zh: "丽丽和男朋友约会去了", py: "Lìli hé nánpéngyou yuēhuì qù le", vi: "Lệ Lệ đi hẹn hò với bạn trai" }
        ],
        correct: "B",
        explanation: "Lệ Lệ lên xe do một chàng trai Trung Quốc lái đi ra ngoài → Ở cùng một người Trung Quốc (bài không nói là taxi hay bạn trai)."
      },
      {
        id: "p1_q8",
        num: 8,
        scriptZh: "应留学生的要求，学校的网吧今年春节期间照常开放。",
        scriptPy: "Yìng liúxuéshēng de yāoqiú, xuéxiào de wǎngbā jīnnián Chūnjié qījiān zhàocháng kāifàng.",
        scriptVi: "Đáp ứng yêu cầu của lưu học sinh, phòng nét của trường dịp Tết Nguyên đán năm nay vẫn mở cửa bình thường.",
        questionZh: "关于学校的网吧，我们可以知道什么？",
        questionPy: "Guānyú xuéxiào de wǎngbā, wǒmen kěyǐ zhīdào shénme?",
        questionVi: "Về phòng nét của trường, chúng ta có thể biết điều gì?",
        options: [
          { key: "A", zh: "平常不开", py: "Píngcháng bù kāi", vi: "Ngày thường không mở cửa" },
          { key: "B", zh: "春节时也不开", py: "Chūnjié shí yě bù kāi", vi: "Dịp Tết cũng không mở cửa" },
          { key: "C", zh: "是留学生开的", py: "Shì liúxuéshēng kāi de", vi: "Là do lưu học sinh mở" },
          { key: "D", zh: "今年春节开放", py: "Jīnnián Chūnjié kāifàng", vi: "Dịp Tết năm nay có mở cửa" }
        ],
        correct: "D",
        explanation: "\"今年春节期间照常开放\" → Dịp Tết năm nay mở cửa bình thường."
      },
      {
        id: "p1_q9",
        num: 9,
        scriptZh: "今年的票房冠军不是外国电影，而是国产电影。",
        scriptPy: "Jīnnián de piàofáng guànjūn bú shì wàiguó diànyǐng, ér shì guóchǎn diànyǐng.",
        scriptVi: "Quán quân phòng vé năm nay không phải là phim nước ngoài, mà là phim nội địa.",
        questionZh: "关于今年的电影，下面哪种说法正确？",
        questionPy: "Guānyú jīnnián de diànyǐng, xiàmian nǎ zhǒng shuōfǎ zhèngquè?",
        questionVi: "Về phim điện ảnh năm nay, cách nói nào dưới đây là đúng?",
        options: [
          { key: "A", zh: "赚钱最多的是外国电影", py: "Zhuànqián zuì duō de shì wàiguó diànyǐng", vi: "Kiếm tiền nhiều nhất là phim nước ngoài" },
          { key: "B", zh: "获奖的是外国电影", py: "Huòjiǎng de shì wàiguó diànyǐng", vi: "Đoạt giải là phim nước ngoài" },
          { key: "C", zh: "赚钱最多的是国产电影", py: "Zhuànqián zuì duō de shì guóchǎn diànyǐng", vi: "Kiếm tiền nhiều nhất là phim nội địa" },
          { key: "D", zh: "获奖的是国产电影", py: "Huòjiǎng de shì guóchǎn diànyǐng", vi: "Đoạt giải là phim nội địa" }
        ],
        correct: "C",
        explanation: "\"票房冠军\" (quán quân phòng vé) = phim kiếm tiền nhiều nhất, là phim nội địa (国产电影)."
      },
      {
        id: "p1_q10",
        num: 10,
        scriptZh: "老王冒着生命危险救了那个小孩，而那个小孩的父母却怕负担老王的医药费，连声谢谢都没说，就偷偷走掉了。",
        scriptPy: "Lǎo Wáng màozhe shēngmìng wēixiǎn jiùle nàge xiǎohái, ér nàge xiǎohái de fùmǔ què pà fùdān Lǎo Wáng de yīyàofèi, lián shēng xièxie dōu méi shuō, jiù tōutōu zǒudiào le.",
        scriptVi: "Ông Vương bất chấp nguy hiểm tính mạng để cứu đứa bé kia, thế mà bố mẹ đứa bé lại sợ phải gánh tiền thuốc men của ông Vương, đến một lời cảm ơn cũng chẳng nói mà lén bỏ đi mất.",
        questionZh: "关于那个小孩的父母，我们可以知道什么？",
        questionPy: "Guānyú nàge xiǎohái de fùmǔ, wǒmen kěyǐ zhīdào shénme?",
        questionVi: "Về bố mẹ của đứa trẻ đó, chúng ta có thể biết điều gì?",
        options: [
          { key: "A", zh: "不知道老王受伤了", py: "Bù zhīdào Lǎo Wáng shòushāng le", vi: "Không biết ông Vương bị thương" },
          { key: "B", zh: "把老王送到了医院", py: "Bǎ Lǎo Wáng sòngdàole yīyuàn", vi: "Đã đưa ông Vương đến bệnh viện" },
          { key: "C", zh: "非常感谢老王", py: "Fēicháng gǎnxiè Lǎo Wáng", vi: "Vô cùng cảm ơn ông Vương" },
          { key: "D", zh: "不想负担老王的医药费", py: "Bù xiǎng fùdān Lǎo Wáng de yīyàofèi", vi: "Không muốn gánh tiền thuốc men cho ông Vương" }
        ],
        correct: "D",
        explanation: "\"却怕负担老王的医药费\" → Không muốn gánh tiền thuốc men cho ông Vương."
      }
    ]
  },

  // =========================================================================
  // PHẦN 2: 听对话并选择正确答案 (10 câu)
  // =========================================================================
  part2: {
    id: "part2",
    badge: "Phần 2",
    titleZh: "听对话并选择正确答案",
    titlePy: "Tīng duìhuà bìng xuǎnzé zhèngquè dá'àn",
    titleVi: "Nghe hội thoại và chọn đáp án đúng (10 câu)",
    description: "Nghe đoạn đối thoại giữa Nam và Nữ (phân tách giọng đọc tự động), sau đó chọn đáp án chính xác.",
    questions: [
      {
        id: "p2_q1",
        num: 1,
        scriptZh: "男：我想跟张华合作做生意。 / 女：那个人靠不住。",
        scriptPy: "Nán: Wǒ xiǎng gēn Zhāng Huá hézuò zuò shēngyi. / Nǚ: Nàge rén kàobuzhù.",
        scriptVi: "Nam: Tôi muốn hợp tác làm ăn với Trương Hoa. / Nữ: Con người đó không đáng tin cậy đâu.",
        turns: [
          { role: "M", label: "男", zh: "我想跟张华合作做生意。", py: "Wǒ xiǎng gēn Zhāng Huá hézuò zuò shēngyi.", vi: "Tôi muốn hợp tác làm ăn với Trương Hoa." },
          { role: "F", label: "女", zh: "那个人靠不住。", py: "Nàge rén kàobuzhù.", vi: "Con người đó không đáng tin cậy đâu." }
        ],
        questionZh: "女的是什么意思？",
        questionPy: "Nǚ de shì shénme yìsi?",
        questionVi: "Ý của người nữ là gì?",
        options: [
          { key: "A", zh: "张华做生意做得不好", py: "Zhāng Huá zuò shēngyi zuò de bù hǎo", vi: "Trương Hoa làm ăn không giỏi" },
          { key: "B", zh: "张华不想跟我们合作", py: "Zhāng Huá bù xiǎng gēn wǒmen hézuò", vi: "Trương Hoa không muốn hợp tác với chúng ta" },
          { key: "C", zh: "男的不适合做生意", py: "Nán de bú shìhé zuò shēngyi", vi: "Người nam không thích hợp làm ăn" },
          { key: "D", zh: "不能相信张华", py: "Bù néng xiāngxìn Zhāng Huá", vi: "Không thể tin tưởng Trương Hoa" }
        ],
        correct: "D",
        explanation: "\"靠不住\" = không đáng tin cậy, không thể tin tưởng."
      },
      {
        id: "p2_q2",
        num: 2,
        scriptZh: "男：你儿子可真有本事，小小年纪就敢一个人出国旅行。 / 女：他出国前专门找英国朋友聊过，还上网查了很多资料。",
        scriptPy: "Nán: Nǐ érzi kě zhēn yǒu běnshi, xiǎoxiǎo niánjì jiù gǎn yí ge rén chūguó lǚxíng. / Nǚ: Tā chūguó qián zhuānmén zhǎo Yīngguó péngyou liáoguo, hái shàngwǎng chále hěn duō zīliào.",
        scriptVi: "Nam: Con trai chị thật có bản lĩnh, tuổi còn nhỏ mà đã dám một mình ra nước ngoài du lịch. / Nữ: Trước khi ra nước ngoài cháu đã đặc biệt tìm bạn người Anh trò chuyện, còn lên mạng tra cứu rất nhiều tài liệu.",
        turns: [
          { role: "M", label: "男", zh: "你儿子可真有本事，小小年纪就敢一个人出国旅行。", py: "Nǐ érzi kě zhēn yǒu běnshi, xiǎoxiǎo niánjì jiù gǎn yí ge rén chūguó lǚxíng.", vi: "Con trai chị thật có bản lĩnh, tuổi còn nhỏ mà đã dám một mình ra nước ngoài du lịch." },
          { role: "F", label: "女", zh: "他出国前专门找英国朋友聊过，还上网查了很多资料。", py: "Tā chūguó qián zhuānmén zhǎo Yīngguó péngyou liáoguo, hái shàngwǎng chále hěn duō zīliào.", vi: "Trước khi ra nước ngoài cháu đã đặc biệt tìm bạn người Anh trò chuyện, còn lên mạng tra cứu rất nhiều tài liệu." }
        ],
        questionZh: "关于女的的儿子，我们可以知道什么？",
        questionPy: "Guānyú nǚ de de érzi, wǒmen kěyǐ zhīdào shénme?",
        questionVi: "Về con trai của người nữ, chúng ta có thể biết điều gì?",
        options: [
          { key: "A", zh: "去英国旅行了", py: "Qù Yīngguó lǚxíng le", vi: "Đã đi du lịch nước Anh" },
          { key: "B", zh: "经常跟外国朋友聊天", py: "Jīngcháng gēn wàiguó péngyou liáotiān", vi: "Thường xuyên trò chuyện với bạn nước ngoài" },
          { key: "C", zh: "有一个朋友在英国", py: "Yǒu yí ge péngyou zài Yīngguó", vi: "Có một người bạn đang ở Anh" },
          { key: "D", zh: "旅行时带了一个笔记本电脑", py: "Lǚxíng shí dàile yí ge bǐjìběn diànnǎo", vi: "Khi đi du lịch mang theo một chiếc laptop" }
        ],
        correct: "A",
        explanation: "Trước khi ra nước ngoài du lịch đã đặc biệt tìm bạn người Anh hỏi chuyện → Đi du lịch nước Anh."
      },
      {
        id: "p2_q3",
        num: 3,
        scriptZh: "男：你跟你的邻居熟吗？ / 女：别说熟了，连话都没说过。",
        scriptPy: "Nán: Nǐ gēn nǐ de línjū shú ma? / Nǚ: Bié shuō shú le, lián huà dōu méi shuōguo.",
        scriptVi: "Nam: Bạn có thân với hàng xóm của mình không? / Nữ: Đừng nói là thân, đến chuyện cũng chưa từng nói với nhau câu nào.",
        turns: [
          { role: "M", label: "男", zh: "你跟你的邻居熟吗？", py: "Nǐ gēn nǐ de línjū shú ma?", vi: "Bạn có thân với hàng xóm của mình không?" },
          { role: "F", label: "女", zh: "别说熟了，连话都没说过。", py: "Bié shuō shú le, lián huà dōu méi shuōguo.", vi: "Đừng nói là thân, đến chuyện cũng chưa từng nói với nhau câu nào." }
        ],
        questionZh: "女的和邻居怎么样？",
        questionPy: "Nǚ de hé línjū zěnmeyàng?",
        questionVi: "Người nữ và hàng xóm như thế nào?",
        options: [
          { key: "A", zh: "很熟", py: "Hěn shú", vi: "Rất thân" },
          { key: "B", zh: "不熟", py: "Bù shú", vi: "Không thân" },
          { key: "C", zh: "关系不好", py: "Guānxi bù hǎo", vi: "Quan hệ bất hòa, không tốt" },
          { key: "D", zh: "不认识", py: "Bú rènshi", vi: "Không quen biết" }
        ],
        correct: "B",
        explanation: "Chưa từng nói chuyện với hàng xóm (连话都没说过) → Không thân (不熟)."
      },
      {
        id: "p2_q4",
        num: 4,
        scriptZh: "男：那个明星在电影里的功夫真不错。 / 女：你不知道吧，他的很多危险动作其实都是找人代替的。",
        scriptPy: "Nán: Nàge míngxīng zài diànyǐng lǐ de gōngfu zhēn búcuò. / Nǚ: Nǐ bù zhīdào ba, tā de hěn duō wēixiǎn dòngzuò qíshí dōu shì zhǎo rén dàitì de.",
        scriptVi: "Nam: Võ công của ngôi sao kia trong phim khá thật đấy. / Nữ: Bạn không biết đấy thôi, rất nhiều động tác nguy hiểm của anh ta thực ra đều tìm người đóng thế cả.",
        turns: [
          { role: "M", label: "男", zh: "那个明星在电影里的功夫真不错。", py: "Nàge míngxīng zài diànyǐng lǐ de gōngfu zhēn búcuò.", vi: "Võ công của ngôi sao kia trong phim khá thật đấy." },
          { role: "F", label: "女", zh: "你不知道吧，他的很多危险动作其实都是找人代替的。", py: "Nǐ bù zhīdào ba, tā de hěn duō wēixiǎn dòngzuò qíshí dōu shì zhǎo rén dàitì de.", vi: "Bạn không biết đấy thôi, rất nhiều động tác nguy hiểm của anh ta thực ra đều tìm người đóng thế cả." }
        ],
        questionZh: "关于那个明星在电影里的表现，女的是什么意思？",
        questionPy: "Guānyú nàge míngxīng zài diànyǐng lǐ de biǎoxiàn, nǚ de shì shénme yìsi?",
        questionVi: "Về màn thể hiện của ngôi sao đó trong phim, ý của người nữ là gì?",
        options: [
          { key: "A", zh: "功夫挺好的", py: "Gōngfu tǐng hǎo de", vi: "Võ công rất tốt" },
          { key: "B", zh: "功夫是最厉害的", py: "Gōngfu shì zuì lìhai de", vi: "Võ công là lợi hại nhất" },
          { key: "C", zh: "武打动作都让别人替他做", py: "Wǔdǎ dòngzuò dōu ràng biérén tì tā zuò", vi: "Tất cả động tác võ thuật đều để người khác làm thay" },
          { key: "D", zh: "很少亲自做危险动作", py: "Hěn shǎo qīnzì zuò wēixiǎn dòngzuò", vi: "Rất ít khi tự mình làm động tác nguy hiểm" }
        ],
        correct: "D",
        explanation: "Rất nhiều cảnh nguy hiểm đều nhờ người đóng thế (找人代替) → Rất ít tự mình làm động tác nguy hiểm."
      },
      {
        id: "p2_q5",
        num: 5,
        scriptZh: "男：没想到他做的红烧鱼那么好。 / 女：他很喜欢做菜，红烧鱼是他的拿手菜之一，其他像酸菜鱼、鱼香肉丝等做得也都非常好。",
        scriptPy: "Nán: Méi xiǎngdào tā zuò de hóngshāoyú nàme hǎo. / Nǚ: Tā hěn xǐhuan zuòcài, hóngshāoyú shì tā de náshǒucài zhī yī, qítā xiàng suāncàiyú, yúxiāng ròusī děng zuò de yě dōu fēicháng hǎo.",
        scriptVi: "Nam: Không ngờ món cá kho tàu anh ấy làm lại ngon đến thế. / Nữ: Anh ấy rất thích nấu ăn, cá kho tàu là một trong những món tủ của anh ấy, các món khác như cá nấu dưa chua, thịt xào hương cá... cũng đều nấu cực kỳ ngon.",
        turns: [
          { role: "M", label: "男", zh: "没想到他做的红烧鱼那么好。", py: "Méi xiǎngdào tā zuò de hóngshāoyú nàme hǎo.", vi: "Không ngờ món cá kho tàu anh ấy làm lại ngon đến thế." },
          { role: "F", label: "女", zh: "他很喜欢做菜，红烧鱼是他的拿手菜之一，其他像酸菜鱼、鱼香肉丝等做得也都非常好。", py: "Tā hěn xǐhuan zuòcài, hóngshāoyú shì tā de náshǒucài zhī yī, qítā xiàng suāncàiyú, yúxiāng ròusī děng zuò de yě dōu fēicháng hǎo.", vi: "Anh ấy rất thích nấu ăn, cá kho tàu là một trong những món tủ của anh ấy, các món khác như cá nấu dưa chua, thịt xào hương cá... cũng đều nấu cực kỳ ngon." }
        ],
        questionZh: "下面哪种说法是正确的？",
        questionPy: "Xiàmian nǎ zhǒng shuōfǎ shì zhèngquè de?",
        questionVi: "Cách nói nào dưới đây là đúng?",
        options: [
          { key: "A", zh: "他最拿手的是红烧鱼", py: "Tā zuì náshǒu de shì hóngshāoyú", vi: "Món sở trường nhất của anh ấy là cá kho tàu" },
          { key: "B", zh: "他最喜欢的是红烧鱼", py: "Tā zuì xǐhuan de shì hóngshāoyú", vi: "Món anh ấy thích nhất là cá kho tàu" },
          { key: "C", zh: "他酸菜鱼、鱼香肉丝也很拿手", py: "Tā suāncàiyú, yúxiāng ròusī yě hěn náshǒu", vi: "Món cá nấu dưa chua và thịt xào hương cá anh ấy cũng rất sở trường" },
          { key: "D", zh: "他只会做三个菜", py: "Tā zhǐ huì zuò sān ge cài", vi: "Anh ấy chỉ biết làm ba món ăn" }
        ],
        correct: "C",
        explanation: "Cá kho tàu chỉ là một trong các món tủ (拿手菜之一); cá nấu dưa chua và thịt xào hương cá cũng làm rất ngon."
      },
      {
        id: "p2_q6",
        num: 6,
        scriptZh: "男：他都54岁了，还真是看不出来，说他34也有人相信。 / 女：明星嘛，就靠相貌，还能让你看着像64？",
        scriptPy: "Nán: Tā dōu wǔshísì suì le, hái zhēn shì kànbuchūlái, shuō tā sānshísì yě yǒu rén xiāngxìn. / Nǚ: Míngxīng ma, jiù kào xiàngmào, hái néng ràng nǐ kànzhe xiàng liùshísì?",
        scriptVi: "Nam: Anh ấy đã 54 tuổi rồi mà nhìn không ra thật, bảo 34 tuổi cũng có người tin. / Nữ: Ngôi sao mà, đều nhờ ngoại hình cả, lẽ nào lại để bạn nhìn giống 64 tuổi?",
        turns: [
          { role: "M", label: "男", zh: "他都54岁了，还真是看不出来，说他34也有人相信。", py: "Tā dōu wǔshísì suì le, hái zhēn shì kànbuchūlái, shuō tā sānshísì yě yǒu rén xiāngxìn.", vi: "Anh ấy đã 54 tuổi rồi mà nhìn không ra thật, bảo 34 tuổi cũng có người tin." },
          { role: "F", label: "女", zh: "明星嘛，就靠相貌，还能让你看着像64？", py: "Míngxīng ma, jiù kào xiàngmào, hái néng ràng nǐ kànzhe xiàng liùshísì?", vi: "Ngôi sao mà, đều nhờ ngoại hình cả, lẽ nào lại để bạn nhìn giống 64 tuổi?" }
        ],
        questionZh: "那个明星多大年纪？",
        questionPy: "Nàge míngxīng duō dà niánjì?",
        questionVi: "Ngôi sao đó bao nhiêu tuổi?",
        options: [
          { key: "A", zh: "34", py: "Sānshísì", vi: "34 tuổi" },
          { key: "B", zh: "40", py: "Sìshí", vi: "40 tuổi" },
          { key: "C", zh: "54", py: "Wǔshísì", vi: "54 tuổi" },
          { key: "D", zh: "64", py: "Liùshísì", vi: "64 tuổi" }
        ],
        correct: "C",
        explanation: "Người nam nói trực tiếp \"他都54岁了\"."
      },
      {
        id: "p2_q7",
        num: 7,
        scriptZh: "女：这个冬天又冷又长，什么时候才能到头啊？ / 男：都三月了，也冷不了几天了。",
        scriptPy: "Nǚ: Zhège dōngtiān yòu lěng yòu cháng, shénme shíhou cái néng dàotóu a? / Nán: Dōu sānyuè le, yě lěngbuliǎo jǐ tiān le.",
        scriptVi: "Nữ: Mùa đông này vừa lạnh vừa dài, bao giờ mới kết thúc đây? / Nam: Đã tháng Ba rồi, cũng chẳng lạnh được mấy ngày nữa đâu.",
        turns: [
          { role: "F", label: "女", zh: "这个冬天又冷又长，什么时候才能到头啊？", py: "Zhège dōngtiān yòu lěng yòu cháng, shénme shíhou cái néng dàotóu a?", vi: "Mùa đông này vừa lạnh vừa dài, bao giờ mới kết thúc đây?" },
          { role: "M", label: "男", zh: "都三月了，也冷不了几天了。", py: "Dōu sānyuè le, yě lěngbuliǎo jǐ tiān le.", vi: "Đã tháng Ba rồi, cũng chẳng lạnh được mấy ngày nữa đâu." }
        ],
        questionZh: "下面哪种说法是正确的？",
        questionPy: "Xiàmian nǎ zhǒng shuōfǎ shì zhèngquè de?",
        questionVi: "Cách nói nào dưới đây là đúng?",
        options: [
          { key: "A", zh: "女的希望冬天早点儿结束", py: "Nǚ de xīwàng dōngtiān zǎodiǎnr jiéshù", vi: "Người nữ hy vọng mùa đông sớm kết thúc" },
          { key: "B", zh: "三月就不冷了", py: "Sānyuè jiù bù lěng le", vi: "Tháng Ba là hết lạnh" },
          { key: "C", zh: "男的觉得冷的时间并不长", py: "Nán de juéde lěng de shíjiān bìng bù cháng", vi: "Người nam thấy thời gian lạnh không dài" },
          { key: "D", zh: "男的觉得这几天不冷", py: "Nán de juéde zhè jǐ tiān bù lěng", vi: "Người nam thấy mấy hôm nay không lạnh" }
        ],
        correct: "A",
        explanation: "Người nữ than mùa đông vừa lạnh vừa dài, hỏi bao giờ mới kết thúc (什么时候才能到头) → Mong mùa đông sớm hết."
      },
      {
        id: "p2_q8",
        num: 8,
        scriptZh: "女：你今天的表演很成功啊，结束时观众们都拼命为你鼓掌。 / 男：要没有大家的支持和鼓励，就没有我的今天。",
        scriptPy: "Nǚ: Nǐ jīntiān de biǎoyǎn hěn chénggōng a, jiéshù shí guānzhòngmen dōu pīnmìng wèi nǐ gǔzhǎng. / Nán: Yào méiyǒu dàjiā de zhīchí hé gǔlì, jiù méiyǒu wǒ de jīntiān.",
        scriptVi: "Nữ: Buổi biểu diễn hôm nay của anh rất thành công, lúc kết thúc khán giả đều ra sức vỗ tay cho anh. / Nam: Nếu không có sự ủng hộ và khích lệ của mọi người thì đã không có tôi của ngày hôm nay.",
        turns: [
          { role: "F", label: "女", zh: "你今天的表演很成功啊，结束时观众们都拼命为你鼓掌。", py: "Nǐ jīntiān de biǎoyǎn hěn chénggōng a, jiéshù shí guānzhòngmen dōu pīnmìng wèi nǐ gǔzhǎng.", vi: "Buổi biểu diễn hôm nay của anh rất thành công, lúc kết thúc khán giả đều ra sức vỗ tay cho anh." },
          { role: "M", label: "男", zh: "要没有大家的支持和鼓励，就没有我的今天。", py: "Yào méiyǒu dàjiā de zhīchí hé gǔlì, jiù méiyǒu wǒ de jīntiān.", vi: "Nếu không có sự ủng hộ và khích lệ của mọi người thì đã không có tôi của ngày hôm nay." }
        ],
        questionZh: "男的是什么意思？",
        questionPy: "Nán de shì shénme yìsi?",
        questionVi: "Ý của người nam là gì?",
        options: [
          { key: "A", zh: "表演得到了好评", py: "Biǎoyǎn dédàole hǎopíng", vi: "Buổi biểu diễn nhận được lời khen" },
          { key: "B", zh: "成绩是靠大家得来的", py: "Chéngjì shì kào dàjiā délái de", vi: "Thành tích là nhờ mọi người mà có được" },
          { key: "C", zh: "没想到演得那么好", py: "Méi xiǎngdào yǎn de nàme hǎo", vi: "Không ngờ lại diễn tốt đến thế" },
          { key: "D", zh: "有今天的成绩很不容易", py: "Yǒu jīntiān de chéngjì hěn bù róngyì", vi: "Có được thành tích hôm nay rất không dễ dàng" }
        ],
        correct: "B",
        explanation: "Không có sự ủng hộ cổ vũ của mọi người thì không có ngày hôm nay → Thành tích nhờ mọi người mà có."
      },
      {
        id: "p2_q9",
        num: 9,
        scriptZh: "男：听说小张上班的路上包被人抢了，钱包、钥匙、证件都在里面，连家都回不了了。 / 女：真的？怎么会发生这种事？报警了吗？",
        scriptPy: "Nán: Tīngshuō Xiǎo Zhāng shàngbān de lùshang bāo bèi rén qiǎng le, qiánbāo, yàoshi, zhèngjiàn dōu zài lǐmiàn, lián jiā dōu huíbuliǎo le. / Nǚ: Zhēn de? Zěnme huì fāshēng zhè zhǒng shì? Bàojǐng le ma?",
        scriptVi: "Nam: Nghe nói trên đường đi làm Tiểu Trương bị người ta cướp túi, ví tiền, chìa khóa, giấy tờ đều ở trong đó, đến nhà cũng không về được. / Nữ: Thật sao? Sao lại xảy ra chuyện như vậy? Đã báo cảnh sát chưa?",
        turns: [
          { role: "M", label: "男", zh: "听说小张上班的路上包被人抢了，钱包、钥匙、证件都在里面，连家都回不了了。", py: "Tīngshuō Xiǎo Zhāng shàngbān de lùshang bāo bèi rén qiǎng le, qiánbāo, yàoshi, zhèngjiàn dōu zài lǐmiàn, lián jiā dōu huíbuliǎo le.", vi: "Nghe nói trên đường đi làm Tiểu Trương bị người ta cướp túi, ví tiền, chìa khóa, giấy tờ đều ở trong đó, đến nhà cũng không về được." },
          { role: "F", label: "女", zh: "真的？怎么会发生这种事？报警了吗？", py: "Zhēn de? Zěnme huì fāshēng zhè zhǒng shì? Bàojǐng le ma?", vi: "Thật sao? Sao lại xảy ra chuyện như vậy? Đã báo cảnh sát chưa?" }
        ],
        questionZh: "女的想知道什么？",
        questionPy: "Nǚ de xiǎng zhīdào shénme?",
        questionVi: "Người nữ muốn biết điều gì?",
        options: [
          { key: "A", zh: "谁抢了小张的包", py: "Shéi qiǎngle Xiǎo Zhāng de bāo", vi: "Ai đã cướp túi của Tiểu Trương" },
          { key: "B", zh: "小张的包里有什么", py: "Xiǎo Zhāng de bāo lǐ yǒu shénme", vi: "Trong túi của Tiểu Trương có gì" },
          { key: "C", zh: "小张为什么不能回家", py: "Xiǎo Zhāng wèishénme bù néng huíjiā", vi: "Tại sao Tiểu Trương không thể về nhà" },
          { key: "D", zh: "是不是告诉警察了", py: "Shì bu shì gàosu jǐngchá le", vi: "Đã báo cho cảnh sát hay chưa" }
        ],
        correct: "D",
        explanation: "\"报警了吗？\" = Đã báo cho cảnh sát chưa (是不是告诉警察了)."
      },
      {
        id: "p2_q10",
        num: 10,
        scriptZh: "男：老王的儿子在数学方面真是个天才，无论什么数学竞赛都能拿奖。 / 女：是啊，能在这种国际竞赛中得奖是很不容易的。",
        scriptPy: "Nán: Lǎo Wáng de érzi zài shùxué fāngmiàn zhēn shì ge tiāncái, wúlùn shénme shùxué jìngsài dōu néng ná jiǎng. / Nǚ: Shì a, néng zài zhè zhǒng guójì jìngsài zhōng déjiǎng shì hěn bù róngyì de.",
        scriptVi: "Nam: Con trai ông Vương đúng là một thiên tài về toán học, bất kể cuộc thi toán nào cũng giành được giải. / Nữ: Đúng vậy, có thể đoạt giải trong cuộc thi quốc tế như thế này thật sự rất không dễ dàng.",
        turns: [
          { role: "M", label: "男", zh: "老王的儿子在数学方面真是个天才，无论什么数学竞赛都能拿奖。", py: "Lǎo Wáng de érzi zài shùxué fāngmiàn zhēn shì ge tiāncái, wúlùn shénme shùxué jìngsài dōu néng ná jiǎng.", vi: "Con trai ông Vương đúng là một thiên tài về toán học, bất kể cuộc thi toán nào cũng giành được giải." },
          { role: "F", label: "女", zh: "是啊，能在这种国际竞赛中得奖是很不容易的。", py: "Shì a, néng zài zhè zhǒng guójì jìngsài zhōng déjiǎng shì hěn bù róngyì de.", vi: "Đúng vậy, có thể đoạt giải trong cuộc thi quốc tế như thế này thật sự rất không dễ dàng." }
        ],
        questionZh: "关于老王的儿子，我们可以知道什么？",
        questionPy: "Guānyú Lǎo Wáng de érzi, wǒmen kěyǐ zhīdào shénme?",
        questionVi: "Về con trai của ông Vương, chúng ta có thể biết điều gì?",
        options: [
          { key: "A", zh: "参加了一个国际竞赛", py: "Cānjiāle yí ge guójì jìngsài", vi: "Đã tham gia một cuộc thi quốc tế" },
          { key: "B", zh: "多数竞赛都能得奖", py: "Duōshù jìngsài dōu néng déjiǎng", vi: "Đa số các cuộc thi đều đoạt giải" },
          { key: "C", zh: "各方面都是个天才", py: "Gè fāngmiàn dōu shì ge tiāncái", vi: "Mọi phương diện đều là thiên tài" },
          { key: "D", zh: "最喜欢数学", py: "Zuì xǐhuan shùxué", vi: "Thích môn Toán nhất" }
        ],
        correct: "A",
        explanation: "Người nữ khen đạt giải trong cuộc thi quốc tế như vậy không dễ → Đã tham gia một cuộc thi quốc tế."
      }
    ]
  },

  // =========================================================================
  // PHẦN 3.1: 短文 《中国功夫》 (3 câu trắc nghiệm)
  // =========================================================================
  part3_1: {
    id: "part3_1",
    badge: "Phần 3.1",
    passageTitleZh: "《中国功夫》",
    passageTitlePy: "《Zhōngguó Gōngfu》",
    passageTitleVi: "Kungfu Trung Quốc",
    titleZh: "短文一：《中国功夫》",
    titlePy: "Duǎnwén yī: 《Zhōngguó Gōngfu》",
    titleVi: "Đoạn văn 1: 《中国功夫》 (3 câu trắc nghiệm)",
    description: "Nghe toàn bộ đoạn văn 《中国功夫》, sau đó chọn đáp án đúng cho 3 câu hỏi bên dưới. Kịch bản đoạn văn sẽ tự động mở khóa khi bạn hoàn thành hoặc bấm Xem kịch bản.",
    passageZh: "马特是一位来自非洲的留学生，现在在南京学习汉语，以后要去上海学习计算机。当初他选择来中国留学，还有一个特别的目的：学中国功夫。“等到了中国以后我才发现，原来中国的学校不教功夫啊！”提到这点，马特显得有些失望。在马特的国家，人们认为中国人都会功夫，而且中国的学校也会教功夫。很多来中国留学的外国学生几乎都有着这样的共同经历。他们熟悉并且很迷李小龙、成龙，能说出他们主演的很多中国功夫电影的内容。虽然因为学习紧张，没有很多时间去学中国功夫，但马特来中国并不感到遗憾。他说：“我在这儿遇到了很多很友好的中国人，还学会了说汉语，收获特别大。至于中国功夫嘛，我回国的时候踢两下腿，装出有中国功夫的样子就行了。”",
    passagePy: "Mǎtè shì yí wèi láizì Fēizhōu de liúxuéshēng, xiànzài zài Nánjīng xuéxí Hànyǔ, yǐhòu yào qù Shànghǎi xuéxí jìsuànjī. Dāngchū tā xuǎnzé lái Zhōngguó liúxué, hái yǒu yí ge tèbié de mùdì: xué Zhōngguó gōngfu. “Děng dàole Zhōngguó yǐhòu wǒ cái fāxiàn, yuánlái Zhōngguó de xuéxiào bù jiāo gōngfu a!” Tídào zhè diǎn, Mǎtè xiǎnde yǒuxiē shīwàng. Zài Mǎtè de guójiā, rénmen rènwéi Zhōngguórén dōu huì gōngfu, érqiě Zhōngguó de xuéxiào yě huì jiāo gōngfu. Hěn duō lái Zhōngguó liúxué de wàiguó xuésheng jīhū dōu yǒuzhe zhèyàng de gòngtóng jīnglì. Tāmen shúxī bìngqiě hěn mí Lǐ Xiǎolóng, Chéng Lóng, néng shuōchū tāmen zhǔyǎn de hěn duō Zhōngguó gōngfu diànyǐng de nèiróng. Suīrán yīnwèi xuéxí jǐnzhāng, méiyǒu hěn duō shíjiān qù xué Zhōngguó gōngfu, dàn Mǎtè lái Zhōngguó bìng bù gǎndào yíhàn. Tā shuō: “Wǒ zài zhèr yùdàole hěn duō hěn yǒuhǎo de Zhōngguórén, hái xuéhuìle shuō Hànyǔ, shōuhuò tèbié dà. Zhìyú Zhōngguó gōngfu ma, wǒ huíguó de shíhou tī liǎng xià tuǐ, zhuāngchū yǒu Zhōngguó gōngfu de yàngzi jiù xíng le.”",
    passageVi: "Matt là một lưu học sinh đến từ châu Phi, hiện đang học tiếng Hán ở Nam Kinh, sau này sẽ đi Thượng Hải học ngành máy tính. Ban đầu khi chọn đến Trung Quốc du học, anh còn có một mục đích đặc biệt: học kungfu Trung Quốc. \"Đợi đến khi tới Trung Quốc rồi tôi mới phát hiện ra, hóa ra các trường học ở Trung Quốc không dạy kungfu!\" Nhắc đến điểm này, Matt tỏ ra hơi thất vọng. Ở đất nước của Matt, người ta cho rằng người Trung Quốc ai cũng biết võ, hơn nữa trường học ở Trung Quốc cũng dạy võ. Rất nhiều sinh viên nước ngoài đến Trung Quốc du học hầu như đều có chung trải nghiệm như thế. Họ quen thuộc và rất mê Lý Tiểu Long, Thành Long, có thể kể ra nội dung nhiều bộ phim kungfu Trung Quốc do họ đóng chính. Tuy vì việc học căng thẳng, không có nhiều thời gian đi học kungfu, nhưng Matt không hề cảm thấy tiếc nuối khi đến Trung Quốc. Anh nói: \"Ở đây tôi đã gặp rất nhiều người Trung Quốc thân thiện, lại học được tiếng Hán, thu hoạch vô cùng lớn. Còn về kungfu Trung Quốc ấy mà, lúc về nước tôi đá chân hai cái, giả vờ ra dáng biết võ Trung Quốc là được rồi.\"",
    questions: [
      {
        id: "p31_q1",
        num: 1,
        questionZh: "马特现在在中国学什么？",
        questionPy: "Mǎtè xiànzài zài Zhōngguó xué shénme?",
        questionVi: "Hiện tại Matt đang học gì ở Trung Quốc?",
        options: [
          { key: "A", zh: "汉语", py: "Hànyǔ", vi: "Tiếng Hán" },
          { key: "B", zh: "计算机", py: "Jìsuànjī", vi: "Máy tính" },
          { key: "C", zh: "中国功夫", py: "Zhōngguó gōngfu", vi: "Kungfu Trung Quốc" },
          { key: "D", zh: "中国电影", py: "Zhōngguó diànyǐng", vi: "Điện ảnh Trung Quốc" }
        ],
        correct: "A",
        explanation: "Hiện học tiếng Hán ở Nam Kinh (现在在南京学习汉语), sau này mới đi Thượng Hải học máy tính."
      },
      {
        id: "p31_q2",
        num: 2,
        questionZh: "马特来中国后发现了什么？",
        questionPy: "Mǎtè lái Zhōngguó hòu fāxiànle shénme?",
        questionVi: "Sau khi đến Trung Quốc, Matt đã phát hiện ra điều gì?",
        options: [
          { key: "A", zh: "中国人都会功夫", py: "Zhōngguórén dōu huì gōngfu", vi: "Người Trung Quốc ai cũng biết kungfu" },
          { key: "B", zh: "中国的学校都教功夫", py: "Zhōngguó de xuéxiào dōu jiāo gōngfu", vi: "Trường học Trung Quốc đều dạy kungfu" },
          { key: "C", zh: "中国人很友好", py: "Zhōngguórén hěn yǒuhǎo", vi: "Người Trung Quốc rất thân thiện" },
          { key: "D", zh: "中国人很迷中国的功夫明星", py: "Zhōngguórén hěn mí Zhōngguó de gōngfu míngxīng", vi: "Người Trung Quốc rất mê ngôi sao võ thuật Trung Quốc" }
        ],
        correct: "C",
        explanation: "Gặp rất nhiều người Trung Quốc thân thiện (我在这儿遇到了很多很友好的中国人)."
      },
      {
        id: "p31_q3",
        num: 3,
        questionZh: "根据录音，下面哪种说法正确？",
        questionPy: "Gēnjù lùyīn, xiàmian nǎ zhǒng shuōfǎ zhèngquè?",
        questionVi: "Căn cứ đoạn ghi âm, cách nói nào dưới đây là đúng?",
        options: [
          { key: "A", zh: "马特现在在南京学习", py: "Mǎtè xiànzài zài Nánjīng xuéxí", vi: "Matt hiện đang học ở Nam Kinh" },
          { key: "B", zh: "马特现在是上海大学的学生", py: "Mǎtè xiànzài shì Shànghǎi Dàxué de xuésheng", vi: "Matt hiện là sinh viên Đại học Thượng Hải" },
          { key: "C", zh: "马特是为了学中国功夫才来中国的", py: "Mǎtè shì wèile xué Zhōngguó gōngfu cái lái Zhōngguó de", vi: "Matt chỉ vì học kungfu mới đến Trung Quốc" },
          { key: "D", zh: "马特来到中国感到很遗憾", py: "Mǎtè láidào Zhōngguó gǎndào hěn yíhàn", vi: "Matt cảm thấy rất tiếc nuối khi đến Trung Quốc" }
        ],
        correct: "A",
        explanation: "Matt hiện đang học ở Nam Kinh (现在在南京学习汉语). Học kungfu chỉ là thêm một mục đích đặc biệt chứ không phải lý do duy nhất, và anh không hề thấy tiếc nuối."
      }
    ]
  },

  // =========================================================================
  // PHẦN 3.2: 短文 《掩耳盗铃》 (4 câu tự luận lật thẻ + 4 câu trắc nghiệm nhanh)
  // =========================================================================
  part3_2: {
    id: "part3_2",
    badge: "Phần 3.2",
    passageTitleZh: "《掩耳盗铃》",
    passageTitlePy: "《Yǎn'ěrdàolíng》",
    passageTitleVi: "Bịt tai trộm chuông",
    titleZh: "听后回答问题《掩耳盗铃》",
    titlePy: "Tīng hòu huídá wèntí 《Yǎn'ěrdàolíng》",
    titleVi: "Đoạn văn 2: 《掩耳盗铃》 — Luyện gõ đáp án tiếng Trung",
    description: "Nghe câu hỏi và tự gõ câu trả lời bằng chữ Hán (ẩn toàn bộ Pinyin để rèn phản xạ mặt chữ). Hệ thống chấm điểm thông minh theo từ khóa bắt buộc.",
    passageZh: "古时候有个人路过一户人家的时候，看到那个人家的屋檐下挂着一个漂亮的铃铛。这个人心里非常喜欢，就想：“要是这个铃铛挂在我家多好啊！”他向四周看了看，没有一个人，就决定把那个铃铛偷回家。但是，在他动手前，他忽然想到：如果用手去摘铃铛的话，铃铛肯定会发出声音，那么就会被里面的人听到，那自己就偷不成铃铛了，而且还会被抓住。那怎么办呢？他想：人有耳朵，所以才能听见声音。那么如果把耳朵捂住，不就听不到铃铛发出的声音了吗？“哎呀，我真是太聪明了！”他高兴地一边用一只手捂住自己的耳朵，一边跑上前去，用另一只手去摘铃铛。谁知，他的手刚一碰到铃铛，就从房子里面跑出一个人。那个人看到他在摘铃铛，就大声喊：“抓小偷啊！”很快来了很多人，他们一起把偷铃铛的人抓住了。偷铃铛的人怎么也不明白：自己已经把耳朵捂住了，别人怎么还能听到铃铛的声音呢？",
    passagePy: "Gǔshíhou yǒu ge rén lùguò yí hù rénjiā de shíhou, kàndào nàge rénjiā de wūyán xià guàzhe yí ge piàoliang de língdang. Zhège rén xīnlǐ fēicháng xǐhuan, jiù xiǎng: “Yàoshi zhège língdang guà zài wǒ jiā duō hǎo a!” Tā xiàng sìzhōu kànle kàn, méiyǒu yí ge rén, jiù juédìng bǎ nàge língdang tōu huíjiā. Dànshì, zài tā dòngshǒu qián, tā hūrán xiǎngdào: rúguǒ yòng shǒu qù zhāi língdang dehuà, língdang kěndìng huì fāchū shēngyīn, nàme jiù huì bèi lǐmiàn de rén tīngdào, nà zìjǐ jiù tōubuchéng língdang le, érqiě hái huì bèi zhuāzhù. Nà zěnme bàn ne? Tā xiǎng: rén yǒu ěrduo, suǒyǐ cái néng tīngjiàn shēngyīn. Nàme rúguǒ bǎ ěrduo wǔzhù, bú jiù tīngbudào língdang fāchū de shēngyīn le ma? “Āiyā, wǒ zhēn shì tài cōngming le!” Tā gāoxìng de yìbiān yòng yì zhī shǒu wǔzhù zìjǐ de ěrduo, yìbiān pǎo shàngqián qù, yòng lìng yì zhī shǒu qù zhāi língdang. Shéi zhī, tā de shǒu gāng yí pèngdào língdang, jiù cóng fángzi lǐmiàn pǎochū yí ge rén. Nàge rén kàndào tā zài zhāi língdang, jiù dàshēng hǎn: “Zhuā xiǎotōu a!” Hěn kuài láile hěn duō rén, tāmen yìqǐ bǎ tōu língdang de rén zhuāzhù le. Tōu língdang de rén zěnme yě bù míngbai: zìjǐ yǐjīng bǎ ěrduo wǔzhù le, biérén zěnme hái néng tīngdào língdang de shēngyīn ne?",
    passageVi: "Thời xưa có một người khi đi ngang qua một nhà dân, nhìn thấy dưới mái hiên nhà nọ có treo một chiếc chuông rất đẹp. Trong lòng người này vô cùng thích, bèn nghĩ: \"Giá mà chiếc chuông này treo ở nhà mình thì tốt biết mấy!\" Anh ta nhìn quanh bốn phía không thấy một ai, liền quyết định ăn trộm chiếc chuông đó về nhà. Thế nhưng trước khi ra tay, anh ta chợt nghĩ: nếu dùng tay gỡ chuông thì chắc chắn chuông sẽ phát ra tiếng kêu, thế thì sẽ bị người bên trong nghe thấy, vậy là không trộm được chuông mà còn bị bắt giữ. Phải làm sao đây? Anh ta nghĩ: người ta có tai nên mới nghe thấy âm thanh. Vậy nếu bịt chặt tai lại, chẳng phải sẽ không nghe thấy tiếng chuông phát ra nữa sao? \"Ái chà, mình thật là thông minh quá!\" Anh ta vui vẻ vừa dùng một tay bịt tai mình, vừa chạy lên phía trước dùng tay kia gỡ chiếc chuông. Nào ngờ, tay anh ta vừa mới chạm vào chiếc chuông thì từ trong nhà chạy ra một người. Người đó thấy anh ta đang gỡ chuông liền hét to: \"Bắt trộm!\" Chẳng mấy chốc rất nhiều người chạy tới, họ cùng nhau tóm gọn kẻ trộm chuông. Kẻ trộm chuông nghĩ mãi không hiểu: rõ ràng mình đã bịt chặt tai rồi, sao người khác vẫn còn nghe thấy tiếng chuông được nhỉ?",
    essayCards: [
      {
        id: "p32_e1",
        num: 1,
        questionZh: "那个人为什么想偷铃铛？那个铃铛在哪儿？",
        answerZh: "因为他喜欢那个铃铛，想挂在自己家。铃铛在屋檐下。",
        answerVi: "Vì anh ta thích chiếc chuông đó, muốn treo ở nhà mình. Chuông ở dưới mái hiên.",
        hintKeywords: ["喜欢", "屋檐下"],
        highlightTerms: ["喜欢", "屋檐下"],
        keywordChecks: [
          {
            id: "reason",
            shortName: "Lý do (喜欢 / 漂亮)",
            achievedText: "nêu được lý do",
            missingText: "lý do: 喜欢 (hoặc 漂亮)",
            matchAny: ["喜欢", "漂亮"]
          },
          {
            id: "location",
            shortName: "Vị trí (屋檐下)",
            achievedText: "nêu được vị trí chiếc chuông",
            missingText: "vị trí: 屋檐下",
            matchAny: ["屋檐"]
          }
        ]
      },
      {
        id: "p32_e2",
        num: 2,
        questionZh: "那个人打算怎么偷铃铛？",
        answerZh: "他一边捂住耳朵，一边去摘铃铛。",
        answerVi: "Anh ta vừa bịt tai, vừa đi tháo chuông.",
        hintKeywords: ["捂住耳朵", "摘铃铛"],
        highlightTerms: ["捂住耳朵", "摘"],
        keywordChecks: [
          {
            id: "act1",
            shortName: "Hành động 1 (捂 / 捂住耳朵)",
            achievedText: "nêu được hành động bịt tai",
            missingText: "hành động bịt tai: 捂住耳朵 (捂)",
            matchAny: ["捂"]
          },
          {
            id: "act2",
            shortName: "Hành động 2 (摘 / 拿 / 偷)",
            achievedText: "nêu được hành động tháo chuông",
            missingText: "hành động tháo chuông: 摘铃铛 (摘 / 拿 / 偷)",
            matchAny: ["摘", "拿", "偷"]
          }
        ]
      },
      {
        id: "p32_e3",
        num: 3,
        questionZh: "那个人偷到了铃铛了吗？为什么？",
        answerZh: "没有。因为手刚碰到铃铛，里面的人就出来抓住了他。",
        answerVi: "Không. Vì tay vừa chạm chuông, người bên trong liền ra bắt anh ta.",
        hintKeywords: ["没有", "碰到", "出来", "抓住"],
        highlightTerms: ["没有", "碰到", "出来", "抓住"],
        keywordChecks: [
          {
            id: "result",
            shortName: "Kết quả (没 / 没有)",
            achievedText: "nêu được kết quả không trộm được",
            missingText: "kết quả: 没有",
            matchAny: ["没", "没有"]
          },
          {
            id: "cause_touch",
            shortName: "Nguyên nhân chạm chuông (碰 / 响 / 声音)",
            achievedText: "nêu được chi tiết chạm vào chuông",
            missingText: "chi tiết chạm làm chuông kêu: 碰到铃铛 (碰 / 响 / 声音)",
            matchAny: ["碰", "响", "声音"]
          },
          {
            id: "cause_catch",
            shortName: "Bị phát hiện & bắt (抓 / 出来 / 发现)",
            achievedText: "nêu được việc người bên trong ra bắt giữ",
            missingText: "việc bị bắt giữ: 出来抓住了他 (抓 / 出来 / 发现)",
            matchAny: ["抓", "出来", "发现"]
          }
        ]
      },
      {
        id: "p32_e4",
        num: 4,
        questionZh: "那个人知道自己为什么被抓住了吗？你知道了吗？",
        answerZh: "他不知道。我知道：他只捂住自己的耳朵，别人还能听到声音。",
        answerVi: "Anh ta không biết. Tôi biết: anh ta chỉ bịt tai mình, người khác vẫn nghe thấy tiếng.",
        hintKeywords: ["不知道", "捂住自己的耳朵", "别人", "听到声音"],
        highlightTerms: ["不知道", "捂住自己的耳朵", "别人", "听到声音"],
        keywordChecks: [
          {
            id: "not_know",
            shortName: "Ý 1 (不知道 / 不明白)",
            achievedText: "nêu được việc anh ta không biết",
            missingText: "ý anh ta không biết: 他不知道 (不知道 / 不明白)",
            matchAny: ["不知道", "不明白"]
          },
          {
            id: "cover_self",
            shortName: "Chỉ bịt tai mình (捂 / 自己)",
            achievedText: "nêu được việc anh ta chỉ bịt tai mình",
            missingText: "ý chỉ bịt tai mình: 只捂住自己的耳朵 (捂 / 自己)",
            matchAny: ["捂", "自己"]
          },
          {
            id: "others_hear",
            shortName: "Người khác nghe thấy (别人 / 听到 / 声音)",
            achievedText: "nêu được việc người khác vẫn nghe thấy",
            missingText: "ý người khác vẫn nghe thấy: 别人还能听到声音 (别人 / 听到 / 声音)",
            matchAny: ["别人", "听到", "声音"]
          }
        ]
      }
    ],
    questions: [
      {
        id: "p32_q1",
        num: 1,
        questionZh: "那个人为什么想偷铃铛？那个铃铛挂在哪儿？",
        questionPy: "Nàge rén wèishénme xiǎng tōu língdang? Nàge língdang guà zài nǎr?",
        questionVi: "Tại sao người đó muốn trộm chuông và chiếc chuông treo ở đâu?",
        options: [
          { key: "A", zh: "想拿去卖钱；挂在大树上", py: "Xiǎng ná qù mài qián; guà zài dàshù shàng", vi: "Muốn đem bán lấy tiền; treo trên cây lớn" },
          { key: "B", zh: "非常喜欢想挂在自己家；挂在一户人家的屋檐下", py: "Fēicháng xǐhuan xiǎng guà zài zìjǐ jiā; guà zài yí hù rénjiā de wūyán xià", vi: "Rất thích, muốn treo ở nhà mình; treo dưới mái hiên một nhà dân" },
          { key: "C", zh: "觉得铃铛声音太吵；挂在门口", py: "Juéde língdang shēngyīn tài chǎo; guà zài ménkǒu", vi: "Thấy tiếng chuông quá ồn; treo ở ngoài cổng" },
          { key: "D", zh: "别人让他去拿；挂在房间里面", py: "Biérén ràng tā qù ná; guà zài fángjiān lǐmiàn", vi: "Người khác bảo đi lấy; treo bên trong phòng" }
        ],
        correct: "B",
        explanation: "Từ khóa đáp án chuẩn: \"非常喜欢\" (rất thích chiếc chuông đẹp, muốn treo ở nhà mình) và \"屋檐下\" (treo dưới mái hiên một hộ gia đình)."
      },
      {
        id: "p32_q2",
        num: 2,
        questionZh: "那个人打算用什么办法偷铃铛？",
        questionPy: "Nàge rén dǎsuàn yòng shénme bànfǎ tōu língdang?",
        questionVi: "Người đó dự định dùng cách gì để ăn trộm chuông?",
        options: [
          { key: "A", zh: "等房子里的人睡着了再去摘", py: "Děng fángzi lǐ de rén shuìzháo le zài qù zhāi", vi: "Đợi người trong nhà ngủ say rồi mới đi gỡ" },
          { key: "B", zh: "用布把铃铛包起来再摘", py: "Yòng bù bǎ língdang bāoqǐlái zài zhāi", vi: "Dùng vải bọc chuông lại rồi mới gỡ" },
          { key: "C", zh: "一边用一只手捂住自己的耳朵，一边用另一只手去摘铃铛", py: "Yìbiān yòng yì zhī shǒu wǔzhù zìjǐ de ěrduo, yìbiān yòng lìng yì zhī shǒu qù zhāi língdang", vi: "Vừa dùng một tay bịt tai mình, vừa dùng tay kia gỡ chuông" },
          { key: "D", zh: "让别人帮忙把主人叫走", py: "Ràng biérén bāngmáng bǎ zhǔrén jiàozǒu", vi: "Nhờ người khác gọi chủ nhà đi chỗ khác" }
        ],
        correct: "C",
        explanation: "Từ khóa đáp án chuẩn: \"一边捂住耳朵、一边去摘铃铛\" — tưởng rằng bịt tai lại thì không ai nghe thấy chuông kêu."
      },
      {
        id: "p32_q3",
        num: 3,
        questionZh: "那个人偷到了铃铛了吗？为什么？",
        questionPy: "Nàge rén tōudàole língdang le ma? Wèishénme?",
        questionVi: "Người đó có trộm được chuông không? Vì sao?",
        options: [
          { key: "A", zh: "偷到了，因为铃铛没有发出声音", py: "Tōudào le, yīnwèi língdang méiyǒu fāchū shēngyīn", vi: "Trộm được, vì chuông không phát ra tiếng kêu" },
          { key: "B", zh: "没有，因为屋檐太高他够不着", py: "Méiyǒu, yīnwèi wūyán tài gāo tā gòubuzháo", vi: "Không, vì mái hiên quá cao anh ta không với tới" },
          { key: "C", zh: "没有，他的手刚一碰到铃铛，房子里的人就跑出来叫大家把他抓住了", py: "Méiyǒu, tā de shǒu gāng yí pèngdào língdang, fángzi lǐ de rén jiù pǎochūlái jiào dàjiā bǎ tā zhuāzhù le", vi: "Không, tay vừa chạm vào chuông thì người trong nhà đã chạy ra gọi mọi người bắt lại" },
          { key: "D", zh: "偷到了，但在回家路上被人发现了", py: "Tōudào le, dàn zài huíjiā lùshang bèi rén fāxiàn le", vi: "Trộm được, nhưng trên đường về nhà thì bị phát hiện" }
        ],
        correct: "C",
        explanation: "Từ khóa đáp án chuẩn: \"没有\" (không), \"刚一碰到\" (vừa chạm vào chuông), \"跑出来抓住了\" (người trong nhà chạy ra hô hoán bắt gọn)."
      },
      {
        id: "p32_q4",
        num: 4,
        questionZh: "那个人知道自己为什么被抓住了吗？真正原因是什么？",
        questionPy: "Nàge rén zhīdào zìjǐ wèishénme bèi zhuāzhù le ma? Zhēnzhèng yuányīn shì shénme?",
        questionVi: "Người đó có biết vì sao mình bị bắt không? Nguyên nhân thực sự là gì?",
        options: [
          { key: "A", zh: "他知道；因为他动作太慢了", py: "Tā zhīdào; yīnwèi tā dòngzuò tài màn le", vi: "Anh ta biết; vì động tác của anh ta quá chậm" },
          { key: "B", zh: "他不知道；他只捂住了自己的耳朵，别人没有捂耳朵，所以别人还是能听到", py: "Tā bù zhīdào; tā zhǐ wǔzhùle zìjǐ de ěrduo, biérén méiyǒu wǔ ěrduo, suǒyǐ biérén háishi néng tīngdào", vi: "Anh ta không biết; anh ta chỉ bịt tai mình còn người khác không bịt tai nên vẫn nghe thấy" },
          { key: "C", zh: "他不知道；因为他的手没有把耳朵捂紧", py: "Tā bù zhīdào; yīnwèi tā de shǒu méiyǒu bǎ ěrduo wǔjǐn", vi: "Anh ta không biết; vì tay anh ta bịt tai chưa đủ chặt" },
          { key: "D", zh: "他知道；因为房子里的人早就看见他了", py: "Tā zhīdào; yīnwèi fángzi lǐ de rén zǎo jiù kànjiàn tā le", vi: "Anh ta biết; vì người trong nhà đã nhìn thấy anh ta từ trước" }
        ],
        correct: "B",
        explanation: "Từ khóa đáp án chuẩn: \"他不知道\" (anh ta không hiểu nổi), \"只捂住自己的耳朵、别人还能听到\" (chỉ bịt tai mình, người khác vẫn nghe thấy tiếng chuông)."
      }
    ]
  },

  // =========================================================================
  // PHẦN 3.3: 短文 《李小龙传奇》 (5 câu Đúng/Sai)
  // =========================================================================
  part3_3: {
    id: "part3_3",
    badge: "Phần 3.3",
    passageTitleZh: "《李小龙传奇》",
    passageTitlePy: "《Lǐ Xiǎolóng Chuánqí》",
    passageTitleVi: "Huyền thoại Lý Tiểu Long",
    titleZh: "短文三：《李小龙传奇》",
    titlePy: "Duǎnwén sān: 《Lǐ Xiǎolóng Chuánqí》",
    titleVi: "Đoạn văn 3: 《李小龙传奇》 (5 câu Đúng / Sai)",
    description: "Nghe đoạn văn 《李小龙传奇》 và phán đoán các nhận định bên dưới là Đúng (√) hay Sai (×). Chú ý các bẫy chi tiết về nhân vật, mốc thời gian và địa điểm!",
    passageZh: "中央电视台拍摄了一部《李小龙传奇》，讲述了中国著名的武术大师李小龙的传奇经历。制片人向记者介绍说，他们在准备拍摄前就联系了李小龙的女儿，李小龙的女儿同意拍摄，并给了他们很多父亲的资料。剧中演李小龙的演员和李小龙长得非常像，功夫也不错，曾经演过不少功夫电影。剧中李小龙的师父本来想请成龙来演，但最后是请了另外一个武打明星演的。《李小龙传奇》讲述了李小龙从少年时代一直到去世的人生经历。除了武术，剧中还反映了李小龙很多的感情生活，像他的初恋就是在这个剧中第一次讲述给观众的。这部戏2007年4月在李小龙的家乡广东开机拍摄，后来又到香港、美国等地取景。2008年10月在中央电视台播出后，获得了巨大的成功。",
    passagePy: "Zhōngyāng Diànshìtái pāishèle yí bù 《Lǐ Xiǎolóng Chuánqí》, jiǎngshùle Zhōngguó zhùmíng de wǔshù dàshī Lǐ Xiǎolóng de chuánqí jīnglì. Zhìpiànrén xiàng jìzhě jièshào shuō, tāmen zài zhǔnbèi pāishè qián jiù liánxìle Lǐ Xiǎolóng de nǚ'ér, Lǐ Xiǎolóng de nǚ'ér tóngyì pāishè, bìng gěile tāmen hěn duō fùqīn de zīliào. Jù zhōng yǎn Lǐ Xiǎolóng de yǎnyuán hé Lǐ Xiǎolóng zhǎng de fēicháng xiàng, gōngfu yě búcuò, céngjīng yǎnguo bù shǎo gōngfu diànyǐng. Jù zhōng Lǐ Xiǎolóng de shīfu běnlái xiǎng qǐng Chéng Lóng lái yǎn, dàn zuìhòu shì qǐngle lìngwài yí ge wǔdǎ míngxīng yǎn de. 《Lǐ Xiǎolóng Chuánqí》 jiǎngshùle Lǐ Xiǎolóng cóng shàonián shídài yìzhí dào qùshì de rénshēng jīnglì. Chúle wǔshù, jù zhōng hái fǎnyìngle Lǐ Xiǎolóng hěn duō de gǎnqíng shēnghuó, xiàng tā de chūliàn jiù shì zài zhège jù zhōng dì-yī cì jiǎngshù gěi guānzhòng de. Zhè bù xì èr líng líng qī nián sìyuè zài Lǐ Xiǎolóng de jiāxiāng Guǎngdōng kāijī pāishè, hòulái yòu dào Xiānggǎng, Měiguó děng dì qǔjǐng. Èr líng líng bā nián shíyuè zài Zhōngyāng Diànshìtái bōchū hòu, huòdéle jùdà de chénggōng.",
    passageVi: "Đài Truyền hình Trung ương Trung Quốc (CCTV) đã quay một bộ phim mang tên \"Huyền thoại Lý Tiểu Long\", kể về hành trình huyền thoại của bậc thầy võ thuật nổi tiếng Trung Quốc Lý Tiểu Long. Nhà sản xuất giới thiệu với phóng viên rằng, trước khi chuẩn bị bấm máy họ đã liên hệ với con gái của Lý Tiểu Long; con gái ông đồng ý cho quay và cung cấp cho họ rất nhiều tư liệu về cha mình. Nam diễn viên đóng vai Lý Tiểu Long trong phim có ngoại hình rất giống ông, võ công cũng khá giỏi, từng đóng không ít phim võ thuật. Vai sư phụ của Lý Tiểu Long trong phim vốn định mời Thành Long đóng, nhưng cuối cùng lại mời một ngôi sao võ thuật khác đảm nhận. \"Huyền thoại Lý Tiểu Long\" kể về cuộc đời Lý Tiểu Long từ thời thiếu niên cho đến khi qua đời. Ngoài võ thuật, bộ phim còn phản ánh nhiều chuyện tình cảm của Lý Tiểu Long, như mối tình đầu của ông chính là lần đầu tiên được kể cho khán giả trong bộ phim này. Bộ phim khởi quay vào tháng 4 năm 2007 tại quê hương Quảng Đông của Lý Tiểu Long, sau đó sang Hồng Kông, Mỹ... lấy cảnh. Sau khi phát sóng trên Đài Truyền hình Trung ương vào tháng 10 năm 2008, bộ phim đã giành được thành công vang dội.",
    questions: [
      {
        id: "p33_q1",
        num: 1,
        type: "tf",
        questionZh: "中央电视台和李小龙的女儿合作拍摄了《李小龙传奇》。",
        questionPy: "Zhōngyāng Diànshìtái hé Lǐ Xiǎolóng de nǚ'ér hézuò pāishèle 《Lǐ Xiǎolóng Chuánqí》.",
        questionVi: "Đài Truyền hình Trung ương và con gái của Lý Tiểu Long đã hợp tác quay bộ phim 《李小龙传奇》.",
        options: [
          { key: "T", zh: "对 (√)", py: "Duì", vi: "Đúng" },
          { key: "F", zh: "错 (×)", py: "Cuò", vi: "Sai" }
        ],
        correct: "F",
        explanation: "Sai (×) — Con gái Lý Tiểu Long chỉ đồng ý cho quay và cung cấp tư liệu (同意拍摄，并给了他们很多父亲的资料), không phải hợp tác quay."
      },
      {
        id: "p33_q2",
        num: 2,
        type: "tf",
        questionZh: "《李小龙传奇》中演李小龙的是成龙。",
        questionPy: "《Lǐ Xiǎolóng Chuánqí》 zhōng yǎn Lǐ Xiǎolóng de shì Chéng Lóng.",
        questionVi: "Trong phim 《李小龙传奇》, người đóng vai Lý Tiểu Long là Thành Long.",
        options: [
          { key: "T", zh: "对 (√)", py: "Duì", vi: "Đúng" },
          { key: "F", zh: "错 (×)", py: "Cuò", vi: "Sai" }
        ],
        correct: "F",
        explanation: "Sai (×) — Đoàn phim vốn định mời Thành Long đóng vai sư phụ của Lý Tiểu Long (李小龙的师父本来想请成龙来演), nhưng cuối cùng mời một ngôi sao võ thuật khác."
      },
      {
        id: "p33_q3",
        num: 3,
        type: "tf",
        questionZh: "《李小龙传奇》讲述李小龙从出生到去世的整个过程。",
        questionPy: "《Lǐ Xiǎolóng Chuánqí》 jiǎngshù Lǐ Xiǎolóng cóng chūshēng dào qùshì de zhěnggè guòchéng.",
        questionVi: "《李小龙传奇》 kể về toàn bộ quá trình từ lúc mới sinh đến khi qua đời của Lý Tiểu Long.",
        options: [
          { key: "T", zh: "对 (√)", py: "Duì", vi: "Đúng" },
          { key: "F", zh: "错 (×)", py: "Cuò", vi: "Sai" }
        ],
        correct: "F",
        explanation: "Sai (×) — Phim kể từ thời thiếu niên (从少年时代一直到去世), không phải từ lúc mới sinh (出生)."
      },
      {
        id: "p33_q4",
        num: 4,
        type: "tf",
        questionZh: "《李小龙传奇》在香港开拍。",
        questionPy: "《Lǐ Xiǎolóng Chuánqí》 zài Xiānggǎng kāipāi.",
        questionVi: "Bộ phim 《李小龙传奇》 được khởi quay tại Hồng Kông.",
        options: [
          { key: "T", zh: "对 (√)", py: "Duì", vi: "Đúng" },
          { key: "F", zh: "错 (×)", py: "Cuò", vi: "Sai" }
        ],
        correct: "F",
        explanation: "Sai (×) — Phim khởi quay ở Quảng Đông (在李小龙的家乡广东开机拍摄), sau đó mới sang Hồng Kông, Mỹ lấy bối cảnh (取景)."
      },
      {
        id: "p33_q5",
        num: 5,
        type: "tf",
        questionZh: "观众很喜欢看《李小龙传奇》。",
        questionPy: "Guānzhòng hěn xǐhuan kàn 《Lǐ Xiǎolóng Chuánqí》.",
        questionVi: "Khán giả rất thích xem bộ phim 《李小龙传奇》.",
        options: [
          { key: "T", zh: "对 (√)", py: "Duì", vi: "Đúng" },
          { key: "F", zh: "错 (×)", py: "Cuò", vi: "Sai" }
        ],
        correct: "T",
        explanation: "Đúng (√) — Sau khi phát sóng trên CCTV bộ phim đạt được thành công vang dội (播出后，获得了巨大的成功)."
      }
    ]
  },

  // =========================================================================
  // TỪ VỰNG TRỌNG TÂM BÀI 53 (28 thẻ Flashcard)
  // =========================================================================
  vocabulary: [
    { id: "v1", zh: "靠", py: "kào", pos: "Động từ", vi: "Dựa vào, trông cậy vào", exampleZh: "我们一家的生活就靠爸爸的工资。", exampleVi: "Cuộc sống cả nhà tôi đều dựa vào lương của bố." },
    { id: "v2", zh: "靠不住", py: "kàobuzhù", pos: "Tính từ / Cụm", vi: "Không đáng tin cậy, không dựa vào được", exampleZh: "那个人靠不住。", exampleVi: "Con người đó không đáng tin cậy đâu." },
    { id: "v3", zh: "凭", py: "píng", pos: "Giới từ / Động từ", vi: "Dựa vào;凭什么 = dựa vào đâu mà...", exampleZh: "你凭什么不让我进去？", exampleVi: "Anh dựa vào đâu mà không cho tôi vào?" },
    { id: "v4", zh: "证件", py: "zhèngjiàn", pos: "Danh từ", vi: "Giấy tờ tùy thân, chứng từ", exampleZh: "你不是看过我的证件了吗？", exampleVi: "Chẳng phải anh đã xem giấy tờ của tôi rồi sao?" },
    { id: "v5", zh: "气愤", py: "qìfèn", pos: "Tính từ", vi: "Tức giận, phẫn nộ, bức xúc", exampleZh: "说话人的语气很气愤。", exampleVi: "Ngữ khí của người nói rất tức giận." },
    { id: "v6", zh: "集中精力", py: "jízhōng jīnglì", pos: "Cụm động từ", vi: "Tập trung tinh thần / sức lực", exampleZh: "他上课的时候总是不能集中精力。", exampleVi: "Lúc học trên lớp cậu ấy luôn không tập trung tinh thần." },
    { id: "v7", zh: "童年", py: "tóngnián", pos: "Danh từ", vi: "Tuổi thơ, thời thơ ấu", exampleZh: "我的童年是在外婆家度过的。", exampleVi: "Tuổi thơ của tôi trôi qua ở nhà bà ngoại." },
    { id: "v8", zh: "痛快", py: "tòngkuai", pos: "Tính từ", vi: "Thỏa thích, sướng khoái, hết mình", exampleZh: "那时候每天都玩得很痛快。", exampleVi: "Hồi ấy ngày nào cũng chơi rất thỏa thích." },
    { id: "v9", zh: "乱传", py: "luànchuán", pos: "Động từ", vi: "Đồn thổi lung tung, truyền tin bừa bãi", exampleZh: "我最讨厌乱传别人的事情的人。", exampleVi: "Tôi ghét nhất kẻ đồn lung tung chuyện người khác." },
    { id: "v10", zh: "照常", py: "zhàocháng", pos: "Phó từ", vi: "Như thường lệ, bình thường như cũ", exampleZh: "学校的网吧今年春节期间照常开放。", exampleVi: "Phòng nét trường dịp Tết năm nay mở cửa như thường lệ." },
    { id: "v11", zh: "票房冠军", py: "piàofáng guànjūn", pos: "Danh từ", vi: "Quán quân phòng vé (phim doanh thu số 1)", exampleZh: "今年的票房冠军是国产电影。", exampleVi: "Quán quân phòng vé năm nay là phim nội địa." },
    { id: "v12", zh: "国产", py: "guóchǎn", pos: "Tính từ", vi: "Sản xuất trong nước, nội địa", exampleZh: "这部国产电影非常受欢迎。", exampleVi: "Bộ phim nội địa này rất được yêu thích." },
    { id: "v13", zh: "冒着生命危险", py: "màozhe shēngmìng wēixiǎn", pos: "Cụm từ", vi: "Bất chấp nguy hiểm tính mạng", exampleZh: "老王冒着生命危险救了那个小孩。", exampleVi: "Ông Vương bất chấp nguy hiểm tính mạng cứu đứa trẻ." },
    { id: "v14", zh: "负担", py: "fùdān", pos: "Động từ / Danh từ", vi: "Gánh vác, chịu (chi phí); gánh nặng", exampleZh: "怕负担老王的医药费。", exampleVi: "Sợ phải gánh tiền thuốc men cho ông Vương." },
    { id: "v15", zh: "本事", py: "běnshi", pos: "Danh từ", vi: "Bản lĩnh, tài năng, năng lực", exampleZh: "你儿子可真有本事！", exampleVi: "Con trai chị thật sự có bản lĩnh!" },
    { id: "v16", zh: "代替", py: "dàitì", pos: "Động từ", vi: "Thay thế, đóng thế", exampleZh: "很多危险动作都是找人代替的。", exampleVi: "Nhiều động tác nguy hiểm đều là tìm người đóng thế." },
    { id: "v17", zh: "拿手菜", py: "náshǒucài", pos: "Danh từ", vi: "Món tủ, món sở trường", exampleZh: "红烧鱼是他的拿手菜之一。", exampleVi: "Cá kho tàu là một trong những món tủ của anh ấy." },
    { id: "v18", zh: "相貌", py: "xiàngmào", pos: "Danh từ", vi: "Ngoại hình, diện mạo, tướng mạo", exampleZh: "明星嘛，就靠相貌。", exampleVi: "Ngôi sao mà, đều dựa vào ngoại hình." },
    { id: "v19", zh: "到头", py: "dàotóu", pos: "Động từ", vi: "Đến hồi kết, chấm dứt, tới đích", exampleZh: "这个冬天什么时候才能到头啊？", exampleVi: "Mùa đông này bao giờ mới kết thúc đây?" },
    { id: "v20", zh: "拼命", py: "pīnmìng", pos: "Phó từ / Động từ", vi: "Ra sức, hết sức, liều mạng", exampleZh: "观众们都拼命为你鼓掌。", exampleVi: "Khán giả đều ra sức vỗ tay cho bạn." },
    { id: "v21", zh: "报警", py: "bàojǐng", pos: "Động từ ly hợp", vi: "Báo cảnh sát, trình báo công an", exampleZh: "怎么会发生这种事？报警了吗？", exampleVi: "Sao lại xảy ra chuyện này? Đã báo cảnh sát chưa?" },
    { id: "v22", zh: "天才", py: "tiāncái", pos: "Danh từ", vi: "Thiên tài", exampleZh: "老王的儿子在数学方面真是个天才。", exampleVi: "Con trai ông Vương đúng là thiên tài toán học." },
    { id: "v23", zh: "竞赛", py: "jìngsài", pos: "Danh từ", vi: "Cuộc thi đấu, kỳ thi đua tài", exampleZh: "能在这种国际竞赛中得奖很不容易。", exampleVi: "Đoạt giải ở cuộc thi quốc tế thế này rất không dễ." },
    { id: "v24", zh: "遗憾", py: "yíhàn", pos: "Tính từ / Danh từ", vi: "Đáng tiếc, hối tiếc, nuối tiếc", exampleZh: "马特来中国并不感到遗憾。", exampleVi: "Matt không hề cảm thấy tiếc nuối khi đến Trung Quốc." },
    { id: "v25", zh: "屋檐", py: "wūyán", pos: "Danh từ", vi: "Mái hiên nhà", exampleZh: "屋檐下挂着一个漂亮的铃铛。", exampleVi: "Dưới mái hiên có treo một chiếc chuông đẹp." },
    { id: "v26", zh: "捂住", py: "wǔzhù", pos: "Động từ", vi: "Bịt chặt, che kín lại", exampleZh: "用一只手捂住自己的耳朵。", exampleVi: "Dùng một tay bịt chặt tai của mình lại." },
    { id: "v27", zh: "掩耳盗铃", py: "yǎn'ěrdàolíng", pos: "Thành ngữ", vi: "Bịt tai trộm chuông (tự lừa mình dối người)", exampleZh: "《掩耳盗铃》是一个著名的成语故事。", exampleVi: "“Bịt tai trộm chuông” là câu chuyện thành ngữ nổi tiếng." },
    { id: "v28", zh: "开机 / 取景", py: "kāijī / qǔjǐng", pos: "Thuật ngữ phim", vi: "Khởi quay (bấm máy) / Lấy bối cảnh quay", exampleZh: "在广东开机拍摄，后来到香港、美国取景。", exampleVi: "Khởi quay ở Quảng Đông, sau đó sang Hồng Kông, Mỹ lấy cảnh." }
  ],

  // =========================================================================
  // BẢNG TỪ KHÓA BẮT ĐÁP ÁN NHANH & MẸO TRÁNH BẪY PHÒNG THI
  // =========================================================================
  trapTips: [
    {
      section: "Phần 1",
      ref: "Câu 1",
      triggerZh: "一家生活就靠爸爸的工资",
      triggerPy: "yì jiā shēnghuó jiù kào bàba de gōngzī",
      answerZh: "妈妈没有工作",
      answerVi: "Mẹ không có việc làm",
      trapNote: "Tránh bẫy A (thu nhập bố chỉ có lương) hoặc B (lương cao) — bài nhấn mạnh cả nhà chỉ sống nhờ lương bố."
    },
    {
      section: "Phần 1",
      ref: "Câu 2",
      triggerZh: "凭什么不让…？不是…了吗？",
      triggerPy: "píng shénme bú ràng...? bú shì... le ma?",
      answerZh: "气愤 (Tức giận)",
      answerVi: "Ngữ khí bức xúc, phẫn nộ",
      trapNote: "Hai câu hỏi phản vấn dồn dập biểu thị sự phẫn nộ (气愤), không phải 怀疑 (nghi ngờ) hay 失望 (thất vọng)."
    },
    {
      section: "Phần 1",
      ref: "Câu 3",
      triggerZh: "非把我推到前面去",
      triggerPy: "fēi bǎ wǒ tuī dào qiánmian qù",
      answerZh: "让我替他跟老板说事情",
      answerVi: "Bắt tôi thay anh ấy nói chuyện với sếp",
      trapNote: "Bẫy nghĩa đen câu A (xô đẩy về mặt vật lý ra trước mặt sếp). Đây là nghĩa bóng: đùn đẩy người khác ra mặt."
    },
    {
      section: "Phần 1",
      ref: "Câu 5",
      triggerZh: "童年…在外婆家…每天玩得很痛快",
      triggerPy: "tóngnián... zài wàipó jiā... měitiān wán de hěn tòngkuai",
      answerZh: "小时候在外婆家过得很好",
      answerVi: "Hồi nhỏ sống ở nhà bà ngoại rất vui",
      trapNote: "Tránh bẫy B (điều kiện sống tốt — sai vì không có TV/máy tính) và C (一直 sống ở đó — sai vì chỉ là 童年)."
    },
    {
      section: "Phần 1",
      ref: "Câu 7",
      triggerZh: "上了一辆汽车…开车的是个中国小伙子",
      triggerPy: "shàngle yí liàng qìchē... kāichē de shì ge Zhōngguó xiǎohuǒzi",
      answerZh: "丽丽和一个中国人在一起",
      answerVi: "Lệ Lệ ở cùng một người Trung Quốc",
      trapNote: "Bẫy suy diễn quá đà: thấy 汽车 dễ đoán nhầm 出租车 (taxi - C), thấy 小伙子 dễ đoán nhầm 男朋友 (bạn trai - D)."
    },
    {
      section: "Phần 1",
      ref: "Câu 8 & 9",
      triggerZh: "春节照常开放 / 票房冠军是国产电影",
      triggerPy: "Chūnjié zhàocháng kāifàng / piàofáng guànjūn shì guóchǎn diànyǐng",
      answerZh: "今年春节开放 / 赚钱最多的是国产电影",
      answerVi: "Tết năm nay mở cửa / Kiếm tiền nhiều nhất là phim nội",
      trapNote: "Nhớ cặp đồng nghĩa: 照常开放 = vẫn mở cửa; 票房冠军 (quán quân doanh thu phòng vé) = 赚钱最多 (kiếm nhiều tiền nhất, KHÔNG phải 获奖 đoạt giải)."
    },
    {
      section: "Phần 2",
      ref: "Câu 1 & 9",
      triggerZh: "靠不住 / 报警了吗？",
      triggerPy: "kàobuzhù / bàojǐng le ma?",
      answerZh: "不能相信张华 / 是不是告诉警察了",
      answerVi: "Không thể tin Trương Hoa / Đã báo cảnh sát chưa",
      trapNote: "Cặp từ đồng nghĩa kinh điển: 靠不住 = 不能相信; 报警 = 告诉警察."
    },
    {
      section: "Phần 2",
      ref: "Câu 2 & 10",
      triggerZh: "出国前专门找英国朋友 / 这种国际竞赛",
      triggerPy: "chūguó qián zhuānmén zhǎo Yīngguó péngyou / zhè zhǒng guójì jìngsài",
      answerZh: "去英国旅行了 / 参加了一个国际竞赛",
      answerVi: "Đi du lịch Anh / Đã tham gia một cuộc thi quốc tế",
      trapNote: "Suy luận logic trực tiếp từ ngữ cảnh lời người Nữ: tìm bạn người Anh hỏi trước khi đi → đi Anh; khen giải này khó → đã thi giải quốc tế."
    },
    {
      section: "Phần 2",
      ref: "Câu 4 & 5",
      triggerZh: "很多危险动作找人代替 / 拿手菜之一",
      triggerPy: "hěn duō wēixiǎn dòngzuò zhǎo rén dàitì / náshǒucài zhī yī",
      answerZh: "很少亲自做危险动作 / 酸菜鱼等也很拿手",
      answerVi: "Ít tự làm cảnh nguy hiểm / Các món khác cũng rất giỏi",
      trapNote: "Cảnh giác từ tuyệt đối hóa! 很多 (nhiều) ≠ 都 (tất cả - bẫy C câu 4); 拿手菜之一 (một trong các món tủ) ≠ 最拿手 (giỏi nhất - bẫy A câu 5)."
    },
    {
      section: "Phần 2",
      ref: "Câu 6 & 7",
      triggerZh: "他都54岁了 / 什么时候才能到头",
      triggerPy: "tā dōu 54 suì le / shénme shíhou cái néng dàotóu",
      answerZh: "54岁 / 希望冬天早点儿结束",
      answerVi: "54 tuổi / Mong mùa đông sớm kết thúc",
      trapNote: "Câu 6 tung hỏa mù 3 con số (54, 34, 64) → bắt ngay số đầu tiên sau chữ 都. Câu 7: 到头 = 结束 (kết thúc)."
    },
    {
      section: "Phần 3.1",
      ref: "《中国功夫》",
      triggerZh: "现在在南京学习汉语，以后去上海学计算机",
      triggerPy: "xiànzài zài Nánjīng xuéxí Hànyǔ, yǐhòu qù Shànghǎi xué jìsuànjī",
      answerZh: "现在学汉语 / 在南京学习 / 中国人很友好",
      answerVi: "Hiện học tiếng Hán ở Nam Kinh; người TQ thân thiện",
      trapNote: "Phân biệt mốc thời gian 现在 (Nam Kinh - Tiếng Hán) với 以后 (Thượng Hải - Máy tính); 并不感到遗憾 (KHÔNG tiếc nuối)."
    },
    {
      section: "Phần 3.2",
      ref: "《掩耳盗铃》",
      triggerZh: "非常喜欢、屋檐下、一边捂住耳朵一边摘、刚一碰到",
      triggerPy: "fēicháng xǐhuan, wūyán xià, yìbiān wǔzhù ěrduo yìbiān zhāi",
      answerZh: "4 ý cốt lõi trả lời tự luận",
      answerVi: "Thích & mái hiên → Bịt tai gỡ chuông → Không được vì chạm là bị bắt → Không hiểu vì chỉ bịt tai mình",
      trapNote: "Khi viết tự luận chỉ cần nhớ đúng cụm từ khóa: 屋檐下 (dưới mái hiên), 一边…一边… (vừa bịt tai vừa gỡ), 刚一碰到 (vừa chạm vào), 只捂住自己的耳朵."
    },
    {
      section: "Phần 3.3",
      ref: "《李小龙传奇》",
      triggerZh: "同意并给资料 / 师父想请成龙 / 少年时代 / 广东开机 / 巨大成功",
      triggerPy: "tóngyì bìng gěi zīliào / shīfu / shàonián shídài / Guǎngdōng kāijī",
      answerZh: "4 câu đầu SAI (×) — Câu 5 ĐÚNG (√)",
      answerVi: "××××√ (Mẹo nhớ nhanh thứ tự 5 câu Đúng/Sai)",
      trapNote: "4 bẫy cực hiểm: (1) Cho tư liệu ≠ 合作拍摄; (2) Thành Long định đóng SƯ PHỤ (và cuối cùng người khác đóng) ≠ đóng Lý Tiểu Long; (3) 少年时代 ≠ 出生; (4) 广东开机 ≠ 香港开拍 (HK chỉ là 取景)."
    }
  ]
};
