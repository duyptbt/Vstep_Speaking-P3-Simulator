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
          guideTips: "Name Pho or Banh Mi. Detail the flavorful broth/crispy baguette, fresh herbs, affordable price, and iconic cultural heritage.",
          sampleAnswerB1: "In Vietnam, one of the most popular dishes is Pho, which is traditional beef noodle soup. People love Pho because the broth is rich, warm, and cooked with aromatic spices like cinnamon and star anise. It is served with fresh herbs, lime, and tender beef slices. It is both delicious, nutritious, and very affordable for everyday breakfast.",
          sampleAnswerB2: "Unquestionably, Pho stands out as the culinary emblem of Vietnam. This aromatic beef noodle soup is beloved because of its intricately simmered bone broth infused with star anise, cinnamon, and charred ginger. Accompanied by fresh rice noodles, tender slices of brisket, and fragrant herbs, it provides a harmonious balance of savory, sweet, and herbal notes. Moreover, it is easily accessible at humble street stalls and upscale eateries alike, making it a timeless staple."
        },
        {
          id: "fu-2",
          questionNumber: 2,
          question: "Do you think fast food restaurants will become even more popular in the future?",
          guideTips: "Acknowledge the growing speed/convenience for youth vs rising health consciousness (organic food, low calorie awareness).",
          sampleAnswerB1: "Yes, I think fast food restaurants will become more popular because modern life is getting busier and young people love convenience. Chains like KFC and Lotteria provide quick meals, air conditioning, and free Wi-Fi. However, some people might avoid fast food because they want healthier, low-fat options.",
          sampleAnswerB2: "I anticipate that fast food chains will continue to thrive, particularly among younger urban demographics, owing to the fast-paced lifestyle, rapid home delivery apps, and appealing value meals. Nonetheless, to sustain long-term growth, these franchises must adapt to escalating health consciousness by introducing wholesome, plant-based alternatives and transparent nutritional disclosures to attract health-conscious diners."
        },
        {
          id: "fu-3",
          questionNumber: 3,
          question: "What is one benefit of eating at home?",
          guideTips: "Emphasize hygiene, control over healthy ingredients/salt/oil, family bonding, and immense financial savings.",
          sampleAnswerB1: "One major benefit of eating at home is that it is much healthier and cleaner. When we cook our own meals, we can control the amount of oil, sugar, and salt, and ensure that all ingredients and vegetables are washed fresh. In addition, cooking at home saves a lot of money compared to restaurants.",
          sampleAnswerB2: "The paramount advantage of home dining lies in complete nutritional control and hygiene assurance. Home cooks can meticulously select organic produce, adjust sodium and saturated fat levels, and avoid artificial MSG and preservatives commonly utilized in commercial kitchens. Furthermore, gathering around a homemade meal fosters intimate family dialogue and emotional closeness away from public distractions."
        }
      ],
      keywords: [
        "prefer dining out to home cooking (chuộng đi ăn ngoài hơn tự nấu)",
        "fast-paced modern lifestyle (nhịp sống hiện đại hối hả)",
        "time-efficient & convenient (tiết kiệm thời gian và tiện lợi)",
        "eliminates tedious chores (loại bỏ các công việc vặt nhàm chán)",
        "culinary craftsmanship & specialized dishes (tay nghề nấu nướng và các món ăn đặc thù)",
        "delightful ambiance & aesthetic decor (không gian thư thái và bài trí đẹp mắt)",
        "foster social bonding (thúc đẩy gắn kết tình cảm xã hội)",
        "gastronomic experience (trải nghiệm ẩm thực phong phú)",
        "hygiene assurance & nutritional control (đảm bảo vệ sinh và kiểm soát dinh dưỡng)",
        "staple culinary emblem (món ăn biểu tượng tinh hoa ẩm thực)",
        "all in all / in a nutshell (tóm lại / tóm lược lại)"
      ],
      tips: [
        "1. Topic Intro & Stance (20-30s): State the topic clearly and affirm that eating out offers distinct benefits in contemporary society.",
        "2. Develop Mind Map Points (2.0 - 2.5 mins): Elaborate on Save time, Beautiful settings, Diverse food choices, plus 1 Own Idea (Social bonding & no cleanup) with concrete examples.",
        "3. Topic Conclusion (15s): Summarize main topic before smoothly transitioning to follow-up questions.",
        "4. Address 3 Follow-Up Questions (1.0 - 1.5 mins): Answer Question 1 (Popular dish Pho/Banh Mi), Question 2 (Future of fast food), and Question 3 (Benefit of home dining) in a structured manner."
      ],
      pronunciationGuide: {
        english: {
          phonetic: "/ɪn ˈkɒntɛmprəri səˈsaɪəti, ðeər ɑː ˈmænɪ ˈkəʊʤənt ˈriːznz waɪ ˈpiːpl prɪˈfɜːr ˈiːtɪŋ aʊt tuː ˈkʊkɪŋ æt həʊm/",
          intonation: "Use authoritative rising intonation on transitional signposts (First of all↗, Furthermore↗, Turning to the follow-up questions↗) and decisive falling tones on main conclusions.",
          stressAndLinking: "Connect smoothly: 'prefer_eating_out', 'save_time', 'time-consuming_chores', 'all_in_all'."
        },
        vietnamese: {
          huongDanPhatAm: "Từ 'contemporary' /kənˈtem.pər.ər.i/, 'cuisine' /kwɪˈziːn/, 'ambiance' /ˈæm.bi.əns/, 'gastronomic' /ˌɡæs.trəˈnɒm.ɪk/.",
          nguDieuVaNhanGiong: "Phân bổ 4 phút: 2.5 phút cho Topic Development (Mind Map 4 ý) + 1.5 phút cho 3 câu hỏi Follow-up. Chuyển ý rõ ràng: 'Now, let me move on to the first follow-up question...'",
          meoTraLoi: "Đối với [Your own ideas], chọn ý gắn kết gia đình/bạn bè (social connection) và không phải rửa bát (zero cleaning hassle) để nói mượt mà."
        }
      },
      languageInputB1: {
        targetBand: "B1",
        levelName: "Target Band B1 (Intermediate 4.0 - 5.5 | ~340 words for 3.0 - 3.5 mins)",
        levelGoal: "Phát triển đủ 3 ý mind map + 1 ý cá nhân với câu đơn, câu ghép mạch lạc, cùng câu trả lời ngắn gọn, trực diện cho 3 câu hỏi phụ.",
        vocabulary: [
          { phrase: "eating out in restaurants", meaningVi: "đi ăn ngoài tại các nhà hàng", type: "Chủ đề chính" },
          { phrase: "save a lot of valuable time", meaningVi: "tiết kiệm rất nhiều thời gian quý báu", type: "Lợi ích 1" },
          { phrase: "no need to go grocery shopping", meaningVi: "không cần phải đi chợ mua đồ", type: "Chi tiết" },
          { phrase: "do not have to wash dirty dishes", meaningVi: "không phải rửa bát đĩa bẩn", type: "Chi tiết" },
          { phrase: "enjoy beautiful atmosphere and music", meaningVi: "thưởng thức không gian đẹp và âm nhạc", type: "Lợi ích 2" },
          { phrase: "relax after a tiring working day", meaningVi: "thư giãn sau ngày làm việc mệt mỏi", type: "Lợi ích 2" },
          { phrase: "taste different international foods", meaningVi: "thưởng thức nhiều món ăn quốc tế khác nhau", type: "Lợi ích 3" },
          { phrase: "gather and talk with close friends", meaningVi: "tụ tập và trò chuyện cùng bạn bè thân thiết", type: "Ý kiến riêng" },
          { phrase: "traditional beef noodle soup (Pho)", meaningVi: "phở bò truyền thống", type: "Follow-up 1" },
          { phrase: "quick and convenient fast food", meaningVi: "thức ăn nhanh tiện lợi", type: "Follow-up 2" },
          { phrase: "cook clean and healthy meals at home", meaningVi: "nấu ăn sạch và tốt cho sức khỏe tại nhà", type: "Follow-up 3" }
        ],
        transitionPhrases: [
          "Today, I would like to talk about why many people prefer eating out to eating at home.",
          "First, eating out helps us save a lot of time because ...",
          "Second, dining in restaurants gives us a chance to enjoy beautiful settings and relax ...",
          "Third, restaurants offer more food choices that are hard to cook at home ...",
          "In addition, my own idea is that eating out is a great way to socialize with friends without cleaning up afterwards.",
          "Now, let me answer the three follow-up questions.",
          "Regarding the first question, ...",
          "Moving to the second question about fast food, ...",
          "Finally, for the last question, one big benefit of eating at home is ..."
        ],
        sentenceFrames: [
          {
            stage: "1. Mở đầu Topic Development (~20s)",
            templates: [
              "Today, I would like to talk about the reasons why many people nowadays prefer eating out to eating at home.",
              "In modern life, eating out has become very popular for several clear reasons."
            ]
          },
          {
            stage: "2. Triển khai 3 ý Mind Map + 1 ý Cá nhân (~2 mins)",
            templates: [
              "First, eating out saves a lot of time. Because people work long hours, they do not have time to go grocery shopping, cook meals, and wash dirty dishes.",
              "Second, eating out offers a great chance to enjoy beautiful settings. Many restaurants have nice decorations, relaxing music, and air-conditioning where we can unwind.",
              "Third, restaurants provide more food choices. We can order seafood, barbecue, or foreign dishes like sushi and pizza that are too difficult to prepare at home.",
              "Besides these points, my own idea is that eating out is great for social bonding with friends and colleagues without making a mess at home."
            ]
          },
          {
            stage: "3. Trả lời 3 câu hỏi Follow-up (~1.5 mins)",
            templates: [
              "For the first question about a popular dish, in Vietnam, Pho is the most famous dish because the broth is warm, tasty, and full of nutritious herbs.",
              "For the second question, I believe fast food will remain popular because young people are busy, but some will choose healthier options.",
              "Lastly, for the third question, the main benefit of eating at home is better hygiene and saving money."
            ]
          }
        ],
        responseFormula: [
          "Bước 1 (0:00 - 0:25): Nêu lại chủ đề 'There are several reasons why eating out is popular'.",
          "Bước 2 (0:25 - 2:15): Nói lần lượt 4 luận điểm: Tiết kiệm thời gian -> Không gian đẹp -> Đa dạng món ăn -> Ý kiến cá nhân (Gặp gỡ bạn bè & không lo dọn rửa).",
          "Bước 3 (2:15 - 2:30): Tóm lại chủ đề ngắn gọn và chuyển tiếp sang Follow-up questions.",
          "Bước 4 (2:30 - 3:50): Trả lời lần lượt Follow-up 1 (Món Phở) -> Follow-up 2 (Fast food) -> Follow-up 3 (Lợi ích ăn tại nhà)."
        ],
        pronunciationGuide: {
          phonetics: "/təˈdeɪ, aɪ wʊd laɪk tuː tɔːk əˈbaʊt waɪ ˈpiːpl prɪˈfɜːr ˈiːtɪŋ aʊt/",
          intonation: "Giữ nhịp điệu đều đặn, lên giọng ở từ nối (First↗, Second↗, Furthermore↗), hạ giọng dứt khoát ở cuối câu.",
          stressAndLinking: "Phát âm rõ đuôi: 'restaurants', 'settings', 'choices', 'dishes', 'nutritious'."
        }
      },
      languageInputB2: {
        targetBand: "B2",
        levelName: "Target Band B2 (Upper-Intermediate 6.0 - 8.0 | ~480 words for 3.5 - 4.0 mins)",
        levelGoal: "Sử dụng vốn từ học thuật phong phú, đa dạng cấu trúc phức/ghép, mở rộng ý sâu sắc với dẫn chứng thực tế và trả lời trôi chảy 3 câu hỏi phụ.",
        vocabulary: [
          { phrase: "contemporary urban lifestyle", meaningVi: "lối sống đô thị đương đại", type: "Collocation" },
          { phrase: "time-efficient alternative", meaningVi: "giải pháp thay thế tiết kiệm thời gian", type: "Academic Phrase" },
          { phrase: "eliminate labor-intensive chores", meaningVi: "loại bỏ hoàn toàn các công việc tốn sức lao động", type: "Collocation" },
          { phrase: "aesthetic interior decor & soothing ambiance", meaningVi: "bài trí nội thất thẩm mỹ và không gian êm dịu", type: "Collocation" },
          { phrase: "decompress after high-pressure workdays", meaningVi: "xả stress sau những ngày làm việc áp lực cao", type: "Collocation" },
          { phrase: "gastronomic diversity & culinary craftsmanship", meaningVi: "sự đa dạng ẩm thực và tay nghề nấu nướng đỉnh cao", type: "Advanced Phrase" },
          { phrase: "fosters seamless social bonding", meaningVi: "thúc đẩy sự gắn kết xã hội một cách tự nhiên", type: "Collocation" },
          { phrase: "culinary emblem & signature delicacy", meaningVi: "biểu tượng tinh hoa ẩm thực và món ăn đặc trưng", type: "Follow-up 1" },
          { phrase: "unprecedented pace of commercial growth", meaningVi: "tốc độ phát triển thương mại chưa từng có", type: "Follow-up 2" },
          { phrase: "nutritional control & hygiene transparency", meaningVi: "kiểm soát dinh dưỡng và sự minh bạch về vệ sinh", type: "Follow-up 3" }
        ],
        transitionPhrases: [
          "In contemporary society, there is an unmistakable shift toward dining out rather than home cooking, underpinned by several compelling factors.",
          "First and foremost, dining out serves as an exceptionally time-efficient solution for busy professionals ...",
          "Secondly, restaurants offer a prime opportunity to enjoy aesthetic settings and a restorative ambiance ...",
          "Furthermore, dining establishments provide immense culinary diversity that surpasses home cooking capabilities ...",
          "Beyond these prompt points, in my personal view, eating out facilitates effortless camaraderie and social connection ...",
          "Turning now to the three follow-up questions provided:",
          "Regarding the first question concerning a signature national dish, ...",
          "In response to the inquiry regarding the future trajectory of fast food franchises, ...",
          "Finally, addressing the core advantage of home dining, ..."
        ],
        sentenceFrames: [
          {
            stage: "1. Advanced Topic Introduction (~25s)",
            templates: [
              "In contemporary urban society, there is an unmistakable shift toward dining out rather than preparing meals at home, underpinned by several compelling lifestyle and economic factors.",
              "It is evident that restaurant dining has become a dominant preference for millions of city dwellers due to convenience, atmosphere, and culinary diversity."
            ]
          },
          {
            stage: "2. Deep Analytical Mind Map Expansion (~2 mins 20s)",
            templates: [
              "First and foremost, dining out is an exceptionally time-efficient alternative for busy individuals. In our fast-paced work culture, spending hours on grocery shopping, food preparation, and tedious dishwashing is often impractical.",
              "Secondly, restaurants provide an uplifting aesthetic setting. Patrons can immerse themselves in stylish interior decor, soothing background melodies, and ambient lighting, allowing them to decompress after high-pressure days.",
              "Furthermore, dining establishments present vast culinary diversity. Professional chefs utilize specialized cooking techniques and exotic ingredients to serve delicacies—such as Korean BBQ, Japanese sushi, or Italian pasta—that are difficult to replicate at home.",
              "In addition to the prompt ideas, my own perspective is that eating out fosters seamless social bonding. Gathering at a neutral restaurant venue allows friends and families to converse freely without worrying about post-party cleanups."
            ]
          },
          {
            stage: "3. Nuanced Follow-up Inquiries (~1 min 15s)",
            templates: [
              "Addressing Question 1: Pho is unquestionably Vietnam's iconic culinary emblem. Its allure stems from an intensely simmered bone broth infused with star anise and charred spices, paired with delicate rice noodles and fresh herbs.",
              "Addressing Question 2: Fast food franchises will likely expand due to urbanization and delivery convenience; however, their long-term dominance hinges on adapting menus toward healthier, low-calorie options.",
              "Addressing Question 3: The foremost virtue of home dining is absolute nutritional control and hygiene assurance, allowing individuals to minimize saturated fats and sodium while fostering intimate family ties."
            ]
          }
        ],
        responseFormula: [
          "Bước 1 (0:00 - 0:25): Mở bài trang trọng, dùng từ vựng B2 ('In contemporary society, there is an unmistakable shift toward dining out...').",
          "Bước 2 (0:25 - 2:30): Khai triển sâu 4 luận điểm: (1) Tiết kiệm thời gian cho người đi làm bận rộn; (2) Không gian thẩm mỹ xả stress; (3) Đa dạng món ăn quốc tế; (4) Ý kiến cá nhân về giao lưu bạn bè & không áp lực rửa bát.",
          "Bước 3 (2:30 - 2:40): Chuyển tiếp mượt sang Follow-up: 'Now, let me address the three follow-up questions in detail.'",
          "Bước 4 (2:40 - 3:55): Phản xạ sắc bén 3 câu: Pho (nước dùng hầm xương kỳ công) -> Fast food (tiện lợi nhưng cần thích ứng healthy) -> Ăn tại nhà (kiểm soát gia vị, dinh dưỡng và gắn kết gia đình)."
        ],
        pronunciationGuide: {
          phonetics: "/ɪn kənˈtɛmpərəri səˈsaɪəti, ðeər ɪz ən ˌʌnmɪsˈteɪkəbl ʃɪft təˈwɔːdz ˈdaɪnɪŋ aʊt/",
          intonation: "Ngữ điệu biến hóa tinh tế (fall-rise khi nêu ý nhượng bộ, fall dứt khoát khi khẳng định luận điểm).",
          stressAndLinking: "Liaisons: 'time_efficient', 'decompress_after', 'first_and_foremost', 'underpinned_by'."
        }
      },
      modelAnswerB1: `Today, I would like to talk about why many people prefer eating out to eating at home.

First of all, eating out saves a lot of time. In our busy modern lives, many people work long hours and have little free time. Eating at a restaurant means they do not have to spend hours shopping for groceries, chopping vegetables, and cooking meals. Most importantly, it eliminates washing dirty dishes and cleaning the kitchen afterwards, which is very convenient.

Second, dining out gives people a great chance to enjoy beautiful settings. Many restaurants and cafes are nicely decorated with comfortable furniture, warm lighting, and pleasant background music. Sitting in a cozy and beautiful atmosphere helps people relax and forget about daily work stress.

Third, restaurants offer more food choices. At restaurants, customers can choose from large menus featuring different dishes, including international cuisines like Japanese sushi, Italian pizza, or Korean barbecue. These dishes require special ingredients and culinary skills that are difficult and expensive to prepare at home.

In addition to these points, my own idea is that eating out is fantastic for social gatherings. Meeting friends, family, or colleagues at a restaurant allows everyone to talk and celebrate happily without making a mess in anyone's private home.

Now, let me answer the three follow-up questions:

Regarding the first question about a popular dish in our country: In Vietnam, Pho is the most famous and popular dish. People love Pho because the broth is simmered for hours with beef bones and spices, creating a warm, rich, and delicious flavor. Served with fresh rice noodles, tender beef, and fragrant herbs, it is both tasty, nutritious, and very affordable.

Regarding the second question about fast food restaurants: I believe fast food restaurants will become even more popular in the future because young people lead busier lifestyles and appreciate quick service and delivery. However, fast food chains should also introduce healthier options with less fat and sugar to satisfy health-conscious customers.

Finally, for the third question about one benefit of eating at home: The biggest benefit of eating at home is better hygiene and health control. When cooking at home, we can choose fresh, clean ingredients and control the amount of oil, salt, and sugar. It is much healthier and helps families save money.`,
      modelAnswerB2: `In contemporary urban society, there is an unmistakable shift toward dining out rather than preparing meals at home, underpinned by several compelling lifestyle and economic factors.

First and foremost, dining out serves as an exceptionally time-efficient alternative for modern professionals. In an era where long working hours and demanding commutes consume the majority of the day, spending valuable evening hours grocery shopping, chopping ingredients, and washing greasy cookware is often impractical. Eating out completely eliminates these labor-intensive domestic chores, freeing up precious personal time for rest and leisure.

Secondly, dining establishments provide an uplifting aesthetic setting and restorative ambiance. High-quality restaurants invest heavily in interior architecture, mood lighting, scenic rooftop vistas, and curated acoustic melodies. Immersing oneself in such a refined atmosphere allows patrons to decompress mentally and escape the monotony of their domestic routine.

Furthermore, commercial eateries offer immense gastronomic diversity that far exceeds typical home cooking capabilities. Professional chefs possess the specialized techniques, industrial cookware, and exotic ingredients required to execute complex culinary masterpieces—such as traditional Japanese omakase, wood-fired Italian pizzas, or delicate French pastries. This enables diners to explore rich global flavors without incurring the expense of stocking rare condiments at home.

Beyond these prompt ideas, in my personal view, dining out fosters effortless social bonding and camaraderie. Meeting at a neutral restaurant venue provides an ideal backdrop for birthdays, business networking, or intimate reunions, allowing hosts and guests to converse freely without worrying about post-event cleanups.

Turning now to the three follow-up questions:

Regarding the first question concerning a signature national dish: Unquestionably, Pho stands out as Vietnam's culinary emblem. This aromatic beef noodle soup is universally cherished because of its labor-intensive broth, simmered for ten hours with marrow bones, star anise, cinnamon, and charred ginger. Paired with silky rice noodles, tender brisket, and fresh herbs, it provides a harmonious balance of savory, sweet, and herbal nuances. Its ubiquitous availability—from street stalls to fine dining—cements its status as a cultural treasure.

In response to the second inquiry regarding the future trajectory of fast food: I anticipate fast food franchises will continue their upward expansion due to rapid urbanization, digital delivery apps, and appealing value meals for younger generations. Nonetheless, to sustain long-term relevance, these chains will need to innovate by incorporating nutritious, low-sodium, and plant-based alternatives to satisfy an increasingly health-conscious public.

Finally, addressing the core advantage of home dining: The paramount virtue of home cooking lies in absolute nutritional transparency and hygiene control. Home cooks can select organic produce, eliminate artificial MSG, and regulate saturated fat and sodium levels according to personal wellness goals. Moreover, sharing home-cooked meals nurtures intimate family communication away from commercial noise.`,
      modelAnswer: `In contemporary urban society, there is an unmistakable shift toward dining out rather than preparing meals at home, underpinned by several compelling lifestyle and economic factors.

First and foremost, dining out serves as an exceptionally time-efficient alternative for modern professionals. In an era where long working hours and demanding commutes consume the majority of the day, spending valuable evening hours grocery shopping, chopping ingredients, and washing greasy cookware is often impractical. Eating out completely eliminates these labor-intensive domestic chores, freeing up precious personal time for rest and leisure.

Secondly, dining establishments provide an uplifting aesthetic setting and restorative ambiance. High-quality restaurants invest heavily in interior architecture, mood lighting, scenic rooftop vistas, and curated acoustic melodies. Immersing oneself in such a refined atmosphere allows patrons to decompress mentally and escape the monotony of their domestic routine.

Furthermore, commercial eateries offer immense gastronomic diversity that far exceeds typical home cooking capabilities. Professional chefs possess the specialized techniques, industrial cookware, and exotic ingredients required to execute complex culinary masterpieces—such as traditional Japanese omakase, wood-fired Italian pizzas, or delicate French pastries. This enables diners to explore rich global flavors without incurring the expense of stocking rare condiments at home.

Beyond these prompt ideas, in my personal view, dining out fosters effortless social bonding and camaraderie. Meeting at a neutral restaurant venue provides an ideal backdrop for birthdays, business networking, or intimate reunions, allowing hosts and guests to converse freely without worrying about post-event cleanups.

Turning now to the three follow-up questions:

Regarding the first question concerning a signature national dish: Unquestionably, Pho stands out as Vietnam's culinary emblem. This aromatic beef noodle soup is universally cherished because of its labor-intensive broth, simmered for ten hours with marrow bones, star anise, cinnamon, and charred ginger. Paired with silky rice noodles, tender brisket, and fresh herbs, it provides a harmonious balance of savory, sweet, and herbal nuances. Its ubiquitous availability—from street stalls to fine dining—cements its status as a cultural treasure.

In response to the second inquiry regarding the future trajectory of fast food: I anticipate fast food franchises will continue their upward expansion due to rapid urbanization, digital delivery apps, and appealing value meals for younger generations. Nonetheless, to sustain long-term relevance, these chains will need to innovate by incorporating nutritious, low-sodium, and plant-based alternatives to satisfy an increasingly health-conscious public.

Finally, addressing the core advantage of home dining: The paramount virtue of home cooking lies in absolute nutritional transparency and hygiene control. Home cooks can select organic produce, eliminate artificial MSG, and regulate saturated fat and sodium levels according to personal wellness goals. Moreover, sharing home-cooked meals nurtures intimate family communication away from commercial noise.`,
      modelAnswerPhonetics: "/ɪn kənˈtɛmpərəri səˈsaɪəti, ðeər ɪz ən ˌʌnmɪsˈteɪkəbl ʃɪft təˈwɔːdz ˈdaɪnɪŋ aʊt/"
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
          guideTips: "Argue that online learning is a powerful supplement, but face-to-face interaction, hands-on lab experiments, and social socialization in real schools remain irreplaceable.",
          sampleAnswerB1: "No, I do not think traditional classrooms will be completely replaced. Although online learning is very convenient, physical classrooms are still important for direct communication, group projects, and hands-on laboratory work. Also, young children need face-to-face contact to develop social skills.",
          sampleAnswerB2: "I strongly believe that traditional classrooms will not be entirely superseded. While e-learning serves as an indispensable educational supplement, physical campuses offer crucial experiential learning, laboratory experiments, and impromptu human socialization that digital platforms cannot replicate. A blended learning model will likely prevail."
        },
        {
          id: "fu-2-2",
          questionNumber: 2,
          question: "What is the biggest challenge students face when learning online?",
          guideTips: "Mention lack of self-discipline, digital distractions (social media, gaming), lack of immediate teacher feedback, and feelings of social isolation.",
          sampleAnswerB1: "The biggest challenge for online students is the lack of self-discipline and concentration. Because there is no teacher standing nearby, students easily get distracted by social media, YouTube, or mobile games. Also, poor internet connection can interrupt lessons.",
          sampleAnswerB2: "The paramount hurdle is maintaining self-regulation amidst myriad digital distractions. Without structured physical classroom oversight, students often struggle with procrastination and multitasking on social media. Furthermore, prolonged screen exposure can induce mental fatigue and feelings of isolation."
        },
        {
          id: "fu-2-3",
          questionNumber: 3,
          question: "How can teachers make online classes more engaging for students?",
          guideTips: "Suggest interactive quizzes (Kahoot/Quizizz), breakout room discussions, multimedia videos, and active question-and-answer polls.",
          sampleAnswerB1: "Teachers can make online classes more interesting by using interactive games like Kahoot, showing short videos, and dividing students into small breakout rooms to discuss topics together. Regularly asking questions also keeps students active.",
          sampleAnswerB2: "Instructors can enhance virtual engagement by integrating gamified polling tools like Kahoot or Mentimeter, organizing collaborative breakout discussions, and employing multimedia case studies. Encouraging webcam participation and rewarding peer contributions also significantly enlivens the virtual classroom."
        }
      ],
      keywords: [
        "transform educational paradigm (thay đổi mô hình giáo dục)",
        "spatial and temporal flexibility (sự linh hoạt về không gian và thời gian)",
        "cost-effective alternative (giải pháp thay thế tiết kiệm chi phí)",
        "democratize access to knowledge (bình đẳng hóa việc tiếp cận tri thức)",
        "cultivate autonomous self-discipline (rèn luyện tính tự kỷ luật và tự học)",
        "blended learning model (mô hình học tập kết hợp)",
        "digital literacy & tech proficiency (kỹ năng số và sự thành thạo công nghệ)"
      ],
      tips: [
        "1. Introduction (20s): Highlight how technological innovation has popularized e-learning.",
        "2. Develop 4 Points (2.5 mins): Discuss Flexibility -> Cost Savings -> Global Access -> Own Idea (Self-discipline & Remote readiness).",
        "3. Address 3 Follow-up Questions (1.5 mins): Answer Classroom replacement -> Challenges (Distraction/Discipline) -> Engaging teaching methods."
      ],
      pronunciationGuide: {
        english: {
          phonetic: "/ˈɒnˌlaɪn ˈlɜːnɪŋ hæz ˌrɛvəˈluːʃənaɪzd ˌɛʤʊˈkeɪʃən/",
          intonation: "Confident rising tones on transitions; falling cadences on concluding summaries.",
          stressAndLinking: "Link 'cost_effective', 'self_paced', 'hands_on', 'educational_paradigm'."
        },
        vietnamese: {
          huongDanPhatAm: "Từ 'paradigm' /ˈpær.ə.daɪm/, 'autonomous' /ɔːˈtɒn.ə.məs/, 'indispensable' /ˌɪn.dɪˈspen.sə.bəl/.",
          nguDieuVaNhanGiong: "Phát âm rõ ràng các liên từ nối ý, kiểm soát thời lượng 4 phút cân đối.",
          meoTraLoi: "Nêu ví dụ các nền tảng thực tế như Zoom, Coursera, edX, Kahoot để tăng điểm Từ vựng và Tính thuyết phục."
        }
      },
      languageInputB1: {
        targetBand: "B1",
        levelName: "Target Band B1 (Intermediate 4.0 - 5.5 | ~340 words)",
        levelGoal: "Cung cấp từ vựng học tập trực tuyến rõ ràng, mạch lạc, diễn đạt trôi chảy 4 phút thi.",
        vocabulary: [
          { phrase: "learn from anywhere with internet", meaningVi: "học từ bất cứ đâu có internet", type: "Lợi ích 1" },
          { phrase: "save travel and rental costs", meaningVi: "tiết kiệm chi phí đi lại và thuê nhà", type: "Lợi ích 2" },
          { phrase: "take courses from famous universities", meaningVi: "tham gia khóa học từ các trường nổi tiếng", type: "Lợi ích 3" },
          { phrase: "improve computer and digital skills", meaningVi: "nâng cao kỹ năng máy tính và kỹ thuật số", type: "Ý kiến riêng" }
        ],
        transitionPhrases: [
          "Today, I would like to talk about the benefits of online learning for students.",
          "First, online learning offers great flexibility of time and location ...",
          "Second, studying online is very cost-effective because ...",
          "Third, students can easily access global courses and learning materials ...",
          "In addition, my own idea is that it helps students build good computer skills and self-discipline.",
          "Now, let me answer the three follow-up questions."
        ],
        sentenceFrames: [
          {
            stage: "1. Topic Introduction (~20s)",
            templates: [
              "Today, I would like to talk about why online learning is becoming so popular and beneficial for modern students."
            ]
          },
          {
            stage: "2. Developing Ideas (~2 mins 20s)",
            templates: [
              "First, online learning provides great flexibility. Students can attend lectures from home and watch recorded videos anytime.",
              "Second, it helps students save a lot of money on transport and accommodation.",
              "Third, learners can access top courses worldwide from platforms like Coursera.",
              "Also, my own opinion is that online studying teaches students how to be independent."
            ]
          },
          {
            stage: "3. Follow-up Questions (~1 min 20s)",
            templates: [
              "Regarding question 1, I don't think physical schools will disappear because students need face-to-face interaction.",
              "Regarding question 2, the biggest issue is lack of concentration due to social media.",
              "Regarding question 3, teachers should use fun quizzes and group discussions."
            ]
          }
        ],
        responseFormula: [
          "0:00 - 0:20: Topic opening -> 0:20 - 2:25: 4 main ideas -> 2:25 - 3:55: 3 Follow-up questions."
        ],
        pronunciationGuide: {
          phonetics: "/ˈɒnˌlaɪn ˈlɜːnɪŋ ɪz ˈvɛri ˈjuːsfʊl/",
          intonation: "Nhấn mạnh các từ khóa chính: flexibility, cost, global, discipline.",
          stressAndLinking: "Luyện phát âm rõ ràng: 'recorded lectures', 'breakout rooms'."
        }
      },
      languageInputB2: {
        targetBand: "B2",
        levelName: "Target Band B2 (Upper-Intermediate 6.0 - 8.0 | ~470 words)",
        levelGoal: "Lập luận học thuật chuyên sâu về chuyển đổi số trong giáo dục và phản xạ sắc bén 3 câu hỏi phụ.",
        vocabulary: [
          { phrase: "transform pedagogical landscapes", meaningVi: "chuyển đổi diện mạo phương pháp sư phạm", type: "Collocation" },
          { phrase: "temporal and geographical autonomy", meaningVi: "sự tự chủ về không gian và thời gian", type: "Collocation" },
          { phrase: "democratize higher education", meaningVi: "bình đẳng hóa tiếp cận giáo dục đại học", type: "Collocation" },
          { phrase: "fosters digital self-efficacy", meaningVi: "thúc đẩy năng lực tự làm chủ kỹ thuật số", type: "Collocation" }
        ],
        transitionPhrases: [
          "In the digital era, online education has revolutionized traditional learning paradigms in several notable ways.",
          "First and foremost, it grants learners unprecedented temporal and spatial flexibility ...",
          "Secondly, distance learning presents immense economic advantages ...",
          "Furthermore, digital platforms effectively democratize access to elite global knowledge ...",
          "Beyond these aspects, my personal observation is that online education cultivates vital autonomous habits ...",
          "Turning to the follow-up inquiries:"
        ],
        sentenceFrames: [
          {
            stage: "1. Advanced Opening (~25s)",
            templates: [
              "In the digital era, online education has fundamentally reshaped the pedagogical landscape, offering modern students distinct advantages over conventional formats."
            ]
          },
          {
            stage: "2. Sophisticated Development (~2 mins 20s)",
            templates: [
              "First and foremost, e-learning affords learners unprecedented temporal and geographical autonomy. Students can replay complex lecture modules at their own pace.",
              "Secondly, it significantly curtails financial overheads by eliminating daily commuting and expensive campus lodging.",
              "Furthermore, distance learning democratizes access to elite world-class curricula from institutions like Harvard or MIT.",
              "My own perspective is that mastering virtual education builds digital resilience and prepares students for modern remote workplaces."
            ]
          },
          {
            stage: "3. Nuanced Follow-up Analysis (~1 min 15s)",
            templates: [
              "To address Question 1: Classrooms will endure because interpersonal mentorship and laboratory teamwork are irreplaceable.",
              "To address Question 2: The critical challenge is overcoming digital fragmentation and cognitive distractions.",
              "To address Question 3: Instructors must implement gamified assessments and active break-out collaboration."
            ]
          }
        ],
        responseFormula: [
          "0:00 - 0:25: High-level introduction -> 0:25 - 2:30: Elaborate 4 core pillars -> 2:30 - 3:55: Synthesize 3 follow-up responses."
        ],
        pronunciationGuide: {
          phonetics: "/ˈɒnˌlaɪn ˌɛʤʊˈkeɪʃən hæz ˌrɛvəˈluːʃənaɪzd ðə weɪ wiː lɜːn/",
          intonation: "Use contrasting pitch accents between traditional and online modalities.",
          stressAndLinking: "Connect: 'pedagogical_landscapes', 'interpersonal_mentorship'."
        }
      },
      modelAnswerB1: `Today, I would like to talk about the great benefits that online learning brings to modern students.

First, online learning provides great flexibility of time and location. Students can attend classes from the comfort of their homes, a quiet library, or even while traveling. They can watch recorded video lectures anytime, allowing them to review difficult lessons at their own speed and easily balance studying with part-time jobs.

Second, studying online helps students save a significant amount of money. By learning from home, students do not need to spend money on daily bus fares, gasoline, or expensive rental apartments near university campuses. In addition, digital e-books and online resources are much cheaper than printed textbooks.

Third, online platforms give learners access to high-quality global courses. Students in any country can enroll in prestigious international courses on platforms like Coursera or edX, learning from top professors and gaining valuable international certificates without moving abroad.

In addition to these points, my own idea is that online learning helps students develop strong computer skills and self-discipline. Navigating online software and managing one's own study schedule are essential skills for future career success.

Now, let me answer the three follow-up questions:

Regarding question 1, I do not think traditional classrooms will ever be completely replaced. Physical classrooms are still vital for direct student-teacher interactions, group bonding, and practical science experiments.

Regarding question 2, the greatest challenge students face is distraction and lack of self-discipline. Without a teacher watching in person, students can easily get distracted by social media, video games, or smartphone notifications.

Finally, for question 3, teachers can make online classes more engaging by using interactive quiz games like Kahoot, dividing students into small breakout rooms for discussion, and using interesting multimedia videos.`,
      modelAnswerB2: `In our digital era, online learning has fundamentally transformed the educational landscape, offering students profound benefits across several dimensions.

First and foremost, e-learning affords students unprecedented spatial and temporal flexibility. Rather than being bound to rigid university timetables, learners can access recorded lectures, digital modules, and discussion forums twenty-four-seven from any location. This asynchronous flexibility allows students to learn at their optimal pace, review intricate concepts repeatedly, and harmonize their academic pursuits with professional employment.

Secondly, distance learning represents an exceptionally cost-effective alternative. It eliminates substantial ancillary expenses associated with higher education, including daily transportation costs, campus parking fees, and exorbitant residential rents in major cities. Moreover, digital coursework reduces the need for expensive physical textbooks by utilizing open-source digital repositories.

Furthermore, online education effectively democratizes access to elite global knowledge. Through platforms such as Coursera, edX, and FutureLearn, students anywhere can enroll in specialized programs crafted by world-renowned institutions like Harvard or Oxford. This bridges educational disparities and equips learners with cutting-edge global competencies.

Beyond these prompt points, in my personal view, online education fosters essential self-regulation and digital literacy. Managing independent deadlines and collaborating via digital workspaces prepares students directly for modern remote work environments.

Turning to the three follow-up inquiries:

Regarding the first question on classroom obsolescence: I firmly believe physical classrooms will never be entirely replaced. While e-learning serves as a powerful supplement, brick-and-mortar schools provide indispensable human mentorship, spontaneous debates, and hands-on laboratory experiences that virtual spaces cannot fully replicate.

Regarding the second question on primary challenges: The paramount obstacle is overcoming digital fragmentation and maintaining sustained attention. Surrounded by instant messaging, gaming apps, and algorithmic feeds, students without robust self-discipline frequently succumb to procrastination and cognitive fatigue.

Finally, regarding pedagogical engagement: Educators can invigorate virtual classes by integrating gamified polling tools like Kahoot, orchestrating dynamic breakout room problem-solving, and adopting flipped-classroom discussions where students actively present their insights rather than passively listening.`,
      modelAnswer: `In our digital era, online learning has fundamentally transformed the educational landscape, offering students profound benefits across several dimensions.

First and foremost, e-learning affords students unprecedented spatial and temporal flexibility. Rather than being bound to rigid university timetables, learners can access recorded lectures, digital modules, and discussion forums twenty-four-seven from any location. This asynchronous flexibility allows students to learn at their optimal pace, review intricate concepts repeatedly, and harmonize their academic pursuits with professional employment.

Secondly, distance learning represents an exceptionally cost-effective alternative. It eliminates substantial ancillary expenses associated with higher education, including daily transportation costs, campus parking fees, and exorbitant residential rents in major cities. Moreover, digital coursework reduces the need for expensive physical textbooks by utilizing open-source digital repositories.

Furthermore, online education effectively democratizes access to elite global knowledge. Through platforms such as Coursera, edX, and FutureLearn, students anywhere can enroll in specialized programs crafted by world-renowned institutions like Harvard or Oxford. This bridges educational disparities and equips learners with cutting-edge global competencies.

Beyond these prompt points, in my personal view, online education fosters essential self-regulation and digital literacy. Managing independent deadlines and collaborating via digital workspaces prepares students directly for modern remote work environments.

Turning to the three follow-up inquiries:

Regarding the first question on classroom obsolescence: I firmly believe physical classrooms will never be entirely replaced. While e-learning serves as a powerful supplement, brick-and-mortar schools provide indispensable human mentorship, spontaneous debates, and hands-on laboratory experiences that virtual spaces cannot fully replicate.

Regarding the second question on primary challenges: The paramount obstacle is overcoming digital fragmentation and maintaining sustained attention. Surrounded by instant messaging, gaming apps, and algorithmic feeds, students without robust self-discipline frequently succumb to procrastination and cognitive fatigue.

Finally, regarding pedagogical engagement: Educators can invigorate virtual classes by integrating gamified polling tools like Kahoot, orchestrating dynamic breakout room problem-solving, and adopting flipped-classroom discussions where students actively present their insights rather than passively listening.`,
      modelAnswerPhonetics: "/ˈɒnˌlaɪn ˌɛʤʊˈkeɪʃən hæz ˌrɛvəˈluːʃənaɪzd ðə weɪ wiː lɜːn/"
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
            "Fewer single-occupancy private cars and motorbikes on roads",
            "Smoother traffic flow during rush hours and peak commutes",
            "Reduces road gridlock and transit delays in urban centers"
          ],
          explanationVi: "Giảm ùn tắc giao thông: Ít xe cá nhân, đường phố thông thoáng hơn trong giờ cao điểm."
        },
        {
          id: "node-3-2",
          title: "Lower air pollution",
          position: "left",
          subPoints: [
            "Drastically cuts greenhouse gas emissions and harmful exhaust fumes",
            "Improves urban air quality and respiratory health for citizens",
            "Transitioning to electric buses and clean metro systems"
          ],
          explanationVi: "Giảm ô nhiễm không khí: Cắt giảm khí thải CO2, bảo vệ lá phổi và môi trường đô thị."
        },
        {
          id: "node-3-3",
          title: "Save money on fuel and parking",
          position: "bottom",
          subPoints: [
            "Affordable subsidized monthly passes for students and workers",
            "Eliminates parking fee hassles and rising vehicle maintenance",
            "Protected from fluctuating international gasoline prices"
          ],
          explanationVi: "Tiết kiệm chi phí: Vé tháng giá rẻ, không tốn tiền xăng và phí gửi xe đắt đỏ."
        },
        {
          id: "node-3-4",
          title: "[Your own ideas]",
          position: "right",
          isOwnIdea: true,
          subPoints: [
            "Encourages active daily walking, improving cardiovascular fitness",
            "Significantly reduces severe traffic accidents on highways",
            "Fosters a modern, orderly, and civilized urban lifestyle"
          ],
          explanationVi: "Ý tưởng riêng: Khuyến khích đi bộ tăng cường thể lực, giảm tai nạn giao thông."
        }
      ],
      followUpQuestions: [
        {
          id: "fu-3-1",
          questionNumber: 1,
          question: "What can the government do to encourage more citizens to use public transport?",
          guideTips: "Suggest expanding metro lines, introducing clean electric buses, maintaining strict schedules, and subsidizing tickets.",
          sampleAnswerB1: "The government can encourage public transport by upgrading buses with air conditioning, building modern metro lines, and ensuring buses arrive on time. Also, offering discounted ticket prices for students and elderly people will attract more riders.",
          sampleAnswerB2: "Municipal authorities should expand high-speed rapid transit networks, integrate smart digital payment cards, and maintain punctual schedules. Upgrading to eco-friendly electric bus fleets and offering subsidized passes will make mass transit far more attractive than private vehicles."
        },
        {
          id: "fu-3-2",
          questionNumber: 2,
          question: "Why do many people in Vietnam still prefer using private motorbikes?",
          guideTips: "Explain high maneuverability in narrow alleyways, door-to-door convenience, flexibility, and habit.",
          sampleAnswerB1: "Many Vietnamese people prefer motorbikes because they are very flexible and convenient. Motorbikes can easily travel through narrow streets and alleys right to the front door, whereas bus stops may be far away.",
          sampleAnswerB2: "The widespread reliance on motorbikes in Vietnam stems from unique urban architecture characterized by intricate narrow alleys inaccessible to large buses. Motorbikes offer unparalleled door-to-door convenience, affordability, and freedom from fixed transit timetables."
        },
        {
          id: "fu-3-3",
          questionNumber: 3,
          question: "How will transportation in smart cities change in the next 20 years?",
          guideTips: "Predict autonomous self-driving electric shuttles, elevated monorails, AI traffic optimization, and green hydrogen power.",
          sampleAnswerB1: "In the next 20 years, city transport will become much greener and smarter. We will see many self-driving electric buses, elevated monorails, and smart traffic lights controlled by artificial intelligence to prevent jams.",
          sampleAnswerB2: "Over the next two decades, urban transit will undergo massive decarbonization and automation. Smart cities will feature autonomous electric pods, extensive underground subway grids, and AI-driven dynamic routing that minimizes commuter wait times and eliminates tailpipe emissions entirely."
        }
      ],
      keywords: [
        "alleviate chronic traffic congestion (giảm bớt tắc nghẽn giao thông kinh niên)",
        "curb carbon emissions (cắt giảm lượng phát thải carbon)",
        "cost-effective mass transit (giao thông công cộng tiết kiệm chi phí)",
        "urban livability & sustainable development (độ đáng sống đô thị và phát triển bền vững)",
        "unparalleled door-to-door convenience (sự tiện lợi đưa đón tận cửa vô song)"
      ],
      tips: [
        "1. Topic Intro (20s): Acknowledge public transit as the backbone of sustainable urban growth.",
        "2. Develop 4 Points (2.5 mins): Cover Congestion -> Air Quality -> Economic Savings -> Own Idea (Physical walking & safety).",
        "3. Address 3 Follow-up Questions (1.5 mins): Government measures -> Motorbike habits in Vietnam -> Future smart transit."
      ],
      pronunciationGuide: {
        english: {
          phonetic: "/ˈpʌblɪk ˌtrænspɔːˈteɪʃən ɪz ˈvaɪtl fɔː ˈmɒdən ˈsɪtiz/",
          intonation: "Engaging rises on listing benefits; clear falls on recommendations.",
          stressAndLinking: "Link 'traffic_congestion', 'cost_effective', 'door_to_door'."
        },
        vietnamese: {
          huongDanPhatAm: "Từ 'alleviate' /əˈliː.vi.eɪt/, 'congestion' /kənˈdʒes.tʃən/, 'subsidize' /ˈsʌb.sɪ.daɪz/.",
          nguDieuVaNhanGiong: "Phát âm rõ ràng các âm cuối /s/, /z/, /t/.",
          meoTraLoi: "Liên hệ thực tế tuyến Metro Bến Thành - Suối Tiên (TP.HCM) hoặc Cát Linh - Hà Đông (Hà Nội)."
        }
      },
      languageInputB1: {
        targetBand: "B1",
        levelName: "Target Band B1 (Intermediate 4.0 - 5.5)",
        levelGoal: "Cung cấp từ vựng giao thông thực tế, cấu trúc câu rõ ràng.",
        vocabulary: [
          { phrase: "take public buses and metro trains", meaningVi: "đi xe buýt công cộng và tàu điện ngầm", type: "Chủ đề chính" },
          { phrase: "reduce traffic jams during rush hour", meaningVi: "giảm tắc đường giờ cao điểm", type: "Lợi ích 1" },
          { phrase: "protect the environment from smoke", meaningVi: "bảo vệ môi trường khỏi khói bụi", type: "Lợi ích 2" },
          { phrase: "save money on fuel and parking fees", meaningVi: "tiết kiệm tiền xăng và tiền gửi xe", type: "Lợi ích 3" }
        ],
        transitionPhrases: [
          "Today, I would like to talk about why public transportation is beneficial for society.",
          "First, public transport helps reduce heavy traffic congestion ...",
          "Second, it helps lower air pollution and keeps our air cleaner ...",
          "Third, using buses and trains saves a lot of money for citizens ...",
          "In addition, my own idea is that it promotes daily walking and reduces road accidents.",
          "Now, let me answer the three follow-up questions."
        ],
        sentenceFrames: [
          {
            stage: "1. Topic Introduction (~20s)",
            templates: [
              "Today, I want to discuss why encouraging public transport is very important for our cities."
            ]
          },
          {
            stage: "2. Developing Ideas (~2 mins 20s)",
            templates: [
              "First, one bus can carry 50 people, replacing 50 motorbikes and reducing traffic jams.",
              "Second, fewer vehicles mean less harmful exhaust smoke in the air.",
              "Third, bus tickets are very cheap compared to buying gasoline and paying parking fees.",
              "Also, walking to bus stations helps people stay active and healthy."
            ]
          },
          {
            stage: "3. Follow-up Questions (~1 min 20s)",
            templates: [
              "For question 1, the government should build cleaner buses and modern metro lines.",
              "For question 2, Vietnamese people love motorbikes because they can drive easily into small alleys.",
              "For question 3, future cities will have self-driving electric buses and clean trains."
            ]
          }
        ],
        responseFormula: [
          "0:00 - 0:20: Intro -> 0:20 - 2:25: 4 Ideas -> 2:25 - 3:55: 3 Follow-up questions."
        ],
        pronunciationGuide: {
          phonetics: "/ˈpʌblɪk ˈtrænspɔːt ɪz ˈɡʊd fɔːr ˈɛvrɪwʌn/",
          intonation: "Lên giọng ở từ nối và dứt khoát ở câu kết luận.",
          stressAndLinking: "Luyện phát âm: 'rush_hour', 'metro_lines'."
        }
      },
      languageInputB2: {
        targetBand: "B2",
        levelName: "Target Band B2 (Upper-Intermediate 6.0 - 8.0)",
        levelGoal: "Phân tích kinh tế đô thị và quy hoạch bền vững với từ vựng cao cấp.",
        vocabulary: [
          { phrase: "alleviate chronic traffic bottlenecks", meaningVi: "giải tỏa các điểm nghẽn giao thông kinh niên", type: "Collocation" },
          { phrase: "drastically curtail greenhouse emissions", meaningVi: "cắt giảm mạnh mẽ khí thải nhà kính", type: "Collocation" },
          { phrase: "economical mass transit infrastructure", meaningVi: "hạ tầng giao thông công cộng tiết kiệm kinh tế", type: "Collocation" }
        ],
        transitionPhrases: [
          "Public transit infrastructure is widely acknowledged as the cornerstone of sustainable urban civilization.",
          "First and foremost, mass transit drastically mitigates chronic road gridlock ...",
          "Secondly, it plays a pivotal role in environmental preservation ...",
          "Furthermore, it offers significant financial relief to commuters ...",
          "Beyond these prompt arguments, in my view, public transit enhances public health through incidental walking ...",
          "Turning now to the three follow-up questions:"
        ],
        sentenceFrames: [
          {
            stage: "1. Advanced Topic Introduction (~25s)",
            templates: [
              "Developing robust public transportation infrastructure is universally acknowledged as the cornerstone of sustainable, modern urban planning."
            ]
          },
          {
            stage: "2. Deep Development (~2 mins 20s)",
            templates: [
              "First and foremost, mass transit mitigates severe gridlock by consolidating hundreds of solo commuters into high-capacity buses and metro trains.",
              "Secondly, transitioning away from private combustion vehicles drastically curtails carbon emissions and toxic particulate matter.",
              "Furthermore, commuters enjoy substantial economic relief from soaring fuel prices, toll charges, and vehicle upkeep.",
              "My own perspective is that relying on public transit encourages incidental physical walking, boosting cardiovascular health and reducing fatal collisions."
            ]
          },
          {
            stage: "3. Comprehensive Follow-up (~1 min 15s)",
            templates: [
              "Addressing Question 1: Governments must prioritize high-frequency metro lines and multimodal ticketing.",
              "Addressing Question 2: The prevalence of motorbikes is rooted in intricate alley networks and door-to-door convenience.",
              "Addressing Question 3: Future smart cities will feature autonomous electric shuttles and AI-coordinated transit networks."
            ]
          }
        ],
        responseFormula: [
          "0:00 - 0:25: High-level overview -> 0:25 - 2:30: 4 Analytical pillars -> 2:30 - 3:55: 3 Follow-up insights."
        ],
        pronunciationGuide: {
          phonetics: "/ˈpʌblɪk ˌtrænspɔːˈteɪʃən ˈfəʊstəz ˌsʌsˈteɪnəbl ˈɡrəʊθ/",
          intonation: "Expressive modulation with emphasis on structural urban solutions.",
          stressAndLinking: "Connect: 'sustainable_growth', 'chronic_gridlock'."
        }
      },
      modelAnswerB1: `Today, I would like to talk about why encouraging citizens to use public transportation brings major benefits to society.

First, public transportation helps reduce traffic congestion significantly. In big cities, rush hours are often filled with thousands of private cars and motorbikes causing severe jams. If more people take buses and metro trains, fewer vehicles will crowd the roads, making daily travel faster and smoother for everyone.

Second, using public transit helps lower air pollution. Private motorbikes and cars emit large amounts of dangerous smoke and carbon dioxide into the atmosphere. By traveling together in modern buses and electric trains, we can drastically reduce air pollution, improve public health, and protect our environment.

Third, public transportation is very economical. Buying gasoline, paying for daily parking, and maintaining private vehicles can be very expensive. In contrast, subsidized bus and train tickets are very affordable, especially for students and workers on a budget.

In addition, my own idea is that using public transport promotes daily physical exercise. Walking to and from bus stops helps commuters stay active and healthy, while also reducing traffic accidents on crowded streets.

Now, let me answer the three follow-up questions:

Regarding question 1 on government actions: The government should invest in modernizing bus fleets with air conditioning, building fast metro lines, and ensuring that buses run strictly on schedule. Offering cheap monthly passes will also encourage more riders.

Regarding question 2 on why Vietnamese people prefer motorbikes: Motorbikes are extremely convenient because they can easily navigate narrow alleys right to the front door, whereas bus stops may be far away.

Finally, for question 3 on future transportation: Over the next 20 years, transportation in smart cities will feature self-driving electric buses, high-speed underground trains, and smart AI traffic lights that prevent traffic jams entirely.`,
      modelAnswerB2: `Developing robust public transportation infrastructure is universally acknowledged as the cornerstone of sustainable urban civilization, yielding profound societal, ecological, and economic dividends.

First and foremost, mass transit drastically alleviates chronic traffic congestion. During peak morning and evening commutes, private vehicles overwhelm urban arteries. High-capacity transit systems—such as metro subways and rapid bus transit—consolidate hundreds of solo motorists into unified conveyances, thereby restoring fluidity to urban streets and saving millions of productive hours.

Secondly, widespread transit adoption plays a pivotal role in environmental decarbonization. Internal combustion vehicles are prime contributors to hazardous particulate matter and greenhouse gas emissions. Transitioning commuters to electric buses and light rails drastically cuts emissions, purifies city air, and curtails respiratory ailments among urban populations.

Furthermore, public transit offers immense financial relief to citizens. Commuters avoid fluctuating international fuel prices, escalating parking fees, insurance premiums, and vehicle depreciation. Subsidized monthly transit passes provide an equitable, cost-effective commuting option for diverse socio-economic demographics.

Beyond these prompt arguments, in my personal view, public transit enhances urban safety and public wellness. Utilizing public transit inherently incorporates incidental walking between stations, elevating daily physical activity. Moreover, mass transit systems boast vastly lower accident and fatality rates compared to private motorbikes.

Turning now to the three follow-up questions:

Regarding government initiatives: Municipal authorities must prioritize expanding high-frequency rail networks, implementing unified contactless payment cards across all transit modes, and guaranteeing punctuality to cultivate commuter trust.

Regarding motorbike preference in Vietnam: The deep-seated affection for motorbikes is dictated by urban topography. Thousands of narrow residential alleys cannot accommodate buses, making agile motorbikes the undisputed champion of affordable, door-to-door mobility.

Finally, regarding the future of urban transit: In the next twenty years, smart cities will be defined by fully automated, zero-emission electric pods, elevated maglev lines, and artificial intelligence networks that dynamically synchronize passenger demand with real-time fleet deployment.`,
      modelAnswer: `Developing robust public transportation infrastructure is universally acknowledged as the cornerstone of sustainable urban civilization, yielding profound societal, ecological, and economic dividends.

First and foremost, mass transit drastically alleviates chronic traffic congestion. During peak morning and evening commutes, private vehicles overwhelm urban arteries. High-capacity transit systems—such as metro subways and rapid bus transit—consolidate hundreds of solo motorists into unified conveyances, thereby restoring fluidity to urban streets and saving millions of productive hours.

Secondly, widespread transit adoption plays a pivotal role in environmental decarbonization. Internal combustion vehicles are prime contributors to hazardous particulate matter and greenhouse gas emissions. Transitioning commuters to electric buses and light rails drastically cuts emissions, purifies city air, and curtails respiratory ailments among urban populations.

Furthermore, public transit offers immense financial relief to citizens. Commuters avoid fluctuating international fuel prices, escalating parking fees, insurance premiums, and vehicle depreciation. Subsidized monthly transit passes provide an equitable, cost-effective commuting option for diverse socio-economic demographics.

Beyond these prompt arguments, in my personal view, public transit enhances urban safety and public wellness. Utilizing public transit inherently incorporates incidental walking between stations, elevating daily physical activity. Moreover, mass transit systems boast vastly lower accident and fatality rates compared to private motorbikes.

Turning now to the three follow-up questions:

Regarding government initiatives: Municipal authorities must prioritize expanding high-frequency rail networks, implementing unified contactless payment cards across all transit modes, and guaranteeing punctuality to cultivate commuter trust.

Regarding motorbike preference in Vietnam: The deep-seated affection for motorbikes is dictated by urban topography. Thousands of narrow residential alleys cannot accommodate buses, making agile motorbikes the undisputed champion of affordable, door-to-door mobility.

Finally, regarding the future of urban transit: In the next twenty years, smart cities will be defined by fully automated, zero-emission electric pods, elevated maglev lines, and artificial intelligence networks that dynamically synchronize passenger demand with real-time fleet deployment.`,
      modelAnswerPhonetics: "/ˈpʌblɪk ˌtrænspɔːˈteɪʃən ˈfəʊstəz ˌsʌsˈteɪnəbl ˈɡrəʊθ/"
    }
  }
];
