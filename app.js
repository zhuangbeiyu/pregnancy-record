// ===== 数据存储 =====
const Storage = {
    get(key, defaultValue = null) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : defaultValue;
        } catch {
            return defaultValue;
        }
    },
    set(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
        localStorage.setItem('_lastModified', new Date().toISOString());
    },
    getAll() {
        const result = {};
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            try { result[key] = JSON.parse(localStorage.getItem(key)); } catch { result[key] = localStorage.getItem(key); }
        }
        return result;
    },
    getSize() {
        let total = 0;
        for (let i = 0; i < localStorage.length; i++) {
            total += localStorage.getItem(localStorage.key(i)).length;
        }
        return (total / 1024).toFixed(1) + ' KB';
    }
};

// ===== 初始化数据 =====
const DEFAULT_DATA = {
    lmpDate: '2026-03-13',
    prePregnancyWeight: 60,
    supplements: [
        { id: 1, name: '爱乐维', icon: '💊', frequency: '每日1次', checked: false },
        { id: 2, name: '铁剂', icon: '💊', frequency: '每日2次', checked: false },
        { id: 3, name: '液体钙', icon: '💊', frequency: '每日2次', checked: false },
        { id: 4, name: '燕窝', icon: '🥣', frequency: '隔日1次', checked: false },
        { id: 5, name: '乳果糖', icon: '💊', frequency: '按需', checked: false }
    ],
    supplementRecords: {},
    weightRecords: [],
    movementRecords: [],
    monitorRecords: [],
    appointments: [],
    reports: [],
    transactions: [],
    budget: 5000,
    customCategories: [
        { name: '产检医疗', icon: '🏥' },
        { name: '孕期滋补', icon: '💊' },
        { name: '母婴采购', icon: '🍼' },
        { name: '餐饮', icon: '🍜' },
        { name: '交通', icon: '🚗' },
        { name: '生活用品', icon: '🧴' },
        { name: '待产物资', icon: '🎒' },
        { name: '其他', icon: '📦' }
    ],
    items: {
        mom: {
            momItems: [
                { name: '产褥垫（大号）', checked: false, status: '待选购' },
                { name: '一次性无菌内裤', checked: false, status: '待选购' },
                { name: '产妇卫生巾（计量型、长款、日用）', checked: false, status: '待选购' },
                { name: '吸管杯（弯头，卧床喝水）', checked: false, status: '待选购' },
                { name: '纸巾、棉柔巾', checked: false, status: '待选购' },
                { name: '补充能量零食（巧克力、无糖能量棒）', checked: false, status: '待选购' }
            ],
            wardItems: [
                { name: '一次性马桶垫', checked: false, status: '待选购' },
                { name: '会阴冲洗器', checked: false, status: '待选购' },
                { name: '哺乳内衣、宽松家居服', checked: false, status: '待选购' },
                { name: '袜子、防滑包跟拖鞋', checked: false, status: '待选购' },
                { name: '毛巾、洗漱套装（牙刷牙膏、护肤品）', checked: false, status: '待选购' },
                { name: '冷敷贴/会阴冰袋', checked: false, status: '待选购' },
                { name: '收腹带（顺产/剖腹产区分备注）', checked: false, status: '待选购' },
                { name: '乳头膏', checked: false, status: '待选购' }
            ],
            docItems: [
                { name: '身份证、医保卡', checked: false, status: '待选购' },
                { name: '产检全套B超单、化验单', checked: false, status: '待选购' },
                { name: '准生证/生育相关资料', checked: false, status: '待选购' },
                { name: '银行卡、现金', checked: false, status: '待选购' }
            ],
            miscItems: [
                { name: '充电器、充电宝', checked: false, status: '待选购' },
                { name: '垃圾袋', checked: false, status: '待选购' },
                { name: '衣架', checked: false, status: '待选购' },
                { name: '保温杯', checked: false, status: '待选购' },
                { name: '眼罩、耳塞（病房休息）', checked: false, status: '待选购' }
            ]
        },
        baby: {
            babyEssential: [
                { name: 'NB码新生儿纸尿裤', checked: false, status: '待选购', stock: 0 },
                { name: '新生儿包单/襁褓巾', checked: false, status: '待选购' },
                { name: '纯棉连体衣（52码）', checked: false, status: '待选购' },
                { name: '婴儿胎帽、小袜子', checked: false, status: '待选购' },
                { name: '棉柔巾、云柔巾', checked: false, status: '待选购', stock: 0 },
                { name: '纱布小方巾（擦嘴、清洁）', checked: false, status: '待选购' }
            ],
            babyFeeding: [
                { name: '新生儿奶瓶（160ml）', checked: false, status: '待选购' },
                { name: '备用奶嘴', checked: false, status: '待选购' },
                { name: '奶瓶刷、奶瓶清洗剂', checked: false, status: '待选购' },
                { name: '奶瓶消毒器/消毒锅', checked: false, status: '待选购' },
                { name: '恒温热水壶', checked: false, status: '待选购' },
                { name: '储奶袋、吸奶器（母乳备选）', checked: false, status: '待选购' },
                { name: '婴儿口水巾、围兜', checked: false, status: '待选购' }
            ],
            babyCare: [
                { name: '护臀膏（预防红屁屁）', checked: false, status: '待选购' },
                { name: '婴儿润肤乳', checked: false, status: '待选购' },
                { name: '婴儿沐浴露、洗发水（二合一可选）', checked: false, status: '待选购' },
                { name: '婴儿棉签、碘伏（肚脐护理）', checked: false, status: '待选购' },
                { name: '婴儿指甲剪', checked: false, status: '待选购' },
                { name: '抚触油', checked: false, status: '待选购' }
            ],
            babyClothes: [
                { name: '多尺码新生儿衣服（52/59码分体、连体衣）', checked: false, status: '待选购' },
                { name: '隔尿垫（大号、小号）', checked: false, status: '待选购' },
                { name: '婴儿床单、小被子', checked: false, status: '待选购' },
                { name: '婴儿枕头（小月龄可备注不强制）', checked: false, status: '待选购' },
                { name: '床中床（备选）', checked: false, status: '待选购' }
            ],
            babyTravel: [
                { name: '婴儿推车', checked: false, status: '待选购' },
                { name: '安全提篮/儿童安全座椅', checked: false, status: '待选购' },
                { name: '外出收纳包', checked: false, status: '待选购' },
                { name: '防晒帽、薄包被', checked: false, status: '待选购' }
            ],
            babyMedicine: [
                { name: '益生菌（备选）', checked: false, status: '待选购' },
                { name: '生理盐水喷鼻剂', checked: false, status: '待选购' },
                { name: '湿疹软膏（医生指导下使用）', checked: false, status: '待选购' }
            ]
        }
    },
    memos: []
};

// ===== 宝宝每日发育数据生成器 =====
const BABY_DEV_WEEKS = [{"focus":"受精卵形成","desc":"精子与卵子结合成受精卵，开始细胞分裂，沿输卵管向子宫移动。","size":"0.1","weight":"0.01","appearance":"微观细胞团","tcm":"《灵枢·本神》云「两精相搏谓之神」——父母之精相合，生命方始。徐之才《逐月养胎方》：一月足厥阴脉养，宜食大麦，毋食辛腥，居处宜静，勿令恐畏。","doctor":"段涛医生：刚确认怀孕先查血/尿HCG。孕早期最关键的是每日补叶酸0.4mg预防神经管缺陷，并远离烟酒、射线和不明药物。","mom":"情绪平和、饮食清淡营养，从今天起规律补充叶酸。"},{"focus":"细胞分裂","desc":"受精卵持续分裂成桑椹胚，逐渐移向子宫腔。","size":"0.2","weight":"0.02","appearance":"桑椹状细胞团","tcm":"《素问·上古天真论》曰「恬淡虚无，真气从之，精神内守，病安从来」——孕期安胎，先安神志。一月胎气初聚，宜静养。","doctor":"段涛医生：继续每日叶酸0.4mg；避免桑拿、高烧等高温环境，早孕是器官分化关键期，少接触致畸因素。","mom":"注意休息、心情愉快，远离烟酒和可疑药物。"},{"focus":"囊胚形成","desc":"细胞团发育为囊胚，准备在子宫内膜着床。","size":"0.3","weight":"0.02","appearance":"囊胚结构","tcm":"徐之才：一月始胚，居处宜静，勿令恐畏。恐则气下，最伤胎元。","doctor":"段涛医生：着床期避免剧烈运动和重体力劳动，日常散步无妨；少量着床出血多属正常，持续腹痛或大量出血要就医。","mom":"避免同房、保证睡眠，可适当散步。"},{"focus":"着床完成","desc":"囊胚完全植入子宫内膜，开始分泌HCG。","size":"0.4","weight":"0.05","appearance":"已着床胚胎","tcm":"徐之才：一月胎始胚，气血初聚，居必静处。胎元未固，最忌跌扑、惊恐。","doctor":"段涛医生：可用早孕试纸或医院查HCG确认怀孕，并预约6-8周第一次B超确认宫内孕和胎心。","mom":"验孕确认后放松心情，开始建立孕期档案。"},{"focus":"三胚层形成","desc":"胚胎形成内、中、外三胚层，所有器官将由此发育。","size":"0.6","weight":"0.1","appearance":"三层胚盘","tcm":"徐之才：二月足少阳脉养，毋食辛臊，居必静处，男子勿劳。二月始膏，脏腑渐形。","doctor":"段涛医生：神经管发育关键期，叶酸不能停；远离X射线、化学毒物，防感冒发烧。","mom":"保证优质蛋白与维生素，继续补充叶酸。"},{"focus":"神经管形成","desc":"胚胎开始形成神经管，将发育为大脑和脊髓。","size":"0.8","weight":"0.1","appearance":"神经褶出现","tcm":"徐之才：二月始膏，气血渐盛，宜养胎气。心神安宁，则胎气自固。","doctor":"段涛医生：约6-7周做B超看原始心管搏动，是胚胎存活的重要标志，数值略波动不必过度焦虑。","mom":"孕吐若起，少量多餐、苏打饼干可缓解。"},{"focus":"心脏跳动","desc":"胎儿心脏开始跳动，约每分钟150次。","size":"1.0","weight":"0.2","appearance":"心脏搏动","tcm":"徐之才：二月脏腑始成，宜调饮食、安养胎气。《内经》又言「肾主生殖」，养胎当固肾气。","doctor":"段涛医生：尽快在6-13⁺⁶周产科建卡，完善血尿常规、肝肾功能、甲功、乙肝梅毒HIV等基础检查。","mom":"可预约第一次B超，保持心情放松。"},{"focus":"面部四肢芽","desc":"面部特征与四肢芽开始形成。","size":"1.6","weight":"0.5","appearance":"四肢芽形成","tcm":"徐之才：二月气血养胎，毋妄作劳。起居有常、不妄作劳，乃得全形。","doctor":"段涛医生：早孕反应重别硬撑，防脱水；预约11-13⁺⁶周NT（颈项透明层）检查，别错过时间窗。","mom":"能吃多少算多少，防吐防脱水，预约NT。"},{"focus":"脑部分化","desc":"前脑、中脑、后脑分化，大脑半球初成。","size":"2.3","weight":"1","appearance":"脑泡形成","tcm":"徐之才：三月手心主脉养，勿惊恐、勿思虑，宜读诗书、和琴瑟以养胎。《素问》言女子「二七而天癸至，月事以时下，故有子」。","doctor":"段涛医生：NT（11-13⁺⁶周）可同时做早期唐筛；此阶段流产风险已明显下降，仍避免剧烈活动。","mom":"减少焦虑，听舒缓音乐，按时做NT。"},{"focus":"手指脚趾分化","desc":"手指脚趾开始分化，最初有蹼后渐消失。","size":"3.1","weight":"2","appearance":"蹼状指趾","tcm":"徐之才：三月胎气始定，神气渐充，宜安心神。思虑过度则伤神，神伤则胎不安。","doctor":"段涛医生：NT若提示高风险别慌，进一步做无创DNA（NIPT）或羊水穿刺评估；唐筛是筛查不是诊断。","mom":"唐筛临界风险也有很大概率是好结果，别自己吓自己。"},{"focus":"NT检查期","desc":"11-13⁺⁶周可做NT检查，筛查染色体异常风险。","size":"4.1","weight":"5","appearance":"人形初显","tcm":"徐之才：三月末胎气已定，宜食牛羊肉、稻麦以养胎元。骨节始定，宜慎风寒。","doctor":"段涛医生：NT（颈项透明层）是孕早期重要筛查，务必在11-13⁺⁶周完成；可同步抽早唐。","mom":"预约NT，检查前不需空腹，放松配合。"},{"focus":"进入稳定期","desc":"早孕反应多缓解，进入相对稳定期。","size":"5.4","weight":"14","appearance":"五官清晰","tcm":"徐之才：三月脏腑已成，宜调气血、安养胎元。胎元既固，可渐加活动。","doctor":"段涛医生：满12周进入孕中期，流产风险大降。按医嘱规律产检，预约中期唐筛（15-20周）或大排畸（20-24周）。","mom":"孕吐减轻后体重稳步回升，准备孕妇装。"},{"focus":"进入孕中期","desc":"胎儿初具人形，进入快速发育的孕中期。","size":"7.4","weight":"23","appearance":"人形完整","tcm":"徐之才：四月手少阳脉养，宜食稻粳，羹宜鱼雁，以盛血气而通耳目。","doctor":"段涛医生：可开始每日补钙（饮食+钙剂，中晚期目标1000-1200mg/日），中国孕妇普遍钙摄入不足；按时做唐筛/无创。","mom":"增加优质蛋白与钙，多晒太阳促维D合成。"},{"focus":"唐筛窗口","desc":"15-20周唐筛/无创DNA窗口临近。","size":"8.7","weight":"43","appearance":"活动有力","tcm":"徐之才：四月气血渐通，宜调情志。情志和畅，则胎气安和。","doctor":"段涛医生：中期唐筛（15-20周）抽血即可、不需空腹；≥35岁或高危建议直接无创DNA，必要时羊穿。","mom":"唐筛/无创结果正常可放宽心，但仍要重视大排畸。"},{"focus":"胎动初觉","desc":"经产妇可能开始感到轻微胎动。","size":"10.1","weight":"70","appearance":"活动明显","tcm":"徐之才：四月六腑渐成，宜调饮食。食饮有节，肠肥则胎安。","doctor":"段涛医生：部分妈妈此时感到胎动（初产妇多18-20周）。唐筛/无创出结果后，记得提前预约大排畸。","mom":"留意初次胎动，记录时间，饮食多样些。"},{"focus":"听觉骨骼","desc":"听力开始发育，骨骼进一步钙化。","size":"11.6","weight":"100","appearance":"骨骼形成","tcm":"徐之才：四月筋骨渐成，宜补钙。牙齿、骨骼始盛，需资以气味。","doctor":"段涛医生：记得每日补钙1000-1200mg+维D；大排畸（20-24周）热门号要提前抢，别等临近再做。","mom":"继续补钙、多晒太阳，预约大排畸。"},{"focus":"脂肪堆积","desc":"胎儿开始堆积棕色脂肪，为保温做准备。","size":"13","weight":"140","appearance":"脂肪初现","tcm":"徐之才：五月足太阴脉养，卧必晏起，沐浴浣衣，无大饥无甚饱。此月胎动渐显。","doctor":"段涛医生：初产妇多在18-20周首次感到胎动（像小鱼游/气泡）。大排畸务必提前预约，这是孕期最重要系统超声。","mom":"感到胎动后留意规律，大排畸前吃点东西让宝宝活跃。"},{"focus":"胎动感知","desc":"初产妇多在此周首次感受到胎动。","size":"14.2","weight":"190","appearance":"活动频繁","tcm":"徐之才：五月气血渐旺，宜食甘。味甘补脾，胎得所养。","doctor":"段涛医生：感到胎动后可开始留意宝宝活动规律。饮食多样，宝宝味觉会经羊水「预习」各种味道。","mom":"与宝宝互动、轻柔抚摸肚子，记录胎动。"},{"focus":"感官发育","desc":"味觉、触觉等感官快速发育。","size":"15.3","weight":"240","appearance":"感官灵敏","tcm":"徐之才：五月卧必晏起，沐浴浣衣，无使劳倦。劳则气耗，气耗则胎动。","doctor":"段涛医生：大排畸前可适当进食、散步让宝宝活跃，便于医生看全各器官。这是排查结构畸形的关键检查。","mom":"大排畸不需空腹，带零食，宝宝不配合时走动。"},{"focus":"大排畸检查","desc":"20-24周大排畸最佳，系统筛查胎儿畸形。","size":"16.4","weight":"300","appearance":"各器官可见","tcm":"徐之才：五月气血充盈，宜养胎。胎气既盛，当慎起居。","doctor":"段涛医生：20-24周中孕期系统超声（大排畸）正当时，全面查胎儿各器官。段涛强调要提前预约、别错过最佳时间窗。","mom":"检查前活动让宝宝变换体位，放松配合。"},{"focus":"眉毛皮肤","desc":"眉毛眼睑形成，皮肤开始沉积色素。","size":"26.7","weight":"360","appearance":"皮肤着色","tcm":"徐之才：六月足阳明脉养，身欲微劳，无得静处，出游于野以运血气。","doctor":"段涛医生：大排畸后若正常可放宽心。从本孕周起关注体重增速，中晚期建议每周增重约0.3-0.5kg。","mom":"多吃维C水果护皮肤，控制体重增速。"},{"focus":"味觉触觉","desc":"味蕾完善能辨味，触觉更灵敏。","size":"27.8","weight":"430","appearance":"触觉灵敏","tcm":"徐之才：六月筋骨已成，宜运动。微劳无倦，则气顺血和。","doctor":"段涛医生：段涛常说「孕期不是病」——没并发症就该动，散步、孕妇瑜伽、凯格尔运动都好，助控体重、顺产和盆底恢复。","mom":"保持饮食多样，培养宝宝良好口味。"},{"focus":"呼吸练习","desc":"胎儿开始模拟呼吸运动，肺部发育。","size":"28.9","weight":"500","appearance":"呼吸运动","tcm":"徐之才：六月皮毛渐成，宜养胎。居处和暖，无犯禁忌。","doctor":"段涛医生：可预约25-28周糖耐（OGTT）；平时少吃甜食、控体重，降低妊娠期糖尿病风险。","mom":"保持空气清新，远离二手烟，预约糖耐。"},{"focus":"OGTT糖耐量","desc":"24-28周做OGTT，筛查妊娠糖尿病。","size":"30","weight":"600","appearance":"肺发育中","tcm":"徐之才：六月肤革渐成，宜养胎。气血充盛，胎安无虞。","doctor":"段涛医生：24-28周做OGTT糖耐：空腹+服糖后1h、2h，标准约5.1/10.0/8.5mmol/L。需抽3次血、前一晚空腹，别节食伪装结果。","mom":"OGTT抽3次血，前一天正常饮食，不暴饮暴食也不过控。"},{"focus":"脑部睡眠","desc":"大脑迅速发育，建立睡眠清醒周期。","size":"34.6","weight":"660","appearance":"大脑活跃","tcm":"徐之才：七月手太阴脉养，劳身摇肢，无使定止，动作屈伸以运血气。","doctor":"段涛医生：进入孕晚期前夜。28周起要每天数胎动：早中晚各数1小时，或2小时≥10次、1小时≥3次为正常，明显变少要就医。","mom":"保持规律作息，不熬夜，为数胎动做准备。"},{"focus":"眼睛大脑","desc":"眼球可运动、对光反应，大脑褶皱增多。","size":"35.6","weight":"760","appearance":"视力发育","tcm":"徐之才：七月骨节已成，宜补钙。肾主骨，资以咸寒。","doctor":"段涛医生：关注胎位，多数宝宝此时头朝下；若臀位可咨询医生做膝胸卧位纠正。继续补钙，防妊娠高血压和抽筋。","mom":"注意胎动，左侧卧位休息，适当活动助胎位。"},{"focus":"免疫发育","desc":"免疫系统发育，经胎盘获母体抗体。","size":"36.6","weight":"875","appearance":"免疫增强","tcm":"徐之才：七月气血养胎，动作屈伸以运血气。气血和则胎自安。","doctor":"段涛医生：小排畸（28-32周）可安排，补充看胎儿发育、羊水和胎盘。密切数胎动，出现规律宫缩、见红、破水等早产迹象立即就医。","mom":"勤洗手、少去人群密集处，增强自身免疫。"},{"focus":"进入孕晚期","desc":"满28周正式进入孕晚期，开始规律数胎动。","size":"37.6","weight":"1000","appearance":"发育成熟","tcm":"徐之才：七月皮毛渐成，宜养胎。无使气极，以安胎元。","doctor":"段涛医生：满28周早产存活率明显提高。正式进入孕晚期，每天数胎动成习惯；32周后可开始胎心监护（NST）。","mom":"每天早中晚各数1小时胎动，固定时间、左侧卧位。"},{"focus":"肌肉胎位","desc":"肌肉更有力，开始调整体位。","size":"38.6","weight":"1150","appearance":"肌肉有力","tcm":"徐之才：八月手阳明脉养，和心静气，无使气极，无饮醇酒。酒性慓悍，最伤胎。","doctor":"段涛医生：孕晚期数胎动是监测宝宝安全最实用的方法；若2小时<10次要立即去医院，别犹豫。","mom":"注意胎动变化，过于频繁或减少都需关注。"},{"focus":"头朝下","desc":"多数胎儿头朝下，为分娩调整体位。","size":"39.9","weight":"1320","appearance":"头朝下","tcm":"徐之才：八月肤革已坚，宜养胎。和心静气，无使气极。","doctor":"段涛医生：胎位开始固定，臀位可在医生指导下做膝胸卧位纠正。继续补钙，贫血（Hb<110）要补铁。","mom":"做膝胸卧位操助纠正胎位，咨询医护指导。"},{"focus":"大脑瞳孔","desc":"大脑皮层褶皱增多，瞳孔对光有反应。","size":"41.1","weight":"1500","appearance":"大脑发达","tcm":"徐之才：八月和心静气，无使气极。心气和平，则胎气自固。","doctor":"段涛医生：32周起每次产检加做胎心监护（NST），做前吃点东西宝宝更配合。关注胎儿大小是否与孕周相符。","mom":"若宝宝偏大/偏小，先看饮食血糖，必要时超声复评。"},{"focus":"小排畸NST","desc":"29-32周小排畸，32周后开始胎心监护。","size":"42.4","weight":"1700","appearance":"发育完善","tcm":"徐之才：八月气血养胎，无饮醇酒，无使气极。胎气将固，慎起居。","doctor":"段涛医生：小排畸查胎儿大小、羊水、胎盘位置；32周起规律NST。腿肿明显、血压高、头痛视物模糊要警惕妊娠高血压。","mom":"胎心监护前适当进食，关注血压体重。"},{"focus":"皮下脂肪","desc":"皮下脂肪快速积累，皮肤变光滑。","size":"43.7","weight":"1900","appearance":"脂肪增多","tcm":"徐之才：九月足少阴脉养，饮醴食甘，缓带自持。少阴主肾，《素问·奇病论》云「重身九月而喑…少阴之脉贯肾系舌本，故不能言…无治也，当十月复」——孕九月声哑多属正常，不药而愈。","doctor":"段涛医生：孕九月声音沙哑不必紧张，是《内经》早有记载的生理现象。35-37周做B族链球菌（GBS）筛查，阳性者产时需用抗生素防新生儿感染。","mom":"控制甜食高脂，适当运动；GBS是常规检查，不必紧张。"},{"focus":"胎头入盆","desc":"胎头逐渐入盆，为分娩准备。","size":"45","weight":"2150","appearance":"头入盆","tcm":"徐之才：九月饮醴食甘，缓带自持，无事洗浴。肾气养胎，十月乃生。","doctor":"段涛医生：胎头入盆后尿频加重、呼吸反而轻松。继续每日数胎动，准备待产包和入院证件。","mom":"入盆后注意休息，整理待产包。"},{"focus":"指甲骨骼","desc":"指甲长到指尖，骨骼基本钙化。","size":"46.2","weight":"2380","appearance":"骨骼坚硬","tcm":"徐之才：九月肾气养胎，缓带自持。肾主封藏，宜静养以俟时。","doctor":"段涛医生：35-37周GBS筛查别漏；与医生评估胎位骨盆，沟通分娩方式（顺产/剖宫产的适应证），了解无痛分娩。","mom":"准备婴儿指甲剪，了解分娩与镇痛方式。"},{"focus":"每周产检","desc":"36周后改为每周产检，每次胎心监护。","size":"47.4","weight":"2620","appearance":"发育完善","tcm":"徐之才：九月五脏渐备，宜待产。缓带自持，以安胎气。","doctor":"段涛医生：36周起每周产检+胎心监护（NST）。关注胎动、血压和体重，出现见红、破水、规律宫缩等临产信号及时就医。","mom":"按时产检，关注胎动，备好入院物品。"},{"focus":"足月","desc":"满37周即足月，胎儿随时可能出生。","size":"48.6","weight":"2850","appearance":"接近足月","tcm":"徐之才：十月五脏俱备，六腑齐通，候时而生。《素问》云「胞络者系于肾」——养胎以固肾为本。","doctor":"段涛医生：满37周足月，宝宝随时发动。牢记临产三信号：见红、破水、规律宫缩（5-6分钟一次、每次30秒以上）；破水要平躺、垫高臀部、立刻就医。","mom":"了解三大临产征兆，保存体力，准备好入院。"},{"focus":"胎头固定","desc":"胎头固定骨盆内，准备分娩。","size":"49.8","weight":"3080","appearance":"头已固定","tcm":"徐之才：十月皮毛已成，宜待产。五脏俱备，六腑齐通，待时而出。","doctor":"段涛医生：足月后保持规律作息、适度散步。出现规律宫缩别硬扛，带好待产包入院；41周医生多建议评估后引产。","mom":"注意休息保存体力，出现规律宫缩及时入院。"},{"focus":"临产信号","desc":"关注见红、破水、规律宫缩等临产信号。","size":"50.7","weight":"3300","appearance":"随时分娩","tcm":"徐之才：十月候顺天时，五脏俱备。天时既至，瓜熟蒂落。","doctor":"段涛医生：临产三信号要记牢——见红多在24-48小时内发动；破水需立即平卧就医；规律宫缩（间隔渐短、强度渐增）才是真正产程开始。","mom":"破水后立即平躺、垫高臀部、紧急就医。"},{"focus":"发育完成","desc":"胎儿完全成熟，体重约3200-3400g，随时迎接新生命。","size":"51.2","weight":"3400","appearance":"发育完成","tcm":"徐之才：十月天道自然，五脏俱备，六腑齐通，候时而生。养胎十月，功成乃降。","doctor":"段涛医生：到预产期前后别焦虑，预产期本身有±2周误差；41周未发动医生多建议引产。相信身体的自然过程，配合医生，迎接宝宝。","mom":"保持镇定，配合医生，预产期到了，迎接宝宝！"}];

// ===== 每日一语（按日期轮换，真实典籍/段涛科普）=====
const DAILY_QUOTES = [
    { src: '《素问·上古天真论》', text: '恬淡虚无，真气从之，精神内守，病安从来。', action: '今天少看手机，静坐10分钟，让情绪安稳。' },
    { src: '《灵枢·本神》', text: '两精相搏谓之神。', action: '和伴侣聊聊对宝宝的期待，安心养胎。' },
    { src: '《素问·四气调神大论》', text: '夜卧早起，广步于庭。', action: '清晨或傍晚散步30分钟，顺应自然。' },
    { src: '《素问·生气通天论》', text: '阴平阳秘，精神乃治。', action: '今天饮食有节，不偏嗜五味。' },
    { src: '《灵枢·天年》', text: '血气已和，营卫已通，五脏已成。', action: '按时作息，助宝宝气血调和。' },
    { src: '《素问·阴阳应象大论》', text: '怒伤肝，喜伤心，思伤脾。', action: '遇到烦心事，深呼吸三次再回应。' },
    { src: '《素问·上古天真论》', text: '食饮有节，起居有常，不妄作劳。', action: '今晚11点前睡，给身体修复时间。' },
    { src: '《素问·奇病论》', text: '胞络者系于肾。', action: '今天吃点黑色食物（黑豆、黑芝麻）固肾。' },
    { src: '《素问·金匮真言论》', text: '东方青色，入通于肝。', action: '今天餐盘里加一抹绿色蔬菜。' },
    { src: '徐之才《逐月养胎方》', text: '一月宜食大麦，居处宜静。', action: '今天给自己留一段安静独处时间。' },
    { src: '徐之才《逐月养胎方》', text: '二月毋食辛臊，居必静处。', action: '饮食清淡一天，少吃辛辣。' },
    { src: '徐之才《逐月养胎方》', text: '三月勿惊恐、勿思虑，宜读诗书。', action: '读几页书或听一段舒缓音乐。' },
    { src: '徐之才《逐月养胎方》', text: '四月宜食稻粳，羹宜鱼雁。', action: '今天加一份鱼或禽肉，补养气血。' },
    { src: '徐之才《逐月养胎方》', text: '五月卧必晏起，沐浴浣衣。', action: '早上多睡一会儿，温水沐浴放松。' },
    { src: '徐之才《逐月养胎方》', text: '六月身欲微劳，出游于野。', action: '今天到户外走一走，微汗即可。' },
    { src: '徐之才《逐月养胎方》', text: '七月劳身摇肢，动作屈伸。', action: '做做孕妇操或舒展四肢。' },
    { src: '徐之才《逐月养胎方》', text: '八月和心静气，无使气极。', action: '今天不跟自己较劲，温和待己。' },
    { src: '徐之才《逐月养胎方》', text: '九月饮醴食甘，缓带自持。', action: '弯腰系鞋带放慢，护好肚子。' },
    { src: '徐之才《逐月养胎方》', text: '十月五脏俱备，候时而生。', action: '清点待产包，安心待产。' },
    { src: '段涛医生', text: '孕期不是病，该动就动。', action: '今天安排30分钟温和运动（散步/瑜伽）。' },
    { src: '段涛医生', text: '吃好、睡好、心情好，比什么都重要。', action: '今天做一件让自己开心的小事。' },
    { src: '段涛医生', text: '数胎动是妈妈能自己做的最好的监护。', action: '今天早中晚各数1小时胎动。' },
    { src: '段涛医生', text: '补钙要趁早，别等抽筋才补。', action: '今天记得喝牛奶或吃钙片。' },
    { src: '段涛医生', text: '体重别涨太猛，中晚期每周约0.3-0.5kg。', action: '今天少吃甜食和油炸，控体重。' },
    { src: '段涛医生', text: '唐筛/无创是筛查不是诊断，别自己吓自己。', action: '若结果异常，今天预约医生聊清楚。' },
    { src: '段涛医生', text: '无痛分娩是权利，不是矫情。', action: '今天了解一下分娩镇痛方式。' },
    { src: '段涛医生', text: '见红、破水、规律宫缩，三大信号记牢。', action: '今天把入院证件放好。' },
    { src: '段涛医生', text: '该吃吃该喝喝，但要有节制。', action: '今天均衡三餐，八分饱。' },
    { src: '段涛医生', text: '相信身体的自然过程。', action: '今天放下焦虑，相信自己和宝宝。' }
];

// ===== 今日小提醒（按孕天数轮换，同孕周内每日不同角度）=====
const DAILY_DEV_TIPS = [
    '今天记得喝够水（约8杯），有助羊水量稳定。',
    '今天抽空左侧卧休息一会儿，改善胎盘供血。',
    '今天散步30分钟，宝宝更活跃、你也更轻松。',
    '今天留意胎动规律，有异常及时记录。',
    '今天加一份深绿色蔬菜，补叶酸和铁。',
    '今天晒15分钟太阳，促维生素D合成、帮钙吸收。',
    '今天做几组凯格尔运动，为顺产和盆底打基础。',
    '今天少吃精制糖，稳血糖、控体重。',
    '今天早点睡，宝宝在你睡时也在好好长。',
    '今天听一首舒缓曲，做温柔的胎教。',
    '今天温水泡脚10分钟，舒缓下肢疲劳。',
    '今天称重并记录，关注体重增速是否合理。',
    '今天和蛋白质见个面（蛋/奶/豆/鱼），助力宝宝发育。',
    '今天少低头看手机，护颈也护眼。',
    '今天和宝宝说说话，建立亲子连接。',
    '今天整理一件待产小物，安心不慌。'
];

function getDayOfYear(d) {
    const start = new Date(d.getFullYear(), 0, 0);
    return Math.floor((d - start) / 86400000);
}

function renderDailyQuote() {
    const el = document.getElementById('dailyQuote');
    if (!el) return;
    const q = DAILY_QUOTES[getDayOfYear(new Date()) % DAILY_QUOTES.length];
    el.innerHTML =
        '<div class="daily-quote-text">「' + q.text + '」</div>' +
        '<div class="daily-quote-src">' + q.src + '</div>' +
        '<div class="daily-quote-action">🌿 今日小行动：' + q.action + '</div>';
}

function getBabyDevData(totalDays) {
    const safeDays = Math.max(0, Math.min(280, totalDays));
    const week = Math.floor(safeDays / 7);
    if (week >= BABY_DEV_WEEKS.length) return BABY_DEV_WEEKS[BABY_DEV_WEEKS.length - 1];
    return BABY_DEV_WEEKS[week];
}

// ===== 孕期科普数据 =====
const PREGNANCY_TIPS_DAILY = {};
(function() {
    for (let w = 1; w <= 40; w++) {
        PREGNANCY_TIPS_DAILY[w] = BABY_DEV_WEEKS[Math.min(w - 1, BABY_DEV_WEEKS.length - 1)].desc;
    }
})();

// ===== B超标准值参考 =====
const BPD_STANDARD = { 12: 2.0, 13: 2.3, 14: 2.6, 15: 3.0, 16: 3.62, 17: 3.97, 18: 4.25, 19: 4.52, 20: 4.88, 21: 5.22, 22: 5.45, 23: 5.80, 24: 6.05, 25: 6.39, 26: 6.68, 27: 6.98, 28: 7.24, 29: 7.50, 30: 7.83, 31: 8.06, 32: 8.17, 33: 8.50, 34: 8.61, 35: 8.70, 36: 8.81, 37: 9.00, 38: 9.08, 39: 9.21, 40: 9.28 };
const HC_STANDARD = { 12: 7.0, 13: 8.0, 14: 9.5, 15: 11.0, 16: 13.5, 17: 14.9, 18: 16.2, 19: 17.5, 20: 18.7, 21: 20.0, 22: 21.3, 23: 22.0, 24: 23.5, 25: 24.4, 26: 25.2, 27: 26.2, 28: 27.0, 29: 27.9, 30: 28.8, 31: 29.6, 32: 30.1, 33: 31.2, 34: 31.8, 35: 32.3, 36: 32.8, 37: 33.3, 38: 33.8, 39: 34.1, 40: 34.5 };
const AC_STANDARD = { 12: 6.5, 13: 7.5, 14: 8.5, 15: 9.5, 16: 10.3, 17: 11.5, 18: 12.4, 19: 13.4, 20: 14.5, 21: 15.6, 22: 16.7, 23: 17.6, 24: 18.7, 25: 19.6, 26: 21.0, 27: 22.3, 28: 23.5, 29: 24.6, 30: 25.8, 31: 26.8, 32: 27.9, 33: 29.0, 34: 29.8, 35: 30.4, 36: 31.0, 37: 31.8, 38: 32.3, 39: 32.7, 40: 33.1 };
const FL_STANDARD = { 12: 0.8, 13: 1.0, 14: 1.2, 15: 1.5, 16: 2.10, 17: 2.52, 18: 2.71, 19: 3.03, 20: 3.35, 21: 3.64, 22: 3.82, 23: 4.21, 24: 4.36, 25: 4.65, 26: 4.87, 27: 5.10, 28: 5.35, 29: 5.55, 30: 5.77, 31: 6.03, 32: 6.43, 33: 6.52, 34: 6.62, 35: 6.71, 36: 6.95, 37: 7.10, 38: 7.20, 39: 7.34, 40: 7.40 };
const EST_WEIGHT_STANDARD = { 12: 20, 16: 100, 20: 300, 24: 550, 28: 1000, 32: 1700, 36: 2500, 40: 3400 };

// ===== 产前检查时间表 =====
const CHECKUP_SCHEDULE = [
    { num: 1, weekRange: '孕6-13+6周', content: '建卡、NT检查、血常规、尿常规、肝肾功能、乙肝梅毒HIV筛查、甲状腺功能' },
    { num: 2, weekRange: '孕14-19+6周', content: '唐氏筛查（或无创DNA）、血常规复查' },
    { num: 3, weekRange: '孕20-24周', content: '大排畸B超（系统超声筛查胎儿畸形）' },
    { num: 4, weekRange: '孕25-28周', content: 'OGTT糖耐量试验、血常规复查' },
    { num: 5, weekRange: '孕29-32周', content: '胎位检查、小排畸B超、血常规复查' },
    { num: 6, weekRange: '孕33-36周', content: '胎心监护（NST）、B族链球菌筛查' },
    { num: 7, weekRange: '孕37-41周', content: '分娩前评估、胎心监护、B超评估胎儿大小和羊水' }
];

// ===== 可选图标列表 =====
const SUPPLEMENT_ICONS = ['💊', '🥣', '💉', '🧪', '🍯', '🍵', '🥤', '🍼', '🌿', '🟢', '⚪', '🟡', '🔴', '💎', '⭐', '✨'];

// ===== 状态管理 =====
let currentPage = 'home';
let supplementCalendarMonth = new Date();
let weightCalendarMonth = new Date();
let currentEditDate = null;
let movementTimerInterval = null;
let movementTimerRemaining = 60 * 60;
let currentMovementCount = 0;
let weightChart = null;
let expensePieChart = null;
let expenseTrendChart = null;
let statsPeriod = 'month';
let historyEditMode = false;
let movementEditMode = false;
let movementCalendarMonth = new Date();
let reportEditMode = false;
let supplementEditMode = false;
let tempReportImages = [];
let tempMemoImages = [];
let chartPeriod = 'all'; // 趋势图周期
let longPressTimer = null;
let longPressTarget = null;

// ===== 初始化 =====
function init() {
    Object.keys(DEFAULT_DATA).forEach(key => {
        if (Storage.get(key) === null) {
            Storage.set(key, DEFAULT_DATA[key]);
        }
    });

    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const page = item.dataset.page;
            navigateTo(page);
            closeSidebar();
        });
    });

    document.getElementById('sidebarMenuBtn').addEventListener('click', toggleSidebar);
    document.getElementById('sidebarOverlay').addEventListener('click', closeSidebar);

    setupTabs('.fetal-tab', '.fetal-tab-content');
    setupTabs('.items-tab', '.items-tab-content');
    setupTabs('.accounting-tab', '.accounting-tab-content');

    // 侧边栏手势
    initSidebarGesture();

    // 日历长按事件（全局）
    document.addEventListener('touchmove', () => { if (longPressTimer) { clearTimeout(longPressTimer); longPressTimer = null; } });

    renderHome();
    renderSupplements();
    renderWeight();
    renderFetal();
    renderCheckup();
    renderReports();
    renderAccounting();
    renderItems();
    renderMemos();
    startMovementDatetimeClock();

    // 首页时间每分钟更新
    setInterval(updateHomeDateTime, 60000);
}

// ===== 侧边栏手势操作 =====
function initSidebarGesture() {
    const mainContent = document.getElementById('mainContent');
    let touchStartX = 0;
    let touchStartY = 0;
    let isHorizontalSwipe = false;

    mainContent.addEventListener('touchstart', function(e) {
        if (e.touches.length === 1) {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            isHorizontalSwipe = false;
        }
    }, { passive: true });

    mainContent.addEventListener('touchmove', function(e) {
        if (e.touches.length === 1) {
            const dx = e.touches[0].clientX - touchStartX;
            const dy = e.touches[0].clientY - touchStartY;
            if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) {
                isHorizontalSwipe = true;
            }
        }
    }, { passive: true });

    mainContent.addEventListener('touchend', function(e) {
        if (!isHorizontalSwipe) return;
        const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
        const threshold = 60;

        if (dx > threshold && touchStartX < 50) {
            // 向右滑动 + 从左侧边缘 → 打开侧边栏
            openSidebarDirect();
        } else if (dx < -threshold) {
            // 向左滑动 → 关闭侧边栏
            closeSidebar();
        }
        isHorizontalSwipe = false;
    });
}

function openSidebarDirect() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebarOverlay').classList.add('active');
    document.getElementById('sidebarMenuBtn').classList.add('hidden');
}

// ===== 侧边栏控制 =====
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const menuBtn = document.getElementById('sidebarMenuBtn');
    const isOpen = sidebar.classList.contains('open');
    if (isOpen) {
        closeSidebar();
    } else {
        sidebar.classList.add('open');
        overlay.classList.add('active');
        menuBtn.classList.add('hidden');
    }
}

function closeSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('active');
    document.getElementById('sidebarMenuBtn').classList.remove('hidden');
}

function setupTabs(tabSelector, contentSelector) {
    document.querySelectorAll(tabSelector).forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.dataset.tab;
            document.querySelectorAll(tabSelector).forEach(t => t.classList.remove('active'));
            document.querySelectorAll(contentSelector).forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById('tab-' + tabName).classList.add('active');
        });
    });
}

// ===== 导航 =====
function navigateTo(page) {
    currentPage = page;
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.page === page);
    });
    document.querySelectorAll('.page').forEach(p => {
        p.classList.toggle('active', p.id === 'page-' + page);
    });

    switch(page) {
        case 'home': renderHome(); break;
        case 'supplements': renderSupplements(); break;
        case 'weight': renderWeight(); break;
        case 'fetal': renderFetal(); break;
        case 'checkup': renderCheckup(); break;
        case 'reports': renderReports(); break;
        case 'accounting': renderAccounting(); break;
        case 'items': renderItems(); break;
        case 'memo': renderMemos(); break;
    }
}

// ===== 获取当前孕周 =====
function getCurrentPregnancyWeek() {
    const lmp = new Date(Storage.get('lmpDate', DEFAULT_DATA.lmpDate));
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    lmp.setHours(0, 0, 0, 0);
    const diffDays = Math.floor((today - lmp) / (1000 * 60 * 60 * 24));
    return Math.floor(Math.max(0, diffDays) / 7);
}

// ===== 首页 =====
function renderHome() {
    const lmp = new Date(Storage.get('lmpDate', DEFAULT_DATA.lmpDate));
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    lmp.setHours(0, 0, 0, 0);
    const diffDays = Math.floor((today - lmp) / (1000 * 60 * 60 * 24));
    const week = Math.floor(diffDays / 7);
    const day = diffDays % 7;
    const dueDate = new Date(lmp);
    dueDate.setDate(dueDate.getDate() + 280);
    const daysToDue = Math.floor((dueDate - today) / (1000 * 60 * 60 * 24));
    const progress = Math.min(100, Math.max(0, (diffDays / 280) * 100));

    const displayWeek = Math.max(0, week);
    const displayDay = Math.max(0, day);
    document.getElementById('weekNumber').innerHTML = displayWeek + '<span class="week-plus">周+</span>' + displayDay + '<span class="week-plus">天</span>';
    document.getElementById('lmpDate').textContent = lmp.toLocaleDateString('zh-CN');
    document.getElementById('dueDate').textContent = dueDate.toLocaleDateString('zh-CN');
    document.getElementById('countdown').textContent = daysToDue > 0 ? '还有' + daysToDue + '天' : '已到达预产期';
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = '孕期进度 ' + progress.toFixed(1) + '%';

    renderBabyDevCard(diffDays, displayWeek, displayDay);

    // 今日概览
    const weightRecords = Storage.get('weightRecords', []);
    const todayWeight = weightRecords.find(r => isSameDay(new Date(r.date), today));
    document.getElementById('todayWeight').textContent = (todayWeight && todayWeight.weight != null) ? todayWeight.weight : '--';

    const appointments = Storage.get('appointments', []);
    const upcoming = appointments
        .filter(a => {
            const aDate = new Date(a.date + 'T00:00:00');
            aDate.setHours(0, 0, 0, 0);
            return aDate >= today;
        })
        .sort((a, b) => new Date(a.date) - new Date(b.date))[0];

    if (upcoming) {
        const apptDate = new Date(upcoming.date + 'T00:00:00');
        apptDate.setHours(0, 0, 0, 0);
        const daysToCheckup = Math.round((apptDate - today) / (1000 * 60 * 60 * 24));
        document.getElementById('todayCheckup').textContent = daysToCheckup === 0 ? '今天' : daysToCheckup;
    } else {
        document.getElementById('todayCheckup').textContent = '--';
    }

    const supplements = Storage.get('supplements', DEFAULT_DATA.supplements);
    const todayStr = formatDate(today);
    const records = Storage.get('supplementRecords', {});
    const todayRecords = records[todayStr] || {};
    const checkedCount = supplements.filter(s => todayRecords[s.id]).length;
    document.getElementById('todaySupplements').textContent = checkedCount + '/' + supplements.length;

    const homeSupplementsList = document.getElementById('homeSupplementsList');
    homeSupplementsList.innerHTML = supplements.map(s => {
        const isChecked = todayRecords[s.id];
        return '<div class="supplement-tag ' + (isChecked ? 'checked' : '') + '" onclick="toggleSupplement(' + s.id + ')">' +
            '<span class="supplement-tag-icon">' + s.icon + '</span>' +
            '<span class="supplement-tag-name">' + s.name + '</span>' +
            '<span class="supplement-tag-check ' + (isChecked ? 'checked' : '') + '">' +
                '<svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>' +
            '</span>' +
        '</div>';
    }).join('');

    renderDailyQuote();
    updateHomeDateTime();
}

function updateHomeDateTime() {
    const now = new Date();
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const dateEl = document.getElementById('homeDate');
    const timeEl = document.getElementById('homeTime');
    if (!dateEl || !timeEl) return;
    dateEl.textContent = now.getFullYear() + '年' + (now.getMonth() + 1) + '月' + now.getDate() + '日 ' + weekdays[now.getDay()];
    timeEl.textContent = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
}

// ===== 宝宝每日发育卡片 =====
function renderBabyDevCard(diffDays, week, day) {
    const dev = getBabyDevData(diffDays);
    const card = document.getElementById('babyDevCard');
    card.innerHTML =
        '<div class="baby-dev-title">👶 宝宝发育解读 · 孕' + week + '周' + day + '天</div>' +
        '<div class="baby-dev-subtitle">第' + (diffDays + 1) + '天 / 280天</div>' +
        '<div class="baby-dev-section"><div class="baby-dev-section-title focus">📍 现重点发育：' + dev.focus + '</div><div class="baby-dev-section-text">' + dev.desc + '</div></div>' +
        '<div class="baby-dev-section"><div class="baby-dev-section-title info">💡 胎儿约' + dev.size + 'cm、重约' + dev.weight + 'g，' + dev.appearance + '</div></div>' +
        '<div class="baby-dev-section"><div class="baby-dev-section-title tcm">🌿 中医养胎｜《黄帝内经》· 徐之才《逐月养胎方》</div><div class="baby-dev-section-text">' + dev.tcm + '</div></div>' +
        '<div class="baby-dev-section"><div class="baby-dev-section-title doctor">💬 段涛医生科普要点（公众号「段涛大夫」）</div><div class="baby-dev-section-text">' + dev.doctor + '</div></div>' +
        '<div class="baby-dev-section"><div class="baby-dev-section-title mom">💝 给孕妈的指引</div><div class="baby-dev-section-text">' + dev.mom + '</div></div>' +
        '<div class="baby-dev-section"><div class="baby-dev-section-title day">📅 今日小提醒（第' + (diffDays + 1) + '天）</div><div class="baby-dev-section-text">' + DAILY_DEV_TIPS[diffDays % DAILY_DEV_TIPS.length] + '</div></div>' +
        '<div class="baby-dev-disclaimer">⚠️ 以上内容整理自《黄帝内经》、徐之才《逐月养胎方》及段涛医生公开科普，仅供孕期参考，不能替代产检与医生诊断。如有不适请及时就医。</div>';
}

function toggleSupplement(id) {
    const today = formatDate(new Date());
    const records = Storage.get('supplementRecords', {});
    if (!records[today]) records[today] = {};
    records[today][id] = !records[today][id];
    Storage.set('supplementRecords', records);
    renderHome();
    if (document.getElementById('supplementItems')) renderSupplements();
}

// ===== 补剂 =====
function renderSupplements() {
    const supplements = Storage.get('supplements', DEFAULT_DATA.supplements);
    const todayStr = formatDate(new Date());
    const records = Storage.get('supplementRecords', {});
    const todayRecords = records[todayStr] || {};
    const supplementItems = document.getElementById('supplementItems');
    supplementItems.innerHTML = supplements.map(s => {
        const isChecked = !!todayRecords[s.id];
        return '<div class="supplement-item ' + (isChecked ? 'checked' : '') + '">' +
            '<div class="supplement-item-icon">' + s.icon + '</div>' +
            '<div class="supplement-item-body">' +
                '<div class="supplement-item-name">' + s.name + '</div>' +
                '<div class="supplement-item-freq" onclick="showEditFreqModal(' + s.id + ')" title="点击修改频次">' + s.frequency + '</div>' +
            '</div>' +
            '<div class="supplement-item-status">' + (isChecked ? '已打卡' : '待打卡') + '</div>' +
            '<div class="supplement-item-check ' + (isChecked ? 'checked' : '') + '" onclick="toggleSupplement(' + s.id + ')" role="button" aria-label="打卡">' +
                '<svg class="check-svg" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>' +
            '</div>' +
            '<div class="supplement-item-actions">' +
                '<button onclick="deleteSupplement(' + s.id + ')">🗑️</button>' +
            '</div>' +
        '</div>';
    }).join('');

    if (supplementEditMode) {
        supplementItems.classList.add('supplements-edit-mode');
        document.getElementById('supplementEditToggle').textContent = '完成';
    } else {
        supplementItems.classList.remove('supplements-edit-mode');
        document.getElementById('supplementEditToggle').textContent = '编辑';
    }

    renderSupplementCalendar();
}

function getFrequencyClass(freq) {
    switch (freq) {
        case '每日1次': return 'freq-1';
        case '每日2次': return 'freq-2';
        case '每日3次': return 'freq-3';
        case '隔日1次': return 'freq-alt';
        case '每周1次': return 'freq-week';
        case '按需': return 'freq-asneeded';
        default: return 'freq-1';
    }
}

function toggleSupplementEditMode() {
    supplementEditMode = !supplementEditMode;
    renderSupplements();
}

function renderSupplementCalendar() {
    const year = supplementCalendarMonth.getFullYear();
    const month = supplementCalendarMonth.getMonth();
    document.getElementById('supplementMonthLabel').textContent = year + '年' + (month + 1) + '月';

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const records = Storage.get('supplementRecords', {});
    const supplements = Storage.get('supplements', DEFAULT_DATA.supplements);

    let html = '<div class="calendar-header">日</div><div class="calendar-header">一</div><div class="calendar-header">二</div><div class="calendar-header">三</div><div class="calendar-header">四</div><div class="calendar-header">五</div><div class="calendar-header">六</div>';

    for (let i = 0; i < firstDay; i++) {
        html += '<div></div>';
    }

    const today = new Date();
    for (let d = 1; d <= daysInMonth; d++) {
        const dateStr = year + '-' + String(month + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
        const dayRecords = records[dateStr] || {};
        const checkedCount = supplements.filter(s => dayRecords[s.id]).length;
        const isToday = isSameDay(new Date(dateStr + 'T00:00:00'), today);
        const allChecked = checkedCount === supplements.length && supplements.length > 0;

        html += '<div class="calendar-day ' + (isToday ? 'today' : '') + ' ' + (allChecked ? 'checked' : '') + '" onclick="showSupplementDayModal(\'' + dateStr + '\')">' +
            d +
            (checkedCount > 0 ? '<span class="check-mark">' + checkedCount + '</span>' : '') +
        '</div>';
    }

    document.getElementById('supplementCalendar').innerHTML = html;
}

function showSupplementDayModal(dateStr) {
    const supplements = Storage.get('supplements', DEFAULT_DATA.supplements);
    const records = Storage.get('supplementRecords', {});
    const dayRecords = records[dateStr] || {};

    const items = supplements.map(s => {
        const isChecked = dayRecords[s.id];
        return '<div class="supplement-modal-item ' + (isChecked ? 'checked' : '') + '" onclick="toggleSupplementByDate(' + s.id + ',\'' + dateStr + '\')">' +
            '<span class="supplement-modal-name">' + s.name + '</span>' +
            '<span class="supplement-modal-check ' + (isChecked ? 'checked' : '') + '">' +
                '<svg class="check-svg" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>' +
            '</span>' +
        '</div>';
    }).join('');

    showModal(dateStr + ' 补剂打卡',
        '<div style="margin-bottom:10px;font-size:12.5px;color:var(--text-secondary);">点击补剂可补打卡或取消打卡</div>' +
        '<div class="supplement-items supplement-modal-items">' + items + '</div>' +
        '<div class="modal-actions"><button class="btn-secondary" onclick="closeModal()">关闭</button></div>'
    );
}

function toggleSupplementByDate(id, dateStr) {
    const records = Storage.get('supplementRecords', {});
    if (!records[dateStr]) records[dateStr] = {};
    records[dateStr][id] = !records[dateStr][id];
    Storage.set('supplementRecords', records);
    showSupplementDayModal(dateStr);
    renderSupplementCalendar();
}

function changeSupplementMonth(delta) {
    supplementCalendarMonth.setMonth(supplementCalendarMonth.getMonth() + delta);
    renderSupplementCalendar();
}

function showAddSupplementModal() {
    const iconGrid = SUPPLEMENT_ICONS.map(icon =>
        '<div class="icon-picker-item" onclick="selectSupplementIcon(this)" data-icon="' + icon + '">' + icon + '</div>'
    ).join('');

    showModal('添加补剂',
        '<div class="modal-form">' +
            '<div class="input-group"><label>补剂名称</label><input type="text" id="newSupplementName" placeholder="例如：DHA"></div>' +
            '<div class="input-group"><label>服用频次</label><select id="newSupplementFreq">' +
                '<option value="每日1次">每日1次</option><option value="每日2次">每日2次</option><option value="每日3次">每日3次</option>' +
                '<option value="隔日1次">隔日1次</option><option value="每周1次">每周1次</option><option value="按需">按需</option>' +
            '</select></div>' +
            '<div class="input-group"><label>选择图标</label><div class="icon-picker-grid" id="supplementIconPicker">' + iconGrid + '</div></div>' +
            '<div class="modal-actions"><button class="btn-secondary" onclick="closeModal()">取消</button><button class="btn-primary" onclick="addSupplement()">添加</button></div>' +
        '</div>'
    );
}

function selectSupplementIcon(el) {
    el.parentElement.querySelectorAll('.icon-picker-item').forEach(item => item.classList.remove('selected'));
    el.classList.add('selected');
}

function addSupplement() {
    const name = document.getElementById('newSupplementName').value.trim();
    const freq = document.getElementById('newSupplementFreq').value;
    if (!name) return;

    const selectedIcon = document.querySelector('#supplementIconPicker .icon-picker-item.selected');
    const icon = selectedIcon ? selectedIcon.dataset.icon : '💊';

    const supplements = Storage.get('supplements', DEFAULT_DATA.supplements);
    supplements.push({ id: Date.now(), name, icon, frequency: freq || '每日1次', checked: false });
    Storage.set('supplements', supplements);
    closeModal();
    renderSupplements();
}

function showEditFreqModal(id) {
    const supplements = Storage.get('supplements', DEFAULT_DATA.supplements);
    const s = supplements.find(x => x.id === id);
    if (!s) return;

    showModal('修改服用频次',
        '<div class="modal-form">' +
            '<div class="input-group"><label>' + s.icon + ' ' + s.name + '</label><select id="editSupplementFreq">' +
                '<option value="每日1次"' + (s.frequency === '每日1次' ? ' selected' : '') + '>每日1次</option>' +
                '<option value="每日2次"' + (s.frequency === '每日2次' ? ' selected' : '') + '>每日2次</option>' +
                '<option value="每日3次"' + (s.frequency === '每日3次' ? ' selected' : '') + '>每日3次</option>' +
                '<option value="隔日1次"' + (s.frequency === '隔日1次' ? ' selected' : '') + '>隔日1次</option>' +
                '<option value="每周1次"' + (s.frequency === '每周1次' ? ' selected' : '') + '>每周1次</option>' +
                '<option value="按需"' + (s.frequency === '按需' ? ' selected' : '') + '>按需</option>' +
            '</select></div>' +
            '<div class="modal-actions"><button class="btn-secondary" onclick="closeModal()">取消</button><button class="btn-primary" onclick="saveSupplementFreq(' + id + ')">保存</button></div>' +
        '</div>'
    );
}

function saveSupplementFreq(id) {
    const freq = document.getElementById('editSupplementFreq').value;
    const supplements = Storage.get('supplements', DEFAULT_DATA.supplements);
    const s = supplements.find(x => x.id === id);
    if (s) { s.frequency = freq; Storage.set('supplements', supplements); }
    closeModal();
    renderSupplements();
}

function showIconPickerModal(id) {
    const supplements = Storage.get('supplements', DEFAULT_DATA.supplements);
    const s = supplements.find(x => x.id === id);
    if (!s) return;

    const iconGrid = SUPPLEMENT_ICONS.map(icon =>
        '<div class="icon-picker-item' + (icon === s.icon ? ' selected' : '') + '" onclick="selectSupplementIcon(this)" data-icon="' + icon + '">' + icon + '</div>'
    ).join('');

    showModal('修改图标 - ' + s.name,
        '<div class="modal-form">' +
            '<div class="input-group"><label>选择图标</label><div class="icon-picker-grid" id="supplementIconPicker">' + iconGrid + '</div></div>' +
            '<div class="modal-actions"><button class="btn-secondary" onclick="closeModal()">取消</button><button class="btn-primary" onclick="saveSupplementIcon(' + id + ')">保存</button></div>' +
        '</div>'
    );
}

function saveSupplementIcon(id) {
    const selectedIcon = document.querySelector('#supplementIconPicker .icon-picker-item.selected');
    if (!selectedIcon) { closeModal(); return; }
    const icon = selectedIcon.dataset.icon;
    const supplements = Storage.get('supplements', DEFAULT_DATA.supplements);
    const s = supplements.find(x => x.id === id);
    if (s) { s.icon = icon; Storage.set('supplements', supplements); }
    closeModal();
    renderSupplements();
}

function deleteSupplement(id) {
    if (!confirm('确定删除这个补剂吗？')) return;
    const supplements = Storage.get('supplements', DEFAULT_DATA.supplements).filter(s => s.id !== id);
    Storage.set('supplements', supplements);
    renderSupplements();
}

// ===== 标准增重计算 =====
function getWeightStandardRange(week) {
    const totalMin = 11.5;
    const totalMax = 16.0;
    const w = Math.min(week, 40);
    const ratio = w / 40;
    const minGain = totalMin * ratio;
    const maxGain = totalMax * ratio;
    return { min: minGain.toFixed(1), max: maxGain.toFixed(1) };
}

// ===== 体重 =====
function renderWeight() {
    const records = Storage.get('weightRecords', []);
    const preWeight = Storage.get('prePregnancyWeight', DEFAULT_DATA.prePregnancyWeight);

    const dateInput = document.getElementById('weightDate');
    if (dateInput && !dateInput.value) {
        dateInput.value = formatDate(new Date());
    }

    if (records.length > 0) {
        const sorted = [...records].sort((a, b) => new Date(b.date) - new Date(a.date));
        const latest = sorted[0];
        document.getElementById('currentWeight').textContent = latest.weight;
        document.getElementById('currentWaist').textContent = latest.waist || '--';
        const gain = latest.weight - preWeight;
        document.getElementById('weightGain').textContent = (gain >= 0 ? '+' : '') + gain.toFixed(1);
    } else {
        document.getElementById('currentWeight').textContent = '--';
        document.getElementById('currentWaist').textContent = '--';
        document.getElementById('weightGain').textContent = '--';
    }

    // 标准增重区间提示
    const week = getCurrentPregnancyWeek();
    const range = getWeightStandardRange(week);
    const rangeEl = document.getElementById('weightStandardRange');
    if (rangeEl) {
        rangeEl.innerHTML = '当前孕周<span class="range-value">' + week + '周</span>标准增重：<span class="range-value">' + range.min + '-' + range.max + ' kg</span>（基于BMI正常者整个孕期增重11.5-16kg）';
    }

    // 每日体重卡片
    const today = new Date();
    const todayRecord = records.find(r => isSameDay(new Date(r.date), today));
    if (todayRecord) {
        document.getElementById('dailyWeightDate').textContent = formatDate(today);
        document.getElementById('dailyWeightValue').textContent = (todayRecord.weight != null) ? todayRecord.weight : '--';
        const sorted = [...records].sort((a, b) => new Date(a.date) - new Date(b.date));
        const idx = sorted.findIndex(r => isSameDay(new Date(r.date), today));
        if (idx > 0 && todayRecord.weight != null) {
            const prev = sorted[idx - 1];
            const diff = todayRecord.weight - prev.weight;
            document.getElementById('dailyWeightTrend').textContent = diff >= 0 ? '↑' + diff.toFixed(1) + 'kg' : '↓' + Math.abs(diff).toFixed(1) + 'kg';
        } else {
            document.getElementById('dailyWeightTrend').textContent = '';
        }
    } else if (records.length > 0) {
        const sorted = [...records].sort((a, b) => new Date(b.date) - new Date(a.date));
        const latest = sorted[0];
        document.getElementById('dailyWeightDate').textContent = '最近: ' + formatDate(new Date(latest.date));
        document.getElementById('dailyWeightValue').textContent = (latest.weight != null) ? latest.weight : '--';
        document.getElementById('dailyWeightTrend').textContent = '';
    } else {
        document.getElementById('dailyWeightDate').textContent = formatDate(today);
        document.getElementById('dailyWeightValue').textContent = '--';
        document.getElementById('dailyWeightTrend').textContent = '';
    }

    renderWeightCalendar();
    renderWeightHistoryTable();

    // 趋势图
    const sorted = [...records].sort((a, b) => new Date(a.date) - new Date(b.date));
    renderWeightChart(sorted);
}

// ===== 体重日历 =====
function renderWeightCalendar() {
    const year = weightCalendarMonth.getFullYear();
    const month = weightCalendarMonth.getMonth();
    document.getElementById('weightCalendarMonthLabel').textContent = year + '年' + (month + 1) + '月';

    const records = Storage.get('weightRecords', []);
    const recordMap = {};
    records.forEach(r => {
        const d = new Date(r.date);
        if (d.getFullYear() === year && d.getMonth() === month) {
            recordMap[d.getDate()] = r;
        }
    });

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();

    let html = '<div class="calendar-header">日</div><div class="calendar-header">一</div><div class="calendar-header">二</div><div class="calendar-header">三</div><div class="calendar-header">四</div><div class="calendar-header">五</div><div class="calendar-header">六</div>';

    for (let i = 0; i < firstDay; i++) {
        html += '<div class="calendar-day empty"></div>';
    }

    for (let d = 1; d <= daysInMonth; d++) {
        const isToday = d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
        const rec = recordMap[d];
        const classes = ['calendar-day'];
        if (isToday) classes.push('today');
        if (rec) {
            const mealType = rec.mealType || 'fasting';
            classes.push(mealType === 'postprandial' ? 'postprandial-record' : 'fasting-record');
        }

        const dateStr = year + '-' + String(month + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');

        html += '<div class="' + classes.join(' ') + '" data-date="' + dateStr + '" onclick="onWeightCalendarDayClick(\'' + dateStr + '\')">' +
            '<div class="weight-calendar-day-num">' + d + '</div>' +
            (rec && rec.weight != null ? '<div class="weight-calendar-day-val">' + rec.weight + 'kg</div>' : '') +
        '</div>';
    }

    document.getElementById('weightCalendar').innerHTML = html;
}

function onWeightCalendarDayClick(dateStr) {
    openWeightDayModal(dateStr);
}

function openWeightDayModal(dateStr) {
    currentEditDate = dateStr;
    const records = Storage.get('weightRecords', []);
    const dayRecs = records.filter(r => (typeof r.date === 'string' ? r.date : formatDate(new Date(r.date))) === dateStr);
    const fasting = dayRecs.find(r => (r.mealType || 'fasting') === 'fasting');
    const post = dayRecs.find(r => r.mealType === 'postprandial');
    const waist = (fasting && fasting.waist != null) ? fasting.waist : (post && post.waist != null ? post.waist : '');
    const bowel = (fasting && (fasting.bowel || fasting.bowel === 0)) ? fasting.bowel : (post && (post.bowel || post.bowel === 0) ? post.bowel : '');

    showModal('✏️ ' + dateStr + ' 体重记录',
        '<div class="weight-edit-form">' +
            '<div class="input-row"><div class="input-group"><label>空腹体重 (kg)</label><input type="number" id="editFastingWeight" step="0.01" value="' + (fasting && fasting.weight != null ? fasting.weight : '') + '" placeholder="未记录"></div>' +
            '<div class="input-group"><label>餐后体重 (kg)</label><input type="number" id="editPostWeight" step="0.01" value="' + (post && post.weight != null ? post.weight : '') + '" placeholder="未记录"></div></div>' +
            '<div class="input-row"><div class="input-group"><label>腹围 (cm)</label><input type="number" id="editWaist" step="0.1" value="' + (waist !== '' ? waist : '') + '" placeholder="未记录"></div>' +
            '<div class="input-group"><label>排便次数 (次)</label><input type="number" id="editBowel" step="1" value="' + (bowel !== '' ? bowel : '') + '" placeholder="未记录"></div></div>' +
            '<div class="modal-actions">' +
                '<button class="btn-primary" onclick="saveWeightDayEdit()">保存</button>' +
                '<button class="btn-danger" onclick="deleteWeightDayRecord()">删除</button>' +
                '<button class="btn-secondary" onclick="closeModal()">关闭</button>' +
            '</div>' +
        '</div>'
    );
}

function deleteWeightDayRecord() {
    if (!currentEditDate) return;
    deleteWeightRecordByDate(currentEditDate);
    closeModal();
}

function deleteWeightRecordByDate(dateStr) {
    if (!confirm('确定删除 ' + dateStr + ' 的全部体重记录吗？')) return;
    let records = Storage.get('weightRecords', []);
    records = records.filter(r => (typeof r.date === 'string' ? r.date : formatDate(new Date(r.date))) !== dateStr);
    Storage.set('weightRecords', records);
    renderWeight();
}

function saveWeightDayEdit() {
    if (!currentEditDate) return;
    const dateStr = currentEditDate;
    const fastingEl = document.getElementById('editFastingWeight');
    const postEl = document.getElementById('editPostWeight');
    const waistEl = document.getElementById('editWaist');
    const bowelEl = document.getElementById('editBowel');
    if (!fastingEl || !postEl || !waistEl || !bowelEl) return;

    const fastingVal = fastingEl.value.trim();
    const postVal = postEl.value.trim();
    const waistVal = waistEl.value.trim();
    const bowelVal = bowelEl.value.trim();

    if (!fastingVal && !postVal && !waistVal && !bowelVal) {
        if (confirm('所有字段均为空，将删除 ' + dateStr + ' 的全部记录？')) {
            let records = Storage.get('weightRecords', []);
            records = records.filter(r => (typeof r.date === 'string' ? r.date : formatDate(new Date(r.date))) !== dateStr);
            Storage.set('weightRecords', records);
            closeModal();
            renderWeight();
        }
        return;
    }

    const waistNum = waistVal ? parseFloat(waistVal) : null;
    const bowelNum = bowelVal !== '' ? parseInt(bowelVal) : null;

    let records = Storage.get('weightRecords', []);
    records = records.filter(r => (typeof r.date === 'string' ? r.date : formatDate(new Date(r.date))) !== dateStr);

    const hasWeight = fastingVal || postVal;
    if (fastingVal) {
        records.push({ date: dateStr, weight: parseFloat(fastingVal), waist: waistNum, bowel: bowelNum, note: '', mealType: 'fasting' });
    }
    if (postVal) {
        records.push({ date: dateStr, weight: parseFloat(postVal), waist: waistNum, bowel: bowelNum, note: '', mealType: 'postprandial' });
    }
    if (!hasWeight) {
        records.push({ date: dateStr, weight: null, waist: waistNum, bowel: bowelNum, note: '', mealType: 'fasting' });
    }

    Storage.set('weightRecords', records);
    renderWeight();
    openWeightDayModal(dateStr);
}

function changeWeightCalendarMonth(delta) {
    weightCalendarMonth.setMonth(weightCalendarMonth.getMonth() + delta);
    renderWeightCalendar();
}

function toggleHistoryEditMode() {
    historyEditMode = !historyEditMode;
    renderWeightHistoryTable();
}

// ===== 体重历史记录 - 列表形式 =====
function renderWeightHistoryTable() {
    const records = Storage.get('weightRecords', []);
    const sortedRecords = [...records].sort((a, b) => new Date(b.date) - new Date(a.date));
    const tableEl = document.getElementById('weightHistoryTable');

    if (sortedRecords.length === 0) {
        tableEl.innerHTML = '<div class="no-data">暂无记录</div>';
        return;
    }

    let html = '<div class="wt-table">';
    html += '<div class="wt-row wt-head">' +
        '<div class="wt-date">日期</div>' +
        '<div class="wt-weight">体重</div>' +
        '<div class="wt-waist">腹围</div>' +
        '<div class="wt-bowel">排便</div>' +
        '<div class="wt-meal">状态</div>' +
    '</div>';
    sortedRecords.forEach(function(r) {
        const mealText = r.mealType === 'postprandial' ? '餐后' : '空腹';
        const mealClass = r.mealType === 'postprandial' ? 'wt-meal-postprandial' : 'wt-meal-fasting';
        const waistVal = r.waist ? r.waist : '—';
        const bowelVal = (r.bowel || r.bowel === 0) ? r.bowel : '—';
        const weightVal = r.weight ? r.weight + 'kg' : '—';

        html += '<div class="wt-row">' +
            '<div class="wt-date">' + formatDate(new Date(r.date)) + '</div>' +
            '<div class="wt-weight">' + weightVal + '</div>' +
            '<div class="wt-waist">' + (waistVal === '—' ? '—' : waistVal + 'cm') + '</div>' +
            '<div class="wt-bowel">' + (bowelVal === '—' ? '—' : bowelVal + '次') + '</div>' +
            '<div class="wt-meal ' + mealClass + '">' + mealText + '</div>' +
        '</div>';
    });
    html += '</div>';
    tableEl.innerHTML = html;

    // 更新编辑按钮文字
    const toggle = document.getElementById('historyEditToggle');
    if (toggle) toggle.textContent = '编辑';
}

// ===== 趋势图 =====
function changeChartPeriod(period) {
    chartPeriod = period;
    document.querySelectorAll('.period-btn').forEach(function(btn) {
        btn.classList.toggle('active', btn.dataset.period == period);
    });
    const records = Storage.get('weightRecords', []);
    const sorted = [...records].sort((a, b) => new Date(a.date) - new Date(b.date));
    renderWeightChart(sorted);
}

function renderWeightChart(records) {
    const ctx = document.getElementById('weightChart');
    if (!ctx) return;

    if (weightChart) {
        weightChart.destroy();
        weightChart = null;
    }

    // 根据周期筛选数据
    let filtered = records;
    if (chartPeriod === '7' || chartPeriod === 7) {
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - 7);
        filtered = records.filter(function(r) { return new Date(r.date) >= cutoff; });
    } else if (chartPeriod === '30' || chartPeriod === 30) {
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - 30);
        filtered = records.filter(function(r) { return new Date(r.date) >= cutoff; });
    }

    if (filtered.length === 0) {
        weightChart = new Chart(ctx, {
            type: 'line',
            data: { labels: ['暂无数据'], datasets: [{ label: '体重', data: [], borderColor: '#8fb9a8' }] },
            options: { responsive: true, maintainAspectRatio: false }
        });
        return;
    }

    const labels = filtered.map(function(r) { return formatDate(new Date(r.date)); });
    const weights = filtered.map(function(r) { return r.weight; });
    const waists = filtered.map(function(r) { return r.waist || null; });

    weightChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: '体重',
                    data: weights,
                    borderColor: '#8fb9a8',
                    backgroundColor: 'rgba(143, 185, 168, 0.1)',
                    tension: 0.4,
                    fill: true,
                    pointRadius: 5,
                    pointHoverRadius: 8,
                    pointBackgroundColor: '#8fb9a8'
                },
                {
                    label: '腹围',
                    data: waists,
                    borderColor: '#e8d5b7',
                    backgroundColor: 'rgba(232, 213, 183, 0.1)',
                    tension: 0.4,
                    fill: true,
                    hidden: waists.every(function(w) { return w === null; }),
                    pointRadius: 5,
                    pointHoverRadius: 8,
                    pointBackgroundColor: '#e8d5b7'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            onClick: function(event, elements) {
                if (elements.length > 0) {
                    const idx = elements[0].index;
                    const rec = filtered[idx];
                    if (rec) {
                        showChartPointDetail(rec);
                    }
                }
            },
            plugins: {
                legend: { position: 'top' },
                tooltip: { enabled: false }
            },
            scales: {
                y: { beginAtZero: false }
            }
        }
    });
}

function showChartPointDetail(rec) {
    const mealText = rec.mealType === 'postprandial' ? '餐后' : '空腹';
    showModal('📊 ' + formatDate(new Date(rec.date)),
        '<div class="readonly-detail-modal">' +
            '<div class="detail-row"><span class="detail-label">体重</span><span class="detail-value">' + rec.weight + ' kg</span></div>' +
            '<div class="detail-row"><span class="detail-label">腹围</span><span class="detail-value">' + (rec.waist ? rec.waist + ' cm' : '—') + '</span></div>' +
            '<div class="detail-row"><span class="detail-label">状态</span><span class="detail-value">' + mealText + '</span></div>' +
            '<div class="modal-actions"><button class="btn-secondary" onclick="closeModal()">关闭</button></div>' +
        '</div>'
    );
}

function addWeightRecord() {
    const weight = parseFloat(document.getElementById('weightInput').value);
    const waist = parseFloat(document.getElementById('waistInput').value) || null;
    const bowelEl = document.getElementById('bowelInput');
    const bowel = bowelEl && bowelEl.tagName === 'SELECT' ? parseInt(bowelEl.value) : (parseInt(bowelEl.value) || 0);
    const mealType = document.getElementById('mealTypeInput') ? document.getElementById('mealTypeInput').value : 'fasting';
    const note = document.getElementById('weightNote').value.trim();
    const dateVal = document.getElementById('weightDate').value || formatDate(new Date());
    const editId = document.getElementById('weightEditId').value;

    if (!weight || isNaN(weight)) {
        alert('请输入体重');
        return;
    }

    const records = Storage.get('weightRecords', []);

    if (editId !== '') {
        const idx = parseInt(editId);
        records[idx].date = dateVal;
        records[idx].weight = weight;
        records[idx].waist = waist;
        records[idx].bowel = bowel;
        records[idx].note = note;
        records[idx].mealType = mealType;
    } else {
        records.push({ date: dateVal, weight, waist, bowel, note, mealType });
    }
    Storage.set('weightRecords', records);

    document.getElementById('weightInput').value = '';
    document.getElementById('waistInput').value = '';
    if (bowelEl && bowelEl.tagName === 'SELECT') bowelEl.value = '0';
    else if (bowelEl) bowelEl.value = '';
    document.getElementById('weightNote').value = '';
    document.getElementById('weightDate').value = formatDate(new Date());
    document.getElementById('weightEditId').value = '';
    document.getElementById('weightSaveBtn').textContent = '保存记录';
    document.getElementById('weightCancelBtn').style.display = 'none';

    renderWeight();
}

function editWeightRecord(index) {
    const records = Storage.get('weightRecords', []);
    const record = records[index];
    if (!record) return;

    document.getElementById('weightInput').value = record.weight;
    document.getElementById('waistInput').value = record.waist || '';
    const bowelEl = document.getElementById('bowelInput');
    if (bowelEl && bowelEl.tagName === 'SELECT') {
        bowelEl.value = record.bowel || 0;
    } else if (bowelEl) {
        bowelEl.value = record.bowel || 0;
    }
    const mealEl = document.getElementById('mealTypeInput');
    if (mealEl) mealEl.value = record.mealType || 'fasting';
    document.getElementById('weightNote').value = record.note || '';
    document.getElementById('weightDate').value = typeof record.date === 'string' && record.date.length === 10 ? record.date : formatDate(new Date(record.date));
    document.getElementById('weightEditId').value = index;
    document.getElementById('weightSaveBtn').textContent = '更新记录';
    document.getElementById('weightCancelBtn').style.display = 'block';

    document.getElementById('weightInput').scrollIntoView({ behavior: 'smooth' });
}

function cancelWeightEdit() {
    document.getElementById('weightInput').value = '';
    document.getElementById('waistInput').value = '';
    const bowelEl = document.getElementById('bowelInput');
    if (bowelEl && bowelEl.tagName === 'SELECT') bowelEl.value = '0';
    else if (bowelEl) bowelEl.value = '';
    document.getElementById('weightNote').value = '';
    document.getElementById('weightDate').value = formatDate(new Date());
    document.getElementById('weightEditId').value = '';
    document.getElementById('weightSaveBtn').textContent = '保存记录';
    document.getElementById('weightCancelBtn').style.display = 'none';
}

function deleteWeightRecord(index) {
    if (!confirm('确定删除这条体重记录吗？')) return;
    const records = Storage.get('weightRecords', []);
    records.splice(index, 1);
    Storage.set('weightRecords', records);
    renderWeight();
}

// ===== 胎心 =====
function renderFetal() {
    renderMovementCalendar();
    renderMovementRecords();
    renderMonitorRecords();
}

function renderMovementRecords() {
    const records = Storage.get('movementRecords', []);
    const recordsEl = document.getElementById('movementRecords');
    if (records.length === 0) {
        recordsEl.innerHTML = '<div class="no-data">暂无记录</div>';
        return;
    }
    let html = '<div class="wt-table">';
    html += '<div class="wt-row wt-head">' +
        '<div class="wt-date">日期时间</div>' +
        '<div class="wt-weight">胎动</div>' +
        '<div class="wt-waist">时长</div>' +
        '<div class="wt-actions wt-head-actions">操作</div>' +
    '</div>';
    const reversed = [...records].reverse();
    reversed.forEach(function(r, i) {
        const origIndex = records.length - 1 - i;
        const dt = new Date(r.date);
        const countVal = (r.count || r.count === 0) ? r.count + '次' : '—';
        const durVal = (r.duration || r.duration === 0) ? r.duration + '分' : '—';
        html += '<div class="wt-row">' +
            '<div class="wt-date">' + formatDate(dt) + ' ' + dt.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }) + '</div>' +
            '<div class="wt-weight">' + countVal + '</div>' +
            '<div class="wt-waist">' + durVal + '</div>' +
            '<div class="wt-actions">' +
                '<button onclick="deleteMovementRecord(' + origIndex + ')" title="删除">🗑️</button>' +
            '</div>' +
        '</div>';
    });
    html += '</div>';
    recordsEl.innerHTML = html;
    recordsEl.classList.toggle('history-edit-mode', movementEditMode);

    const toggle = document.getElementById('movementEditToggle');
    if (toggle) toggle.textContent = movementEditMode ? '完成' : '编辑';
}

function getMovementPeriod(dateObj) {
    const h = dateObj.getHours();
    if (h < 12) return '早';
    if (h < 18) return '中';
    return '晚';
}

function renderMovementCalendar() {
    const year = movementCalendarMonth.getFullYear();
    const month = movementCalendarMonth.getMonth();
    const labelEl = document.getElementById('movementCalendarMonthLabel');
    if (labelEl) labelEl.textContent = year + '年' + (month + 1) + '月';

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const records = Storage.get('movementRecords', []);
    const today = new Date();

    // 按日期汇总当天胎动次数
    const dayCount = {};
    records.forEach(function(r) {
        const dt = new Date(r.date);
        const key = dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
        dayCount[key] = (dayCount[key] || 0) + (r.count || 0);
    });

    let html = '<div class="calendar-header">日</div><div class="calendar-header">一</div><div class="calendar-header">二</div><div class="calendar-header">三</div><div class="calendar-header">四</div><div class="calendar-header">五</div><div class="calendar-header">六</div>';
    for (let i = 0; i < firstDay; i++) {
        html += '<div></div>';
    }
    for (let d = 1; d <= daysInMonth; d++) {
        const dateStr = year + '-' + String(month + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
        const isToday = isSameDay(new Date(year, month, d), today);
        const cnt = dayCount[dateStr] || 0;
        html += '<div class="calendar-day ' + (isToday ? 'today' : '') + '" onclick="showMovementDayModal(\'' + dateStr + '\')">' +
            '<span class="calendar-day-num">' + d + '</span>' +
            (cnt > 0 ? '<span class="check-mark">' + cnt + '</span>' : '') +
        '</div>';
    }
    const calEl = document.getElementById('movementCalendar');
    if (calEl) calEl.innerHTML = html;
}

function changeMovementCalendarMonth(delta) {
    movementCalendarMonth = new Date(movementCalendarMonth.getFullYear(), movementCalendarMonth.getMonth() + delta, 1);
    renderMovementCalendar();
}

function showMovementDayModal(dateStr) {
    const records = Storage.get('movementRecords', []);
    const dayRecords = records.filter(function(r) {
        const dt = new Date(r.date);
        return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0') === dateStr;
    });

    function section(title, period) {
        const list = dayRecords.filter(function(r) { return getMovementPeriod(new Date(r.date)) === period; });
        let body;
        if (list.length === 0) {
            body = '<div class="mt-period-empty">—</div>';
        } else {
            body = list.map(function(r) {
                const dt = new Date(r.date);
                const time = dt.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
                return '<div class="mt-period-item">胎动 ' + r.count + '次 · 时长 ' + r.duration + '分 <span class="mt-period-time">' + time + '</span></div>';
            }).join('');
        }
        return '<div class="mt-period">' +
            '<div class="mt-period-title">' + title + '</div>' +
            body +
        '</div>';
    }

    showModal(dateStr + ' 胎动记录',
        '<div class="mt-day-wrap">' +
            section('🌅 早（12点前）', '早') +
            section('☀️ 中（12-18点）', '中') +
            section('🌙 晚（18点后）', '晚') +
        '</div>' +
        '<div class="modal-actions"><button class="btn-secondary" onclick="closeModal()">关闭</button></div>'
    );
}

function toggleMovementEditMode() {
    movementEditMode = !movementEditMode;
    renderMovementRecords();
}

function deleteMovementRecord(index) {
    if (!confirm('确定删除这条胎动记录吗？')) return;
    const records = Storage.get('movementRecords', []);
    records.splice(index, 1);
    Storage.set('movementRecords', records);
    renderMovementRecords();
}

function startMovementTimer() {
    if (movementTimerInterval) return;
    movementTimerRemaining = 60 * 60;
    currentMovementCount = 0;
    document.getElementById('movementCount').textContent = '0';
    document.getElementById('startTimerBtn').textContent = '计时中...';
    document.getElementById('startTimerBtn').disabled = true;
    updateMovementTimerDisplay();
    movementTimerInterval = setInterval(function() {
        movementTimerRemaining--;
        updateMovementTimerDisplay();
        if (movementTimerRemaining <= 0) { stopMovementTimer(); }
    }, 1000);
}

function updateMovementTimerDisplay() {
    const mins = Math.floor(movementTimerRemaining / 60);
    const secs = movementTimerRemaining % 60;
    document.getElementById('movementTimer').textContent = String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
}

function stopMovementTimer() {
    if (movementTimerInterval) { clearInterval(movementTimerInterval); movementTimerInterval = null; }
    document.getElementById('startTimerBtn').textContent = '开始60分钟计时';
    document.getElementById('startTimerBtn').disabled = false;
    if (currentMovementCount > 0) {
        const usedMinutes = Math.round((60 * 60 - movementTimerRemaining) / 60);
        const records = Storage.get('movementRecords', []);
        records.push({ date: new Date().toISOString(), count: currentMovementCount, duration: usedMinutes });
        Storage.set('movementRecords', records);
        renderMovementRecords();
    }
}

function resetMovement() {
    if (movementTimerInterval) { clearInterval(movementTimerInterval); movementTimerInterval = null; }
    movementTimerRemaining = 60 * 60;
    currentMovementCount = 0;
    document.getElementById('movementTimer').textContent = '60:00';
    document.getElementById('movementCount').textContent = '0';
    document.getElementById('startTimerBtn').textContent = '开始60分钟计时';
    document.getElementById('startTimerBtn').disabled = false;
}

function updateMovementDatetime() {
    const now = new Date();
    const dateStr = now.toLocaleString('zh-CN', {
        timeZone: 'Asia/Shanghai',
        month: '2-digit',
        day: '2-digit',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });
    const el = document.getElementById('movementDatetime');
    if (el) el.textContent = dateStr;
}

function startMovementDatetimeClock() {
    updateMovementDatetime();
    setInterval(updateMovementDatetime, 1000);
}

function recordMovement() {
    if (!movementTimerInterval) { startMovementTimer(); }
    currentMovementCount++;
    document.getElementById('movementCount').textContent = currentMovementCount;
}

function renderMonitorRecords() {
    const records = Storage.get('monitorRecords', []);
    const recordsEl = document.getElementById('monitorRecords');
    recordsEl.innerHTML = [...records].reverse().map(function(r, i) {
        const origIndex = records.length - 1 - i;
        return '<div class="monitor-record">' +
            '<div class="monitor-record-header">' +
                '<span class="monitor-record-date">' + formatDate(new Date(r.date)) + '</span>' +
                '<div style="display:flex;align-items:center;gap:8px;">' +
                    '<span class="monitor-record-time">' + (r.startTime || '') + '</span>' +
                    '<div class="movement-record-actions">' +
                        '<button onclick="editMonitorRecord(' + origIndex + ')" title="编辑">✏️</button>' +
                        '<button onclick="deleteMonitorRecord(' + origIndex + ')" title="删除">🗑️</button>' +
                    '</div>' +
                '</div>' +
            '</div>' +
            '<div class="monitor-record-details">' +
                '<div class="monitor-record-detail"><span class="monitor-record-detail-label">监护时长</span><span class="monitor-record-detail-value">' + r.duration + '分钟</span></div>' +
                '<div class="monitor-record-detail"><span class="monitor-record-detail-label">基线心率</span><span class="monitor-record-detail-value">' + r.heartRate + '次/分</span></div>' +
                '<div class="monitor-record-detail"><span class="monitor-record-detail-label">胎动次数</span><span class="monitor-record-detail-value">' + r.movementCount + '次</span></div>' +
                '<div class="monitor-record-detail"><span class="monitor-record-detail-label">宫缩</span><span class="monitor-record-detail-value">' + (r.contraction ? '有' : '无') + '</span></div>' +
            '</div>' +
            (r.doctorNote ? '<div class="monitor-record-note">医生评语: ' + r.doctorNote + '</div>' : '') +
            (r.note ? '<div class="monitor-record-note">备注: ' + r.note + '</div>' : '') +
        '</div>';
    }).join('') || '<div style="text-align:center;color:var(--text-light);padding:20px;">暂无记录</div>';
}

function editMonitorRecord(index) {
    const records = Storage.get('monitorRecords', []);
    const r = records[index];
    if (!r) return;
    showModal('编辑胎心监护记录',
        '<div class="modal-form">' +
            '<div class="input-row"><div class="input-group"><label>监护日期</label><input type="date" id="monitorDate" value="' + r.date + '"></div><div class="input-group"><label>开始时间</label><input type="time" id="monitorStartTime" value="' + (r.startTime || '') + '"></div></div>' +
            '<div class="input-row"><div class="input-group"><label>监护时长(分钟)</label><input type="number" id="monitorDuration" value="' + r.duration + '"></div><div class="input-group"><label>基线心率</label><input type="number" id="monitorHeartRate" value="' + r.heartRate + '"></div></div>' +
            '<div class="input-row"><div class="input-group"><label>胎动次数</label><input type="number" id="monitorMovementCount" value="' + r.movementCount + '"></div><div class="input-group"><label>有无宫缩</label><select id="monitorContraction"><option value="false"' + (!r.contraction ? ' selected' : '') + '>无</option><option value="true"' + (r.contraction ? ' selected' : '') + '>有</option></select></div></div>' +
            '<div class="input-group"><label>医生评语</label><input type="text" id="monitorDoctorNote" value="' + (r.doctorNote || '') + '"></div>' +
            '<div class="input-group"><label>个人备注</label><input type="text" id="monitorNote" value="' + (r.note || '') + '"></div>' +
            '<div class="modal-actions"><button class="btn-secondary" onclick="closeModal()">取消</button><button class="btn-primary" onclick="saveEditMonitorRecord(' + index + ')">保存</button></div>' +
        '</div>'
    );
}

function saveEditMonitorRecord(index) {
    const records = Storage.get('monitorRecords', []);
    records[index] = {
        ...records[index],
        date: document.getElementById('monitorDate').value,
        startTime: document.getElementById('monitorStartTime').value,
        duration: document.getElementById('monitorDuration').value,
        heartRate: document.getElementById('monitorHeartRate').value,
        movementCount: document.getElementById('monitorMovementCount').value,
        contraction: document.getElementById('monitorContraction').value === 'true',
        doctorNote: document.getElementById('monitorDoctorNote').value,
        note: document.getElementById('monitorNote').value
    };
    Storage.set('monitorRecords', records);
    closeModal();
    renderFetal();
}

function deleteMonitorRecord(index) {
    if (!confirm('确定删除这条胎心监护记录吗？')) return;
    const records = Storage.get('monitorRecords', []);
    records.splice(index, 1);
    Storage.set('monitorRecords', records);
    renderFetal();
}

function showAddMonitorModal() {
    showModal('添加胎心监护记录',
        '<div class="modal-form">' +
            '<div class="input-row"><div class="input-group"><label>监护日期</label><input type="date" id="monitorDate" value="' + formatDate(new Date()) + '"></div><div class="input-group"><label>开始时间</label><input type="time" id="monitorStartTime"></div></div>' +
            '<div class="input-row"><div class="input-group"><label>监护时长(分钟)</label><input type="number" id="monitorDuration" placeholder="20"></div><div class="input-group"><label>基线心率</label><input type="number" id="monitorHeartRate" placeholder="140"></div></div>' +
            '<div class="input-row"><div class="input-group"><label>胎动次数</label><input type="number" id="monitorMovementCount" placeholder="3"></div><div class="input-group"><label>有无宫缩</label><select id="monitorContraction"><option value="false">无</option><option value="true">有</option></select></div></div>' +
            '<div class="input-group"><label>医生评语</label><input type="text" id="monitorDoctorNote" placeholder="医生评价"></div>' +
            '<div class="input-group"><label>个人备注</label><input type="text" id="monitorNote" placeholder="个人备注"></div>' +
            '<div class="modal-actions"><button class="btn-secondary" onclick="closeModal()">取消</button><button class="btn-primary" onclick="addMonitorRecord()">保存</button></div>' +
        '</div>'
    );
}

function addMonitorRecord() {
    const records = Storage.get('monitorRecords', []);
    records.push({
        id: Date.now(),
        date: document.getElementById('monitorDate').value,
        startTime: document.getElementById('monitorStartTime').value,
        duration: document.getElementById('monitorDuration').value,
        heartRate: document.getElementById('monitorHeartRate').value,
        movementCount: document.getElementById('monitorMovementCount').value,
        contraction: document.getElementById('monitorContraction').value === 'true',
        doctorNote: document.getElementById('monitorDoctorNote').value,
        note: document.getElementById('monitorNote').value
    });
    Storage.set('monitorRecords', records);
    closeModal();
    renderFetal();
}

// ===== 产检 =====
function renderCheckup() {
    const appointments = Storage.get('appointments', []);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcoming = appointments
        .filter(a => {
            const aDate = new Date(a.date + 'T00:00:00');
            aDate.setHours(0, 0, 0, 0);
            return aDate >= today;
        })
        .sort((a, b) => new Date(a.date) - new Date(b.date))[0];

    if (upcoming) {
        const apptDate = new Date(upcoming.date + 'T00:00:00');
        apptDate.setHours(0, 0, 0, 0);
        const daysTo = Math.round((apptDate - today) / (1000 * 60 * 60 * 24));
        document.getElementById('checkupCountdown').textContent = daysTo === 0 ? '今天' : daysTo + '天';
        document.getElementById('checkupDetail').textContent = upcoming.date + ' · ' + upcoming.hospital + ' · ' + upcoming.project;
    } else {
        document.getElementById('checkupCountdown').textContent = '--';
        document.getElementById('checkupDetail').textContent = '暂无预约';
    }

    renderCheckupSchedule();

    const appointmentList = document.getElementById('appointmentList');
    appointmentList.innerHTML = [...appointments].sort((a, b) => new Date(a.date) - new Date(b.date)).map(a => {
        const date = new Date(a.date + 'T00:00:00');
        date.setHours(0, 0, 0, 0);
        const daysTo = Math.round((date - today) / (1000 * 60 * 60 * 24));
        return '<div class="appointment-item">' +
            '<div class="appointment-item-left">' +
                '<div class="appointment-item-date"><div class="appointment-item-date-day">' + date.getDate() + '</div><div class="appointment-item-date-month">' + (date.getMonth() + 1) + '月</div></div>' +
                '<div class="appointment-item-info"><div class="appointment-item-hospital">' + a.hospital + '</div><div class="appointment-item-project">' + a.project + ' · ' + (a.time || '待定') + '</div></div>' +
            '</div>' +
            '<div class="appointment-item-right">' +
                '<div class="appointment-item-countdown">' + (daysTo === 0 ? '今天' : daysTo > 0 ? daysTo + '天后' : '已过期') + '</div>' +
                '<button class="appointment-item-delete" onclick="deleteAppointment(' + a.id + ')">删除</button>' +
            '</div>' +
        '</div>';
    }).join('') || '<div style="text-align:center;color:var(--text-light);padding:20px;">暂无预约</div>';
}

function renderCheckupSchedule() {
    const lmp = new Date(Storage.get('lmpDate', DEFAULT_DATA.lmpDate));
    const today = new Date();
    const diffDays = Math.floor((today - lmp) / (1000 * 60 * 60 * 24));
    const currentWeek = Math.floor(diffDays / 7);

    let currentScheduleIdx = -1;
    if (diffDays >= 0) {
        if (currentWeek < 14) currentScheduleIdx = 0;
        else if (currentWeek < 20) currentScheduleIdx = 1;
        else if (currentWeek < 25) currentScheduleIdx = 2;
        else if (currentWeek < 29) currentScheduleIdx = 3;
        else if (currentWeek < 33) currentScheduleIdx = 4;
        else if (currentWeek < 37) currentScheduleIdx = 5;
        else currentScheduleIdx = 6;
    }

    const scheduleEl = document.getElementById('checkupSchedule');
    scheduleEl.innerHTML = CHECKUP_SCHEDULE.map(function(s, i) {
        const isDone = i < currentScheduleIdx;
        const isCurrent = i === currentScheduleIdx;
        return '<div class="schedule-item' + (isCurrent ? ' current' : '') + (isDone ? ' schedule-item-done' : '') + '">' +
            '<div class="schedule-num">' + s.num + '</div>' +
            '<div class="schedule-info"><div class="schedule-time">' + s.weekRange + (isDone ? ' ✓' : '') + (isCurrent ? ' ← 当前' : '') + '</div><div class="schedule-content">' + s.content + '</div></div>' +
        '</div>';
    }).join('');
}

// ===== 产检报告 - 智能识别 =====
function renderReports() {
    const reports = Storage.get('reports', []);
    const reportList = document.getElementById('reportList');
    reportList.innerHTML = [...reports].reverse().map(function(r) {
        return '<div class="report-item">' +
            '<div class="report-item-header">' +
                '<span class="report-item-title">' + (r.title || '产检报告') + '</span>' +
                '<div style="display:flex;align-items:center;gap:8px;">' +
                    '<span class="report-item-date">' + r.date + '</span>' +
                    '<div class="report-item-actions">' +
                        '<button onclick="editReport(' + r.id + ')" title="编辑">✏️</button>' +
                        '<button onclick="deleteReport(' + r.id + ')" title="删除">🗑️</button>' +
                    '</div>' +
                '</div>' +
            '</div>' +
            (r.images && r.images.length > 0 ? '<div class="report-images">' + r.images.map(function(img) { return '<img src="' + img + '" onclick="openImageViewer(\'' + img + '\')">'; }).join('') + '</div>' : '') +
            (r.bpd || r.hc || r.ac || r.fl || r.estWeight ? '<div class="report-item-metrics">' +
                buildReportMetric('BPD双顶径', r.bpd, getStandardRef(r.week, 'bpd'), 'cm') +
                buildReportMetric('HC头围', r.hc, getStandardRef(r.week, 'hc'), 'cm') +
                buildReportMetric('AC腹围', r.ac, getStandardRef(r.week, 'ac'), 'cm') +
                buildReportMetric('FL股骨长', r.fl, getStandardRef(r.week, 'fl'), 'cm') +
                buildReportMetric('预估体重', r.estWeight, getStandardRef(r.week, 'weight'), 'g') +
            '</div>' : '') +
            (r.note ? '<div style="margin-top:8px;font-size:13px;color:var(--text-secondary);">' + r.note + '</div>' : '') +
        '</div>';
    }).join('') || '<div style="text-align:center;color:var(--text-light);padding:20px;">暂无报告</div>';

    if (reportEditMode) {
        reportList.classList.add('reports-edit-mode');
        document.getElementById('reportEditToggle').textContent = '完成';
    } else {
        reportList.classList.remove('reports-edit-mode');
        document.getElementById('reportEditToggle').textContent = '编辑';
    }
}

function buildReportMetric(label, value, refStr, unit) {
    const val = value ? parseFloat(value) : null;
    const refVal = refStr && refStr !== '--' ? parseFloat(refStr) : null;
    let statusClass = 'metric-normal';

    if (val !== null && refVal !== null && !isNaN(val) && !isNaN(refVal) && refVal !== 0) {
        if (unit === 'cm') {
            // 胎儿大小四项指标：±0.5cm 属于正常波动，无需标记异常颜色
            const diff = Math.abs(val - refVal);
            if (diff > 0.5) {
                statusClass = 'metric-severe';
            }
        } else {
            const deviation = Math.abs((val - refVal) / refVal);
            if (deviation > 0.10) {
                statusClass = 'metric-severe';
            } else if (deviation > 0.05) {
                statusClass = 'metric-mild';
            }
        }
    }

    return '<div class="report-metric">' +
        '<div class="report-metric-label">' + label + '</div>' +
        '<div class="report-metric-value ' + statusClass + '">' + (value || '--') + unit + '</div>' +
        '<div class="report-metric-ref">参考: ' + (refStr || '--') + '</div>' +
    '</div>';
}

function toggleReportEditMode() {
    reportEditMode = !reportEditMode;
    renderReports();
}

function editReport(id) {
    const reports = Storage.get('reports', []);
    const r = reports.find(x => x.id === id);
    if (!r) return;
    tempReportImages = r.images ? [...r.images] : [];

    showModal('编辑产检报告',
        '<div class="modal-form">' +
            '<div class="input-group"><label>报告日期</label><input type="date" id="reportDate" value="' + r.date + '"></div>' +
            '<div class="input-row"><div class="input-group"><label>报告标题</label><input type="text" id="reportTitle" value="' + (r.title || '') + '"></div><div class="input-group"><label>当前孕周</label><input type="number" id="reportWeek" min="1" max="42" value="' + (r.week || '') + '"></div></div>' +
            '<div class="input-row"><div class="input-group"><label>双顶径BPD (cm)</label><input type="number" id="reportBPD" step="0.01" value="' + (r.bpd || '') + '"></div><div class="input-group"><label>头围HC (cm)</label><input type="number" id="reportHC" step="0.01" value="' + (r.hc || '') + '"></div></div>' +
            '<div class="input-row"><div class="input-group"><label>腹围AC (cm)</label><input type="number" id="reportAC" step="0.01" value="' + (r.ac || '') + '"></div><div class="input-group"><label>股骨长FL (cm)</label><input type="number" id="reportFL" step="0.01" value="' + (r.fl || '') + '"></div></div>' +
            '<div class="input-group"><label>预估体重 (g)</label><input type="number" id="reportEstWeight" value="' + (r.estWeight || '') + '"></div>' +
            '<div class="input-group"><label>报告图片</label><div class="image-upload-area" onclick="document.getElementById(\'reportImageInput\').click()">📷 点击上传图片</div><div class="image-preview-list" id="reportImagePreview">' +
                tempReportImages.map(function(img, i) { return '<div class="image-preview-item"><img src="' + img + '" onclick="openImageViewer(\'' + img + '\')"><button class="remove-btn" onclick="removeReportImage(' + i + ')">✕</button></div>'; }).join('') +
            '</div></div>' +
            '<div class="input-group"><label>备注</label><input type="text" id="reportNote" value="' + (r.note || '') + '"></div>' +
            '<div class="modal-actions"><button class="btn-secondary" onclick="closeModal()">取消</button><button class="btn-primary" onclick="saveEditReport(' + id + ')">保存</button></div>' +
        '</div>'
    );
}

function saveEditReport(id) {
    const reports = Storage.get('reports', []);
    const r = reports.find(x => x.id === id);
    if (!r) return;
    r.date = document.getElementById('reportDate').value;
    r.title = document.getElementById('reportTitle').value;
    r.week = document.getElementById('reportWeek').value;
    r.bpd = document.getElementById('reportBPD').value;
    r.hc = document.getElementById('reportHC').value;
    r.ac = document.getElementById('reportAC').value;
    r.fl = document.getElementById('reportFL').value;
    r.estWeight = document.getElementById('reportEstWeight').value;
    r.images = tempReportImages.length > 0 ? tempReportImages : null;
    r.note = document.getElementById('reportNote').value;
    Storage.set('reports', reports);
    tempReportImages = [];
    closeModal();
    renderReports();
}

function getStandardRef(week, type) {
    if (!week) return '--';
    const w = parseInt(week);
    const standards = { bpd: BPD_STANDARD, hc: HC_STANDARD, ac: AC_STANDARD, fl: FL_STANDARD, weight: EST_WEIGHT_STANDARD };
    const data = standards[type];
    if (!data) return '--';
    const keys = Object.keys(data).map(Number).sort((a,b) => a-b);
    let ref = data[keys[0]];
    for (let k of keys) { if (w >= k) ref = data[k]; }
    const unit = type === 'weight' ? 'g' : 'cm';
    return ref + unit;
}

function deleteReport(id) {
    if (!confirm('确定删除这条报告吗？')) return;
    const reports = Storage.get('reports', []).filter(r => r.id !== id);
    Storage.set('reports', reports);
    renderReports();
}

function showAddAppointmentModal() {
    showModal('添加产检预约',
        '<div class="modal-form">' +
            '<div class="input-row"><div class="input-group"><label>预约日期</label><input type="date" id="appointmentDate" value="' + formatDate(new Date()) + '"></div><div class="input-group"><label>预约时间</label><input type="time" id="appointmentTime"></div></div>' +
            '<div class="input-group"><label>医院</label><input type="text" id="appointmentHospital" placeholder="例如：妇幼保健院"></div>' +
            '<div class="input-group"><label>检查项目</label><select id="appointmentProject">' +
                '<option value="建卡NT检查">建卡NT检查</option><option value="唐氏筛查">唐氏筛查</option><option value="大排畸B超">大排畸B超</option>' +
                '<option value="OGTT糖耐量">OGTT糖耐量</option><option value="胎位检查">胎位检查</option><option value="胎心监护">胎心监护</option>' +
                '<option value="B超">B超</option><option value="血常规">血常规</option><option value="其他">其他</option>' +
            '</select></div>' +
            '<div class="modal-actions"><button class="btn-secondary" onclick="closeModal()">取消</button><button class="btn-primary" onclick="addAppointment()">保存</button></div>' +
        '</div>'
    );
}

function addAppointment() {
    const appointments = Storage.get('appointments', []);
    appointments.push({
        id: Date.now(),
        date: document.getElementById('appointmentDate').value,
        time: document.getElementById('appointmentTime').value,
        hospital: document.getElementById('appointmentHospital').value,
        project: document.getElementById('appointmentProject').value
    });
    Storage.set('appointments', appointments);
    closeModal();
    renderCheckup();
}

function deleteAppointment(id) {
    if (!confirm('确定删除这个预约吗？')) return;
    const appointments = Storage.get('appointments', []).filter(a => a.id !== id);
    Storage.set('appointments', appointments);
    renderCheckup();
}

// ===== 产检报告 - 新增 =====
function showAddReportModal() {
    const lmp = new Date(Storage.get('lmpDate', DEFAULT_DATA.lmpDate));
    const today = new Date();
    const currentWeek = Math.floor((today - lmp) / (1000 * 60 * 60 * 24) / 7);
    tempReportImages = [];

    showModal('记录产检报告',
        '<div class="modal-form">' +
            '<div class="input-group"><label>报告日期</label><input type="date" id="reportDate" value="' + formatDate(new Date()) + '"></div>' +
            '<div class="input-row"><div class="input-group"><label>报告标题</label><input type="text" id="reportTitle" placeholder="例如：大排畸B超"></div><div class="input-group"><label>当前孕周</label><input type="number" id="reportWeek" min="1" max="42" value="' + (currentWeek || '') + '" placeholder="例如：24"></div></div>' +
            '<div class="input-row"><div class="input-group"><label>双顶径BPD (cm)</label><input type="number" id="reportBPD" step="0.01" placeholder="例如：5.2"></div><div class="input-group"><label>头围HC (cm)</label><input type="number" id="reportHC" step="0.01" placeholder="例如：18.0"></div></div>' +
            '<div class="input-row"><div class="input-group"><label>腹围AC (cm)</label><input type="number" id="reportAC" step="0.01" placeholder="例如：18.5"></div><div class="input-group"><label>股骨长FL (cm)</label><input type="number" id="reportFL" step="0.01" placeholder="例如：3.8"></div></div>' +
            '<div class="input-group"><label>预估体重 (g)</label><input type="number" id="reportEstWeight" placeholder="例如：350"></div>' +
            '<div class="input-group"><label>报告图片（从相册选择）</label><div class="image-upload-area" onclick="document.getElementById(\'reportImageInput\').click()">📷 点击上传图片</div><div class="image-preview-list" id="reportImagePreview"></div></div>' +
            '<div class="input-group"><label>备注</label><input type="text" id="reportNote" placeholder="其他备注"></div>' +
            '<div class="modal-actions"><button class="btn-secondary" onclick="closeModal()">取消</button><button class="btn-primary" onclick="addReport()">保存</button></div>' +
        '</div>'
    );
}

function handleReportImageSelect(event) {
    const files = Array.from(event.target.files);
    files.forEach(function(file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            tempReportImages.push(e.target.result);
            renderReportImagePreview();
        };
        reader.readAsDataURL(file);
    });
    event.target.value = '';
}

function renderReportImagePreview() {
    const el = document.getElementById('reportImagePreview');
    if (!el) return;
    el.innerHTML = tempReportImages.map(function(img, i) {
        return '<div class="image-preview-item"><img src="' + img + '" onclick="openImageViewer(\'' + img + '\')"><button class="remove-btn" onclick="removeReportImage(' + i + ')">✕</button></div>';
    }).join('');
}

function removeReportImage(index) {
    tempReportImages.splice(index, 1);
    renderReportImagePreview();
}

function addReport() {
    const reports = Storage.get('reports', []);
    reports.push({
        id: Date.now(),
        date: document.getElementById('reportDate').value,
        title: document.getElementById('reportTitle').value,
        week: document.getElementById('reportWeek').value,
        bpd: document.getElementById('reportBPD').value,
        hc: document.getElementById('reportHC').value,
        ac: document.getElementById('reportAC').value,
        fl: document.getElementById('reportFL').value,
        estWeight: document.getElementById('reportEstWeight').value,
        images: tempReportImages.length > 0 ? tempReportImages : null,
        note: document.getElementById('reportNote').value
    });
    Storage.set('reports', reports);
    tempReportImages = [];
    closeModal();
    renderReports();
}

// ===== 图片查看器 =====
function openImageViewer(src) {
    document.getElementById('imageViewerImg').src = src;
    document.getElementById('imageViewerOverlay').classList.add('active');
}

function closeImageViewer() {
    document.getElementById('imageViewerOverlay').classList.remove('active');
    document.getElementById('imageViewerImg').src = '';
}

// ===== 记账 =====
function renderAccounting() {
    const transactions = Storage.get('transactions', []);
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    const monthTransactions = transactions.filter(function(t) {
        const d = new Date(t.date);
        return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    const monthIncome = monthTransactions.filter(function(t) { return t.type === 'income'; }).reduce(function(sum, t) { return sum + t.amount; }, 0);
    const monthExpense = monthTransactions.filter(function(t) { return t.type === 'expense'; }).reduce(function(sum, t) { return sum + t.amount; }, 0);
    const totalExpense = transactions.filter(function(t) { return t.type === 'expense'; }).reduce(function(sum, t) { return sum + t.amount; }, 0);

    document.getElementById('totalExpense').textContent = '¥' + totalExpense.toFixed(2);
    document.getElementById('monthIncome').textContent = '¥' + monthIncome.toFixed(2);
    document.getElementById('monthExpense').textContent = '¥' + monthExpense.toFixed(2);

    const categories = Storage.get('customCategories', DEFAULT_DATA.customCategories);
    const categoryGrid = document.getElementById('categoryGrid');
    categoryGrid.innerHTML = categories.map(function(c) {
        return '<div class="category-item" onclick="quickAddTransaction(\'' + c.name + '\', \'expense\')"><span class="category-icon">' + c.icon + '</span><span class="category-name">' + c.name + '</span></div>';
    }).join('');

    const months = [...new Set(transactions.map(function(t) { return t.date.substring(0, 7); }))].sort().reverse();
    const monthFilter = document.getElementById('billMonthFilter');
    monthFilter.innerHTML = months.map(function(m) { return '<option value="' + m + '">' + m + '</option>'; }).join('') || '<option value="">无记录</option>';

    renderBills();
    renderStats();
}

function renderBills() {
    const transactions = Storage.get('transactions', []);
    const typeFilter = document.getElementById('billTypeFilter')?.value || 'all';
    const monthFilter = document.getElementById('billMonthFilter')?.value || '';

    let filtered = transactions;
    if (typeFilter !== 'all') { filtered = filtered.filter(function(t) { return t.type === typeFilter; }); }
    if (monthFilter) { filtered = filtered.filter(function(t) { return t.date.startsWith(monthFilter); }); }

    const billList = document.getElementById('billList');
    billList.innerHTML = [...filtered].reverse().map(function(t) {
        const origIndex = transactions.indexOf(t);
        return '<div class="bill-item">' +
            '<div class="bill-item-left"><div class="bill-item-name">' + t.name + '</div><div class="bill-item-meta">' + t.date + ' · ' + t.category + (t.note ? ' · ' + t.note : '') + '</div></div>' +
            '<div class="bill-item-right"><div class="bill-item-amount ' + t.type + '">' + (t.type === 'income' ? '+' : '-') + '¥' + t.amount.toFixed(2) + '</div>' +
                '<div class="bill-item-actions"><button onclick="editTransaction(' + origIndex + ')" title="修改金额">✏️</button><button onclick="deleteTransaction(' + origIndex + ')" title="删除">🗑️</button></div>' +
            '</div>' +
        '</div>';
    }).join('') || '<div style="text-align:center;color:var(--text-light);padding:20px;">暂无账单</div>';
}

function editTransaction(index) {
    const transactions = Storage.get('transactions', []);
    const t = transactions[index];
    if (!t) return;

    showModal('修改账单',
        '<div class="modal-form">' +
            '<div class="input-group"><label>金额</label><input type="number" id="editTransAmount" step="0.01" value="' + t.amount + '"></div>' +
            '<div class="input-group"><label>名称</label><input type="text" id="editTransName" value="' + t.name + '"></div>' +
            '<div class="input-group"><label>日期</label><input type="date" id="editTransDate" value="' + t.date + '"></div>' +
            '<div class="input-group"><label>备注</label><input type="text" id="editTransNote" value="' + (t.note || '') + '"></div>' +
            '<div class="modal-actions"><button class="btn-secondary" onclick="closeModal()">取消</button><button class="btn-primary" onclick="saveEditTransaction(' + index + ')">保存</button></div>' +
        '</div>'
    );
}

function saveEditTransaction(index) {
    const transactions = Storage.get('transactions', []);
    const amount = parseFloat(document.getElementById('editTransAmount').value);
    const name = document.getElementById('editTransName').value.trim();
    const date = document.getElementById('editTransDate').value;
    const note = document.getElementById('editTransNote').value;

    if (!amount || isNaN(amount) || !name) { alert('请填写完整信息'); return; }

    transactions[index].amount = amount;
    transactions[index].name = name;
    transactions[index].date = date;
    transactions[index].note = note;
    Storage.set('transactions', transactions);
    closeModal();
    renderAccounting();
}

function deleteTransaction(index) {
    if (!confirm('确定删除这条账单吗？')) return;
    const transactions = Storage.get('transactions', []);
    transactions.splice(index, 1);
    Storage.set('transactions', transactions);
    renderAccounting();
}

function renderStats() {
    const transactions = Storage.get('transactions', []);
    const today = new Date();

    let filtered = transactions;
    if (statsPeriod === 'month') {
        filtered = transactions.filter(function(t) {
            const d = new Date(t.date);
            return d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
        });
    } else if (statsPeriod === 'year') {
        filtered = transactions.filter(function(t) { return new Date(t.date).getFullYear() === today.getFullYear(); });
    }

    const expenses = filtered.filter(function(t) { return t.type === 'expense'; });
    const categoryData = {};
    expenses.forEach(function(t) { categoryData[t.category] = (categoryData[t.category] || 0) + t.amount; });

    const pieCtx = document.getElementById('expensePieChart');
    if (expensePieChart) expensePieChart.destroy();

    if (Object.keys(categoryData).length === 0) {
        expensePieChart = new Chart(pieCtx, {
            type: 'doughnut',
            data: { labels: ['暂无数据'], datasets: [{ data: [1], backgroundColor: ['#e8e0d5'] }] },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right' } } }
        });
    } else {
        expensePieChart = new Chart(pieCtx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(categoryData),
                datasets: [{ data: Object.values(categoryData), backgroundColor: ['#8fb9a8', '#e8d5b7', '#d4c5e8', '#c5d8e8', '#e8c5c5', '#c5e8d4', '#e8e8c5', '#d4d4d4'] }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right' } } }
        });
    }

    const trendData = {};
    for (let i = 6; i >= 0; i--) {
        const d = new Date(today - i * 24 * 60 * 60 * 1000);
        trendData[formatDate(d)] = 0;
    }
    expenses.forEach(function(t) {
        if (trendData[t.date] !== undefined) { trendData[t.date] += t.amount; }
    });

    const trendCtx = document.getElementById('expenseTrendChart');
    if (expenseTrendChart) expenseTrendChart.destroy();
    expenseTrendChart = new Chart(trendCtx, {
        type: 'bar',
        data: { labels: Object.keys(trendData), datasets: [{ label: '支出', data: Object.values(trendData), backgroundColor: '#8fb9a8' }] },
        options: { responsive: true, maintainAspectRatio: false }
    });

    const ranking = Object.entries(categoryData).sort(function(a, b) { return b[1] - a[1]; });
    document.getElementById('expenseRanking').innerHTML = ranking.map(function(r, i) {
        return '<div class="ranking-item"><div class="ranking-rank' + (i < 3 ? ' top' : '') + '">' + (i + 1) + '</div><div class="ranking-name">' + r[0] + '</div><div class="ranking-amount">¥' + r[1].toFixed(2) + '</div></div>';
    }).join('') || '<div style="text-align:center;color:var(--text-light);padding:20px;">暂无数据</div>';
}

function changeStatsPeriod(period, event) {
    statsPeriod = period;
    document.querySelectorAll('.stats-tab').forEach(function(t) { t.classList.remove('active'); });
    event.target.classList.add('active');
    renderStats();
}

function showTransactionModal(type) {
    const typeName = type === 'income' ? '收入' : '支出';
    const customCats = Storage.get('customCategories', DEFAULT_DATA.customCategories);
    const categories = type === 'expense' ? customCats.map(function(c) { return c.name; }) : ['工资', '奖金', '红包', '其他'];

    showModal('记' + typeName,
        '<div class="modal-form">' +
            '<div class="input-group"><label>金额</label><input type="number" id="transAmount" step="0.01" placeholder="0.00"></div>' +
            '<div class="input-group"><label>名称</label><input type="text" id="transName" placeholder="例如：大排畸B超"></div>' +
            '<div class="input-group"><label>分类</label><select id="transCategory">' + categories.map(function(c) { return '<option value="' + c + '">' + c + '</option>'; }).join('') + '</select></div>' +
            '<div class="input-group"><label>日期</label><input type="date" id="transDate" value="' + formatDate(new Date()) + '"></div>' +
            '<div class="input-group"><label>备注</label><input type="text" id="transNote" placeholder="可选"></div>' +
            '<div class="modal-actions"><button class="btn-secondary" onclick="closeModal()">取消</button><button class="btn-primary" onclick="addTransaction(\'' + type + '\')">保存</button></div>' +
        '</div>'
    );
}

function quickAddTransaction(category, type) {
    showTransactionModal(type);
    setTimeout(function() {
        const select = document.getElementById('transCategory');
        if (select) select.value = category;
    }, 100);
}

function addTransaction(type) {
    const amount = parseFloat(document.getElementById('transAmount').value);
    const name = document.getElementById('transName').value.trim();
    const category = document.getElementById('transCategory').value;
    const date = document.getElementById('transDate').value;
    const note = document.getElementById('transNote').value;

    if (!amount || isNaN(amount) || !name) { alert('请填写完整信息'); return; }

    const transactions = Storage.get('transactions', []);
    transactions.push({ id: Date.now(), type, amount, name, category, date, note });
    Storage.set('transactions', transactions);
    closeModal();
    renderAccounting();
}

function showCategoryManagerModal() {
    const categories = Storage.get('customCategories', DEFAULT_DATA.customCategories);
    showModal('管理快捷分类',
        '<div class="modal-form">' +
            '<div class="category-manager-list" id="categoryManagerList">' +
                categories.map(function(c, i) {
                    return '<div class="category-manager-item"><input type="text" class="cat-name-input" value="' + c.name + '" data-index="' + i + '"><input type="text" class="cat-icon-input" value="' + c.icon + '" data-index="' + i + '" placeholder="图标" style="width:50px;text-align:center;"><button class="btn-text" onclick="deleteCategory(' + i + ')" style="color:var(--danger);">删除</button></div>';
                }).join('') +
            '</div>' +
            '<div class="input-row"><div class="input-group"><label>名称</label><input type="text" id="newCatName" placeholder="分类名称"></div><div class="input-group"><label>图标</label><input type="text" id="newCatIcon" placeholder="🏥"></div></div>' +
            '<button class="btn-secondary" onclick="addCategory()" style="width:100%;">+ 添加新分类</button>' +
            '<div class="modal-actions"><button class="btn-secondary" onclick="closeModal()">取消</button><button class="btn-primary" onclick="saveCategories()">保存全部</button></div>' +
        '</div>'
    );
}

function addCategory() {
    const name = document.getElementById('newCatName').value.trim();
    const icon = document.getElementById('newCatIcon').value.trim() || '📦';
    if (!name) return;
    const categories = Storage.get('customCategories', DEFAULT_DATA.customCategories);
    categories.push({ name, icon });
    Storage.set('customCategories', categories);
    document.getElementById('newCatName').value = '';
    document.getElementById('newCatIcon').value = '';
    showCategoryManagerModal();
}

function deleteCategory(index) {
    if (!confirm('确定删除这个分类吗？')) return;
    const categories = Storage.get('customCategories', DEFAULT_DATA.customCategories);
    categories.splice(index, 1);
    Storage.set('customCategories', categories);
    showCategoryManagerModal();
}

function saveCategories() {
    const nameInputs = document.querySelectorAll('.cat-name-input');
    const iconInputs = document.querySelectorAll('.cat-icon-input');
    const categories = [];
    nameInputs.forEach(function(input, i) {
        const name = input.value.trim();
        if (name) { categories.push({ name: name, icon: iconInputs[i]?.value?.trim() || '📦' }); }
    });
    Storage.set('customCategories', categories);
    closeModal();
    renderAccounting();
}

// ===== 物品准备 =====
function renderItems() {
    const items = Storage.get('items', DEFAULT_DATA.items);
    const categories = {
        mom: ['momItems', 'wardItems', 'docItems', 'miscItems'],
        baby: ['babyEssential', 'babyFeeding', 'babyCare', 'babyClothes', 'babyTravel', 'babyMedicine']
    };

    Object.entries(categories).forEach(function(entry) {
        const tab = entry[0];
        const lists = entry[1];
        lists.forEach(function(listKey) {
            const el = document.getElementById(listKey);
            if (!el) return;
            const list = items[tab][listKey] || [];
            el.innerHTML = list.map(function(item, index) {
                return '<div class="item-row' + (item.checked ? ' checked' : '') + '">' +
                    '<div class="item-checkbox' + (item.checked ? ' checked' : '') + '" onclick="toggleItem(\'' + tab + '\', \'' + listKey + '\', ' + index + ')">' + (item.checked ? '✓' : '') + '</div>' +
                    '<span class="item-name">' + item.name + '</span>' +
                    (item.stock !== undefined ? '<div style="display:flex;align-items:center;gap:4px;"><button onclick="adjustStock(\'' + tab + '\', \'' + listKey + '\', ' + index + ', -1)" style="background:none;border:none;cursor:pointer;font-size:16px;">-</button><span style="font-size:12px;min-width:20px;text-align:center;">' + item.stock + '</span><button onclick="adjustStock(\'' + tab + '\', \'' + listKey + '\', ' + index + ', 1)" style="background:none;border:none;cursor:pointer;font-size:16px;">+</button></div>' : '') +
                    '<button class="item-delete" onclick="deleteItem(\'' + tab + '\', \'' + listKey + '\', ' + index + ')">🗑️</button>' +
                '</div>';
            }).join('');
        });
    });
}

function toggleItem(tab, listKey, index) {
    const items = Storage.get('items', DEFAULT_DATA.items);
    items[tab][listKey][index].checked = !items[tab][listKey][index].checked;
    Storage.set('items', items);
    renderItems();
}

function adjustStock(tab, listKey, index, delta) {
    const items = Storage.get('items', DEFAULT_DATA.items);
    items[tab][listKey][index].stock = Math.max(0, (items[tab][listKey][index].stock || 0) + delta);
    Storage.set('items', items);
    renderItems();
}

function deleteItem(tab, listKey, index) {
    if (!confirm('确定删除这个物品吗？')) return;
    const items = Storage.get('items', DEFAULT_DATA.items);
    items[tab][listKey].splice(index, 1);
    Storage.set('items', items);
    renderItems();
}

function showAddItemModal(tab, listKey) {
    showModal('添加物品',
        '<div class="modal-form"><div class="input-group"><label>物品名称</label><input type="text" id="newItemName" placeholder="物品名称"></div>' +
        '<div class="modal-actions"><button class="btn-secondary" onclick="closeModal()">取消</button><button class="btn-primary" onclick="addItem(\'' + tab + '\', \'' + listKey + '\')">添加</button></div></div>'
    );
}

function addItem(tab, listKey) {
    const name = document.getElementById('newItemName').value.trim();
    if (!name) return;
    const items = Storage.get('items', DEFAULT_DATA.items);
    items[tab][listKey].push({ name, checked: false, status: '待选购', stock: 0 });
    Storage.set('items', items);
    closeModal();
    renderItems();
}

// ===== 备忘录 =====
function renderMemos() {
    const memos = Storage.get('memos', []);
    const memoList = document.getElementById('memoList');
    memoList.innerHTML = [...memos].reverse().map(function(m) {
        return '<div class="memo-item">' +
            '<div class="memo-item-header"><span class="memo-item-date">' + formatDate(new Date(m.date)) + ' ' + new Date(m.date).toLocaleTimeString('zh-CN') + '</span>' +
                '<div class="memo-item-actions"><button onclick="editMemo(' + m.id + ')">✏️</button><button onclick="deleteMemo(' + m.id + ')">🗑️</button></div>' +
            '</div>' +
            '<div class="memo-item-content">' + escapeHtml(m.content) + '</div>' +
            (m.images && m.images.length > 0 ? '<div class="memo-item-images">' + m.images.map(function(img) { return '<img src="' + img + '" onclick="openImageViewer(\'' + img + '\')">'; }).join('') + '</div>' : '') +
        '</div>';
    }).join('') || '<div style="text-align:center;color:var(--text-light);padding:40px;">暂无备忘录</div>';
}

function showAddMemoModal() {
    tempMemoImages = [];
    showModal('新建备忘录',
        '<div class="modal-form">' +
            '<div class="input-group"><label>内容</label><textarea id="memoContent" placeholder="记录重要事项..."></textarea></div>' +
            '<div class="input-group"><label>图片（从相册选择）</label><div class="image-upload-area" onclick="document.getElementById(\'memoImageInput\').click()">📷 点击上传图片</div><div class="image-preview-list" id="memoImagePreview"></div></div>' +
            '<div class="modal-actions"><button class="btn-secondary" onclick="closeModal()">取消</button><button class="btn-primary" onclick="addMemo()">保存</button></div>' +
        '</div>'
    );
}

function handleMemoImageSelect(event) {
    const files = Array.from(event.target.files);
    files.forEach(function(file) {
        const reader = new FileReader();
        reader.onload = function(e) { tempMemoImages.push(e.target.result); renderMemoImagePreview(); };
        reader.readAsDataURL(file);
    });
    event.target.value = '';
}

function renderMemoImagePreview() {
    const el = document.getElementById('memoImagePreview');
    if (!el) return;
    el.innerHTML = tempMemoImages.map(function(img, i) {
        return '<div class="image-preview-item"><img src="' + img + '" onclick="openImageViewer(\'' + img + '\')"><button class="remove-btn" onclick="removeMemoImage(' + i + ')">✕</button></div>';
    }).join('');
}

function removeMemoImage(index) {
    tempMemoImages.splice(index, 1);
    renderMemoImagePreview();
}

function addMemo() {
    const content = document.getElementById('memoContent').value.trim();
    if (!content) return;
    const memos = Storage.get('memos', []);
    memos.push({ id: Date.now(), date: new Date().toISOString(), content, images: tempMemoImages.length > 0 ? tempMemoImages : null });
    Storage.set('memos', memos);
    tempMemoImages = [];
    closeModal();
    renderMemos();
}

function editMemo(id) {
    const memos = Storage.get('memos', []);
    const memo = memos.find(function(m) { return m.id === id; });
    if (!memo) return;
    tempMemoImages = memo.images ? [...memo.images] : [];

    showModal('编辑备忘录',
        '<div class="modal-form">' +
            '<div class="input-group"><label>内容</label><textarea id="editMemoContent">' + escapeHtml(memo.content) + '</textarea></div>' +
            '<div class="input-group"><label>图片</label><div class="image-upload-area" onclick="document.getElementById(\'memoImageInput\').click()">📷 点击上传图片</div><div class="image-preview-list" id="memoImagePreview">' +
                tempMemoImages.map(function(img, i) { return '<div class="image-preview-item"><img src="' + img + '" onclick="openImageViewer(\'' + img + '\')"><button class="remove-btn" onclick="removeMemoImage(' + i + ')">✕</button></div>'; }).join('') +
            '</div></div>' +
            '<div class="modal-actions"><button class="btn-secondary" onclick="closeModal()">取消</button><button class="btn-primary" onclick="saveEditMemo(' + id + ')">保存</button></div>' +
        '</div>'
    );
}

function saveEditMemo(id) {
    const memos = Storage.get('memos', []);
    const memo = memos.find(function(m) { return m.id === id; });
    if (!memo) return;
    memo.content = document.getElementById('editMemoContent').value.trim();
    memo.images = tempMemoImages.length > 0 ? tempMemoImages : null;
    Storage.set('memos', memos);
    tempMemoImages = [];
    closeModal();
    renderMemos();
}

function deleteMemo(id) {
    if (!confirm('确定删除这条备忘录吗？')) return;
    const memos = Storage.get('memos', []).filter(function(m) { return m.id !== id; });
    Storage.set('memos', memos);
    renderMemos();
}

// ===== 工具函数 =====
function showModal(title, content) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = content;
    document.getElementById('modalOverlay').classList.add('active');
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
}

function formatDate(date) {
    return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
}

function isSameDay(d1, d2) {
    return d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function dashIf(val) {
    if (val === '—') return '<span class="dash">—</span>';
    return val;
}

// ===== 数据导出/导入 =====
const DATA_KEYS = [
    'lmpDate', 'prePregnancyWeight', 'supplements', 'supplementRecords',
    'weightRecords', 'movementRecords', 'monitorRecords',
    'appointments', 'reports', 'transactions', 'budget',
    'customCategories', 'items', 'memos'
];

function exportAllData() {
    const backup = {};
    DATA_KEYS.forEach(function(key) { backup[key] = Storage.get(key, DEFAULT_DATA[key]); });
    backup._exportDate = new Date().toISOString();
    backup._appVersion = '1.0';

    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '孕期工作台备份_' + formatDate(new Date()) + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function importAllData(event) {
    const file = event.target.files[0];
    if (!file) return;

    if (!confirm('导入将覆盖当前所有数据，确定继续吗？')) { event.target.value = ''; return; }

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const backup = JSON.parse(e.target.result);
            let importedCount = 0;
            DATA_KEYS.forEach(function(key) {
                if (backup[key] !== undefined) { Storage.set(key, backup[key]); importedCount++; }
            });
            alert('数据恢复成功！共导入 ' + importedCount + ' 项数据。\n页面将自动刷新。');
            location.reload();
        } catch (err) {
            alert('文件格式错误，无法导入。请确认是孕期工作台导出的 .json 备份文件。');
        }
    };
    reader.readAsText(file);
    event.target.value = '';
}

// 点击遮罩关闭模态框
document.getElementById('modalOverlay').addEventListener('click', function(e) {
    if (e.target === document.getElementById('modalOverlay')) { closeModal(); }
});

// 启动
document.addEventListener('DOMContentLoaded', init);
