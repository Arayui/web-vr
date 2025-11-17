import { FakeRouteConfig } from 'vite-plugin-fake-server'
import { defineFakeRoute } from 'vite-plugin-fake-server/client'

const sphereConfig = {
  name: "75周年纪念",
  categories: [
    {
      "id": 1,
      "name": "前言"
    },
    {
      "id": 2,
      "name": "第一部分 沧桑海岛 迎来新生",
      "children": [
        { "id": "2-1", "name": "第一单元 鹭岛变迁" },
        { "id": "2-2", "name": "第一单元 鹭岛变迁（续）", },
        { "id": "2-3", "name": "第二单元 厦门解放" },
        { "id": '2-4', "name": "专题 漳厦战役" },
        { "id": '2-5', "name": "第三单元 海堤破题" },
        { "id": '2-6', "name": "第四单元 发展脚印" }
      ]
    },
    {
      "id": 3,
      "name": "第二部分 改革潮涌 奋楫逐浪",
      "children": [
        { "id": '3-1', "name": "第一单元 特区展翅", },
        { "id": '3-2', "name": "第二单元 先行先试", },
        { "id": '3-3', "name": "第三单元 再添动脉", }
      ]
    },
    {
      "id": 4,
      "name": "第三部分 提升本岛 跨岛发展",
      "children": [
        { "id": '4-1', "name": "第一单元 政策谋定", },
        { "id": '4-2', "name": "第二单元 产城联动", },
        { "id": '4-3', "name": "第三单元 均衡发展", }
      ]
    },
    {
      "id": 5,
      "name": "第四部分 风劲杨帆 拥抱海湾",
      "children": [
        { "id": '5-1', "name": "第一单元 湾区蝶变 全域发展", },
        { "id": '5-2', "name": "第一单元 湾区蝶变 全域发展（续）", },
        { "id": '5-3', "name": "打造 『岛内外半小时生活圈』", },
        { "id": '5-4', "name": "第二单元 以民为本 共建共享", },
        { "id": '5-5', "name": "第三单元 人海和谐 厦门实践", }
      ]
    },
    {
      "id": 6,
      "name": "结束语",
    }
  ],
  scenes: [
    {
      id: 1,
      catetoryId: "1",
      name: "前言",
      basePath: "/sphere/st/",
      width: 16384,
      tile: 1,
      pan: 0,
      hotspots: [
        {
          id: "1.1",
          type: "scene",
          icon: { url: "/hotspot/turnLeft.png" },
          position: { yaw: 0.030346988071002362, pitch: -0.6422227035913117 },
          title: "第一部分 沧桑海岛 迎来新生",
          data: { sceneId: 2 }
        },
        {
          id: "1.2",
          type: "text",
          position: { yaw: 0.29109304455953006, pitch: 0.3289615482019983 },
          data: {
            title: "前言",
            content: "厦门，从“南陈北薛”拓荒鹭岛，到明清时期的海疆锁钥，从最早开埠的通商口岸，到改革开放创办经济特区，千年海岛，沧海桑田。\n新中国成立以前，厦门岛孤悬海上。新中国成立以来，厦门人民在党的领导下，筚路蓝缕，艰苦创业，筑海堤，修铁路，建设经济特区，实施跨岛发展战略，厦门从岛内到岛外全方位发展，实现了从海岛向海湾型城市的华丽蝶变。\n放眼今天厦门岛内外，新城崛起、广陌通衢，城乡居民幸福指数“节节高”。回首来时路，2002年，时任福建省委副书记、省长习近平提出“提升本岛、跨岛发展”的战略，对于厦门经济特区的建设与发展，至关重要。\n值此中华人民共和国成立75周年、厦门解放75周年之际，我们从厦门跨岛发展的视角，用档案与图片的形式，回眸新中国成立以来，厦门从海岛迈向海湾的光辉历程。"
          }
        }
      ]
    },
    {
      id: 2,
      catetoryId: "2-1",
      name: "第一部分 沧桑海岛 迎来新生 第一单元 鹭岛变迁",
      basePath: "/sphere/l1",
      width: 16384,
      tile: 1,
      hotspots: [
        {
          id: "2.1",
          type: "scene",
          icon: { url: "/hotspot/turnLeft.png" },
          title: "前言",
          position: { yaw: 5.545217800506882, pitch: -0.432680044842074 },
          data: { sceneId: 1 }
        },
        {
          id: "2.2",
          type: "scene",
          icon: { url: "/hotspot/turnRight.png" },
          title: "第一单元 鹭岛变迁（续）",
          position: { yaw: 0.6130539913582287, pitch: -0.4735985468039261 },
          data: { sceneId: 3 }
        },
        {
          id: "2.3",
          type: "text",
          position: { yaw: 5.927226381680339, pitch: 0.10641450633271776 },
          data: {
            title: "第一部分 沧桑海岛 迎来新生",
            content: "厦门是我国东南沿海的一颗璀璨明珠，水深港阔，风光旖旎。\n三千多年前就有古闽越族人在此繁衍生息，或渔或耕，逐渐人烟稠密。因岛上常有白鹭栖息而有“鹭岛”美誉，唐宋时又因岛上原产稻米，一茎数穗，得名“嘉禾里”, 元设“千户所”。明洪武年间置中左所，筑“厦门城”。明末清初，民族英雄郑成功改厦门为思明州，以此为抗清复台的根据地。清康熙二十四年至乾隆四十九年间，厦门是渡台唯一正口；清雍正年间，兴泉永兵备道移驻厦门，厦门渐成闽南政治、经济、军事和文化中心。\n宋元以来，厦门一直是海上丝绸之路的重要节点，也是华侨出洋的门户之一。第一次鸦片战争后，中英签订《南京条约》，厦门成为中国最早开放的五个通商口岸之一，揭开了近代厦门发展的序幕。\n在此后的一百多年里，面对西方列强的入侵，厦门人民始终高举反帝反侵略旗帜，与侵略者展开不屈不饶的斗争。中国共产党厦门地方党组织成立后，广泛组织开展反帝反侵略和反对国民党反动统治运动，厦门的革命斗争进入了一个新的历史时期。\n新中国成立后，厦门人民在党的领导下，开展了轰轰烈烈的社会主义革命和建设。1955年，与大陆相连的高集海堤建成，1956年，又建设了集杏海堤，厦门成为半岛，厦门的发展进入了崭新的历史时期。"
          }
        },
        {
          id: "2.4",
          type: "text",
          position: { yaw: 0.4283822449721263, pitch: 0.2915892159385671 },
          data: {
            title: "第一单元 鹭岛变迁",
            content: "解放前，作为海岛城市的厦门，与大陆之间被一湾海峡所隔，交通往返只能靠小舢板和小火轮摆渡。"
          }
        },
        {
          id: "2.5",
          type: "image",
          title: "查看原图",
          position: { yaw: 0.03298401951187612, pitch: 0.20800667918234383 },
          data: {
            images: [
              "/preview/2/1-1.jpg",
              "/preview/2/1-2.jpg",
              "/preview/2/1-3.jpg",
            ]
          }
        },
        {
          id: "2.6",
          type: "image",
          title: "查看原图",
          position: { yaw: 0.46803673569279136, pitch: 0.09666287819150399 },
          data: {
            images: [
              "/preview/2/2-1.jpg",
              "/preview/2/2-2.jpg",
            ]
          }
        }
      ]
    },
    {
      id: 3,
      catetoryId: "2-2",
      name: "第一部分 沧桑海岛 迎来新生 第一单元 鹭岛变迁（续）",
      basePath: "/sphere/l2/",
      width: 16384,
      tile: 1,
      config: { yaw: 6.198513388284975, pitch: -0.04770900618794238, zoom: 30 },
      hotspots: [
        {
          id: "3.1",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(-90deg) scale(2) translateY(-5px)" },
          title: "第一单元 鹭岛变迁",
          position: { yaw: 5.563771922443373, pitch: 0.009533566084256817 },
          data: { sceneId: 2 }
        },
        {
          id: "3.2",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(90deg) scale(2) translateY(-5px)" },
          title: "第二单元 厦门解放",
          position: { yaw: 0.6481719828522793, pitch: 0.022258334566824578 },
          data: { sceneId: 4 }
        },
        {
          id: "3.3",
          type: "image",
          title: "查看原图",
          position: { yaw: 5.687954333105211, pitch: 0.32044548770763714 },
          data: {
            images: [
              "/preview/3/1.jpg",
            ]
          }
        },
        {
          id: "3.4",
          type: "image",
          title: "查看原图",
          position: { yaw: 6.095586325245416, pitch: 0.13846625130056355 },
          data: {
            images: [
              "/preview/3/2-1.jpg",
              "/preview/3/2-2.jpg",
            ]
          }
        },
        {
          id: "3.5",
          type: "image",
          title: "查看原图",
          position: { yaw: 0.263454785743338, pitch: 0.33903008607231444 },
          data: {
            images: [
              "/preview/3/3.jpg",
            ]
          }
        }
      ],
    },
    {
      id: 4,
      catetoryId: "2-3",
      name: "第一部分 沧桑海岛 迎来新生 第二单元 厦门解放",
      basePath: "/sphere/l3/",
      width: 16384,
      tile: 1,
      hotspots: [
        {
          id: "4.1",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(-90deg) scale(2) translateY(-5px)" },
          title: "第一单元 鹭岛变迁（续）",
          position: { yaw: 5.561684171143025, pitch: -0.00847188108962027 },
          data: { sceneId: 3 }
        },
        {
          id: "4.2",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(90deg) scale(2) translateY(-5px)" },
          title: "专题 漳厦战役",
          position: { yaw: 0.6772591719039885, pitch: -0.03550730357116194 },
          data: { sceneId: 5 }
        },
        {
          id: "4.3",
          type: "text",
          position: { yaw: 6.171245416588229, pitch: 0.33096349471860553 },
          data: {
            title: "第二单元 厦门解放",
            content: "近代以来，厦门屡遭西方列强侵犯，命运多舛。鸦片战争期间，厦门遭英国入侵；1902年，鼓浪屿沦为公共租界；1938年5月，日本帝国主义侵占厦门。面对外来侵略，英勇无畏的厦门人民不畏牺牲、不屈不挠，先后展开奋勇顽强的斗争，写下了可歌可泣的壮丽诗篇。\n抗日战争胜利后，经过三年多的解放战争，新中国迎来了胜利的曙光。1949年10月17日，厦门解放，厦门人民重获新生！"
          }
        },
        {
          id: "4.4",
          type: "image",
          title: "查看原图",
          position: { yaw: 5.822100061671908, pitch: 0.13610521957121535 },
          data: {
            images: [
              "/preview/4/1.jpg",
            ]
          }
        },
        {
          id: "4.5",
          type: "image",
          title: "查看原图",
          position: { yaw: 6.279138390717045, pitch: 0.32489605866254667 },
          data: {
            images: [
              "/preview/4/2.jpg",
              "/preview/4/3.jpg",
              "/preview/4/4.jpg",
              "/preview/4/5.jpg",
              "/preview/4/6.jpg",
              "/preview/4/7.jpg",
              "/preview/4/8.jpg",
            ]
          }
        },
        {
          id: "4.6",
          type: "image",
          title: "查看原图",
          position: { yaw: 0.03636380570588326, pitch: -0.4042596717295609 },
          data: {
            images: [
              "/preview/4/9-1.jpg",
              "/preview/4/9-2.jpg",
              "/preview/4/9-3.jpg",
              "/preview/4/9-4.jpg",
            ]
          }
        }
      ],
      config: { yaw: 6.2682172844586574, pitch: -0.019133050684852382, zoom: 31 }
    },
    {
      id: 5,
      catetoryId: "2-4",
      name: "第一部分 沧桑海岛 迎来新生 专题 漳厦战役",
      basePath: "/sphere/l4/",
      width: 16384,
      tile: 1,
      config: { yaw: 0.004924181495652609, pitch: -0.0072218227744649255, zoom: 10 },
      hotspots: [
        {
          id: "5.1",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(-90deg) scale(2) translateY(-5px)" },
          title: "第二单元 厦门解放",
          position: { yaw: 5.306203000059122, pitch: - 0.033921273923176676 },
          data: { sceneId: 4 }
        },
        {
          id: "5.2",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(90deg) scale(2) translateY(-5px)" },
          title: "第三单元 海堤破题",
          position: { yaw: 0.9478969885064406, pitch: -0.01895486361397891 },
          data: { sceneId: 6 }
        },
        {
          id: "5.3",
          type: "text",
          position: { yaw: 5.529335891104089, pitch: 0.24364667671881346 },
          data: {
            title: "专题 漳厦战役",
            content: "1949年9月19日，中国人民解放军第三野战军第十兵团发起漳厦战役，第二十九军、三十一军分路进攻漳州、厦门。19日当天，解放同安。23日，解放集美，控制了厦门外围大陆沿海的阵地，对金门、厦门两岛形成三面包围态势。10月15日，第二十九军、三十一军开始解放厦门的战斗。经过两天的激烈战斗，1949年10月17日，厦门解放！"
          }
        },
        {
          id: "5.4",
          type: "image",
          title: "查看原图",
          position: { yaw: 5.362147576098971, pitch: 0.09211187388242803 },
          data: {
            images: [
              "/preview/5/1.jpg",
            ]
          }
        },
        {
          id: "5.5",
          type: "image",
          title: "查看原图",
          position: { yaw: 5.657510211381529, pitch: 0.24094343522772577 },
          data: {
            images: [
              "/preview/5/2-1.jpg",
              "/preview/5/2-2.jpg",
              "/preview/5/2-3.jpg",
            ]
          }
        },
        {
          id: "5.6",
          type: "image",
          title: "查看原图",
          position: { yaw: 6.162722243124281, pitch: 0.23336867989623222 },
          data: {
            images: [
              "/preview/5/3.jpg",
              "/preview/5/4.jpg",
              "/preview/5/5.jpg",
            ]
          }
        },
        {
          id: "5.7",
          type: "image",
          title: "查看原图",
          position: { yaw: 0.4345154596606232, pitch: 0.24687251016078626 },
          data: {
            images: [
              "/preview/5/6-1.jpg",
              "/preview/5/6-2.jpg",
              "/preview/5/6-3.jpg",
            ]
          }
        },
        {
          id: "5.8",
          type: "image",
          title: "查看原图",
          position: { yaw: 5.518915413209189, pitch: -0.28923565569339393 },
          data: {
            images: [
              "/preview/5/7-1.jpg",
              "/preview/5/7-2.jpg",
              "/preview/5/7-3.jpg",
            ]
          }
        },
        {
          id: "5.9",
          type: "image",
          title: "查看原图",
          position: { yaw: 0.44712939065174445, pitch: -0.3929170413634777 },
          data: {
            images: [
              "/preview/5/8-1.jpg",
              "/preview/5/8-2.jpg",
            ]
          }
        }
      ],
    },
    {
      id: 6,
      catetoryId: "2-5",
      name: "第一部分 沧桑海岛 迎来新生 第三单元 海堤破题",
      basePath: "/sphere/l4/",
      width: 16384,
      tile: 1,
      pan: Math.PI / 2,
      config: { yaw: 1.5678816712582333, pitch: 0.03288799012003585, zoom: 60 },
      hotspots: [
        {
          id: "6.1",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(-90deg) scale(2) translateY(-5px)" },
          title: "专题 漳厦战役",
          position: { yaw: 0.9940938200712507, pitch: -0.006353073575913637 },
          data: { sceneId: 5 }
        },
        {
          id: "6.2",
          type: "rotate-l",
          icon: { url: "/hotspot/guide.png", transform: "rotateX(60deg) rotateZ(90deg) scale(2) translateY(-5px)" },
          title: "第三单元 海堤破题（续）",
          position: { yaw: 2.245115486863648, pitch: -0.012367855627200885 },
          data: {
            rotation: {
              from: { yaw: 1.5678816712582333, pitch: 0.03288799012003585 },
              to: { yaw: 3.1483349645791097, pitch: 0.0017779371607526961 }
            }
          }
        },
        {
          id: "6.3",
          type: "rotate-r",
          icon: { url: "/hotspot/guide.png", transform: "rotateX(60deg) rotateZ(-90deg) scale(2) translateY(-5px)" },
          title: "第三单元 海堤破题",
          position: { yaw: 2.4587721327330785, pitch: -0.010009519539078582 },
          data: {
            rotation: {
              from: { yaw: 3.1483349645791097, pitch: 0.0017779371607526961 },
              to: { yaw: 1.5678816712582333, pitch: 0.03288799012003585 },
            }
          }
        },
        {
          id: "6.4",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(90deg) scale(2) translateY(-5px)" },
          title: "第四单元 发展脚印",
          position: { yaw: 3.805973597796438, pitch: -0.052724357443125536 },
          data: { sceneId: 8 }
        },
        {
          id: "6.5",
          type: "text",
          position: { yaw: 1.3241583383321187, pitch: 0.2540625599453814 },
          data: {
            title: "第三单元 海堤破题",
            content: "1949年10月21日，厦门市人民政府成立。\n刚解放的厦门，百废待兴，百业待举。为解决厦门岛与大陆间自古以来交通不便的困扰，经爱国侨领陈嘉庚建议，陈毅元帅多次报告，毛泽东主席亲自批准，连接高崎和集美的厦门高集海堤于1953年6月开工兴建，1955年10月全面竣工完成。高集海堤竣工后，紧接着动工建设集杏海堤，二者合称“厦门海堤”“十里长堤”。由此，集美与杏林相连，鹰厦铁路可经由杏林过海，再经高集海堤延伸到厦门。\n高集海堤的建成，将厦门岛和大陆连接起来，自此厦门岛成为半岛，这也是新中国第一条跨海长堤！它为厦门建设发展奠定了基础，也为厦门人民留下了宝贵的“海堤精神”：移山填海、团结奉献、科学创新、自强不息。"
          }
        },
        {
          id: "6.6",
          type: "text",
          position: { yaw: 3.341937960824093, pitch: 0.3178154499951047 },
          data: {
            title: "第三单元 海堤破题",
            content: "从建成起到1991年厦门大桥建成通车，此间30多年里，高集海堤始终是厦门岛对内陆交通的唯一命脉，承担着交通运输、经济发展和国防建设等重要使命，厦岛人民饮水、用电、就业、交通、战备等问题也随之得以解决。"
          }
        },
        {
          id: "6.7",
          type: "image",
          title: "查看原图",
          position: { yaw: 1.4060496826010407, pitch: 0.26244429414521964 },
          data: {
            images: [
              "/preview/6/1-1.jpg",
              "/preview/6/1-2.jpg",
            ]
          }
        },
        {
          id: "6.8",
          type: "image",
          title: "查看原图",
          position: { yaw: 1.7806973718888843, pitch: 0.18444012870828486 },
          data: {
            images: [
              "/preview/6/2.jpg",
              "/preview/6/3.jpg",
            ]
          }
        },
        {
          id: "6.9",
          type: "image",
          title: "查看原图",
          position: { yaw: 2.0445652350511514, pitch: 0.2334186221974388 },
          data: {
            images: [
              "/preview/6/4.jpg",
              "/preview/6/5.jpg",
            ]
          }
        },
        {
          id: "6.10",
          type: "image",
          title: "查看原图",
          position: { yaw: 1.4436219284739382, pitch: -0.31615126667215643 },
          data: {
            images: [
              "/preview/6/6.jpg",
            ]
          }
        },
        {
          id: "6.11",
          type: "image",
          title: "查看原图",
          position: { yaw: 3.417210479268843, pitch: 0.3231317370310982 },
          data: {
            images: [
              "/preview/6/7.jpg",
            ]
          }
        },
        {
          id: "6.12",
          type: "image",
          title: "查看原图",
          position: { yaw: 3.224594094079773, pitch: -0.018214441191453545 },
          data: {
            images: [
              "/preview/6/8-1.jpg",
              "/preview/6/8-2.jpg",
              "/preview/6/8-3.jpg",
            ]
          }
        }
      ],
    },
    {
      id: 8,
      catetoryId: "2-6",
      name: "第一部分 沧桑海岛 迎来新生 第四单元 发展脚印",
      basePath: "/sphere/l3/",
      width: 16384,
      tile: 1,
      config: { yaw: 3.1245608104399683, pitch: -0.0037051648370329815, zoom: 29.5 },
      hotspots: [
        {
          id: "8.1",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(-90deg) scale(2) translateY(-5px)" },
          title: "第三单元 海堤破题",
          position: { yaw: 2.275745723741169, pitch: 0.010095226944723423 },
          data: { sceneId: 6 }
        },
        {
          id: "8.2",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(90deg) scale(2) translateY(-5px)" },
          title: "第二部分 改革潮涌 奋楫逐浪 第一单元 特区展翅",
          position: { yaw: 3.6269269778735542, pitch: -0.18604983725417168 },
          data: { sceneId: 9 }
        },
        {
          id: "8.3",
          type: "text",
          position: { yaw: 2.5832516155979723, pitch: 0.29735994771735097 },
          data: {
            title: "第四单元 发展脚印",
            content: "一招落子满盘活。\n兴建高集、集杏海堤后，厦门又陆续修筑了马銮、筼筜、钟宅等海堤，极大地改善了厦门城市的发展环境和民生事业。\n厦门人民在党的领导下，以昂扬的热情开始了新厦门的建设，城市面貌焕然一新，人民安居乐业。"
          }
        },
        {
          id: "8.4",
          type: "image",
          title: "查看原图",
          position: { yaw: 2.3510048539824013, pitch: 0.1417898446992083 },
          data: {
            images: [
              "/preview/8/1.jpg",
              "/preview/8/2.jpg",
              "/preview/8/3.jpg",
              "/preview/8/4.jpg",
              "/preview/8/5.jpg",
            ]
          }
        },
        {
          id: "8.5",
          type: "image",
          title: "查看原图",
          position: { yaw: 2.7631060373892593, pitch: 0.31911987210129844 },
          data: {
            images: [
              "/preview/8/6-1.jpg",
              "/preview/8/6-2.jpg",
              "/preview/8/6-3.jpg",
              "/preview/8/6-4.jpg",
            ]
          }
        }
      ],
    },
    {
      id: 9,
      catetoryId: "3-1",
      name: "第二部分 改革潮涌 奋楫逐浪 第一单元 特区展翅",
      basePath: "/sphere/l2/",
      width: 16384,
      tile: 1,
      config: { yaw: 3.061393534286085, pitch: 0.0023164223237577275, zoom: 14.5 },
      hotspots: [
        {
          id: "9.1",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(-90deg) scale(2) translateY(-5px)" },
          title: "第四单元 发展脚印",
          position: { yaw: 2.1530829421530893, pitch: -0.12604899693083293 },
          data: { sceneId: 8 },
        },
        {
          id: "9.2",
          type: "scene",
          icon: { url: "/hotspot/turnLeft.png" },
          title: "第二单元 先行先试",
          position: { yaw: 3.9109088508617136, pitch: 0.012052639004439758 },
          data: { sceneId: 10 },
        },
        {
          id: "9.3",
          type: "text",
          position: { yaw: 2.2518568341938776, pitch: 0.0775337900418529 },
          data: {
            title: "第二部分 改革潮涌 奋楫逐浪",
            content: "1978年，党的十一届三中全会以后，中国开始了改革开放的伟大变革。厦门，这座曾经是海防前线的岛屿小城，被党中央赋予特殊的历史使命——成为中国最早设立的四个经济特区之一，从此，踏上了乘风破浪的蝶变之旅。"
          }
        },
        {
          id: "9.4",
          type: "text",
          position: { yaw: 2.8808948977971376, pitch: 0.39736921195429553 },
          data: {
            title: "第一单元 特区展翅",
            content: "1980年，国务院决定在厦门设立经济特区，厦门肩负起中国改革开放“窗口”“试验田”和“排头兵”历史重任。1981年，厦门经济特区建设从湖里区2.5平方公里的土地上起步，通过调整城市规划，加快基础设施建设，引进国外资金、技术和先进管理经验等等，实现经济社会快速发展。"
          }
        },
        {
          id: "9.5",
          type: "image",
          title: "查看原图",
          position: { yaw: 2.5460299013224366, pitch: 0.2502958098763779 },
          data: {
            images: ["/preview/9/1.jpg"]
          }
        },
        {
          id: "9.6",
          type: "image",
          title: "查看原图",
          position: { yaw: 2.578133748834235, pitch: -0.3360247541119572 },
          data: {
            images: ["/preview/9/2.jpg"]
          }
        },
        {
          id: "9.7",
          type: "image",
          title: "查看原图",
          position: { yaw: 3.5149653977706974, pitch: 0.3601727615656114 },
          data: {
            images: [
              "/preview/9/3.jpg",
              "/preview/9/4.jpg",
            ]
          }
        },
        {
          id: "9.8",
          type: "image",
          title: "查看原图",
          position: { yaw: 3.5942608696382536, pitch: -0.2957392736186133 },
          data: {
            images: [
              "/preview/9/5-1.jpg",
              "/preview/9/5-2.jpg",
              "/preview/9/5-3.jpg",
              "/preview/9/5-4.jpg",
              "/preview/9/5-5.jpg",
            ]
          }
        },
      ]
    },
    {
      id: 10,
      catetoryId: "3-2",
      name: "第二部分 改革潮涌 奋楫逐浪 第二单元 先行先试",
      basePath: "/sphere/c1/",
      width: 16384,
      tile: 1,
      config: { yaw: 0.027572512786507027, pitch: -0.010628874275669276, zoom: 74.5 },
      hotspots: [
        {
          id: "10.1",
          type: "scene",
          icon: { url: "/hotspot/turnRight.png" },
          title: "第一单元 特区展翅",
          position: { yaw: 5.705169941434059, pitch: -0.03853441295917759 },
          data: { sceneId: 9 },
        },
        {
          id: "10.2",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(90deg) scale(2) translateY(-5px)" },
          title: "第三单元 再添动脉",
          position: { yaw: 0.6626674630164234, pitch: -0.03224710689828503 },
          data: { sceneId: 11 },
        },
        {
          id: "10.3",
          type: "text",
          position: { yaw: 6.030218906814935, pitch: 0.17600489542679787 },
          data: {
            title: "第二单元 先行先试",
            content: "搏击潮头，迎风起舞。在中央“改革、开放、搞活”方针指导下，厦门全方位探寻经济体制和行政体制改革，深入谋划改革创新举措，奏响了一曲先行先试的奋进乐章。"
          }
        },
        {
          id: "10.4",
          type: "image",
          title: "查看原图",
          position: { yaw: 5.843721056343845, pitch: 0.11295210815192469 },
          data: {
            images: [
              "/preview/10/1-1.jpg",
              "/preview/10/1-2.jpg",
              "/preview/10/1-3.jpg",
              "/preview/10/1-4.jpg",
              "/preview/10/1-5.jpg",
            ]
          }
        },
        {
          id: "10.5",
          type: "image",
          title: "查看原图",
          position: { yaw: 6.149474331591191, pitch: 0.13732592443690428 },
          data: {
            images: [
              "/preview/10/3-1.jpg",
              "/preview/10/3-2.jpg",
              "/preview/10/3-3.jpg",
            ]
          }
        },
        {
          id: "10.6",
          type: "image",
          title: "查看原图",
          position: { yaw: 0.08069883612622245, pitch: 0.18156522300466227 },
          data: {
            images: [
              "/preview/10/4-1.jpg",
              "/preview/10/4-2.jpg",
              "/preview/10/4-3.jpg",
            ]
          }
        },
        {
          id: "10.7",
          type: "image",
          title: "查看原图",
          position: { yaw: 0.34178228260061594, pitch: 0.07774900078197922 },
          data: {
            images: [
              "/preview/10/5-1.jpg",
              "/preview/10/5-2.jpg",
            ]
          }
        },
        {
          id: "10.8",
          type: "image",
          title: "查看原图",
          position: { yaw: 0.4791896191783431, pitch: 0.1160037337167854 },
          data: {
            images: [
              "/preview/10/6-1.jpg",
              "/preview/10/6-2.jpg",
            ]
          }
        },
        {
          id: "10.9",
          type: "image",
          title: "查看原图",
          position: { yaw: 5.891706167231618, pitch: -0.2327106157490566 },
          data: {
            images: [
              "/preview/10/3.jpg",
            ]
          }
        },
        {
          id: "10.10",
          type: "image",
          title: "查看原图",
          position: { yaw: 0.13952916279107935, pitch: -0.23718699940158783 },
          data: {
            images: [
              "/preview/10/7-1.jpg",
              "/preview/10/7-2.jpg",
              "/preview/10/7-3.jpg",
            ]
          }
        }
      ]
    },
    {
      id: 11,
      catetoryId: "3-3",
      name: "第二部分 改革潮涌 奋楫逐浪 第三单元 再添动脉",
      basePath: "/sphere/c2/",
      width: 16384,
      tile: 1,
      config: { yaw: 0.10072773675484711, pitch: -0.0009327899991480315, zoom: 65.48 },
      hotspots: [
        {
          id: "11.1",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(-90deg) scale(2) translateY(-5px)" },
          title: "第二单元 先行先试",
          position: { yaw: 5.716052464582625, pitch: 0.0024603670377048026 },
          data: { sceneId: 10 }
        },
        {
          id: "11.2",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(90deg) scale(2) translateY(-5px)" },
          title: "第三部分 提升本岛 跨岛发展",
          position: { yaw: 0.7957003518196698, pitch: -0.010172960866254854 },
          data: { sceneId: 12 }
        },
        {
          id: "11.3",
          type: "text",
          position: { yaw: 6.048845557315519, pitch: 0.1897888653627422 },
          data: {
            title: "第三单元 再添动脉",
            content: "随着厦门经济特区建设推进，高集海堤这条只能供一列火车穿行和两辆汽车对开的海上通道，开始显得力不从心了，特别是岛内商贸业和岛外台商投资区、工业集中区的开发建设，带来人口和车辆的快速增长，交通再次成为制约发展的瓶颈。\n在特区建设的春潮里，1991年厦门大桥、1999年海沧大桥先后竣工通车，为厦门这一四面环海之岛搭建起全新的跨海通道，极大地缓解了进出岛压力，把厦门与大陆更加紧密地连接在一起；杏林、海沧、集美等台商投资区的建设，不仅掀起两岸经贸交流的热潮，更使得厦门经济特区多层次、多梯度、全方位开放格局基本形成。"
          }
        },
        {
          id: "11.4",
          type: "image",
          title: "查看原图",
          position: { yaw: 5.92404243888413, pitch: 0.03791822048678206 },
          data: {
            images: ["/preview/11/1.jpg"]
          }
        },
        {
          id: "11.5",
          type: "image",
          title: "查看原图",
          position: { yaw: 6.114857389074318, pitch: 0.20080918742946174 },
          data: {
            images: [
              "/preview/11/2-1.jpg",
              "/preview/11/2-2.jpg",
              "/preview/11/2-3.jpg"
            ]
          }
        },
        {
          id: "11.6",
          type: "image",
          title: "查看原图",
          position: { yaw: 0.05854389310962737, pitch: 0.12112060476706676 },
          data: {
            images: ["/preview/11/3.jpg"]
          }
        },
        {
          id: "11.7",
          type: "image",
          title: "查看原图",
          position: { yaw: 0.4066781185541845, pitch: 0.09973740781123897 },
          data: {
            images: [
              "/preview/11/4-1.jpg",
              "/preview/11/4-2.jpg",
            ]
          }
        },
        {
          id: "11.8",
          type: "image",
          title: "查看原图",
          position: { yaw: 0.5566331120531514, pitch: 0.1363319119417108 },
          data: {
            images: [
              "/preview/11/5-1.jpg",
              "/preview/11/5-2.jpg",
              "/preview/11/5-3.jpg"
            ]
          }
        },
        {
          id: "11.9",
          type: "image",
          title: "查看原图",
          position: { yaw: 5.938696818741712, pitch: -0.21622785898981167 },
          data: {
            images: [
              "/preview/11/6-1.jpg",
              "/preview/11/6-2.jpg",
              "/preview/11/6-3.jpg"
            ]
          }
        }
      ]
    },
    {
      id: 12,
      catetoryId: "4-1",
      name: "第三部分 提升本岛 跨岛发展 第一单元 政策谋定",
      basePath: "/sphere/c2/",
      width: 16384,
      tile: 1,
      config: { yaw: 1.5746207449060032, pitch: 0.03769391316432813, zoom: 80 },
      hotspots: [
        {
          id: "12.1",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(-90deg) scale(2) translateY(-5px)" },
          title: "第三单元 再添动脉",
          position: { yaw: 1.0653193777592187, pitch: 0.011765521011868563 },
          data: { sceneId: 11 }
        },
        {
          id: "12.2",
          type: "rotate-r",
          icon: { url: "/hotspot/guide.png", transform: "rotateX(60deg) rotateZ(90deg) scale(2) translateY(-5px)" },
          title: "第一单元 政策谋定（续）",
          position: { yaw: 2.0031844848757445, pitch: -0.024473606665467607 },
          data: {
            rotation: {
              to: { yaw: 2.3129343104055127, pitch: -0.014467156888225752, zoom: 100 }
            }
          }
        },
        {
          id: "12.3",
          type: "rotate-l",
          icon: { url: "/hotspot/guide.png", transform: "rotateX(60deg) rotateZ(-90deg) scale(2) translateY(-5px)" },
          title: "第一单元 政策谋定",
          position: { yaw: 2.3443503003515653, pitch: 0.00045073388527527847 },
          data: {
            rotation: {
              to: { yaw: 1.5746207449060032, pitch: 0.03769391316432813, zoom: 80 }
            }
          }
        },
        {
          id: "12.4",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(90deg) scale(2) translateY(-5px)" },
          title: "第二单元 产城联动",
          position: { yaw: 2.7108388460466917, pitch: -0.016294833196015324 },
          data: { sceneId: 13 }
        },
        {
          id: "12.5",
          type: "text",
          position: { yaw: 1.3651651222113523, pitch: 0.08562015135092649 },
          data: {
            title: "第三部分 提升本岛 跨岛发展",
            content: "新世纪，新征程。2002年6月，时任福建省委副书记、省长习近平到厦门调研，高屋建瓴指出厦门建设发展当务之急，是要拓展中心城市发展空间，扩大经济发展腹地，并为厦门提出“提升本岛、跨岛发展”的重大战略，鼓励厦门加快从海岛型城市向海湾型生态城市转变，指明了“四个结合”的跨岛发展战略思路——提升本岛与拓展海湾结合、城市转型与经济转型结合、农村工业化与城市化结合、凸显城市特色与保护海湾生态结合。"
          }
        },
        {
          id: "12.6",
          type: "image",
          title: "查看原图",
          position: { yaw: 1.3582638585415332, pitch: -0.005742888471483409 },
          data: {
            images: ["/preview/12/1.jpg"]
          }
        },
        {
          id: "12.7",
          type: "text",
          position: { yaw: 1.8282426206417683, pitch: 0.17442512682693767 },
          data: {
            title: "第一单元 政策谋定",
            content: "题定纲成，乘势而进。\n2002年，中共厦门市委、厦门市人民政府印发《厦门市加快海湾型城市建设实施纲要》。\n2003年，随着厦门经济社会发展，城市人口急剧增加，城市面积持续扩大，为适应发展需要，厦门的区划框架进行了大规模的调整。\n2010年，国务院批准将厦门经济特区扩大到全市。\n谋定而动，笃行致远。在一系列政策措施的推动下，厦门经济特区建设加速向前。"
          }
        },
        {
          id: "12.8",
          type: "image",
          title: "查看原图",
          position: { yaw: 1.875495563653398, pitch: 0.17641761811527146 },
          data: {
            images: [
              "/preview/12/3-1.jpg",
              "/preview/12/3-2.jpg",
              "/preview/12/3-3.jpg",
            ]
          }
        },
        {
          id: "12.9",
          type: "image",
          title: "查看原图",
          position: { yaw: 1.6786210074958094, pitch: 0.03777388002751003 },
          data: {
            images: ["/preview/12/2.jpg"]
          }
        },
        {
          id: "12.10",
          type: "image",
          title: "查看原图",
          position: { yaw: 2.3802908319640004, pitch: 0.16981495473928288 },
          data: {
            images: [
              "/preview/12/4-1.jpg",
              "/preview/12/4-2.jpg",
              "/preview/12/4-3.jpg",
              "/preview/12/4-4.jpg",
            ]
          }
        },
        {
          id: "12.11",
          type: "image",
          title: "查看原图",
          position: { yaw: 2.621862040726401, pitch: 0.14090420354222588 },
          data: {
            images: [
              "/preview/12/5.jpg",
            ]
          }
        }
      ]
    },
    {
      id: 13,
      catetoryId: "4-2",
      name: "第三部分 提升本岛 跨岛发展 第二单元 产城联动",
      basePath: "/sphere/c2/",
      width: 16384,
      tile: 1,
      config: { yaw: 3.2345784116517504, pitch: 0.007142227020795033, zoom: 63 },
      hotspots: [
        {
          id: "13.1",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(-90deg) scale(2) translateY(-5px)" },
          title: "第一单元 特区展翅",
          position: { yaw: 2.8876173153630864, pitch: 0.020068105323501007 },
          data: { sceneId: 12 }
        },
        {
          id: "13.2",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(90deg) scale(2) translateY(-5px)" },
          title: "第三单元 均衡发展",
          position: { yaw: 3.965129599495431, pitch: 0.005314633256697565 },
          data: { sceneId: 14 }
        },
        {
          id: "13.3",
          type: "text",
          position: { yaw: 3.2345784116517504, pitch: 0.007142227020795033 },
          data: {
            title: "第二单元 产城联动",
            content: "走出小岛思维，向岛外发展要空间。以跨岛发展战略为核心，厦门迅速行动，岛内加快提升步伐，建设园区、改造旧村、优化人居，岛外进一步拉开城市框架。2004年，厦门城市建成区覆盖全岛。2008年，厦门首创国内高架快速公交系统（BRT），集美大桥、翔安隧道、杏林大桥等桥隧相继建成，通过更高品质的交通保障、园区建设、配套设施，厦门不断推进产城联动、协同发展，打造居民岛内外一小时出行圈，将跨岛发展向纵深推进。"
          }
        },
        {
          id: "13.4",
          type: "image",
          title: "查看原图",
          position: { yaw: 2.965037295810755, pitch: 0.10444220365883283 },
          data: {
            images: [
              "/preview/13/1-1.jpg",
              "/preview/13/1-2.jpg",
            ]
          }
        },
        {
          id: "13.5",
          type: "image",
          title: "查看原图",
          position: { yaw: 3.2711833125765284, pitch: 0.16636078663679865 },
          data: {
            images: [
              "/preview/13/2-1.jpg",
              "/preview/13/2-2.jpg",
              "/preview/13/2-3.jpg",
              "/preview/13/2-4.jpg",
              "/preview/13/2-5.jpg",
            ]
          }
        },
        {
          id: "13.6",
          type: "image",
          title: "查看原图",
          position: { yaw: 3.7137635981423993, pitch: 0.19869908255528435 },
          data: {
            images: [
              "/preview/13/3-1.jpg",
              "/preview/13/3-2.jpg",
              "/preview/13/3-3.jpg",
              "/preview/13/3-4.jpg",
              "/preview/13/3-5.jpg",
            ]
          }
        }
      ]
    },
    {
      id: 14,
      catetoryId: "4-3",
      name: "第三部分 提升本岛 跨岛发展 第三单元 均衡发展",
      basePath: "/sphere/c1/",
      width: 16384,
      tile: 1,
      config: { yaw: 3.148961850251319, pitch: 0.023380490312068236, zoom: 63 },
      hotspots: [
        {
          id: "14.1",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(-90deg) scale(2) translateY(-5px)" },
          title: "第二单元 产城联动",
          position: { yaw: 2.7375579197216597, pitch: 0.026978193874767964 },
          data: { sceneId: 13 }
        },
        {
          id: "14.2",
          type: "scene",
          icon: { url: "/hotspot/turnLeft.png" },
          title: "第四部分 风劲杨帆 拥抱海湾",
          position: { yaw: 3.837631397133052, pitch: -0.003003251105631044 },
          data: { sceneId: 15 }
        },
        {
          id: "14.3",
          type: "text",
          position: { yaw: 3.089027217534244, pitch: 0.2636602717844685 },
          data: {
            title: "第三单元 均衡发展",
            content: "随着优质资源从主要集中在厦门岛内，到向岛外拓展、布局，厦门的教育医疗、公共服务等各项资源正逐步迈向均衡发展与一体化格局。实践证明，跨岛发展，是厦门提高承载力，增强带动力，重新布局城市的重要选择。"
          }
        },
        {
          id: "14.4",
          type: "image",
          title: "查看原图",
          position: { yaw: 2.8520231549201127, pitch: 0.17187531956959123 },
          data: {
            images: [
              "/preview/14/1-1.jpg",
              "/preview/14/1-2.jpg",
              "/preview/14/1-3.jpg",
            ]
          }
        },
        {
          id: "14.5",
          type: "image",
          title: "查看原图",
          position: { yaw: 3.2263221640779274, pitch: 0.23511762490795274 },
          data: {
            images: [
              "/preview/14/2-1.jpg",
              "/preview/14/2-2.jpg",
            ]
          }
        },
        {
          id: "14.6",
          type: "image",
          title: "查看原图",
          position: { yaw: 3.5078975846140077, pitch: 0.22585339449139674 },
          data: {
            images: [
              "/preview/14/3-1.jpg",
              "/preview/14/3-2.jpg",
              "/preview/14/3-3.jpg",
            ]
          }
        }
      ]
    },
    {
      id: 15,
      catetoryId: "5-1",
      name: "第四部分 风劲杨帆 拥抱海湾 第一单元 湾区蝶变 全域发展",
      basePath: "/sphere/r1/",
      width: 16384,
      tile: 1,
      config: { yaw: 0.013975660221513897, pitch: 0.0006348742430355436, zoom: 50 },
      hotspots: [
        {
          id: "15.1",
          type: "scene",
          icon: { url: "/hotspot/turnRight.png" },
          title: "第三单元 均衡发展",
          position: { yaw: 6.032623987743513, pitch: -0.010556890818030906 },
          data: { sceneId: 14 }
        },
        {
          id: "15.2",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(90deg) scale(2) translateY(-5px)" },
          title: "第四部分 风劲扬帆 拥抱海湾",
          position: { yaw: 0.8078328536339008, pitch: 0.009763920230747125 },
          data: { sceneId: 16 }
        },
        {
          id: "15.3",
          type: "text",
          position: { yaw: 0.21037777348421002, pitch: 0.11990558297426102 },
          data: {
            title: "第四部分 风劲扬帆 拥抱海湾",
            content: "从最初湖里启动区的2.5平方公里，到厦门全岛的131平方公里，再到全市1699平方公里，厦门经济特区范围不断扩大，舒拳成掌，厦门的发展也跨出本岛，迈向全岛全域发展。特别是党的十八大以来，岛内岛外建设高速发展，集美新城集聚成城，马銮湾、同安、翔安等新城快速崛起，同翔高新城、翔安南部片区等加快成型成势。\n2023年，厦门地区生产总值(GDP)达8066.49亿元，岛外规模以上工业增加值占全市规模以上工业增加值比重74.6%, 岛外固投占全市固投比重64.0%，跨岛发展已成为推动经济高质量发展的重要动力。\n如今，厦门进出岛通道增加到“五桥两隧一海堤”，公路里程达2200公里，建成3条地铁线路，实现成网运行、三向进出岛，厦门人民期盼已久的岛内外“半小时生活圈“已从梦想变为现实，真正做到“跨岛发展天地宽”。"
          }
        },
        {
          id: "15.4",
          type: "image",
          title: "查看原图",
          position: { yaw: 6.160804298751196, pitch: 0.0019033653173472498 },
          data: {
            images: ["/preview/15/1.jpg"]
          }
        },
        {
          id: "15.5",
          type: "image",
          title: "查看原图",
          position: { yaw: 0.5843702604965592, pitch: 0.16048192518012216 },
          data: {
            images: [
              "/preview/15/2-1.jpg",
              "/preview/15/2-2.jpg",
              "/preview/15/2-3.jpg",
              "/preview/15/2-4.jpg",
            ]
          }
        },
        {
          id: "15.6",
          type: "text",
          position: { yaw: 0.777760007181631, pitch: 0.17061481423149294 },
          data: {
            title: "第一单元 湾区蝶变 全域发展",
            content: "如今的厦门，岛内外六区沿海湾布局的城市功能片区日臻完善，“城在海上、海在城中”，海湾型城市格局已然成型。"
          }
        }
      ]
    },
    {
      id: 16,
      catetoryId: "5-2",
      name: "第四部分 风劲杨帆 拥抱海湾 第一单元 湾区蝶变 全域发展（续）",
      basePath: "/sphere/r2/",
      width: 16384,
      tile: 1,
      config: { yaw: 6.244360429952597, pitch: 0.00003685074188908288, zoom: 60 },
      hotspots: [
        {
          id: "16.1",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(-90deg) scale(2) translateY(-5px)" },
          title: "第一单元 湾区蝶变 全域发展",
          position: { yaw: 5.522937426039906, pitch: -0.02150555186952796 },
          data: { sceneId: 15 }
        },
        {
          id: "16.2",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(90deg) scale(2) translateY(-5px)" },
          title: "打造 『岛内外半小时生活圈』",
          position: { yaw: 0.6789934483015335, pitch: -0.010374130395225833 },
          data: { sceneId: 17 }
        },
        {
          id: "16.3",
          type: "image",
          title: "查看原图",
          position: { yaw: 5.551999363387215, pitch: 0.1528287190464508 },
          data: {
            images: [
              "/preview/16/3-1.jpg",
              "/preview/16/3-2.jpg",
              "/preview/16/3-3.jpg",
            ]
          }
        },
        {
          id: "16.4",
          type: "image",
          title: "查看原图",
          position: { yaw: 5.851585276949532, pitch: 0.19290750712742022 },
          data: {
            images: [
              "/preview/16/4-1.jpg",
              "/preview/16/4-2.jpg",
              "/preview/16/4-3.jpg",
            ]
          }
        },
        {
          id: "16.5",
          type: "image",
          title: "查看原图",
          position: { yaw: 6.199772862864012, pitch: 0.16444805030616427 },
          data: {
            images: [
              "/preview/16/5-1.jpg",
              "/preview/16/5-2.jpg",
              "/preview/16/5-3.jpg",
            ]
          }
        },
        {
          id: "16.6",
          type: "image",
          title: "查看原图",
          position: { yaw: 0.5046058468193746, pitch: 0.17139887653663477 },
          data: {
            images: [
              "/preview/16/6-1.jpg",
              "/preview/16/6-2.jpg",
              "/preview/16/6-3.jpg",
            ]
          }
        },
        {
          id: "16.7",
          type: "image",
          title: "查看原图",
          position: { yaw: 5.600870940801986, pitch: -0.1834345620872706 },
          data: {
            images: ["/preview/16/7.jpg",]
          }
        }
      ]
    },
    {
      id: 17,
      catetoryId: "5-3",
      name: "第四部分 风劲杨帆 拥抱海湾 打造 『岛内外半小时生活圈』",
      basePath: "/sphere/r2/",
      width: 16384,
      tile: 1,
      config: { yaw: 1.6329850097889518, pitch: 0.0009557481211746044, zoom: 83 },
      hotspots: [
        {
          id: "17.1",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(-90deg) scale(2) translateY(-5px)" },
          title: "第一单元 湾区蝶变 全域发展（续）",
          position: { yaw: 1.1042963328353463, pitch: 0.007615581326229304 },
          data: { sceneId: 16 }
        },
        {
          id: "17.2",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(90deg) scale(2) translateY(-5px)" },
          title: "第二单元 以民为本 共建共享",
          position: { yaw: 2.190120953529195, pitch: 0.0036829204588688658 },
          data: { sceneId: 18 }
        },
        {
          id: "17.3",
          type: "image",
          title: "查看原图",
          position: { yaw: 1.1530529148824922, pitch: 0.12658086063124085 },
          data: {
            images: [
              "/preview/17/1-1.jpg",
              "/preview/17/1-2.jpg",
              "/preview/17/1-3.jpg",
            ]
          }
        },
        {
          id: "17.4",
          type: "image",
          title: "查看原图",
          position: { yaw: 1.152988905019635, pitch: 0.12658086063124085 },
          data: {
            images: [
              "/preview/17/2-1.jpg",
              "/preview/17/2-2.jpg",
              "/preview/17/2-3.jpg",
              "/preview/17/2-4.jpg",
              "/preview/17/2-5.jpg",
              "/preview/17/2-6.jpg",
            ]
          }
        },
        {
          id: "17.5",
          type: "image",
          title: "查看原图",
          position: { yaw: 2.1527634068431047, pitch: 0.12560786045526884 },
          data: {
            images: [
              "/preview/17/3-1.jpg",
              "/preview/17/3-2.jpg",
              "/preview/17/3-3.jpg",
            ]
          }
        },
        {
          id: "17.6",
          type: "text",
          position: { yaw: 1.5436655021601513, pitch: 0.14282452717881777 },
          data: {
            title: "打造 “岛内外半小时生活圈”",
            content: "交通大建设是打通岛内外发展“任督二脉”的关键。在“跨岛发展”战略的指引下，“五桥两隧一海堤”的跨海通道，满足岛内外客流、货流便捷通达，与之衔接的主次路网同步完善，全市建成区路网密度在全国主要城市中居第二位。"
          }
        },
        {
          id: "17.7",
          type: "text",
          position: { yaw: 2.0860496889883144, pitch: 0.14164233985207364 },
          data: {
            title: "统筹城乡",
            content: "近年来，厦门持续统筹新型城镇化和乡村全面振兴，统筹乡村基础设施和公共服务布局，致力打造高颜值农村，争创更多全国乡村治理示范村镇，让乡村望得见山水、留得住乡愁。"
          }
        }
      ]
    },
    {
      id: 18,
      catetoryId: "5-4",
      name: "第四部分 风劲杨帆 拥抱海湾 第二单元 以民为本 共建共享",
      basePath: "/sphere/r2/",
      width: 16384,
      tile: 1,
      config: { yaw: 3.1594560886807592, pitch: 0.010266880699192793, zoom: 22 },
      hotspots: [
        {
          id: "18.1",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(-90deg) scale(2) translateY(-5px)" },
          title: "打造 『岛内外半小时生活圈』",
          position: { yaw: 2.2286041133359156, pitch: 0.014654516756851033 },
          data: { sceneId: 17 }
        },
        {
          id: "18.2",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(90deg) scale(2) translateY(-5px)" },
          title: "第三单元 人海和谐 厦门实践",
          position: { yaw: 4.088886320430741, pitch: -0.010026605258060428 },
          data: { sceneId: 19 }
        },
        {
          id: "18.3",
          type: "text",
          position: { yaw: 2.400292262453706, pitch: 0.1968205441055868 },
          data: {
            title: "第二单元 以民为本 共建共享",
            content: "伴随“跨岛发展”的步伐，厦门加快补齐民生事业短板，解决群众最关心、最直接的利益问题，更多的公共资源向岛外、农村覆盖，向困难群体倾斜，以“绣花功夫”雕琢城市精细化治理，带给厦门百姓的是从表到里的民生福祉。"
          }
        },
        {
          id: "18.4",
          type: "image",
          title: "查看原图",
          position: { yaw: 2.2739035118395985, pitch: 0.10289262634457574 },
          data: {
            images: [
              "/preview/18/1-1.jpg",
              "/preview/18/1-2.jpg",
              "/preview/18/1-3.jpg",
              "/preview/18/1-4.jpg",
            ]
          }
        },
        {
          id: "18.5",
          type: "image",
          title: "查看原图",
          position: { yaw: 2.6673402417425365, pitch: 0.22766853619348293 },
          data: {
            images: [
              "/preview/18/2-1.jpg",
              "/preview/18/2-2.jpg",
              "/preview/18/2-3.jpg",
              "/preview/18/2-4.jpg",
            ]
          }
        },
        {
          id: "18.6",
          type: "image",
          title: "查看原图",
          position: { yaw: 2.992331997369971, pitch: 0.2272765149804501 },
          data: {
            images: [
              "/preview/18/3-1.jpg",
              "/preview/18/3-2.jpg",
              "/preview/18/3-3.jpg",
              "/preview/18/3-4.jpg",
            ]
          }
        },
        {
          id: "18.7",
          type: "image",
          title: "查看原图",
          position: { yaw: 3.4816941271534345, pitch: 0.24622463143756756 },
          data: {
            images: [
              "/preview/18/4-1.jpg",
              "/preview/18/4-2.jpg",
              "/preview/18/4-3.jpg",
            ]
          }
        },
        {
          id: "18.8",
          type: "image",
          title: "查看原图",
          position: { yaw: 3.7697494366297404, pitch: 0.156351140250528 },
          data: {
            images: [
              "/preview/18/5-1.jpg",
              "/preview/18/5-2.jpg",
              "/preview/18/5-3.jpg",
              "/preview/18/5-4.jpg",
              "/preview/18/5-5.jpg",
            ]
          }
        }
      ]
    },
    {
      id: 19,
      catetoryId: "5-5",
      name: "第四部分 风劲杨帆 拥抱海湾 第三单元 人海和谐 厦门实践",
      basePath: "/sphere/r1/",
      width: 16384,
      tile: 1,
      config: { yaw: 3.168981707466494, pitch: -0.00042251757045974614, zoom: 53 },
      hotspots: [
        {
          id: "19.1",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(-90deg) scale(2) translateY(-5px)" },
          position: { yaw: 2.437545996197731, pitch: -0.03136392834134494 },
          title: "第二单元 以民为本 共建共享",
          data: { sceneId: 18 }
        },
        {
          id: "19.2",
          type: "rotate-r",
          icon: { url: "/hotspot/guide.png", transform: "rotateX(60deg) rotateZ(90deg) scale(2) translateY(-5px)" },
          position: { yaw: 3.936286664847256, pitch: -0.039841010419383815 },
          title: "第三单元 人海和谐 厦门实践（续）",
          data: {
            rotation: {
              to: { yaw: 4.606713770348126, pitch: -0.00794966702174893, zoom: 73 }
            }
          }
        },
        {
          id: "19.3",
          type: "text",
          position: { yaw: 2.635587621850963, pitch: 0.17274674963966463 },
          data: {
            title: "第三单元 人海和谐 厦门实践",
            content: "奋进在新征程上的厦门，已经成为全球海湾型城市高水平生态修复促进高质量发展的引领者。\n“抬头仰望是清新的蓝，环顾四周是怡人的绿。”伴海而生、因海而美，亲海而不侵海。在全面推进美丽中国建设的新答卷中，厦门大胆创新，先行示范，以筼筜湖综合治理为起点，探索从山顶到海洋全域生态环境保护，走出一条协同推进高质量发展和高水平保护的生态文明实践之路。“厦门实践”充分彰显了习近平生态文明思想的真理力量和实践伟力。"
          }
        },
        {
          id: "19.4",
          type: "image",
          title: "查看原图",
          position: { yaw: 2.7411076121401563, pitch: 0.214013967138881 },
          data: {
            images: [
              "/preview/19/1-1.jpg",
              "/preview/19/1-2.jpg",
              "/preview/19/1-3.jpg",
              "/preview/19/1-4.jpg",
              "/preview/19/1-5.jpg",
              "/preview/19/1-6.jpg",
              "/preview/19/1-7.jpg",
            ]
          }
        },
        {
          id: "19.5",
          type: "image",
          title: "查看原图",
          position: { yaw: 3.478824726425519, pitch: 0.23292153567232332 },
          data: {
            images: [
              "/preview/19/2-1.jpg",
              "/preview/19/2-2.jpg",
              "/preview/19/2-3.jpg",
            ]
          }
        },
        {
          id: "19.6",
          type: "image",
          title: "查看原图",
          position: { yaw: 3.986486405195705, pitch: 0.1786200764205188 },
          data: {
            images: [
              "/preview/19/3-1.jpg",
              "/preview/19/3-2.jpg",
              "/preview/19/3-3.jpg",
              "/preview/19/3-4.jpg",
            ]
          }
        },
        {
          id: "19.7",
          type: "scene",
          position: { yaw: 5.159265707706583, pitch: -0.018057672054807572 },
          title: "结束语",
          data: { sceneId: 20 }
        }
      ]
    },
    {
      id: 20,
      catetoryId: "6",
      name: "结束语",
      basePath: "/sphere/ed/",
      width: 16384,
      tile: 1,
      config: { yaw: 6.279339770702132, pitch: 0.026316171782641895, zoom: 69.5 },
      hotspots: [
        {
          id: "20.1",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(-90deg) scale(2) translateY(-5px)" },
          position: { yaw: 5.869607430872935, pitch: -0.07267722935949994 },
          title: "第三单元 人海和谐 厦门实践",
          data: { sceneId: 19 }
        },
        {
          id: "20.2",
          type: "text",
          position: { yaw: 0.4381266017866941, pitch: 0.34106279639123716 },
          data: {
            title: "结语",
            content: "一城春色半城花，万顷波涛拥海来。\n厦门人民正共建共享跨岛发展的丰硕成果。\n75年披荆斩棘，75年开拓奋进。厦门已从昔日的海防前线、海防小岛，蝶变成高素质高颜值现代化国际化海上花园城市，不愧为新中国75年建设和发展的精彩缩影。\n“新征程上，希望你们坚持中国特色社会主义道路，立足新发展阶段、贯彻新发展理念、服务和融入新发展格局，勇立潮头、勇毅前行，全面深化改革开放，推动高质量发展，促进两岸融合发展，努力率先实现社会主义现代化。”2021年12月，厦门经济特区建设40周年之际，习近平总书记发来贺信，再次对厦门发展作出科学指引、擘画宏伟蓝图，为厦门发展注入强大动力。\n牢记嘱托，感恩奋进，厦门人民将深入学习贯彻党的二十大和二十届二中、三中全会精神，切实扛起厦门作为习近平新时代中国特色社会主义思想重要孕育地和先行实践地的使命担当，以更加昂扬的姿态，凝心铸魂，踵事增华，在进一步全面深化改革中，努力率先实现社会主义现代化，为中国式现代化探索试验、探路先行, 为强国建设、民族复兴伟业贡献厦门力量！"
          }
        },
        {
          id: "20.3",
          type: "scene",
          icon: { transform: "rotateX(60deg) rotateZ(90deg) scale(2) translateY(-5px)" },
          position: { yaw: 0.4488801982950783, pitch: -0.09894439828792634 },
          title: "前言",
          data: { sceneId: 1 }
        }
      ]
    }
  ],
  sounds: [],
  videos: []
}

const SphereRoutes = [
  {
    url: "/sphere",
    method: "get",
    response: () => {
      return {
        status: 200,
        data: sphereConfig
      }
    }
  }
] satisfies FakeRouteConfig

export default defineFakeRoute(SphereRoutes) 