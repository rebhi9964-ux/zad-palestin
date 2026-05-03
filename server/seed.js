require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');
const Meal = require('./models/Meal');

const menuData = [
    {
        originalId: 1,
        name: "المسخن الفلسطيني",
        description: "خبز طابون طري مغطى بقطع الدجاج المشوي، بصل مكرمل بزيت الزيتون البلدي والسماق الفلسطيني، يُقدم مع اللبن والسلطة",
        price: 280,
        category: "heritage",
        tags: ["chicken", "popular"],
        image: "1.jpg",
        badge: "الأكثر طلباً",
        weights: [
            { label: " نص فرخه", price: 280 },
            { label: "فرخه", price: 510 },
        ]
    },
    {
        originalId: 2,
        name: "مقلوبة بالدجاج",
        description: "أرز أصفر متبل بالبهارات العربية، طبقات من الخضروات المقلية والدجاج المشوي، مقلوبة بإتقان فلسطيني",
        price: 335,
        category: "heritage",
        tags: ["chicken"],
        image: "magloba.png",
        weights: [
            { label: " نص فرخه", price: 335 },
            { label: "فرخه", price: 510 },
        ]
    },
    {
        originalId: 3,
        name: "مقلوبة باللحم الضاني",
        description: "أرز أصفر متبل بالبهارات، طبقات من الباذنجان المقلي واللحم الضاني الطري، نكهة تراثية أصيلة",
        price: 360,
        category: "heritage",
        tags: ["meat"],
        image: "magloba.png",
        weights: [
            { label: "ربع كيلو", price: 360 },
            { label: " نص كيلو", price: 510 },
            { label: "كيلو", price: 730 }
        ]
    },
    {
        originalId: 4,
        name: "المنسف الفلسطيني باللحم الضاني",
        description: "خبز الصاج المغمس بالجميد الكركي الأصيل، أرز أصفر بالبهارات، لحم ضاني طري مطهو ببطء، يُزين بالمكسرات والبقدونس",
        price: 430,
        category: "heritage",
        tags: ["meat", "popular"],
        image: "mansaf.jpg",
        badge: "تراثي",
        weights: [
            { label: "ربع كيلو", price: 430 },
            { label: " نص كيلو", price: 670 },
            { label: "كيلو", price: 920 }
        ]
    },
    {
        originalId: 5,
        name: "رز مسلفن",
        description: "أرز أصفر مطبوخ مع صدور الدجاج الطرية، مغلف بورق الألمنيوم ويُطهى ببطء ليحتفظ بنضارته ونكهته",
        price: 430,
        category: "heritage",
        tags: ["chicken"],
        image: "rzmsalfan1.jpg",
        weights: [
            { label: "نص فرخه", price: 430 },
            { label: " فرخه ", price: 670 },
        ]
    },
    {
        originalId: 6,
        name: "القدرة الفلسطينية",
        description: "أرز أصفر مع حبيبات الحمص المغسول، قطع لحم ضاني أو دجاج حسب الطلب، مكسرات محمصة (لوز وصنوبر) وزبيب",
        price: 335,
        category: "rice",
        tags: ["chicken", "meat"],
        image: "gadra1.jpg",
        weights: [
            { label: "ربع كيلو", price: 335 },
            { label: "نص كيلو ", price: 510 },
            { label: "كيلو", price: 830 }
        ]
    },
    {
        originalId: 7,
        name: "البرياني بالدجاج",
        description: "أرز ملون بالزعفران والبهارات الهندية، دجاج مشوي متبل بالزبادي والتوابل، مكسرات محمصة وشرائح البصل المقلي",
        price: 300,
        category: "rice",
        tags: ["chicken"],
        image: "beryanchanen.png",
        weights: [
            { label: "نص فرخة ", price: 300 },
            { label: "فرخة ", price: 420 },
        ]
    },
    {
        originalId: 8,
        name: "الأوزي",
        description: "أرز أبيض منفوش مع البازيلاء والذرة الحلوة، لحمة مفرومة متبلة، مكسرات محمصة، يُقدم مع الخضروات المشوية",
        price: 335,
        category: "rice",
        tags: ["meat"],
        image: "awzzy.jpg",
        weights: [
            { label: "ربع كيلو", price: 335 },
            { label: "نص كيلو ", price: 510 },
            { label: "كيلو", price: 830 }
        ]
    },
    {
        originalId: 9,
        name: "دجاج مشوي بالبصل والسماق",
        description: "دجاج بالكيس الحراري محشي ببصل متبل بالسماق الفلسطيني وزيت الزيتون، يُطهى ببطء حتى ينضج ويحتفظ بعصارته",
        price: 280,
        category: "rice",
        tags: ["chicken", "popular"],
        image: "chakenmashway.jpg",
        badge: "مميز",
        weights: [
            { label: "نص فرخة ", price: 280 },
            { label: "فرخة ", price: 410 },
        ]
    },
    {
        originalId: 10,
        name: "دجاج محشي رز",
        description: "دجاج بالكيس الحراري محشي بأرز متبل بالبهارات والمكسرات والزبيب، نكهة غنية ومميزة",
        price: 430,
        category: "rice",
        tags: ["chicken"],
        image: "chakenmasha.jpg",
        weights: [
            { label: " فرخة ", price: 430 }
        ]
    },
    {
        originalId: 11,
        name: "تورتيلا زاد الخاصة",
        description: "خبز التورتيلا الطري مع بطاطا مقلية مقرمشة، جبنة موزاريلا ذائبة، صدور دجاج مشوية، وصوص الرانش الخاص",
        price: 300,
        category: "grill",
        tags: ["chicken", "popular"],
        image: "tortala.png",
        badge: "الأكثر طلباً",
        weights: [
            { label: "ربع كيلو", price: 300 },
            { label: "نص كيلو ", price: 400 }
        ]
    },
    {
        originalId: 12,
        name: "شيش طاوك ",
        description: "صدور دجاج طازجة متبلة بخلطة زاد الخاصة من البهارات والزعتر والليمون، مشوية على الفحم الحي",
        price: 270,
        category: "grill",
        tags: ["chicken"],
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600&q=80",
        weights: [
            { label: "ربع كيلو", price: 270 },
            { label: "نص كيلو ", price: 340 },
            { label: " كيلو ", price: 540 }
        ]
    },
    {
        originalId: 13,
        name: "تشكيلة مشاوي خاصة",
        description: "طبق مشكل يضم: دبوس فراخ، شيش طاووق، أجنحة دجاج، قطع لحمة ضاني، كباب عالفحم، يُقدم مع الخبز والطحينة",
        price: 850,
        category: "grill",
        tags: ["chicken", "meat", "popular"],
        image: "masshaaaway.png",
        badge: "للأشخاص 2-3",
        weights: [
            { label: "ربع كيلو من كل صنف 5 اصناف ", price: 850 }
        ]
    },
    {
        originalId: 14,
        name: "عرايس فلسطينية (حواوشي)",
        description: "خبز شراك طري محشي بلحمة مفرومة متبلة بالبهارات والبصل والبقدونس، مشوي على الفحم",
        price: 270,
        category: "grill",
        tags: ["meat"],
        image: "arayesss.png",
        weights: [
            { label: "ربع كيلو ", price: 270},
            { label: "نص كيلو ", price: 465},
        ]
    },
    {
        originalId: 15,
        name: "وراك دجاج محشي أرز",
        description: "أوراك دجاج مخلية محشية بأرز متبل ومكسرات، مغلفة بورق الألمنيوم ومشوية بإتقان",
        price: 210,
        category: "grill",
        tags: ["chicken"],
        image: "wrakkkamashra.png",
        weights: [
            { label: "ربع كيلو ", price: 210},
            { label: "نص كيلو ", price: 310},
            { label: "كيلو", price: 510},
        ]
    },
    {
        originalId: 16,
        name: "ورق دوالي باللحم (ورق عنب)",
        description: "ورق عنب طري  بلحمة بريش الضاني متبلة وأرز، مطهو ببطء في مرق الليمون والزيتون، نكهة لا تُنسى",
        price: 290,
        category: "stuffed",
        tags: ["meat"],
        image: "dawaly.jpg",
        weights: [
            { label: "ربع كيلو ", price: 290 },
            { label: "نص كيلو", price: 580 },
            { label: "كيلو", price: 680 }
        ]
    },
    {
        originalId: 40,
        name: " (ورق عنب)",
        description: "ورق عنب طري  متبلة وأرز، مطهو ببطء في مرق الليمون والزيتون، نكهة لا تُنسى",
        price: 100,
        category: "stuffed",
        tags: ["meat"],
        image: "dawaly.jpg",
        weights: [
            { label: "ربع كيلو ", price: 100 },
            { label: "نص كيلو", price: 220 },
            { label: "كيلو", price: 440 }
        ]
    },
    {
        originalId: 39,
        name: "شيخ المحشي  (المغشي)",
        description: "يقدم مع الرز الابيض بطعم فلسطيني مميز ",
        price: 440,
        category: "stuffed",
        tags: ["meat"],
        image: "makhshy.jpg",
        weights: [
            { label: "كيلو", price: 440 }
        ]
    },
    {
        originalId: 17,
        name: "محاشي بطعم فلسطيني",
        description: "تشكيلة من الملفوف، الكوسا، الباذنجان، والفلفل الرومي المحشي بلحمة وأرز متبل، مطهو في مرق الطماطم",
        price: 300,
        category: "stuffed",
        tags: ["meat"],
        image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=600&q=80",
        weights: [
            { label: "كيلو", price: 300 }
        ]
    },
    {
        originalId: 18,
        name: "كفتة بالطحينة",
        description: "كفتة مشوية على الفحم بصوص الطحينة الغني والبصل المكرمل، يُقدم مع الخبز الطازج",
        price: 280,
        category: "stuffed",
        tags: ["meat", "popular"],
        image: "koftaa.jpg",
        badge: "مميز",
        weights: [
            { label: "ربع كيلو", price: 280 },
            { label: "نص كيلو", price: 410 },
            { label: "كيلو", price: 710 }
        ]
    },
    {
        originalId: 19,
        name: "كفتة بصلصة الطماطم",
        description: "كفتة مشوية على الفحم بصلصة الطماطم الطازجة والبصل والفلفل، نكهة غنية ومتوازنة",
        price: 280,
        category: "stuffed",
        tags: ["meat"],
        image: "koftaa.jpg",
        weights: [
            { label: "ربع كيلو", price: 280 },
            { label: "نص كيلو", price: 410 },
            { label: "كيلو", price: 710 }
        ]
    },
    {
        originalId: 20,
        name: "مسخن رول",
        description: "رولات مقرمشة محشية بدجاج مشوي وبصل مكرمل بالسماق، مقلية حتى تحصل على لون ذهبي مقرمش",
        price: 255,
        category: "stuffed",
        tags: ["chicken"],
        image: "ruuuuuak.jpg",
        weights: [
            { label: "ربع كيلو", price: 255 },
            { label: "نص كيلو", price: 350 },
            { label: "كيلو", price: 555 }
        ]
    },
    {
        originalId: 21,
        name: "مجدرة فلسطينية",
        description: "أرز بني مع العدس الأسمر، بصل مكرمل مقلي حتى يصبح ذهبياً ومقرمشاً، يُقدم مع السلطة واللبن",
        price: 170,
        category: "heritage",
        tags: ["vegetarian", "popular"],
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=80",
        badge: "نباتي",
        weights: [
            { label: "نص كيلو", price: 170 },
            { label: "كيلو", price: 250 }
        ]
    },
    {
        originalId: 22,
        name: "السماقية الغزاوية",
        description: "لحم طري مطهو مع السماق الفلسطيني وصلصة الطحينة الغنية، بهارات دافئة مميزة، طبق غزاوي أصيل",
        price: 170,
        category: "heritage",
        tags: ["meat"],
        image: "soomagayeh.jpg",
        weights: [
            { label: "طبق ", price: 170 },
        ]
    },
    {
        originalId: 23,
        name: "صينية الإفطار الفلسطيني",
        description: "بيض مسلوق، شكشوكة حارة، بطاطا مقلية مقرمشة، مسبحة فول وحمص، 4 مناقيش متنوعة+10 اقراص فلافل  (زعتر، جبنة، بيض)",
        price: 300,
        category: "heritage",
        tags: ["vegetarian"],
        image: "fastfood.png",
        badge: "للأشخاص 2",
        weights: [
            { label: "طبق ", price: 300 },
        ]
    },
    {
        originalId: 24,
        name: "بيتزا صوص الرانش والدجاج",
        description: "عجينة بيتزا طازجة، صوص الرانش الكريمي، قطع دجاج مشوي، جبنة موزاريلا ذائبة، رشة بقدونس",
        price: 210,
        category: "pizza",
        tags: ["chicken"],
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
        weights: [
            { label: "وسط", price: 210 },
        ]
    },
    {
        originalId: 25,
        name: "بيتزا الطماطم وجبنة البارميزان",
        description: "عجينة بيتزا طازجة، صلصة طماطم غنية، جبنة موزاريلا، جبنة بارميزان مبشورة، ريحان طازج",
        price: 190,
        category: "pizza",
        tags: ["vegetarian"],
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80",
        weights: [
            { label: "وسط", price: 190 },
        ]
    },
    {
        originalId: 41,
        name: "بيتزا خضار ",
        description: "عجينة بيتزا طازجة، بالخصار",
        price: 180,
        category: "pizza",
        tags: ["vegetarian"],
        image: "kadarpitza.jpg",
        weights: [
            { label: "وسط", price: 180 },
        ]
    },
    {
        originalId: 42,
        name: "بيتزا مكس اجبان ",
        description: "عجينة بيتزا طازجة،مميزة بمكس من انواع الاجبان الطازجه",
        price: 180,
        category: "pizza",
        tags: ["vegetarian"],
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80",
        weights: [
            { label: "وسط", price: 180 },
        ]
    },
    {
        originalId: 26,
        name: "معجنات باللحمة المفرومة",
        description: "عجينة هشة محشية بلحمة مفرومة متبلة بالبهارات والبصل والبقدونس، مخبوزة حتى تصبح ذهبية",
        price: 70,
        category: "pizza",
        tags: ["meat"],
        image: "manghoowshtlahmaa.jpg",
        weights: [
            { label: "وسط", price: 70 },
        ]
    },
    {
        originalId: 55,
        name: "منقوشة بالبيض ",
        description: "",
        price: 50,
        category: "falafel",
        tags: ["vegetarian", "popular"],
        image: "MANGOWASHBAED.jpg",
        badge: "الأكثر طلباً",
        weights: [
            { label: "وسط", price: 50 },
        ]
    },
    {
        originalId: 44,
        name: "منقوشة زعتر",
        description: "بالزيت الزيتون والزعتر",
        price: 50,
        category: "falafel",
        tags: ["vegetarian", "popular"],
        image: "z3ter.jpg",
        badge: "الأكثر طلباً",
        weights: [
            { label: "وسط", price: 50 },
        ]
    },
    {
        originalId: 43,
        name: "حرحوره",
        description: "بالجبنة والفلفل الحار",
        price: 50,
        category: "falafel",
        tags: ["vegetarian", "popular"],
        image: "sandoweshfalaf.jpg",
        badge: "الأكثر طلباً",
        weights: [
            { label: "وسط", price: 50 },
        ]
    },
    {
        originalId: 46,
        name: "منقوشة زاد الحارة ",
        description: "فلفل الأحمر الحار وصلصة الطماطم وزيت الزيتون",
        price: 50,
        category: "falafel",
        tags: ["vegetarian", "popular"],
        image: "zasmanghosha.jpg",
        badge: "الأكثر طلباً",
        weights: [
            { label: "وسط", price: 50 },
        ]
    },
    {
        originalId: 27,
        name: "معجنات دجاج وبصل",
        description: "عجينة هشة محشية بقطع الدجاج المشوي والبصل المكرمل، نكهة متوازنة ولذيذة",
        price: 70,
        category: "pizza",
        tags: ["chicken"],
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
        weights: [
            { label: "وسط", price: 70 }
        ]
    },
    {
        originalId: 28,
        name: "سلطة غزاوية",
        description: "خضروات طازجة متنوعة (خس، طماطم، خيار، فلفل)، مُتبلة بزيت الزيتون البلدي والليمون الطازج",
        price: 70,
        category: "salads",
        tags: ["vegetarian"],
        image: "saltala.jpg"
    },
    {
        originalId: 29,
        name: "سلطة ملفوف أحمر بالمايونيز",
        description: "ملفوف أحمر مقطع رفيع، جزر مبشور، مايونيز خفيف، خلطة متوازنة من الحموضة والكريمية",
        price: 50,
        category: "salads",
        tags: ["vegetarian"],
        image: "MALFOFAHMER.JPG"
    },
    {
        originalId: 47,
        name: "سيزر سلط",
        description: "استمتع بمذاق كلاسيكي فاخر مع سلطة السيزر الطازجة، المحضّرة من أوراق الخس الروماني المقرمشة والممزوجة بصوص السيزر الكريمي الغني، مع قطع الدجاج المشوي المتبّل بعناية",
        price: 150,
        category: "salads",
        tags: ["vegetarian"],
        image: "seeezar.jpg"
    },
    {
        originalId: 30,
        name: "تبولة فلسطينية",
        description: "بقدونس مفروم ناعم مع برغل ناعم، طماطم وبصل مفروم، زيت زيتون بلدي وليمون طازج، نكهة منعشة",
        price: 90,
        category: "salads",
        tags: ["vegetarian", "popular"],
        image: "taboolah.jpg",
        badge: "الأكثر طلباً"
    },
    {
        originalId: 33,
        name: "برجر دجاج",
        description: "ساندويتش برجر دجاج شهي مع الإضافات الطازجة: خس، طماطم، بصل، جبنة، صوص زاد الخاص",
        price: 120,
        category: "sandwich",
        tags: ["chicken"],
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80"
    },
    {
        originalId: 34,
        name: "برجر لحم بقري",
        description: "ساندويتش برجر لحم بقري مشوي مع الجبنة الذائبة والخضروات الطازجة، صوص زاد الخاص",
        price: 150,
        category: "sandwich",
        tags: ["meat", "popular"],
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&q=80",
        badge: "مميز"
    },
    {
        originalId: 35,
        name: "كوردن بلو",
        description: "صدور دجاج محشية بالجبنة والمرتديلا، مغطاة ببقسماط مقرمش ومقلية حتى تصبح ذهبية",
        price: 150,
        category: "sandwich",
        tags: ["chicken"],
        image: "koordenbluu.jpg"
    },
    {
        originalId: 36,
        name: "سنيتشيل دجاج",
        description: "شرائح دجاج متبلة ومقلية بطبقة مقرمشة ذهبية، يُقدم مع البطاطا المقلية والصلصات",
        price: 130,
        category: "sandwich",
        tags: ["chicken"],
        image: "SNETATSHA.JPG"
    },
    {
        originalId: 37,
        name: "ساندويتش على طلبك",
        description: "صمم ساندويتشك بنفسك! اختر نوع الخبز، البروتين، الخضروات، والصوصات المفضلة لديك",
        price: 25,
        category: "sandwich",
        tags: ["chicken", "meat", "vegetarian"],
        image: "https://images.unsplash.com/photo-1553909489-cd47e3b4430a?w=600&q=80",
        badge: "تفاعلي"
    }
];

async function seed() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        const existingAdmin = await Admin.findOne({ email: 'yoyo1212@gmail.com' });
        if (existingAdmin) {
            console.log('Admin user already exists.');
        } else {
            const hashedPassword = await bcrypt.hash('aaAA1232!@!#ASD', 12);
            const admin = new Admin({
                email: 'yoyo1212@gmail.com',
                password: hashedPassword
            });
            await admin.save();
            console.log('Admin user created successfully.');
            console.log('Email: yoyo1212@gmail.com');
            console.log('Password: aaAA1232!@!#ASD (hashed with bcrypt)');
        }

        const mealsCount = await Meal.countDocuments();
        if (mealsCount === 0) {
            console.log('Seeding meals...');
            await Meal.insertMany(menuData);
            console.log(`${menuData.length} meals seeded successfully.`);
        } else {
            console.log(`Meals collection already has ${mealsCount} documents. Skipping seed.`);
        }

        await mongoose.connection.close();
        console.log('Seed completed. Connection closed.');
        process.exit(0);
    } catch (error) {
        console.error('Seed error:', error);
        process.exit(1);
    }
}

seed();