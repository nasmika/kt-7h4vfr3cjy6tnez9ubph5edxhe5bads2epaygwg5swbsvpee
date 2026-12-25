const SHUMOKU=[
 {
  "name": "ディープ腕立て",
  "lv": 1,
  "meter": 4,
  "tool": "バー",
  "rep": "10〜15回",
  "main": [
   "胸の外側",
   "胸の内側"
  ],
  "sub": [
   "胸の上側",
   "肩の前",
   "二の腕の裏"
  ],
  "steps": [
   "バーを握って腕を伸ばし、頭からかかとまで一直線にする",
   "胸が手の高さより下に来るまで沈み、押し上げる"
  ],
  "tip": "腰を落とさない。一番下で1秒止めるときつくなる。",
  "load": "両腕で体重の約65%を支える。重さは普通の腕立てと同じで、バーの高さの分だけ深く沈む。",
  "diff": "両胸を同時に、深く伸ばして鍛える。",
  "vt": "手の幅",
  "id": "mune1",
  "part": "胸",
  "move": [
   "img/mune1_ugoki.webp",
   1200,
   455
  ],
  "body": [
   "img/mune1_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "狭い(肩幅の半分)",
    "effect": "胸の内側と二の腕の裏",
    "main": [
     "胸の内側",
     "二の腕の裏"
    ],
    "sub": [
     "肩の前"
    ],
    "img": [
     "img_chigai/mune1_chigai1.webp",
     760,
     495
    ]
   },
   {
    "label": "標準(肩幅〜1.2倍)",
    "effect": "胸全体",
    "main": [
     "胸の上側",
     "胸の外側",
     "胸の内側"
    ],
    "sub": [
     "肩の前",
     "二の腕の裏"
    ],
    "img": [
     "img_chigai/mune1_chigai2.webp",
     760,
     495
    ]
   },
   {
    "label": "広い(肩幅の1.5倍)",
    "effect": "胸の外側。二の腕は楽になる",
    "main": [
     "胸の外側"
    ],
    "sub": [
     "胸の上側",
     "肩の前"
    ],
    "img": [
     "img_chigai/mune1_chigai3.webp",
     760,
     495
    ]
   }
  ]
 },
 {
  "name": "アーチャー腕立て",
  "lv": 2,
  "meter": 6,
  "tool": "なし",
  "rep": "左右5〜8回ずつ",
  "main": [
   "胸の外側",
   "胸の内側"
  ],
  "sub": [
   "胸の上側",
   "二の腕の裏",
   "肩の前"
  ],
  "steps": [
   "手を肩幅の約2倍に広げ、腕を伸ばす",
   "片腕に体重を寄せて沈む。反対の腕は伸ばしたまま"
  ],
  "tip": "伸ばした腕は支えに使うだけにする。",
  "load": "曲げた腕1本に、普通の腕立ての約1.5倍の重さがかかる。",
  "diff": "片方の胸に重さを集める。左右の差を直しやすい。",
  "vt": "手の幅",
  "id": "mune2",
  "part": "胸",
  "move": [
   "img/mune2_ugoki.webp",
   1200,
   438
  ],
  "body": [
   "img/mune2_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "肩幅の1.5倍",
    "effect": "曲げた側の胸と二の腕の裏。軽め",
    "main": [
     "胸の外側",
     "胸の内側",
     "二の腕の裏"
    ],
    "sub": [
     "肩の前"
    ],
    "img": [
     "img_chigai/mune2_chigai1.webp",
     760,
     495
    ]
   },
   {
    "label": "肩幅の2倍",
    "effect": "曲げた側の胸の外側。基本の幅",
    "main": [
     "胸の外側"
    ],
    "sub": [
     "胸の内側",
     "肩の前",
     "二の腕の裏"
    ],
    "img": [
     "img_chigai/mune2_chigai2.webp",
     760,
     372
    ]
   },
   {
    "label": "肩幅の2倍より広い",
    "effect": "肩の前に負担が寄るので避ける",
    "main": [
     "肩の前"
    ],
    "sub": [
     "胸の外側"
    ],
    "img": [
     "img_chigai/mune2_chigai3.webp",
     760,
     372
    ]
   }
  ]
 },
 {
  "name": "片手腕立て",
  "lv": 3,
  "meter": 9,
  "tool": "なし",
  "rep": "左右1〜5回ずつ",
  "main": [
   "胸の上側",
   "胸の外側",
   "胸の内側",
   "二の腕の裏"
  ],
  "sub": [
   "肩の前",
   "わき腹",
   "腹の上側"
  ],
  "steps": [
   "足を広く開き、片手を床につき、反対の手を腰に回す",
   "体をひねらずに、胸を床へ近づけて押し上げる"
  ],
  "tip": "難しいうちは、一番下まで行かず半分の深さで行う。",
  "load": "腕1本に、普通の腕立ての約2倍の重さがかかる。",
  "diff": "胸に加えて、体のねじれを止めるわき腹も働く。",
  "vt": "足の幅",
  "id": "mune3",
  "part": "胸",
  "move": [
   "img/mune3_ugoki.webp",
   1200,
   426
  ],
  "body": [
   "img/mune3_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "肩幅の2倍",
    "effect": "胸と二の腕の裏。いちばん安定する",
    "main": [
     "胸の上側",
     "胸の外側",
     "胸の内側",
     "二の腕の裏"
    ],
    "sub": [
     "肩の前"
    ],
    "img": [
     "img_chigai/mune3_chigai1.webp",
     756,
     714
    ]
   },
   {
    "label": "肩幅",
    "effect": "胸に加えて、わき腹も強く働く",
    "main": [
     "胸の上側",
     "胸の外側",
     "胸の内側",
     "わき腹"
    ],
    "sub": [
     "二の腕の裏",
     "肩の前"
    ],
    "img": [
     "img_chigai/mune3_chigai2.webp",
     756,
     714
    ]
   },
   {
    "label": "閉じる",
    "effect": "わき腹と腹が最もきつい",
    "main": [
     "わき腹",
     "腹の上側",
     "腹の下側"
    ],
    "sub": [
     "胸の上側",
     "胸の外側",
     "胸の内側",
     "二の腕の裏"
    ],
    "img": [
     "img_chigai/mune3_chigai3.webp",
     756,
     714
    ]
   }
  ]
 },
 {
  "name": "疑似プランシェ腕立て",
  "lv": 2,
  "meter": 6,
  "tool": "バー",
  "rep": "5〜10回",
  "main": [
   "肩の前"
  ],
  "sub": [
   "胸の上側",
   "二の腕の裏"
  ],
  "steps": [
   "バーをみぞおちの横に置き、肩を手より前へ出して腕を伸ばす",
   "肩を前に出したまま、肘を後ろへ曲げて沈み、押し上げる"
  ],
  "tip": "手首が痛いときは、肩を前に出す距離を短くする。",
  "load": "重さは普通の腕立てに近いが、前へ出した分だけ肩の前側の負担が増える。",
  "diff": "腕立ての形で肩の前側を狙う。",
  "vt": "バーを置く位置",
  "id": "kata1",
  "part": "肩",
  "move": [
   "img/kata1_ugoki.webp",
   1200,
   284
  ],
  "body": [
   "img/kata1_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "胸の横",
    "effect": "胸が中心",
    "main": [
     "胸の外側",
     "胸の内側"
    ],
    "sub": [
     "肩の前",
     "二の腕の裏"
    ],
    "img": [
     "img_chigai/kata1_chigai1.webp",
     756,
     714
    ]
   },
   {
    "label": "みぞおちの横",
    "effect": "肩の前と胸の上側。基本の位置",
    "main": [
     "肩の前",
     "胸の上側"
    ],
    "sub": [
     "二の腕の裏"
    ],
    "img": [
     "img_chigai/kata1_chigai2.webp",
     756,
     714
    ]
   },
   {
    "label": "へその横",
    "effect": "肩の前が最もきつい",
    "main": [
     "肩の前"
    ],
    "sub": [
     "胸の上側",
     "力こぶ"
    ],
    "img": [
     "img_chigai/kata1_chigai3.webp",
     756,
     714
    ]
   }
  ]
 },
 {
  "name": "タックプランシェ",
  "lv": 3,
  "meter": 9,
  "tool": "バー",
  "rep": "5〜15秒",
  "main": [
   "肩の前",
   "肩の横"
  ],
  "sub": [
   "胸の上側",
   "腹の上側",
   "腹の下側"
  ],
  "steps": [
   "バーを握ってしゃがみ、肩を手より前へ出す",
   "膝を抱えたまま足を浮かせ、背中を床と平行にして止まる"
  ],
  "tip": "腕は伸ばしたまま。前に座布団を置いておく。",
  "load": "体重のほぼ100%を両腕だけで支える。",
  "diff": "動かさずに止まり、肩で全体重を支える。",
  "vt": "膝の位置",
  "id": "kata2",
  "part": "肩",
  "move": [
   "img/kata2_ugoki.webp",
   1023,
   459
  ],
  "body": [
   "img/kata2_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "胸につける",
    "effect": "肩の前。いちばん楽",
    "main": [
     "肩の前"
    ],
    "sub": [
     "腹の下側"
    ],
    "img": [
     "img_chigai/kata2_chigai1.webp",
     756,
     714
    ]
   },
   {
    "label": "胸から離す",
    "effect": "肩の前に加えて、腹もきつい",
    "main": [
     "肩の前",
     "腹の上側",
     "腹の下側"
    ],
    "sub": [
     "胸の上側"
    ],
    "img": [
     "img_chigai/kata2_chigai2.webp",
     756,
     714
    ]
   },
   {
    "label": "片足を後ろへ伸ばす",
    "effect": "肩の前、背中の下側、お尻",
    "main": [
     "肩の前",
     "背中の下側"
    ],
    "sub": [
     "お尻",
     "腹の下側"
    ],
    "img": [
     "img_chigai/kata2_chigai3.webp",
     756,
     714
    ]
   }
  ]
 },
 {
  "name": "ダイヤモンド腕立て",
  "lv": 1,
  "meter": 4,
  "tool": "なし",
  "rep": "10〜15回",
  "main": [
   "二の腕の裏"
  ],
  "sub": [
   "胸の内側",
   "肩の前"
  ],
  "steps": [
   "胸の真下で両手をつけ、親指と人差し指でひし形を作る",
   "胸を手の甲へ近づけて押し上げる"
  ],
  "tip": "手首が痛いときは、両手を少し離す。",
  "load": "重さは普通の腕立てと同じ。手が近い分、二の腕に集まる。",
  "diff": "押す力で二の腕の裏を鍛える。",
  "vt": "両手の間隔",
  "id": "ude1",
  "part": "腕",
  "move": [
   "img/ude1_ugoki.webp",
   1007,
   444
  ],
  "body": [
   "img/ude1_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "くっつける",
    "effect": "二の腕の裏が最もきつい",
    "main": [
     "二の腕の裏"
    ],
    "sub": [
     "胸の内側"
    ],
    "img": [
     "img_chigai/ude1_chigai1.webp",
     760,
     495
    ]
   },
   {
    "label": "こぶし1つ分あける",
    "effect": "二の腕の裏と胸の内側",
    "main": [
     "二の腕の裏",
     "胸の内側"
    ],
    "sub": [
     "肩の前"
    ],
    "img": [
     "img_chigai/ude1_chigai2.webp",
     760,
     495
    ]
   },
   {
    "label": "肩幅",
    "effect": "胸が中心になる",
    "main": [
     "胸の外側",
     "胸の内側"
    ],
    "sub": [
     "二の腕の裏"
    ],
    "img": [
     "img_chigai/ude1_chigai3.webp",
     760,
     495
    ]
   }
  ]
 },
 {
  "name": "タオル足カール",
  "lv": 1,
  "meter": 4,
  "tool": "タオル",
  "rep": "左右8〜12回ずつ",
  "main": [
   "力こぶ"
  ],
  "sub": [
   "前腕"
  ],
  "steps": [
   "床に座り、片足の裏にタオルをかけて両手で持つ",
   "足で押し返しながら、肘を曲げて引き上げる"
  ],
  "tip": "引き上げに3秒、戻しに3秒かける。",
  "load": "足で押す強さがそのまま負荷になるので、自分で調整できる。",
  "diff": "引く力で力こぶを鍛える。",
  "vt": "手のひらの向き",
  "id": "ude2",
  "part": "腕",
  "move": [
   "img/ude2_ugoki.webp",
   1139,
   466
  ],
  "body": [
   "img/ude2_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "上に向ける",
    "effect": "力こぶ",
    "main": [
     "力こぶ"
    ],
    "sub": [
     "前腕"
    ],
    "img": [
     "img_chigai/ude2_chigai1.webp",
     756,
     714
    ]
   },
   {
    "label": "内側に向ける",
    "effect": "力こぶと前腕",
    "main": [
     "力こぶ",
     "前腕"
    ],
    "sub": [],
    "img": [
     "img_chigai/ude2_chigai2.webp",
     756,
     714
    ]
   },
   {
    "label": "下に向ける",
    "effect": "前腕が中心",
    "main": [
     "前腕"
    ],
    "sub": [
     "力こぶ"
    ],
    "img": [
     "img_chigai/ude2_chigai3.webp",
     756,
     714
    ]
   }
  ]
 },
 {
  "name": "スフィンクス腕立て",
  "lv": 2,
  "meter": 7,
  "tool": "なし",
  "rep": "5〜10回",
  "main": [
   "二の腕の裏"
  ],
  "sub": [
   "腹の上側",
   "腹の下側"
  ],
  "steps": [
   "前腕を床につけ、体を一直線にする",
   "手のひらで床を押し、両肘を同時に伸ばす"
  ],
  "tip": "難しいうちは膝をついて行う。",
  "load": "重さは普通の腕立てに近いが、ほぼ二の腕だけで持ち上げる。",
  "diff": "胸をあまり使わず、二の腕の裏だけに集める。",
  "vt": "肘を置く位置",
  "id": "ude3",
  "part": "腕",
  "move": [
   "img/ude3_ugoki.webp",
   1197,
   395
  ],
  "body": [
   "img/ude3_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "肩の真下",
    "effect": "二の腕の裏",
    "main": [
     "二の腕の裏"
    ],
    "sub": [
     "腹の上側"
    ],
    "img": [
     "img_chigai/ude3_chigai1.webp",
     756,
     714
    ]
   },
   {
    "label": "肩より少し前",
    "effect": "二の腕の裏が強く、腹も働く",
    "main": [
     "二の腕の裏"
    ],
    "sub": [
     "腹の上側",
     "腹の下側"
    ],
    "img": [
     "img_chigai/ude3_chigai2.webp",
     756,
     714
    ]
   },
   {
    "label": "肩より大きく前",
    "effect": "腹と広背筋もきつい",
    "main": [
     "二の腕の裏",
     "腹の上側",
     "腹の下側"
    ],
    "sub": [
     "広背筋"
    ],
    "img": [
     "img_chigai/ude3_chigai3.webp",
     756,
     714
    ]
   }
  ]
 },
 {
  "name": "リバースエルボープッシュ",
  "lv": 1,
  "meter": 3,
  "tool": "なし",
  "rep": "12〜15回",
  "main": [
   "背中の中央",
   "肩甲骨まわり",
   "肩の後ろ"
  ],
  "sub": [
   "広背筋",
   "首のつけ根"
  ],
  "steps": [
   "仰向けで膝を立て、肘を床につけて前腕を立てる",
   "肘で床を押し、肩と背中を浮かせて2秒止める"
  ],
  "tip": "肩甲骨を寄せる。首の力で頭を持ち上げない。",
  "load": "上半身の重さを肘で持ち上げる。一覧の中では軽めなので、2秒止めて負荷を足す。",
  "diff": "肩甲骨を寄せる動きで、背中の上側を鍛える。",
  "vt": "肘の開き方",
  "id": "senaka1",
  "part": "背中",
  "move": [
   "img/senaka1_ugoki.webp",
   1200,
   247
  ],
  "body": [
   "img/senaka1_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "体につける",
    "effect": "広背筋",
    "main": [
     "広背筋"
    ],
    "sub": [
     "背中の中央"
    ],
    "img": [
     "img_chigai/senaka1_chigai1.webp",
     756,
     714
    ]
   },
   {
    "label": "45度に開く",
    "effect": "背中の中央と肩甲骨まわり",
    "main": [
     "背中の中央",
     "肩甲骨まわり"
    ],
    "sub": [
     "肩の後ろ"
    ],
    "img": [
     "img_chigai/senaka1_chigai2.webp",
     756,
     714
    ]
   },
   {
    "label": "真横に開く",
    "effect": "肩の後ろ",
    "main": [
     "肩の後ろ"
    ],
    "sub": [
     "肩甲骨まわり",
     "背中の中央"
    ],
    "img": [
     "img_chigai/senaka1_chigai3.webp",
     756,
     714
    ]
   }
  ]
 },
 {
  "name": "タオルスライド・プル",
  "lv": 2,
  "meter": 6,
  "tool": "タオル・滑る床",
  "rep": "6〜12回",
  "main": [
   "広背筋"
  ],
  "sub": [
   "背中の中央",
   "肩甲骨まわり",
   "二の腕の裏"
  ],
  "steps": [
   "うつ伏せで腹の下にタオルを敷き、両手を前へ伸ばす",
   "手の位置を変えずに床を押さえ、体を前へ引き寄せる"
  ],
  "tip": "フローリングで行う。足の力で進まない。",
  "load": "床との摩擦が負荷になる。滑りにくい床ほどきつい。",
  "diff": "腕を下へ引く動きで、背中の横を広く鍛える。",
  "vt": "手の幅",
  "id": "senaka2",
  "part": "背中",
  "move": [
   "img/senaka2_ugoki.webp",
   1122,
   570
  ],
  "body": [
   "img/senaka2_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "こぶし1つ分",
    "effect": "広背筋と二の腕の裏",
    "main": [
     "広背筋",
     "二の腕の裏"
    ],
    "sub": [
     "背中の中央"
    ],
    "img": [
     "img_chigai/senaka2_chigai1.webp",
     760,
     495
    ]
   },
   {
    "label": "肩幅",
    "effect": "広背筋。基本の幅",
    "main": [
     "広背筋"
    ],
    "sub": [
     "背中の中央",
     "二の腕の裏"
    ],
    "img": [
     "img_chigai/senaka2_chigai2.webp",
     760,
     495
    ]
   },
   {
    "label": "肩幅の1.5倍",
    "effect": "広背筋の上側と肩甲骨まわり",
    "main": [
     "広背筋",
     "肩甲骨まわり"
    ],
    "sub": [
     "肩の後ろ"
    ],
    "img": [
     "img_chigai/senaka2_chigai3.webp",
     760,
     495
    ]
   }
  ]
 },
 {
  "name": "膝コロ",
  "lv": 1,
  "meter": 4,
  "tool": "ローラー",
  "rep": "10〜15回",
  "main": [
   "腹の上側",
   "腹の下側"
  ],
  "sub": [
   "わき腹",
   "広背筋"
  ],
  "steps": [
   "膝をつき、背中を少し丸めてローラーを握る",
   "体が床につく直前まで伸ばし、腹の力で戻る"
  ],
  "tip": "腰が反る手前で戻る。",
  "load": "膝が支点なので、立って行うときより軽い。",
  "diff": "体を伸ばしながら、腹全体で耐える。",
  "vt": "伸ばす距離",
  "id": "hara1",
  "part": "腹(正面)",
  "move": [
   "img/hara1_ugoki.webp",
   1200,
   423
  ],
  "body": [
   "img/hara1_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "顔の下まで",
    "effect": "腹の上側。軽め",
    "main": [
     "腹の上側"
    ],
    "sub": [
     "腹の下側"
    ],
    "img": [
     "img_chigai/hara1_chigai1.webp",
     756,
     714
    ]
   },
   {
    "label": "頭の先まで",
    "effect": "腹全体",
    "main": [
     "腹の上側",
     "腹の下側"
    ],
    "sub": [
     "わき腹"
    ],
    "img": [
     "img_chigai/hara1_chigai2.webp",
     756,
     714
    ]
   },
   {
    "label": "床すれすれまで",
    "effect": "腹全体と広背筋。最もきつい",
    "main": [
     "腹の上側",
     "腹の下側",
     "広背筋"
    ],
    "sub": [
     "わき腹"
    ],
    "img": [
     "img_chigai/hara1_chigai3.webp",
     756,
     714
    ]
   }
  ]
 },
 {
  "name": "Lシット",
  "lv": 2,
  "meter": 6,
  "tool": "バー",
  "rep": "10〜20秒",
  "main": [
   "腹の上側",
   "腹の下側"
  ],
  "sub": [
   "太もも前",
   "二の腕の裏"
  ],
  "steps": [
   "バーを握って座り、肩を下げる",
   "お尻と両足を浮かせ、足を前へ伸ばして止まる"
  ],
  "tip": "肩をすくめない。",
  "load": "全体重を両腕で支え、足の重さを腹で持ち上げ続ける。",
  "diff": "動かずに止まる。腹の下側がきつい。",
  "vt": "足の伸ばし方",
  "id": "hara2",
  "part": "腹(正面)",
  "move": [
   "img/hara2_ugoki.webp",
   1129,
   500
  ],
  "body": [
   "img/hara2_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "両膝を曲げる",
    "effect": "腹の下側。いちばん楽",
    "main": [
     "腹の下側"
    ],
    "sub": [
     "二の腕の裏"
    ],
    "img": [
     "img_chigai/hara2_chigai1.webp",
     756,
     714
    ]
   },
   {
    "label": "片足だけ伸ばす",
    "effect": "腹の下側と太もも前",
    "main": [
     "腹の下側",
     "太もも前"
    ],
    "sub": [
     "腹の上側"
    ],
    "img": [
     "img_chigai/hara2_chigai2.webp",
     756,
     714
    ]
   },
   {
    "label": "両足を伸ばす",
    "effect": "腹全体と太もも前",
    "main": [
     "腹の上側",
     "腹の下側",
     "太もも前"
    ],
    "sub": [
     "二の腕の裏"
    ],
    "img": [
     "img_chigai/hara2_chigai3.webp",
     756,
     714
    ]
   }
  ]
 },
 {
  "name": "立ちコロ",
  "lv": 3,
  "meter": 9,
  "tool": "ローラー",
  "rep": "1〜8回",
  "main": [
   "腹の上側",
   "腹の下側"
  ],
  "sub": [
   "わき腹",
   "広背筋",
   "二の腕の裏"
  ],
  "steps": [
   "立って体を前に曲げ、足の前にローラーを置く",
   "つま先を支点に伸ばしきり、腹の力で戻る"
  ],
  "tip": "膝コロを床すれすれまで15回できてから行う。",
  "load": "つま先が支点になるので、膝コロの2倍以上きつい。",
  "diff": "腹に最も強い負荷がかかる。",
  "vt": "足の幅",
  "id": "hara3",
  "part": "腹(正面)",
  "move": [
   "img/hara3_ugoki.webp",
   1097,
   420
  ],
  "body": [
   "img/hara3_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "肩幅の1.5倍",
    "effect": "腹全体。いちばん安定する",
    "main": [
     "腹の上側",
     "腹の下側"
    ],
    "sub": [
     "広背筋"
    ],
    "img": [
     "img_chigai/hara3_chigai1.webp",
     756,
     714
    ]
   },
   {
    "label": "肩幅",
    "effect": "腹全体とわき腹",
    "main": [
     "腹の上側",
     "腹の下側"
    ],
    "sub": [
     "わき腹",
     "広背筋"
    ],
    "img": [
     "img_chigai/hara3_chigai2.webp",
     756,
     714
    ]
   },
   {
    "label": "閉じる",
    "effect": "わき腹も強く働く",
    "main": [
     "腹の上側",
     "腹の下側",
     "わき腹"
    ],
    "sub": [
     "広背筋"
    ],
    "img": [
     "img_chigai/hara3_chigai3.webp",
     756,
     714
    ]
   }
  ]
 },
 {
  "name": "サイドプランク上下",
  "lv": 1,
  "meter": 3,
  "tool": "なし",
  "rep": "左右15〜20回ずつ",
  "main": [
   "わき腹"
  ],
  "sub": [
   "お尻",
   "腹の上側",
   "腹の下側"
  ],
  "steps": [
   "横向きで肘をつき、腰を床すれすれまで下げる",
   "体が一直線になるまで腰を持ち上げる"
  ],
  "tip": "床側のわき腹で持ち上げる。",
  "load": "体重の約半分を、片側のわき腹で持ち上げる。",
  "diff": "横に倒れる力に耐える。左右を別々に鍛える。",
  "vt": "足の置き方",
  "id": "wakibara1",
  "part": "わき腹",
  "move": [
   "img/wakibara1_ugoki.webp",
   1200,
   341
  ],
  "body": [
   "img/wakibara1_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "前後にずらす",
    "effect": "わき腹。いちばん楽",
    "main": [
     "わき腹"
    ],
    "sub": [],
    "img": [
     "img_chigai/wakibara1_chigai1.webp",
     756,
     714
    ]
   },
   {
    "label": "重ねる",
    "effect": "わき腹とお尻の横",
    "main": [
     "わき腹"
    ],
    "sub": [
     "お尻"
    ],
    "img": [
     "img_chigai/wakibara1_chigai2.webp",
     756,
     714
    ]
   },
   {
    "label": "上の足を上げる",
    "effect": "わき腹とお尻。最もきつい",
    "main": [
     "わき腹",
     "お尻"
    ],
    "sub": [
     "内もも"
    ],
    "img": [
     "img_chigai/wakibara1_chigai3.webp",
     756,
     714
    ]
   }
  ]
 },
 {
  "name": "3方向膝コロ",
  "lv": 2,
  "meter": 6,
  "tool": "ローラー",
  "rep": "3〜5周",
  "main": [
   "わき腹"
  ],
  "sub": [
   "腹の上側",
   "腹の下側",
   "広背筋"
  ],
  "steps": [
   "左斜め前へ伸ばして戻る",
   "正面へ伸ばして戻る",
   "右斜め前へ伸ばして戻る。3方向で1周"
  ],
  "tip": "1方向ごとに、必ず膝の上まで戻る。",
  "load": "斜めに伸ばすと片側に重さが寄るので、正面だけの膝コロよりきつい。",
  "diff": "ねじれに耐える力を鍛える。",
  "vt": "斜めの角度",
  "id": "wakibara2",
  "part": "わき腹",
  "move": [
   "img/wakibara2_ugoki.webp",
   1112,
   666
  ],
  "body": [
   "img/wakibara2_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "15度",
    "effect": "腹の正面が中心",
    "main": [
     "腹の上側",
     "腹の下側"
    ],
    "sub": [
     "わき腹"
    ],
    "img": [
     "img_chigai/wakibara2_chigai1.webp",
     756,
     714
    ]
   },
   {
    "label": "30度",
    "effect": "わき腹と腹の正面",
    "main": [
     "わき腹"
    ],
    "sub": [
     "腹の上側",
     "腹の下側"
    ],
    "img": [
     "img_chigai/wakibara2_chigai2.webp",
     756,
     714
    ]
   },
   {
    "label": "45度",
    "effect": "わき腹と広背筋。最もきつい",
    "main": [
     "わき腹",
     "広背筋"
    ],
    "sub": [
     "腹の上側",
     "腹の下側"
    ],
    "img": [
     "img_chigai/wakibara2_chigai3.webp",
     756,
     714
    ]
   }
  ]
 },
 {
  "name": "ジャンピングランジ",
  "lv": 1,
  "meter": 4,
  "tool": "なし",
  "rep": "左右10〜15回ずつ",
  "main": [
   "太もも前"
  ],
  "sub": [
   "お尻",
   "ふくらはぎ"
  ],
  "steps": [
   "足を前後に開いて深く沈む",
   "真上へ跳び、空中で足を入れ替える",
   "反対の足を前にして沈む"
  ],
  "tip": "着地で膝を内側に入れない。",
  "load": "両足で支えるが、跳ぶ力と着地の衝撃が加わる。",
  "diff": "跳ぶ力と持久力を鍛える。",
  "vt": "前後の足の間隔",
  "id": "momomae1",
  "part": "太もも前",
  "move": [
   "img/momomae1_ugoki.webp",
   1192,
   605
  ],
  "body": [
   "img/momomae1_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "狭い",
    "effect": "太もも前",
    "main": [
     "太もも前"
    ],
    "sub": [
     "ふくらはぎ"
    ],
    "img": [
     "img_chigai/momomae1_chigai1.webp",
     756,
     714
    ]
   },
   {
    "label": "標準(両膝が90度)",
    "effect": "太もも前とお尻",
    "main": [
     "太もも前",
     "お尻"
    ],
    "sub": [
     "ふくらはぎ"
    ],
    "img": [
     "img_chigai/momomae1_chigai2.webp",
     756,
     714
    ]
   },
   {
    "label": "広い",
    "effect": "お尻と太もも裏",
    "main": [
     "お尻",
     "太もも裏"
    ],
    "sub": [
     "太もも前"
    ],
    "img": [
     "img_chigai/momomae1_chigai3.webp",
     756,
     714
    ]
   }
  ]
 },
 {
  "name": "ピストルスクワット",
  "lv": 2,
  "meter": 7,
  "tool": "なし",
  "rep": "左右3〜8回ずつ",
  "main": [
   "太もも前",
   "お尻"
  ],
  "sub": [
   "内もも",
   "ふくらはぎ"
  ],
  "steps": [
   "片足で立ち、もう片足と両腕を前へ伸ばす",
   "かかとをつけたまま深くしゃがみ、立ち上がる"
  ],
  "tip": "難しいうちは、しゃがむ深さを浅くする。",
  "load": "片足に、普通のスクワットの約2倍の重さがかかる。",
  "diff": "深くしゃがみ、太もも前とお尻を一緒に鍛える。",
  "vt": "上半身の傾き",
  "id": "momomae2",
  "part": "太もも前",
  "move": [
   "img/momomae2_ugoki.webp",
   941,
   610
  ],
  "body": [
   "img/momomae2_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "立てる",
    "effect": "太もも前",
    "main": [
     "太もも前"
    ],
    "sub": [
     "お尻"
    ],
    "img": [
     "img_chigai/momomae2_chigai1.webp",
     756,
     714
    ]
   },
   {
    "label": "少し前に倒す",
    "effect": "太もも前とお尻",
    "main": [
     "太もも前",
     "お尻"
    ],
    "sub": [
     "内もも"
    ],
    "img": [
     "img_chigai/momomae2_chigai2.webp",
     756,
     714
    ]
   },
   {
    "label": "大きく前に倒す",
    "effect": "お尻と背中の下側",
    "main": [
     "お尻",
     "背中の下側"
    ],
    "sub": [
     "太もも前"
    ],
    "img": [
     "img_chigai/momomae2_chigai3.webp",
     756,
     714
    ]
   }
  ]
 },
 {
  "name": "シュリンプスクワット",
  "lv": 3,
  "meter": 8,
  "tool": "なし",
  "rep": "左右2〜6回ずつ",
  "main": [
   "太もも前",
   "お尻"
  ],
  "sub": [
   "太もも裏"
  ],
  "steps": [
   "片足で立ち、後ろの足を同じ側の手で持つ",
   "後ろの膝が床に触れるまでしゃがみ、立ち上がる"
  ],
  "tip": "膝の下に座布団を敷く。",
  "load": "重さはピストルと同じくらい。足を前に出してつり合いを取れないので、よりきつい。",
  "diff": "膝が前に出るので、太もも前に集まりやすい。",
  "vt": "後ろ足の持ち方",
  "id": "momomae3",
  "part": "太もも前",
  "move": [
   "img/momomae3_ugoki.webp",
   1060,
   653
  ],
  "body": [
   "img/momomae3_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "持たずに浮かせる",
    "effect": "太もも前とお尻。いちばん楽",
    "main": [
     "太もも前",
     "お尻"
    ],
    "sub": [],
    "img": [
     "img_chigai/momomae3_chigai1.webp",
     756,
     714
    ]
   },
   {
    "label": "片手で持つ",
    "effect": "太もも前。基本の形",
    "main": [
     "太もも前"
    ],
    "sub": [
     "お尻",
     "太もも裏"
    ],
    "img": [
     "img_chigai/momomae3_chigai2.webp",
     756,
     714
    ]
   },
   {
    "label": "両手で持つ",
    "effect": "太もも前が最もきつい",
    "main": [
     "太もも前"
    ],
    "sub": [
     "お尻",
     "背中の下側"
    ],
    "img": [
     "img_chigai/momomae3_chigai3.webp",
     756,
     714
    ]
   }
  ]
 },
 {
  "name": "片足ヒップリフト",
  "lv": 1,
  "meter": 4,
  "tool": "なし",
  "rep": "左右12〜20回ずつ",
  "main": [
   "お尻"
  ],
  "sub": [
   "太もも裏",
   "背中の下側"
  ],
  "steps": [
   "仰向けで片膝を立て、もう片足を上へ伸ばす",
   "かかとで床を押し、お尻を持ち上げて2秒止める"
  ],
  "tip": "腰を反らせず、お尻を締めて上げる。",
  "load": "両足で行うときの約2倍の重さが、片側のお尻にかかる。",
  "diff": "腰を持ち上げる動きで、お尻を狙う。",
  "vt": "かかとの位置",
  "id": "momoura1",
  "part": "太もも裏・お尻",
  "move": [
   "img/momoura1_ugoki.webp",
   1200,
   496
  ],
  "body": [
   "img/momoura1_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "お尻の近く",
    "effect": "お尻",
    "main": [
     "お尻"
    ],
    "sub": [
     "太もも前"
    ],
    "img": [
     "img_chigai/momoura1_chigai1.webp",
     756,
     714
    ]
   },
   {
    "label": "標準(すねが垂直)",
    "effect": "お尻と太もも裏",
    "main": [
     "お尻"
    ],
    "sub": [
     "太もも裏"
    ],
    "img": [
     "img_chigai/momoura1_chigai2.webp",
     756,
     714
    ]
   },
   {
    "label": "お尻から遠く",
    "effect": "太もも裏",
    "main": [
     "太もも裏"
    ],
    "sub": [
     "お尻"
    ],
    "img": [
     "img_chigai/momoura1_chigai3.webp",
     756,
     714
    ]
   }
  ]
 },
 {
  "name": "片足スライド足カール",
  "lv": 2,
  "meter": 6,
  "tool": "タオル・滑る床",
  "rep": "左右4〜8回ずつ",
  "main": [
   "太もも裏"
  ],
  "sub": [
   "お尻",
   "ふくらはぎ"
  ],
  "steps": [
   "仰向けで片方のかかとをタオルに乗せ、お尻を浮かせる",
   "お尻を浮かせたまま、かかとを引き寄せて戻す"
  ],
  "tip": "難しいうちは両足で行う。",
  "load": "片足で、お尻を浮かせたまま膝を曲げる。両足のときの約2倍。",
  "diff": "膝を曲げる動きで、太もも裏を狙う。",
  "vt": "お尻の高さ",
  "id": "momoura2",
  "part": "太もも裏・お尻",
  "move": [
   "img/momoura2_ugoki.webp",
   1200,
   392
  ],
  "body": [
   "img/momoura2_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "低く保つ",
    "effect": "太もも裏",
    "main": [
     "太もも裏"
    ],
    "sub": [
     "ふくらはぎ"
    ],
    "img": [
     "img_chigai/momoura2_chigai1.webp",
     756,
     714
    ]
   },
   {
    "label": "引きながら上げる",
    "effect": "太もも裏とお尻",
    "main": [
     "太もも裏",
     "お尻"
    ],
    "sub": [
     "ふくらはぎ"
    ],
    "img": [
     "img_chigai/momoura2_chigai2.webp",
     756,
     714
    ]
   },
   {
    "label": "ずっと高く保つ",
    "effect": "お尻と背中の下側もきつい",
    "main": [
     "太もも裏",
     "お尻"
    ],
    "sub": [
     "背中の下側"
    ],
    "img": [
     "img_chigai/momoura2_chigai3.webp",
     756,
     714
    ]
   }
  ]
 },
 {
  "name": "片足連続ジャンプ",
  "lv": 1,
  "meter": 4,
  "tool": "なし",
  "rep": "左右20〜30回ずつ",
  "main": [
   "ふくらはぎ"
  ],
  "sub": [
   "太もも前"
  ],
  "steps": [
   "片足で立ち、膝を軽くゆるめる",
   "足首の力で弾み、すぐ次を跳ぶ"
  ],
  "tip": "下の階に響くので、マットの上で行う。",
  "load": "片足で全体重を支え、着地で体重の2倍以上の力がかかる。",
  "diff": "立ったままできて、ふくらはぎだけに集めやすい。",
  "vt": "膝の曲げ方",
  "id": "fukurahagi1",
  "part": "ふくらはぎ",
  "move": [
   "img/fukurahagi1_ugoki.webp",
   974,
   781
  ],
  "body": [
   "img/fukurahagi1_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "ほぼ伸ばす",
    "effect": "ふくらはぎの上側",
    "main": [
     "ふくらはぎ"
    ],
    "sub": [],
    "img": [
     "img_chigai/fukurahagi1_chigai1.webp",
     756,
     714
    ]
   },
   {
    "label": "軽く曲げる",
    "effect": "ふくらはぎと太もも前",
    "main": [
     "ふくらはぎ"
    ],
    "sub": [
     "太もも前"
    ],
    "img": [
     "img_chigai/fukurahagi1_chigai2.webp",
     756,
     714
    ]
   },
   {
    "label": "深く曲げる",
    "effect": "太もも前とお尻に逃げる",
    "main": [
     "太もも前",
     "お尻"
    ],
    "sub": [
     "ふくらはぎ"
    ],
    "img": [
     "img_chigai/fukurahagi1_chigai3.webp",
     756,
     714
    ]
   }
  ]
 },
 {
  "name": "ベアクロール",
  "lv": 1,
  "meter": 4,
  "tool": "なし",
  "rep": "30〜60秒",
  "main": [
   "肩の前",
   "腹の上側",
   "腹の下側",
   "太もも前"
  ],
  "sub": [
   "二の腕の裏",
   "お尻"
  ],
  "steps": [
   "四つんばいで、膝を床から少し浮かせる",
   "反対側の手と足を同時に前へ出して進む"
  ],
  "tip": "背中を平らに保ち、膝を床につけない。",
  "load": "手足4本で支えるので一度の重さは軽い。休まず続けて負荷を足す。",
  "diff": "跳ばないので音が出にくい。",
  "vt": "膝の高さ",
  "id": "zenshin1",
  "part": "全身",
  "move": [
   "img/zenshin1_ugoki.webp",
   1200,
   386
  ],
  "body": [
   "img/zenshin1_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "床すれすれ",
    "effect": "太もも前と腹",
    "main": [
     "太もも前",
     "腹の上側",
     "腹の下側"
    ],
    "sub": [
     "肩の前"
    ],
    "img": [
     "img_chigai/zenshin1_chigai1.webp",
     756,
     714
    ]
   },
   {
    "label": "こぶし2つ分",
    "effect": "腹と肩の前",
    "main": [
     "腹の上側",
     "腹の下側",
     "肩の前"
    ],
    "sub": [
     "太もも前"
    ],
    "img": [
     "img_chigai/zenshin1_chigai2.webp",
     756,
     714
    ]
   },
   {
    "label": "高く上げる",
    "effect": "肩の前が中心。楽になる",
    "main": [
     "肩の前"
    ],
    "sub": [
     "二の腕の裏"
    ],
    "img": [
     "img_chigai/zenshin1_chigai3.webp",
     756,
     714
    ]
   }
  ]
 },
 {
  "name": "タックジャンプ・バーピー",
  "lv": 2,
  "meter": 7,
  "tool": "なし",
  "rep": "8〜12回",
  "main": [
   "太もも前",
   "胸の外側",
   "胸の内側"
  ],
  "sub": [
   "肩の前",
   "二の腕の裏",
   "腹の下側",
   "お尻",
   "ふくらはぎ"
  ],
  "steps": [
   "しゃがんで床に手をつく",
   "足を後ろへ伸ばし、腕立てを1回",
   "足を手の近くへ引き戻す",
   "跳び上がり、膝を胸へ引き上げる"
  ],
  "tip": "跳べない時間帯は、立ち上がるだけにする。",
  "load": "腕立てと跳躍を続けるので、息が最も上がる。",
  "diff": "胸から脚までを一度に使う。",
  "vt": "手の幅",
  "id": "zenshin2",
  "part": "全身",
  "move": [
   "img/zenshin2_ugoki.webp",
   1200,
   493
  ],
  "body": [
   "img/zenshin2_karada.webp",
   756,
   714
  ],
  "v": [
   {
    "label": "肩幅の半分",
    "effect": "二の腕の裏と胸の内側",
    "main": [
     "二の腕の裏",
     "胸の内側"
    ],
    "sub": [
     "太もも前"
    ],
    "img": [
     "img_chigai/zenshin2_chigai1.webp",
     760,
     495
    ]
   },
   {
    "label": "肩幅",
    "effect": "胸全体と太もも前",
    "main": [
     "胸の上側",
     "胸の外側",
     "胸の内側"
    ],
    "sub": [
     "二の腕の裏"
    ],
    "img": [
     "img_chigai/zenshin2_chigai2.webp",
     760,
     495
    ]
   },
   {
    "label": "肩幅の1.5倍",
    "effect": "胸の外側",
    "main": [
     "胸の外側"
    ],
    "sub": [
     "肩の前"
    ],
    "img": [
     "img_chigai/zenshin2_chigai3.webp",
     760,
     495
    ]
   }
  ]
 }
];
