import { QuestionSet } from "../types";

export const QUESTION_SETS: QuestionSet[] = [
  {
    id: "set-1",
    title: "Set 1: Reasons for Eating Out (Official Prompt)",
    level: "Target Band B1 & B2 Benchmarks",
    description: "Discussing reasons why people prefer eating out (Save time, Beautiful settings, Food choices, Own idea) + 3 Follow-up Questions.",
    iconName: "Utensils",
    question: {
      id: "part3-set-1",
      partTitle: "PART 3: TOPIC DEVELOPMENT (5')",
      topic: "There are reasons why people prefer eating out to eating at home.",
      centralIdea: "EATING OUT",
      mindMapNodes: [
        {
          id: "node-1",
          title: "Save time",
          position: "top",
          subPoints: [
            "No grocery shopping, food prep or prolonged cooking",
            "Eliminates time-consuming dishwashing and kitchen cleanup",
            "Ideal for busy professionals with tight work schedules"
          ],
          explanationVi: "Tiết kiệm thời gian: Không phải đi chợ, sơ chế hay dọn dẹp rửa bát sau ăn."
        },
        {
          id: "node-2",
          title: "Chance to enjoy beautiful settings",
          position: "left",
          subPoints: [
            "Aesthetic interior decor, mood lighting and soothing music",
            "Scenic rooftop or garden views creating a relaxing ambiance",
            "Perfect environment for romantic dates or special celebrations"
          ],
          explanationVi: "Không gian đẹp: Decor sang trọng, ánh sáng ấm cúng, nhạc êm dịu giúp thư giãn."
        },
        {
          id: "node-3",
          title: "More food choices",
          position: "bottom",
          subPoints: [
            "Diverse menu with international cuisines (Japanese, Italian, Thai)",
            "Complex dishes requiring specialized culinary skills or ovens",
            "Customizable options for dietary preferences and tastes"
          ],
          explanationVi: "Đa dạng món ăn: Thực đơn phong phú, nhiều món quốc tế khó nấu tại nhà."
        },
        {
          id: "node-4",
          title: "[Your own ideas]",
          position: "right",
          isOwnIdea: true,
          subPoints: [
            "Quality socializing with friends & colleagues without home disturbance",
            "Zero post-meal cleaning stress allowing total mental relaxation",
            "Experiencing professional hospitality and table service"
          ],
          explanationVi: "Ý tưởng cá nhân: Gắn kết bạn bè, trải nghiệm dịch vụ chuyên nghiệp, không áp lực dọn dẹp."
        }
      ],
      followUpQuestions: [
        {
          id: "fu-1",
          questionNumber: 1,
          question: "Describe a popular dish in our country. Why do you think people like this dish?",
          guideTips: "Name Pho or Banh Mi. Detail the flavorful broth/crispy baguette, fresh herbs, affordable price, and cultural popularity.",
          sampleAnswerB1: "In Vietnam, one of the most popular dishes is Pho, which is traditional beef noodle soup. People love Pho because the broth is warm, tasty, and cooked with spices like cinnamon and star anise. It is served with fresh herbs, lime, and beef slices. It is delicious, healthy, and very affordable for breakfast.",
          sampleAnswerB2: "In Vietnam, Pho is definitely the most iconic traditional dish. This delicious beef noodle soup is loved because of its rich and fragrant broth, which is slowly simmered with beef bones, charred ginger, and spices like star anise. Served hot with soft rice noodles, tender beef, and fresh herbs, it offers a great balance of flavors and is enjoyed by people of all ages."
        },
        {
          id: "fu-2",
          questionNumber: 2,
          question: "Do you think fast food restaurants will become even more popular in the future?",
          guideTips: "Mention busy lifestyles and convenience for youth vs. growing interest in healthier food options.",
          sampleAnswerB1: "Yes, I think fast food will become more popular because people are getting busier and young people love convenience. Chains like KFC and Lotteria provide quick meals and comfortable seating. However, some people might avoid fast food because they want healthier meals with less fat.",
          sampleAnswerB2: "I believe fast food restaurants will continue to grow in popularity, especially among young people, due to busy lifestyles and convenient food delivery apps. However, as people become more conscious about their health, fast food chains will also need to introduce healthier menu options, such as fresh salads and low-calorie meals, to maintain their customers."
        },
        {
          id: "fu-3",
          questionNumber: 3,
          question: "What is one benefit of eating at home?",
          guideTips: "Emphasize hygiene, control over healthy ingredients/salt/oil, family bonding, and financial savings.",
          sampleAnswerB1: "One major benefit of eating at home is that it is healthier and cleaner. When cooking at home, we can control the amount of oil, sugar, and salt, and ensure that vegetables are washed clean. In addition, eating at home helps families save a lot of money.",
          sampleAnswerB2: "The main benefit of eating at home is better hygiene and health control. When we cook our own meals, we can choose fresh, clean ingredients and reduce excessive oil, salt, and artificial seasoning. Moreover, having meals at home gives family members a wonderful opportunity to sit together and bond after a busy day."
        }
      ],
      keywords: [
        "prefer eating out (thích đi ăn ngoài)",
        "busy modern lifestyle (nhịp sống hiện đại bận rộn)",
        "save valuable time (tiết kiệm thời gian quý báu)",
        "no cooking or dishwashing (không phải nấu nướng hay rửa bát)",
        "enjoy beautiful atmosphere (thưởng thức không gian đẹp)",
        "wide variety of food choices (nhiều lựa chọn món ăn phong phú)",
        "international cuisines (các món ăn quốc tế)",
        "socialize with friends (giao lưu gặp gỡ bạn bè)",
        "traditional beef noodle soup (phở bò truyền thống)",
        "healthy and clean ingredients (nguyên liệu sạch và tốt cho sức khỏe)"
      ],
      tips: [
        "1. Topic Intro (20-30s): State clearly that eating out has become very popular nowadays.",
        "2. Develop Mind Map Points (2.0 - 2.5 mins): Cover Save time -> Beautiful settings -> Food choices -> Own Idea (Meeting friends & no dishwashing).",
        "3. Topic Conclusion (15s): Give a quick wrap-up before moving to the follow-up questions.",
        "4. Address 3 Follow-Up Questions (1.0 - 1.5 mins): Answer Question 1 (Pho), Question 2 (Fast food trends), and Question 3 (Home dining benefits) clearly and naturally."
      ],
      pronunciationGuide: {
        english: {
          phonetic: "/təˈdeɪ, aɪ wʊd laɪk tuː tɔːk əˈbaʊt waɪ ˈpiːpl prɪˈfɜːr ˈiːtɪŋ aʊt/",
          intonation: "Use clear rising intonation on transition words (First of all↗, Secondly↗, In addition↗) and steady falling tones at the end of sentences.",
          stressAndLinking: "Connect smoothly: 'prefer_eating_out', 'save_time', 'wash_dishes', 'fast_food'."
        },
        vietnamese: {
          huongDanPhatAm: "Luyện phát âm các từ: 'restaurant' /ˈres.trɒnt/, 'cuisine' /kwɪˈziːn/, 'atmosphere' /ˈæt.məs.fɪər/, 'convenient' /kənˈviː.ni.ənt/.",
          nguDieuVaNhanGiong: "Phân bổ 4 phút tự nhiên: 2.5 phút cho 4 ý của Mind Map + 1.5 phút cho 3 câu hỏi Follow-up.",
          meoTraLoi: "Dùng cấu trúc câu tự nhiên, tránh học vẹt từ quá khó gây ấp úng khi thi thật."
        }
      },
      languageInputB1: {
        targetBand: "B1",
        levelName: "Target Band B1 (Intermediate 4.0 - 5.5 | ~290 words)",
        levelGoal: "Nói rõ ràng, dễ hiểu với câu đơn và câu ghép cơ bản, từ vựng quen thuộc và phản xạ trực tiếp 3 câu hỏi phụ.",
        vocabulary: [
          { phrase: "eat out at restaurants", meaningVi: "đi ăn ngoài ở nhà hàng", type: "Chủ đề chính" },
          { phrase: "save a lot of time", meaningVi: "tiết kiệm nhiều thời gian", type: "Lợi ích 1" },
          { phrase: "no need to shop for groceries or cook", meaningVi: "không cần đi chợ hay nấu nướng", type: "Chi tiết 1" },
          { phrase: "do not have to wash dishes", meaningVi: "không phải rửa bát đĩa", type: "Chi tiết 1" },
          { phrase: "enjoy nice decoration and music", meaningVi: "thưởng thức không gian đẹp và âm nhạc", type: "Lợi ích 2" },
          { phrase: "relax after a long working day", meaningVi: "thư giãn sau ngày làm việc dài", type: "Lợi ích 2" },
          { phrase: "try different international foods", meaningVi: "thử nhiều món ăn quốc tế khác nhau", type: "Lợi ích 3" },
          { phrase: "hang out and talk with friends", meaningVi: "gặp gỡ và trò chuyện với bạn bè", type: "Ý kiến riêng" },
          { phrase: "traditional beef noodle soup (Pho)", meaningVi: "phở bò truyền thống", type: "Follow-up 1" },
          { phrase: "busy people and quick meals", meaningVi: "người bận rộn và bữa ăn nhanh", type: "Follow-up 2" },
          { phrase: "healthy cooking and fresh ingredients", meaningVi: "nấu ăn lành mạnh và nguyên liệu tươi", type: "Follow-up 3" }
        ],
        transitionPhrases: [
          "Today, I would like to talk about why many people prefer eating out to eating at home.",
          "First of all, eating out helps people save a lot of time because ...",
          "Second, dining out gives us a chance to enjoy beautiful settings and relax ...",
          "Third, restaurants offer more food choices that are hard to cook at home ...",
          "In addition, in my opinion, eating out is great for meeting friends without making a mess at home.",
          "Now, let me answer the three follow-up questions:",
          "Regarding the first question about a popular dish, ...",
          "Regarding the second question about fast food restaurants, ...",
          "Finally, for the last question, one big benefit of eating at home is ..."
        ],
        sentenceFrames: [
          {
            stage: "1. Mở đầu Topic (~20s)",
            templates: [
              "Today, I would like to talk about why many people nowadays prefer eating out to cooking at home.",
              "In modern life, eating out has become very common for several simple reasons."
            ]
          },
          {
            stage: "2. Trình bày 4 ý Mind Map (~2 mins)",
            templates: [
              "First, eating out saves a lot of time. Busy people do not have to spend hours shopping, cooking, and washing dirty dishes.",
              "Second, restaurants have nice decorations, comfortable seats, and relaxing music where people can unwind.",
              "Third, restaurants offer many food choices, like pizza, sushi, or BBQ, which are difficult to cook at home.",
              "Besides, my own idea is that eating out is a great way to hang out with friends and family."
            ]
          },
          {
            stage: "3. Trả lời 3 câu hỏi Follow-up (~1.5 mins)",
            templates: [
              "For question 1, Pho is the most famous dish in Vietnam because it is tasty, warm, and nutritious.",
              "For question 2, fast food will remain popular because young people are busy, but some will prefer healthier food.",
              "For question 3, cooking at home is much cleaner, healthier, and saves money."
            ]
          }
        ],
        responseFormula: [
          "Bước 1 (0:00 - 0:25): Mở bài ngắn gọn về chủ đề 'Eating out is very popular'.",
          "Bước 2 (0:25 - 2:15): Nói 4 ý: Tiết kiệm thời gian -> Không gian đẹp -> Đa dạng món ăn -> Gặp gỡ bạn bè & không phải rửa bát.",
          "Bước 3 (2:15 - 2:30): Tóm lại và chuyển sang Follow-up questions.",
          "Bước 4 (2:30 - 3:50): Trả lời lần lượt Follow-up 1 (Món Phở) -> Follow-up 2 (Fast food) -> Follow-up 3 (Lợi ích ăn ở nhà)."
        ],
        pronunciationGuide: {
          phonetics: "/təˈdeɪ, aɪ wʊd laɪk tuː tɔːk əˈbaʊt waɪ ˈpiːpl prɪˈfɜːr ˈiːtɪŋ aʊt/",
          intonation: "Giữ giọng tự nhiên, lên giọng ở từ nối (First↗, Second↗, In addition↗) và xuống giọng khi hết câu.",
          stressAndLinking: "Phát âm rõ ràng: 'restaurants', 'settings', 'choices', 'dishes', 'nutritious'."
        }
      },
      languageInputB2: {
        targetBand: "B2",
        levelName: "Target Band B2 (Upper-Intermediate 6.0 - 7.5 | ~350 words)",
        levelGoal: "Sử dụng từ vựng tự nhiên, cấu trúc câu linh hoạt, mở rộng ý thuyết phục và trả lời lưu loát 3 câu hỏi phụ.",
        vocabulary: [
          { phrase: "fast-paced modern lifestyle", meaningVi: "nhịp sống hiện đại hối hả", type: "Collocation" },
          { phrase: "time-saving solution for busy people", meaningVi: "giải pháp tiết kiệm thời gian cho người bận rộn", type: "Phrase" },
          { phrase: "eliminate daily cooking and cleaning chores", meaningVi: "loại bỏ việc nấu nướng và dọn dẹp hàng ngày", type: "Collocation" },
          { phrase: "cozy atmosphere & pleasant background music", meaningVi: "không gian ấm cúng và nhạc nền dễ chịu", type: "Collocation" },
          { phrase: "unwind and relieve workday stress", meaningVi: "thư giãn và xua tan căng thẳng công việc", type: "Collocation" },
          { phrase: "wide variety of international cuisines", meaningVi: "nhiều món ăn quốc tế phong phú", type: "Collocation" },
          { phrase: "ideal setting for social gatherings", meaningVi: "không gian lý tưởng cho các buổi tụ họp", type: "Phrase" },
          { phrase: "iconic national dish with rich flavors", meaningVi: "món ăn biểu tượng quốc gia với hương vị đậm đà", type: "Follow-up 1" },
          { phrase: "convenient delivery & health-conscious options", meaningVi: "giao hàng tiện lợi và lựa chọn tốt cho sức khỏe", type: "Follow-up 2" },
          { phrase: "healthy ingredients & quality family time", meaningVi: "nguyên liệu lành mạnh và thời gian chất lượng bên gia đình", type: "Follow-up 3" }
        ],
        transitionPhrases: [
          "Nowadays, more and more people prefer eating out at restaurants rather than cooking at home for several good reasons.",
          "First of all, dining out is an effective time-saving solution for modern professionals ...",
          "Secondly, restaurants offer a wonderful atmosphere where customers can relax ...",
          "Furthermore, eating out gives people access to a wide variety of delicious food choices ...",
          "Beyond these points, in my personal opinion, dining out is great for social gatherings ...",
          "Turning now to the three follow-up questions:",
          "Regarding the first question about a popular national dish, ...",
          "In response to the second question about fast food trends, ...",
          "Finally, regarding the main benefit of eating at home, ..."
        ],
        sentenceFrames: [
          {
            stage: "1. Topic Introduction (~25s)",
            templates: [
              "Nowadays, more and more people prefer eating out at restaurants rather than cooking at home for several clear reasons.",
              "It is obvious that dining out has become a popular lifestyle choice in modern society due to its convenience and enjoyable experience."
            ]
          },
          {
            stage: "2. Mind Map Idea Expansion (~2 mins 15s)",
            templates: [
              "First of all, eating out is a great way to save time for busy people. After a demanding workday, cooking meals and cleaning greasy dishes can be exhausting.",
              "Secondly, restaurants provide a cozy atmosphere with pleasant music and beautiful decor, helping customers unwind and recharge.",
              "Furthermore, restaurants offer diverse menus with dishes like sushi, pizza, or BBQ, which require special skills and ingredients that are hard to prepare at home.",
              "In addition to these points, my own idea is that dining out is perfect for social gatherings with friends and colleagues without making a mess at home."
            ]
          },
          {
            stage: "3. Follow-up Responses (~1 min 15s)",
            templates: [
              "Regarding Question 1: Pho is the most famous dish in Vietnam, loved for its flavorful broth simmered from beef bones and fresh aromatic herbs.",
              "Regarding Question 2: Fast food will continue to grow because of delivery apps and busy routines, though healthier choices will be necessary.",
              "Regarding Question 3: The key benefit of home dining is having complete control over fresh ingredients, hygiene, and spending quality time with family."
            ]
          }
        ],
        responseFormula: [
          "Bước 1 (0:00 - 0:25): Mở bài tự nhiên ('Nowadays, more and more people prefer eating out...').",
          "Bước 2 (0:25 - 2:20): Phát triển 4 ý tự nhiên: Tiết kiệm thời gian -> Không gian thư giãn -> Thực đơn phong phú -> Tụ họp bạn bè không lo dọn dẹp.",
          "Bước 3 (2:20 - 2:30): Chuyển tiếp mượt sang Follow-up.",
          "Bước 4 (2:30 - 3:50): Trả lời gãy gọn 3 câu hỏi: Món Phở truyền thống -> Xu hướng Fast food -> Lợi ích ăn cơm nhà."
        ],
        pronunciationGuide: {
          phonetics: "/ˈnaʊədeɪz, mɔːr ænd mɔː ˈpiːpl prɪˈfɜːr ˈiːtɪŋ aʊt æt ˈrɛstrɒnts/",
          intonation: "Ngữ điệu tự nhiên, nhấn trọng âm vào từ khóa và nối âm mượt mà.",
          stressAndLinking: "Liaisons: 'eating_out', 'save_time', 'first_of_all', 'quality_time'."
        }
      },
      modelAnswerB1: `Today, I would like to talk about why many people prefer eating out to eating at home.

First of all, eating out saves a lot of time. In our busy modern lives, many people work long hours and have little free time. Eating at a restaurant means they do not have to spend hours shopping for groceries, cooking meals, and washing dirty dishes afterwards, which is very convenient.

Second, dining out gives people a great chance to enjoy beautiful settings. Many restaurants and cafes have nice decorations, comfortable seats, and pleasant background music. Sitting in a cozy atmosphere helps people relax and forget about daily work stress.

Third, restaurants offer more food choices. At restaurants, customers can choose from large menus featuring different dishes, including international foods like Japanese sushi, Italian pizza, or Korean barbecue. These dishes require special ingredients and skills that are difficult to prepare at home.

In addition to these points, my own idea is that eating out is fantastic for social gatherings. Meeting friends, family, or colleagues at a restaurant allows everyone to talk and celebrate happily without making a mess at home.

Now, let me answer the three follow-up questions:

Regarding the first question about a popular dish in our country: In Vietnam, Pho is the most famous dish. People love Pho because the broth is warm, tasty, and cooked with spices like cinnamon and star anise. Served with fresh rice noodles, beef, and herbs, it is delicious, healthy, and affordable.

Regarding the second question about fast food restaurants: I believe fast food restaurants will become more popular because young people lead busy lives and appreciate quick service. However, fast food chains should also offer healthier options with less fat to satisfy health-conscious customers.

Finally, for the third question about one benefit of eating at home: The biggest benefit of eating at home is better health and hygiene. When cooking at home, we can choose fresh ingredients and control the amount of oil and salt. It is healthier and helps families save money.`,
      modelAnswerB2: `Nowadays, more and more people prefer eating out at restaurants rather than cooking at home for several good reasons.

First of all, dining out is an effective time-saving solution for modern professionals. After a long and demanding workday, going grocery shopping, preparing ingredients, and cleaning greasy cookware can be exhausting. Eating out eliminates these household chores, giving people more free time to rest and recharge.

Secondly, restaurants provide a wonderful atmosphere and comfortable setting. Many dining places invest in attractive interior design, warm lighting, and soothing background music. Spending time in such a relaxing environment allows customers to unwind mentally and enjoy a break from their daily routines.

Furthermore, restaurants offer a wide variety of delicious food choices. Diners can enjoy diverse international cuisines, such as Japanese sushi, Italian pasta, or Korean barbecue. These dishes often require specialized culinary skills and rare ingredients that are difficult and expensive to prepare in a home kitchen.

Beyond these prompt points, in my personal opinion, dining out is ideal for social gatherings. Meeting at a restaurant creates a pleasant setting for birthdays, family reunions, or catching up with friends, allowing everyone to enjoy their conversation without worrying about preparing food or cleaning up the house afterwards.

Turning now to the three follow-up questions:

Regarding the first question about a signature national dish: In Vietnam, Pho is definitely the most iconic traditional food. This aromatic beef noodle soup is loved because of its rich broth, which is slowly simmered with beef bones, charred ginger, and spices like star anise. Served hot with soft rice noodles, tender beef, and fresh herbs, it offers a harmonious flavor that everyone enjoys.

In response to the second question about fast food trends: I believe fast food restaurants will continue to grow in popularity due to fast-paced lifestyles and convenient delivery apps. However, as consumers become more health-conscious, fast food chains will need to adapt by offering healthier menu items, such as fresh salads and low-calorie options.

Finally, regarding the main benefit of eating at home: The greatest advantage of home cooking is having complete control over hygiene and nutrition. Home cooks can choose fresh organic ingredients, reduce salt and oil, and avoid artificial seasonings. In addition, sharing a homemade meal is a great way to bring family members together.`,
      modelAnswer: `Nowadays, more and more people prefer eating out at restaurants rather than cooking at home for several good reasons.

First of all, dining out is an effective time-saving solution for modern professionals. After a long and demanding workday, going grocery shopping, preparing ingredients, and cleaning greasy cookware can be exhausting. Eating out eliminates these household chores, giving people more free time to rest and recharge.

Secondly, restaurants provide a wonderful atmosphere and comfortable setting. Many dining places invest in attractive interior design, warm lighting, and soothing background music. Spending time in such a relaxing environment allows customers to unwind mentally and enjoy a break from their daily routines.

Furthermore, restaurants offer a wide variety of delicious food choices. Diners can enjoy diverse international cuisines, such as Japanese sushi, Italian pasta, or Korean barbecue. These dishes often require specialized culinary skills and rare ingredients that are difficult and expensive to prepare in a home kitchen.

Beyond these prompt points, in my personal opinion, dining out is ideal for social gatherings. Meeting at a restaurant creates a pleasant setting for birthdays, family reunions, or catching up with friends, allowing everyone to enjoy their conversation without worrying about preparing food or cleaning up the house afterwards.

Turning now to the three follow-up questions:

Regarding the first question about a signature national dish: In Vietnam, Pho is definitely the most iconic traditional food. This aromatic beef noodle soup is loved because of its rich broth, which is slowly simmered with beef bones, charred ginger, and spices like star anise. Served hot with soft rice noodles, tender beef, and fresh herbs, it offers a harmonious flavor that everyone enjoys.

In response to the second question about fast food trends: I believe fast food restaurants will continue to grow in popularity due to fast-paced lifestyles and convenient delivery apps. However, as consumers become more health-conscious, fast food chains will need to adapt by offering healthier menu items, such as fresh salads and low-calorie options.

Finally, regarding the main benefit of eating at home: The greatest advantage of home cooking is having complete control over hygiene and nutrition. Home cooks can choose fresh organic ingredients, reduce salt and oil, and avoid artificial seasonings. In addition, sharing a homemade meal is a great way to bring family members together.`,
      modelAnswerPhonetics: "/ˈnaʊədeɪz, mɔːr ænd mɔː ˈpiːpl prɪˈfɜːr ˈiːtɪŋ aʊt æt ˈrɛstrɒnts/"
    }
  },
  {
    id: "set-2",
    title: "Set 2: Benefits of Online Learning",
    level: "Target Band B1 & B2 Benchmarks",
    description: "Topic development on online education (Flexibility, Cost savings, Diverse courses, Own idea) + 3 Follow-up Questions.",
    iconName: "Laptop",
    question: {
      id: "part3-set-2",
      partTitle: "PART 3: TOPIC DEVELOPMENT (5')",
      topic: "Online learning provides numerous benefits for modern students.",
      centralIdea: "ONLINE LEARNING",
      mindMapNodes: [
        {
          id: "node-2-1",
          title: "Flexibility of time and location",
          position: "top",
          subPoints: [
            "Learn from home, coffee shops or while traveling",
            "Self-paced review with recorded lectures and 24/7 access",
            "Balance academic studies with part-time work"
          ],
          explanationVi: "Linh hoạt thời gian & địa điểm: Học mọi lúc mọi nơi, xem lại bài giảng bất cứ khi nào."
        },
        {
          id: "node-2-2",
          title: "Cost savings",
          position: "left",
          subPoints: [
            "No transportation, gasoline or daily bus commute fees",
            "Save expensive campus housing rent and living costs",
            "Digital e-books and open-source course materials"
          ],
          explanationVi: "Tiết kiệm chi phí: Giảm tiền đi lại, thuê trọ và tài liệu in ấn đắt đỏ."
        },
        {
          id: "node-2-3",
          title: "Access to global courses",
          position: "bottom",
          subPoints: [
            "Enroll in Ivy League & top world universities via Coursera/edX",
            "Learn specialized skills not offered in local institutions",
            "Interact with international instructors and peers"
          ],
          explanationVi: "Tiếp cận khóa học quốc tế: Học từ các trường đại học hàng đầu thế giới từ xa."
        },
        {
          id: "node-2-4",
          title: "[Your own ideas]",
          position: "right",
          isOwnIdea: true,
          subPoints: [
            "Cultivates digital literacy and autonomous self-discipline",
            "Prepares students for future remote working environments",
            "Eco-friendly learning with zero paper waste"
          ],
          explanationVi: "Ý tưởng riêng: Rèn luyện tính tự lập, kỹ năng số và chuẩn bị cho làm việc từ xa."
        }
      ],
      followUpQuestions: [
        {
          id: "fu-2-1",
          questionNumber: 1,
          question: "Do you think traditional classrooms will ever be completely replaced by online learning?",
          guideTips: "Explain that while online learning is convenient, face-to-face communication, teamwork, and school socialization remain irreplaceable.",
          sampleAnswerB1: "No, I do not think traditional classrooms will be completely replaced. Although online learning is very convenient, physical classrooms are still important for direct communication, group projects, and hands-on laboratory work. Also, young children need face-to-face contact to develop social skills.",
          sampleAnswerB2: "I believe traditional classrooms will never be completely replaced. While online learning is a fantastic study tool, physical schools provide essential hands-on experiments, group discussions, and face-to-face interaction between teachers and students. A blended model that combines both will likely be the future of education."
        },
        {
          id: "fu-2-2",
          questionNumber: 2,
          question: "What is the biggest challenge students face when learning online?",
          guideTips: "Mention lack of self-discipline, distractions from phones and social media, and less direct interaction with teachers.",
          sampleAnswerB1: "The biggest challenge for online students is the lack of self-discipline and concentration. Because there is no teacher standing nearby, students easily get distracted by social media, YouTube, or mobile games. Also, poor internet connection can interrupt lessons.",
          sampleAnswerB2: "The greatest challenge is staying focused and avoiding digital distractions. Without direct classroom supervision, students can easily get distracted by social media, messaging apps, or online games. In addition, studying alone in front of a computer screen for long hours can sometimes feel isolating."
        },
        {
          id: "fu-2-3",
          questionNumber: 3,
          question: "How can teachers make online classes more engaging for students?",
          guideTips: "Suggest using interactive quizzes like Kahoot, short videos, small group breakout rooms, and regular Q&A polls.",
          sampleAnswerB1: "Teachers can make online classes more interesting by using interactive games like Kahoot, showing short videos, and dividing students into small breakout rooms to discuss topics together. Regularly asking questions also keeps students active.",
          sampleAnswerB2: "Teachers can keep students engaged by incorporating interactive quiz games like Kahoot, showing short video clips, and organizing small group discussions in breakout rooms. Encouraging students to turn on their cameras and asking quick questions throughout the lesson also helps maintain high energy."
        }
      ],
      keywords: [
        "benefits of online learning (lợi ích của học trực tuyến)",
        "flexible study schedule (thời gian biểu học tập linh hoạt)",
        "study from anywhere (học tập từ bất kỳ đâu)",
        "save travel and living costs (tiết kiệm chi phí đi lại và sinh hoạt)",
        "access high-quality online courses (tiếp cận các khóa học trực tuyến chất lượng)",
        "improve digital skills (nâng cao kỹ năng công nghệ/tin học)",
        "build self-discipline (rèn luyện tính tự giác)",
        "interactive quizzes and group work (trắc nghiệm tương tác và làm việc nhóm)"
      ],
      tips: [
        "1. Introduction (20s): Introduce that online learning has become very popular and convenient for modern students.",
        "2. Develop 4 Points (2.5 mins): Cover Flexibility -> Cost Savings -> Global Course Access -> Own Idea (Digital skills & Self-discipline).",
        "3. Address 3 Follow-up Questions (1.5 mins): Answer Future of classrooms -> Main challenges (Distraction) -> Engaging teaching methods."
      ],
      pronunciationGuide: {
        english: {
          phonetic: "/ˈɒnlaɪn ˈlɜːnɪŋ brɪŋz ˈmænɪ ˈbɛnɪfɪts tuː ˈstjuːdənts/",
          intonation: "Use clear, friendly intonation. Rise on transition words and fall at the end of each clear statement.",
          stressAndLinking: "Connect naturally: 'study_online', 'save_money', 'flexible_schedule', 'breakout_rooms'."
        },
        vietnamese: {
          huongDanPhatAm: "Luyện phát âm rõ ràng: 'flexibility' /ˌflek.səˈbɪl.ə.ti/, 'discipline' /ˈdɪs.ə.plɪn/, 'interactive' /ˌɪn.təˈræk.tɪv/.",
          nguDieuVaNhanGiong: "Phân bổ 4 phút: 2.5 phút cho 4 ý của Mind Map + 1.5 phút cho 3 câu hỏi Follow-up.",
          meoTraLoi: "Lấy ví dụ quen thuộc như học qua Zoom, Coursera, và trò chơi Kahoot để câu trả lời thêm sinh động."
        }
      },
      languageInputB1: {
        targetBand: "B1",
        levelName: "Target Band B1 (Intermediate 4.0 - 5.5 | ~290 words)",
        levelGoal: "Nói rõ ràng, dễ hiểu với từ vựng học tập trực tuyến quen thuộc, câu đơn/ghép tự nhiên và trả lời trực tiếp 3 câu hỏi phụ.",
        vocabulary: [
          { phrase: "study online from home", meaningVi: "học trực tuyến từ nhà", type: "Chủ đề chính" },
          { phrase: "flexible schedule and location", meaningVi: "thời gian biểu và địa điểm linh hoạt", type: "Lợi ích 1" },
          { phrase: "watch recorded video lessons", meaningVi: "xem lại video bài giảng đã ghi âm", type: "Chi tiết 1" },
          { phrase: "save bus fares and living costs", meaningVi: "tiết kiệm tiền xe buýt và chi phí sinh hoạt", type: "Lợi ích 2" },
          { phrase: "free e-books and study materials", meaningVi: "sách điện tử và tài liệu miễn phí", type: "Chi tiết 2" },
          { phrase: "take courses from top universities", meaningVi: "học các khóa học từ trường đại học hàng đầu", type: "Lợi ích 3" },
          { phrase: "improve computer skills and self-discipline", meaningVi: "nâng cao kỹ năng máy tính và tính tự giác", type: "Ý kiến riêng" },
          { phrase: "physical classrooms and face-to-face contact", meaningVi: "lớp học trực tiếp và tương tác trực tiếp", type: "Follow-up 1" },
          { phrase: "distractions from phones and games", meaningVi: "xao nhãng bởi điện thoại và trò chơi", type: "Follow-up 2" },
          { phrase: "interactive quizzes like Kahoot", meaningVi: "trò chơi trắc nghiệm tương tác như Kahoot", type: "Follow-up 3" }
        ],
        transitionPhrases: [
          "Today, I would like to talk about why online learning brings great benefits to students.",
          "First of all, online learning offers great flexibility of time and place ...",
          "Second, studying online helps students save a lot of money because ...",
          "Third, online platforms provide access to high-quality international courses ...",
          "In addition, in my opinion, online learning helps students build computer skills and self-discipline.",
          "Now, let me answer the three follow-up questions:",
          "Regarding the first question about traditional classrooms, ...",
          "Regarding the second question about the biggest challenge, ...",
          "Finally, for the last question about engaging teaching methods, ..."
        ],
        sentenceFrames: [
          {
            stage: "1. Topic Introduction (~20s)",
            templates: [
              "Today, I would like to talk about why online learning has become so popular and helpful for students.",
              "In recent years, studying online brings many clear advantages for learners everywhere."
            ]
          },
          {
            stage: "2. Mind Map Points (~2 mins)",
            templates: [
              "First, online learning offers great flexibility. Students can study from home and watch recorded lectures at their own pace.",
              "Second, it helps students save a lot of money on daily travel and apartment rent.",
              "Third, students can enroll in courses from famous international universities on Coursera.",
              "In addition, my own idea is that studying online improves students' computer skills and self-discipline."
            ]
          },
          {
            stage: "3. Follow-up Questions (~1.5 mins)",
            templates: [
              "For question 1, traditional schools will not disappear because face-to-face contact and group work are very important.",
              "For question 2, the biggest challenge is distraction from mobile phones and video games.",
              "For question 3, teachers should use quiz games like Kahoot and breakout rooms for group discussions."
            ]
          }
        ],
        responseFormula: [
          "Bước 1 (0:00 - 0:25): Nêu chủ đề 'Online learning is very popular and beneficial'.",
          "Bước 2 (0:25 - 2:15): Trình bày 4 ý: Linh hoạt -> Tiết kiệm chi phí -> Tiếp cận khóa học quốc tế -> Tự giác & Kỹ năng số.",
          "Bước 3 (2:15 - 2:30): Tóm lại và chuyển sang Follow-up.",
          "Bước 4 (2:30 - 3:50): Trả lời 3 câu: Lớp học truyền thống -> Thách thức mất tập trung -> Cách dạy sinh động với Kahoot."
        ],
        pronunciationGuide: {
          phonetics: "/ˈɒnlaɪn ˈlɜːnɪŋ ɪz ˈvɛri ˈjuːsfʊl fɔː ˈstjuːdənts/",
          intonation: "Giữ giọng tự nhiên, nhấn vào từ khóa chính và hạ giọng khi kết thúc câu.",
          stressAndLinking: "Luyện phát âm rõ ràng: 'recorded lectures', 'breakout rooms', 'flexibility'."
        }
      },
      languageInputB2: {
        targetBand: "B2",
        levelName: "Target Band B2 (Upper-Intermediate 6.0 - 7.5 | ~350 words)",
        levelGoal: "Sử dụng từ vựng tự nhiên, liên kết ý mạch lạc, đưa dẫn chứng thực tế và trả lời lưu loát 3 câu hỏi phụ.",
        vocabulary: [
          { phrase: "revolutionize modern education", meaningVi: "cải tiến mạnh mẽ nền giáo dục hiện đại", type: "Collocation" },
          { phrase: "spatial and schedule flexibility", meaningVi: "sự linh hoạt về không gian và thời gian", type: "Collocation" },
          { phrase: "study at one's own pace", meaningVi: "học theo tốc độ cá nhân", type: "Phrase" },
          { phrase: "cost-effective learning option", meaningVi: "lựa chọn học tập tiết kiệm chi phí", type: "Collocation" },
          { phrase: "reduce transportation and living expenses", meaningVi: "cắt giảm chi phí đi lại và sinh hoạt", type: "Collocation" },
          { phrase: "access reputable global courses", meaningVi: "tiếp cận các khóa học quốc tế uy tín", type: "Collocation" },
          { phrase: "develop autonomous self-discipline & tech skills", meaningVi: "phát triển tính tự lập và kỹ năng công nghệ", type: "Collocation" },
          { phrase: "essential face-to-face interaction & teamwork", meaningVi: "tương tác trực tiếp và làm việc nhóm cần thiết", type: "Follow-up 1" },
          { phrase: "overcome digital distractions & stay focused", meaningVi: "vượt qua xao nhãng công nghệ và giữ tập trung", type: "Follow-up 2" },
          { phrase: "gamified learning tools & breakout group discussions", meaningVi: "công cụ học tập tương tác và thảo luận nhóm", type: "Follow-up 3" }
        ],
        transitionPhrases: [
          "In recent years, online learning has become increasingly popular and offers remarkable advantages for students.",
          "First of all, online education provides incredible flexibility in terms of time and location ...",
          "Secondly, studying online is an economical solution that saves significant expenses ...",
          "Furthermore, digital platforms allow students to access high-quality global courses ...",
          "In addition to these points, my own perspective is that online learning builds valuable self-discipline ...",
          "Turning now to the three follow-up questions:",
          "Regarding the first question about traditional classrooms, ...",
          "In response to the second question about primary challenges, ...",
          "Finally, regarding ways to make online lessons more engaging, ..."
        ],
        sentenceFrames: [
          {
            stage: "1. Topic Introduction (~25s)",
            templates: [
              "In recent years, online learning has become increasingly popular, providing students with substantial educational and lifestyle benefits.",
              "It is evident that e-learning has changed the way we study by making knowledge more accessible and flexible than ever before."
            ]
          },
          {
            stage: "2. Mind Map Idea Expansion (~2 mins 15s)",
            templates: [
              "First of all, online learning provides great flexibility. Students can access lessons from anywhere and learn at their own pace without rigid commuting schedules.",
              "Secondly, online education is highly cost-effective, saving students money on daily travel, campus parking, and expensive accommodation.",
              "Furthermore, students can enroll in specialized courses from top universities on platforms like Coursera and edX from their own homes.",
              "In addition to the prompt points, my own opinion is that studying online fosters strong self-discipline and digital communication skills."
            ]
          },
          {
            stage: "3. Follow-up Responses (~1 min 15s)",
            templates: [
              "Regarding Question 1: Physical classrooms will remain vital because direct human interaction, hands-on lab experiments, and social bonding cannot be replaced.",
              "Regarding Question 2: The biggest challenge is resisting digital distractions like social media and staying motivated without direct supervision.",
              "Regarding Question 3: Teachers can enhance student engagement through interactive quiz tools like Kahoot and collaborative breakout rooms."
            ]
          }
        ],
        responseFormula: [
          "Bước 1 (0:00 - 0:25): Mở bài tự nhiên ('In recent years, online learning has become increasingly popular...').",
          "Bước 2 (0:25 - 2:20): Triển khai 4 ý: Linh hoạt thời gian/địa điểm -> Tiết kiệm chi phí -> Khóa học quốc tế -> Tự kỷ luật & Kỹ năng số.",
          "Bước 3 (2:20 - 2:30): Chuyển tiếp mượt sang phần Follow-up.",
          "Bước 4 (2:30 - 3:50): Trả lời 3 câu: Lớp học truyền thống -> Thách thức xao nhãng -> Dạy học tương tác (Kahoot & breakout rooms)."
        ],
        pronunciationGuide: {
          phonetics: "/ɪn ˈriːsnt jɪəz, ˈɒnlaɪn ˈlɜːnɪŋ hæz bɪˈkʌm ɪnˈkriːsɪŋli ˈpɒpjʊlər/",
          intonation: "Ngữ điệu tự nhiên, nhấn vào các cụm từ chính và liên kết câu mạch lạc.",
          stressAndLinking: "Liaisons: 'cost_effective', 'at_their_own_pace', 'first_of_all'."
        }
      },
      modelAnswerB1: `Today, I would like to talk about the great benefits that online learning brings to modern students.

First, online learning provides great flexibility of time and location. Students can attend classes from home, a quiet coffee shop, or even while traveling. They can watch recorded video lectures anytime, allowing them to review difficult lessons at their own speed and easily balance studying with part-time jobs.

Second, studying online helps students save a significant amount of money. By learning from home, students do not need to spend money on daily bus fares, gasoline, or expensive rental apartments near university campuses. In addition, digital e-books and online resources are much cheaper than printed textbooks.

Third, online platforms give learners access to high-quality global courses. Students anywhere can enroll in famous international courses on platforms like Coursera or edX, learning from top professors and gaining valuable certificates without moving abroad.

In addition to these points, my own idea is that online learning helps students develop strong computer skills and self-discipline. Managing one's own study schedule and submitting assignments online are essential skills for future career success.

Now, let me answer the three follow-up questions:

Regarding question 1, I do not think traditional classrooms will ever be completely replaced. Physical classrooms are still vital for direct teacher-student interactions, group discussions, and practical science experiments.

Regarding question 2, the greatest challenge students face is distraction and lack of self-discipline. Without a teacher standing nearby, students can easily get distracted by social media, video games, or phone notifications.

Finally, for question 3, teachers can make online classes more engaging by using interactive quiz games like Kahoot, dividing students into small breakout rooms for discussion, and using interesting videos.`,
      modelAnswerB2: `In recent years, online learning has become increasingly popular and offers remarkable advantages for modern students.

First of all, online education provides incredible flexibility in terms of time and location. Instead of following a strict timetable, learners can access lectures, study materials, and discussion forums from anywhere with an internet connection. This flexibility allows students to study at their own pace, re-watch complex explanations, and balance their education with personal work.

Secondly, distance learning is a cost-effective option for many families. It helps students save substantial money on daily commuting, vehicle fuel, campus parking, and expensive accommodation in big cities. Furthermore, digital textbooks and online study materials are often free or much cheaper than printed books.

Furthermore, online education gives students access to world-class learning opportunities. Through platforms such as Coursera and edX, learners can take specialized courses designed by leading universities like Harvard or Oxford. This allows students to gain valuable international knowledge without having to move abroad.

Beyond these prompt points, in my personal opinion, online learning helps students build strong self-discipline and digital skills. Organizing your own study schedule and using online collaboration tools prepare students well for the modern workforce.

Turning now to the three follow-up questions:

Regarding the first question about traditional classrooms: I firmly believe physical classrooms will never be completely replaced. While online learning is a wonderful supplement, real classrooms provide crucial face-to-face interaction, lively debates, and hands-on laboratory experiments that computer screens cannot replicate.

Regarding the second question about primary challenges: The greatest challenge is overcoming digital distractions and staying motivated. Surrounded by social media and mobile games, students without strong self-discipline can easily lose focus and fall behind in their studies.

Finally, regarding ways to make online lessons more engaging: Teachers can keep classes lively by using interactive quiz games like Kahoot, organizing small group activities in breakout rooms, and encouraging open discussions where students actively share their thoughts.`,
      modelAnswer: `In recent years, online learning has become increasingly popular and offers remarkable advantages for modern students.

First of all, online education provides incredible flexibility in terms of time and location. Instead of following a strict timetable, learners can access lectures, study materials, and discussion forums from anywhere with an internet connection. This flexibility allows students to study at their own pace, re-watch complex explanations, and balance their education with personal work.

Secondly, distance learning is a cost-effective option for many families. It helps students save substantial money on daily commuting, vehicle fuel, campus parking, and expensive accommodation in big cities. Furthermore, digital textbooks and online study materials are often free or much cheaper than printed books.

Furthermore, online education gives students access to world-class learning opportunities. Through platforms such as Coursera and edX, learners can take specialized courses designed by leading universities like Harvard or Oxford. This allows students to gain valuable international knowledge without having to move abroad.

Beyond these prompt points, in my personal opinion, online learning helps students build strong self-discipline and digital skills. Organizing your own study schedule and using online collaboration tools prepare students well for the modern workforce.

Turning now to the three follow-up questions:

Regarding the first question about traditional classrooms: I firmly believe physical classrooms will never be completely replaced. While online learning is a wonderful supplement, real classrooms provide crucial face-to-face interaction, lively debates, and hands-on laboratory experiments that computer screens cannot replicate.

Regarding the second question about primary challenges: The greatest challenge is overcoming digital distractions and staying motivated. Surrounded by social media and mobile games, students without strong self-discipline can easily lose focus and fall behind in their studies.

Finally, regarding ways to make online lessons more engaging: Teachers can keep classes lively by using interactive quiz games like Kahoot, organizing small group activities in breakout rooms, and encouraging open discussions where students actively share their thoughts.`,
      modelAnswerPhonetics: "/ɪn ˈriːsnt jɪəz, ˈɒnlaɪn ˈlɜːnɪŋ hæz bɪˈkʌm ɪnˈkriːsɪŋli ˈpɒpjʊlər/"
    }
  },
  {
    id: "set-3",
    title: "Set 3: Promoting Public Transportation",
    level: "Target Band B1 & B2 Benchmarks",
    description: "Developing ideas for public transit (Reduce congestion, Lower pollution, Economical savings, Own idea) + 3 Follow-up Questions.",
    iconName: "Bus",
    question: {
      id: "part3-set-3",
      partTitle: "PART 3: TOPIC DEVELOPMENT (5')",
      topic: "Encouraging citizens to use public transportation brings major benefits to society.",
      centralIdea: "PUBLIC TRANSPORTATION",
      mindMapNodes: [
        {
          id: "node-3-1",
          title: "Reduce traffic congestion",
          position: "top",
          subPoints: [
            "Fewer private motorbikes and cars crowding city streets",
            "Smoother traffic flow during morning and evening rush hours",
            "Saves daily travel time for urban commuters"
          ],
          explanationVi: "Giảm ùn tắc giao thông: Ít xe cá nhân, đường phố thông thoáng hơn trong giờ cao điểm."
        },
        {
          id: "node-3-2",
          title: "Lower air pollution",
          position: "left",
          subPoints: [
            "Reduces exhaust smoke and harmful carbon emissions",
            "Improves city air quality and respiratory health",
            "Encourages clean electric buses and modern metro trains"
          ],
          explanationVi: "Giảm ô nhiễm không khí: Cắt giảm khói bụi độc hại, bảo vệ lá phổi và môi trường đô thị."
        },
        {
          id: "node-3-3",
          title: "Save money on fuel and parking",
          position: "bottom",
          subPoints: [
            "Affordable monthly bus and metro passes for students and workers",
            "No expensive parking fees or rising gasoline costs",
            "Reduces high vehicle maintenance and repair bills"
          ],
          explanationVi: "Tiết kiệm chi phí: Vé tháng giá rẻ, không tốn tiền xăng và phí gửi xe đắt đỏ."
        },
        {
          id: "node-3-4",
          title: "[Your own ideas]",
          position: "right",
          isOwnIdea: true,
          subPoints: [
            "Encourages daily walking to transit stations, keeping citizens healthy",
            "Helps reduce traffic accidents on crowded city roads",
            "Creates a cleaner, modern, and civilized city lifestyle"
          ],
          explanationVi: "Ý tưởng riêng: Khuyến khích đi bộ tăng cường sức khỏe, giảm thiểu tai nạn giao thông."
        }
      ],
      followUpQuestions: [
        {
          id: "fu-3-1",
          questionNumber: 1,
          question: "What can the government do to encourage more citizens to use public transport?",
          guideTips: "Suggest expanding metro lines, introducing clean electric buses, ensuring on-time schedules, and offering discounted student passes.",
          sampleAnswerB1: "The government can encourage public transport by upgrading buses with air conditioning, building modern metro lines, and ensuring buses arrive on time. Also, offering discounted ticket prices for students and elderly people will attract more riders.",
          sampleAnswerB2: "Local governments can encourage public transit by expanding modern subway lines, introducing clean electric buses, and ensuring punctuality. In addition, providing affordable monthly passes and convenient digital tickets will motivate more people to leave their cars and motorbikes at home."
        },
        {
          id: "fu-3-2",
          questionNumber: 2,
          question: "Why do many people in Vietnam still prefer using private motorbikes?",
          guideTips: "Explain high maneuverability in narrow streets and alleys, door-to-door convenience, flexibility, and long-standing habit.",
          sampleAnswerB1: "Many Vietnamese people prefer motorbikes because they are very flexible and convenient. Motorbikes can easily travel through narrow streets and alleys right to the front door, whereas bus stops may be far away.",
          sampleAnswerB2: "Motorbikes remain extremely popular in Vietnam because of city geography with many narrow alleys where buses cannot enter. Motorbikes offer unmatched door-to-door convenience, flexible departure times, and low maintenance costs."
        },
        {
          id: "fu-3-3",
          questionNumber: 3,
          question: "How will transportation in smart cities change in the next 20 years?",
          guideTips: "Predict automated electric shuttles, clean metro networks, smart AI traffic lights, and green public transportation.",
          sampleAnswerB1: "In the next 20 years, city transport will become much greener and smarter. We will see many self-driving electric buses, elevated monorails, and smart traffic lights controlled by artificial intelligence to prevent jams.",
          sampleAnswerB2: "Over the next two decades, urban transportation will become greener and smarter. We will likely see self-driving electric buses, expanded subway networks, and AI-controlled traffic systems that adjust traffic lights in real time to eliminate congestion."
        }
      ],
      keywords: [
        "encourage public transportation (khuyến khích giao thông công cộng)",
        "reduce traffic congestion (giảm bớt tắc nghẽn giao thông)",
        "lower exhaust emissions (giảm thiểu khí thải độc hại)",
        "save money on fuel and parking (tiết kiệm chi phí xăng xe và gửi xe)",
        "promote daily walking and health (khuyến khích đi bộ và rèn luyện sức khỏe)",
        "door-to-door convenience (sự tiện lợi đưa đón tận cửa)",
        "modern electric buses and metro (xe buýt điện hiện đại và tàu điện ngầm)"
      ],
      tips: [
        "1. Topic Intro (20s): Introduce that public transportation brings great benefits for modern cities.",
        "2. Develop 4 Points (2.5 mins): Cover Traffic reduction -> Cleaner air -> Cost savings -> Own Idea (Walking & Safety).",
        "3. Address 3 Follow-up Questions (1.5 mins): Government solutions -> Motorbike habits in Vietnam -> Future smart transit."
      ],
      pronunciationGuide: {
        english: {
          phonetic: "/ˈpʌblɪk ˌtrænspɔːˈteɪʃən ɪz ˈvɛri ɪmˈpɔːtnt fɔː ˈmɒdən ˈsɪtiz/",
          intonation: "Use steady and natural rising intonation on transitions (First of all↗, Secondly↗) and confident falling tones at sentence endings.",
          stressAndLinking: "Connect smoothly: 'public_transport', 'traffic_jams', 'door_to_door', 'electric_buses'."
        },
        vietnamese: {
          huongDanPhatAm: "Luyện phát âm rõ ràng: 'congestion' /kənˈdʒes.tʃən/, 'convenient' /kənˈviː.ni.ənt/, 'subsidize' /ˈsʌb.sɪ.daɪz/.",
          nguDieuVaNhanGiong: "Phân bổ 4 phút: 2.5 phút cho 4 ý của Mind Map + 1.5 phút cho 3 câu hỏi Follow-up.",
          meoTraLoi: "Liên hệ thực tế tuyến xe buýt điện VinBus hoặc tuyến Metro ở Hà Nội / TP.HCM để tăng tính thuyết phục."
        }
      },
      languageInputB1: {
        targetBand: "B1",
        levelName: "Target Band B1 (Intermediate 4.0 - 5.5 | ~290 words)",
        levelGoal: "Phát triển đầy đủ 4 ý với từ vựng giao thông công cộng thông dụng, cấu trúc câu rõ ràng và trả lời trực tiếp 3 câu hỏi phụ.",
        vocabulary: [
          { phrase: "use public buses and metro trains", meaningVi: "sử dụng xe buýt công cộng và tàu điện ngầm", type: "Chủ đề chính" },
          { phrase: "reduce heavy traffic congestion", meaningVi: "giảm bớt tình trạng ùn tắc giao thông", type: "Lợi ích 1" },
          { phrase: "fewer motorbikes and cars on the road", meaningVi: "ít xe máy và ô tô hơn trên đường", type: "Chi tiết 1" },
          { phrase: "lower dangerous air pollution and smoke", meaningVi: "giảm thiểu khói bụi và ô nhiễm không khí", type: "Lợi ích 2" },
          { phrase: "protect the environment and health", meaningVi: "bảo vệ môi trường và sức khỏe", type: "Chi tiết 2" },
          { phrase: "save money on gasoline and parking fees", meaningVi: "tiết kiệm tiền xăng và phí gửi xe", type: "Lợi ích 3" },
          { phrase: "encourage daily walking and exercise", meaningVi: "khuyến khích đi bộ và rèn luyện thể chất", type: "Ý kiến riêng" },
          { phrase: "modern air-conditioned buses and metro lines", meaningVi: "xe buýt hiện đại có điều hòa và tuyến tàu điện ngầm", type: "Follow-up 1" },
          { phrase: "flexible motorbikes navigate small alleys", meaningVi: "xe máy linh hoạt luồn lách qua ngõ nhỏ", type: "Follow-up 2" },
          { phrase: "self-driving electric buses and smart traffic lights", meaningVi: "xe buýt điện tự lái và đèn giao thông thông minh", type: "Follow-up 3" }
        ],
        transitionPhrases: [
          "Today, I would like to talk about why encouraging citizens to use public transportation brings major benefits to society.",
          "First of all, public transportation helps reduce traffic congestion significantly ...",
          "Second, using public transit helps lower air pollution and keeps our city clean ...",
          "Third, taking buses and trains is very economical and saves a lot of money ...",
          "In addition, in my opinion, public transport encourages daily walking and keeps citizens healthy.",
          "Now, let me answer the three follow-up questions:",
          "Regarding the first question on government actions, ...",
          "Regarding the second question on why Vietnamese people prefer motorbikes, ...",
          "Finally, for the last question on future transportation, ..."
        ],
        sentenceFrames: [
          {
            stage: "1. Topic Introduction (~20s)",
            templates: [
              "Today, I would like to talk about why promoting public transportation brings great benefits to our society.",
              "In big cities nowadays, encouraging public transit is one of the best ways to solve traffic problems."
            ]
          },
          {
            stage: "2. Developing Mind Map Points (~2 mins)",
            templates: [
              "First, public transport reduces traffic jams by taking thousands of private vehicles off crowded streets.",
              "Second, it helps lower air pollution because buses and electric trains produce fewer emissions than private cars.",
              "Third, it saves people a lot of money on fuel, parking fees, and vehicle repairs.",
              "In addition, my own idea is that using public transport encourages daily walking and keeps us fit."
            ]
          },
          {
            stage: "3. Follow-up Questions (~1.5 mins)",
            templates: [
              "For question 1, the government should buy modern electric buses, build metro lines, and offer cheap student passes.",
              "For question 2, Vietnamese people prefer motorbikes because they can easily travel into narrow alleys.",
              "For question 3, future cities will have self-driving electric shuttles and smart AI traffic lights."
            ]
          }
        ],
        responseFormula: [
          "Bước 1 (0:00 - 0:25): Nêu chủ đề 'Encouraging public transportation brings major benefits'.",
          "Bước 2 (0:25 - 2:15): Trình bày 4 ý: Giảm tắc đường -> Giảm ô nhiễm -> Tiết kiệm tiền xăng/gửi xe -> Đi bộ rèn luyện sức khỏe.",
          "Bước 3 (2:15 - 2:30): Tóm lại chủ đề và chuyển tiếp sang Follow-up questions.",
          "Bước 4 (2:30 - 3:50): Trả lời 3 câu: Giải pháp chính phủ -> Thói quen xe máy -> Giao thông thông minh tương lai."
        ],
        pronunciationGuide: {
          phonetics: "/ˈpʌblɪk ˌtrænspɔːˈteɪʃən ɪz ˈvɛri ˈjuːsfʊl fɔː ˈsɪtiz/",
          intonation: "Lên giọng ở từ nối (First of all↗, Second↗, In addition↗) và hạ giọng rõ ràng khi hết câu.",
          stressAndLinking: "Luyện phát âm rõ ràng: 'rush_hour', 'traffic_jams', 'metro_lines', 'door_to_door'."
        }
      },
      languageInputB2: {
        targetBand: "B2",
        levelName: "Target Band B2 (Upper-Intermediate 6.0 - 7.5 | ~350 words)",
        levelGoal: "Sử dụng từ vựng phong phú, cấu trúc câu tự nhiên, mở rộng luận điểm thuyết phục và trả lời lưu loát 3 câu hỏi phụ.",
        vocabulary: [
          { phrase: "essential for sustainable city growth", meaningVi: "cần thiết cho sự phát triển đô thị bền vững", type: "Collocation" },
          { phrase: "alleviate severe traffic congestion", meaningVi: "giảm bớt tình trạng ùn tắc giao thông nghiêm trọng", type: "Collocation" },
          { phrase: "high-capacity buses and metro subways", meaningVi: "xe buýt sức chứa lớn và tàu điện ngầm", type: "Collocation" },
          { phrase: "reduce greenhouse gas emissions & smog", meaningVi: "cắt giảm khí thải nhà kính và khói bụi", type: "Collocation" },
          { phrase: "improve urban air quality and public health", meaningVi: "cải thiện chất lượng không khí đô thị và sức khỏe cộng đồng", type: "Collocation" },
          { phrase: "save on rising fuel and parking expenses", meaningVi: "tiết kiệm chi phí xăng xe và gửi xe tăng cao", type: "Collocation" },
          { phrase: "encourage daily walking & improve safety", meaningVi: "khuyến khích đi bộ hàng ngày và nâng cao an toàn", type: "Phrase" },
          { phrase: "subsidized transit passes & reliable timetables", meaningVi: "vé tháng trợ giá và giờ giấc chuẩn xác", type: "Follow-up 1" },
          { phrase: "unmatched door-to-door convenience in narrow alleys", meaningVi: "tiện lợi đưa đón tận cửa trong các ngõ hẹp", type: "Follow-up 2" },
          { phrase: "autonomous electric pods & AI traffic systems", meaningVi: "xe điện tự hành và hệ thống giao thông điều phối bằng AI", type: "Follow-up 3" }
        ],
        transitionPhrases: [
          "Encouraging citizens to use public transportation is one of the most effective solutions for modern urban development.",
          "First of all, public transit significantly reduces traffic congestion during peak hours ...",
          "Secondly, promoting buses and trains plays a crucial role in lowering air pollution ...",
          "Furthermore, taking public transit is very economical for daily commuters ...",
          "Beyond these points, in my personal opinion, public transit encourages an active lifestyle ...",
          "Turning now to the three follow-up questions:",
          "Regarding government policies and investments, ...",
          "In response to the second question on motorbike usage in Vietnam, ...",
          "Finally, regarding future transportation in smart cities, ..."
        ],
        sentenceFrames: [
          {
            stage: "1. Topic Introduction (~25s)",
            templates: [
              "Encouraging citizens to use public transportation is widely recognized as a key solution for sustainable urban development.",
              "In modern metropolises, promoting high-capacity public transit helps solve serious traffic and environmental challenges."
            ]
          },
          {
            stage: "2. Mind Map Idea Expansion (~2 mins 15s)",
            templates: [
              "First of all, public transit greatly reduces traffic congestion by replacing hundreds of private motorbikes and cars with high-capacity buses and trains.",
              "Secondly, it significantly cuts greenhouse gas emissions, helping improve city air quality and protecting public health.",
              "Furthermore, commuters can save a large amount of money on fuel, parking fees, and vehicle maintenance costs.",
              "In addition to the prompt points, my own perspective is that taking public transit promotes daily walking and reduces road accidents."
            ]
          },
          {
            stage: "3. Follow-up Responses (~1 min 15s)",
            templates: [
              "Regarding Question 1: Governments should expand subway lines, introduce clean electric buses, and provide subsidized monthly passes.",
              "Regarding Question 2: Motorbikes remain popular in Vietnam due to narrow residential alleys that require door-to-door flexibility.",
              "Regarding Question 3: Future smart cities will feature autonomous electric shuttles and AI-powered traffic lights to eliminate bottlenecks."
            ]
          }
        ],
        responseFormula: [
          "Bước 1 (0:00 - 0:25): Mở bài tự nhiên ('Encouraging citizens to use public transportation is one of the most effective solutions...').",
          "Bước 2 (0:25 - 2:20): Triển khai 4 ý: Giảm ùn tắc -> Giảm ô nhiễm -> Tiết kiệm chi phí -> Đi bộ rèn luyện sức khỏe & an toàn.",
          "Bước 3 (2:20 - 2:30): Chuyển tiếp mượt sang Follow-up questions.",
          "Bước 4 (2:30 - 3:50): Trả lời gãy gọn 3 câu: Đầu tư của chính phủ -> Thói quen xe máy ở VN -> Giao thông thông minh tương lai."
        ],
        pronunciationGuide: {
          phonetics: "/ɪnˈkʌrɪʤɪŋ ˈpʌblɪk ˌtrænspɔːˈteɪʃən ɪz ˈvaɪtl fɔː ˈmɒdən ˈsɪtiz/",
          intonation: "Ngữ điệu tự nhiên, nhấn rõ vào các giải pháp giao thông và lợi ích kinh tế - môi trường.",
          stressAndLinking: "Liaisons: 'public_transit', 'peak_hours', 'traffic_congestion', 'door_to_door'."
        }
      },
      modelAnswerB1: `Today, I would like to talk about why encouraging citizens to use public transportation brings major benefits to society.

First, public transportation helps reduce traffic congestion significantly. In big cities, rush hours are often filled with thousands of private cars and motorbikes causing heavy jams. If more people take buses and metro trains, fewer vehicles will crowd the roads, making daily travel faster and smoother for everyone.

Second, using public transit helps lower air pollution. Private motorbikes and cars emit large amounts of smoke and carbon dioxide into the air. By traveling together in buses and electric trains, we can drastically reduce pollution, improve public health, and keep our cities clean.

Third, public transportation is very economical. Buying gasoline, paying for daily parking, and repairing private vehicles can be very expensive. In contrast, monthly bus and train tickets are very affordable, especially for students and workers on a budget.

In addition, my own idea is that using public transport promotes daily physical exercise. Walking to and from bus stations helps commuters stay active and healthy, while also reducing traffic accidents on crowded streets.

Now, let me answer the three follow-up questions:

Regarding question 1 on government actions: The government should invest in modern buses with air conditioning, build more metro lines, and ensure that buses run on time. Offering cheap monthly passes will also encourage more riders.

Regarding question 2 on why Vietnamese people prefer motorbikes: Motorbikes are extremely convenient because they can easily travel into narrow alleys right to the front door, whereas bus stops may be far away.

Finally, for question 3 on future transportation: Over the next 20 years, transportation in smart cities will feature self-driving electric buses, high-speed underground trains, and smart AI traffic lights that prevent traffic jams entirely.`,
      modelAnswerB2: `Encouraging citizens to use public transportation is one of the most effective solutions for modern urban development, bringing substantial benefits to society.

First of all, mass transit significantly reduces traffic congestion. During morning and evening rush hours, thousands of private cars and motorbikes overwhelm city streets. High-capacity transit systems—such as subway networks and rapid buses—can carry hundreds of passengers at once, making roads less crowded and saving valuable commuting time.

Secondly, public transit plays a crucial role in reducing air pollution. Motor vehicles are major contributors to exhaust fumes and greenhouse gas emissions. Transitioning commuters to electric buses and metro lines cuts carbon emissions, purifies city air, and reduces respiratory illnesses among city residents.

Furthermore, public transit offers great financial savings for citizens. Commuters can avoid rising fuel prices, expensive parking fees, and continuous vehicle maintenance costs. Affordable monthly passes provide an economical travel option for students, office workers, and families.

Beyond these prompt points, in my personal opinion, public transit enhances urban safety and encourages a healthier lifestyle. Taking the bus or subway inherently involves walking between stations, which provides good daily exercise. In addition, public transit has far lower accident rates compared to private motorbikes.

Turning now to the three follow-up questions:

Regarding government initiatives: Local authorities should expand subway lines, replace old buses with clean electric fleets, and ensure reliable schedules so that commuters can travel with confidence.

Regarding motorbike preference in Vietnam: The widespread use of motorbikes is largely due to urban architecture with many narrow alleys where buses cannot go. Motorbikes offer unmatched door-to-door convenience, flexibility, and low fuel costs.

Finally, regarding the future of urban transit: In the next twenty years, smart cities will feature self-driving electric shuttles, expanded subway grids, and artificial intelligence systems that optimize traffic flow in real time to eliminate congestion.`,
      modelAnswer: `Encouraging citizens to use public transportation is one of the most effective solutions for modern urban development, bringing substantial benefits to society.

First of all, mass transit significantly reduces traffic congestion. During morning and evening rush hours, thousands of private cars and motorbikes overwhelm city streets. High-capacity transit systems—such as subway networks and rapid buses—can carry hundreds of passengers at once, making roads less crowded and saving valuable commuting time.

Secondly, public transit plays a crucial role in reducing air pollution. Motor vehicles are major contributors to exhaust fumes and greenhouse gas emissions. Transitioning commuters to electric buses and metro lines cuts carbon emissions, purifies city air, and reduces respiratory illnesses among city residents.

Furthermore, public transit offers great financial savings for citizens. Commuters can avoid rising fuel prices, expensive parking fees, and continuous vehicle maintenance costs. Affordable monthly passes provide an economical travel option for students, office workers, and families.

Beyond these prompt points, in my personal opinion, public transit enhances urban safety and encourages a healthier lifestyle. Taking the bus or subway inherently involves walking between stations, which provides good daily exercise. In addition, public transit has far lower accident rates compared to private motorbikes.

Turning now to the three follow-up questions:

Regarding government initiatives: Local authorities should expand subway lines, replace old buses with clean electric fleets, and ensure reliable schedules so that commuters can travel with confidence.

Regarding motorbike preference in Vietnam: The widespread use of motorbikes is largely due to urban architecture with many narrow alleys where buses cannot go. Motorbikes offer unmatched door-to-door convenience, flexibility, and low fuel costs.

Finally, regarding the future of urban transit: In the next twenty years, smart cities will feature self-driving electric shuttles, expanded subway grids, and artificial intelligence systems that optimize traffic flow in real time to eliminate congestion.`,
      modelAnswerPhonetics: "/ɪnˈkʌrɪʤɪŋ ˈpʌblɪk ˌtrænspɔːˈteɪʃən ɪz ˈvaɪtl fɔː ˈmɒdən ˈsɪtiz/"
    }
  }
];
