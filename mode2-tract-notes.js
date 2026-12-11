/* Mode 2 educational annotations. The cited anatomy does not validate the coordinates of the display. */
(function () {
  'use strict';
  window.Mode2TractNotes = {
    "Corticopontine tract": {
      course:"皮質橋路は大脳皮質から同側の橋核に向かいます。前頭橋路の例では、前頭葉から放線冠・内包前脚・大脳脚底内側を経て橋底部へ。橋核で中継した先は別のニューロンで、橋小脳線維として橋内で交叉し、対側中小脳脚から小脳皮質へ向かいます。",
      function:"大脳皮質の運動計画や感覚などの情報を小脳へ伝える回路の一部です。",
      clinical:"左大脳半球・左橋の入力路の病変が、対側小脳の活動に影響し得る理由を理解する手がかりになります。",
      caution:"左前頭橋路の代表例で、全皮質橋線維が内包前脚を通るわけではありません。橋核の丸印は中継を示します。中継後の色をそろえていますが、同じ軸索ではありません。",
      sources:[{title:"UTHealth Neuroanatomy Online：橋核・皮質橋路・橋小脳線維",url:"https://nba.uth.tmc.edu/neuroanatomy/L10/Lab10p31_index.html"},{title:"ウィスコンシン大学：皮質橋小脳回路",url:"https://www.neuroanatomy.wisc.edu/coursebook/webstem14-18.pdf#page=15"},{title:"Dartmouth：内包の白質解剖",url:"https://geiselmed.dartmouth.edu/radiology/wp-content/uploads/sites/47/2019/04/White-Matter-Anatomy-2013-Wycoco.pdf#page=6"}]
    },
    "Corticospinal tract": {
      "function": "随意運動を支え、対側の手指など遠位部の巧緻運動に特に重要です。ただし交叉する線維は手指に限らず、上肢近位・体幹・下肢の制御にも関わります。",
      "course": "皮質脊髄系は一次運動野に限らず、運動前野・補足運動野などからも起こります。体部位ごとに皮質表現があり、M1手領域は起始の一例です。運動関連皮質 → 放線冠 → 内包後脚 → 大脳脚 → 橋底部 → 延髄錐体。橋底部では橋核と横走する橋小脳線維の間に分かれ、延髄腹側の錐体で再びまとまります。主な線維は延髄尾側で交叉し、対側の脊髄側索を下行します。",
      "caution": "3Dの皮質起点はM1手領域を使った共通幹の代表例で、各成分の起始が手領域に限られるという意味ではありません。橋の分散は縦走線維束の模式例であり、本数や線維境界を示しません。皮質橋線維は橋核に終わり、そこから別の橋小脳線維が対側中小脳脚へ向かいます。手・脚の線維を錐体交叉や頸髄側索内で個別の帯には分けていません。C7は通過の目安で、手内在筋の主な支配はC8〜T1です。個々の運動ニューロンへの終止を示すものではありません。錐体交叉までは共通幹で示し、交叉部で枝を分けています。線の太さは模式的で、線維数の比率ではありません。",
      "sources": [
        {
          "title": "Nathanら：ヒト脊髄の病理標本",
          "url": "https://pubmed.ncbi.nlm.nih.gov/2328407/"
        },
        {
          "title": "ヒト微小解剖：橋核・横走線維の間を下る皮質遠心性線維（図3）",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12678574/"
        },
        {
          "title": "Middlebrooksら：ヒト標本・DTIと錐体交叉の目印",
          "url": "https://pubmed.ncbi.nlm.nih.gov/25318624/"
        },
        {
          "title": "Adilら：ヒト脳幹MRIアトラス",
          "url": "https://pubmed.ncbi.nlm.nih.gov/33951517/"
        },
        {
          "title": "ヒトの手筋・髄節支配",
          "url": "https://pubmed.ncbi.nlm.nih.gov/10735734/"
        },
        {
          "title": "Morecraftら：マカクでの手・肩・脚の起始別直接追跡",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10193491/"
        },
        {
          "title": "Galea・Darian-Smith：マカクの複数の皮質起始",
          "url": "https://pubmed.ncbi.nlm.nih.gov/8038567/"
        }
      ],
      "clinical": "脳卒中で片半球の下行路が損傷すると、通常は反対側の手指の分離運動が障害されます。麻痺の分布だけから束内の線維配列は推定できません。",
      "comparison": "マカクの直接追跡では、手・肩・脚のM1由来線維がいずれも延髄で交叉し、一部は前索にも入りました。ヒトの近位筋・体幹に同側または両側の反応が出ることは、非交叉皮質脊髄線維の割合や皮質起点を直接示しません。"
    },
    "Uncrossed lateral corticospinal component": {
      "function": "皮質脊髄系の少数の非交叉成分として報告されています。健常成人での運動機能への寄与は確定していません。",
      "course": "ヒト拡散MRIでは、主に一次運動野・体性感覚野・補足運動野・運動前野などから非交叉の再構成候補が得られています。外側成分は起始側と同側の側索を下り、前索を下る前皮質脊髄路とは位置が異なります。ただし皮質候補の集計は前索・側索を含む非交叉流線全体で、外側成分だけの起始分布ではありません。",
      "caution": "同側に筋反応が出ることだけでは、この成分を証明できません。網様体脊髄路などの間接経路も関与し得ます。健常ヒトで近位筋の非交叉線維の割合・起始の皮質分布は確定しておらず、図は外側成分の候補を一般的な皮質脊髄路の上位走行につないだ模式で、運動部位の専属性は示しません。",
      "sources": [
        {
          "title": "成人ヒトの非交叉皮質脊髄路の拡散MRI研究（PubMed）",
          "url": "https://pubmed.ncbi.nlm.nih.gov/40902803/"
        },
        {
          "title": "ヒトの皮質脊髄路：髄節別の病理研究（Brain）",
          "url": "https://doi.org/10.1093/brain/113.2.303"
        },
        {
          "title": "Ziemannら：健常成人の同側筋誘発反応と間接下降路",
          "url": "https://pubmed.ncbi.nlm.nih.gov/10420023/"
        }
      ],
      "clinical": "健常成人の近位筋に同側の反応が出ても、非交叉外側成分の働きと単独で同定できません。",
      "comparison": "マカクの直接追跡では、手・肩・脚のM1由来線維がいずれも延髄で交叉し、一部は前索にも入りました。ヒトの近位筋・体幹に同側または両側の反応が出ることは、非交叉皮質脊髄線維の割合や皮質起点を直接示しません。"
    },
    "Anterior corticospinal tract": {
      "function": "体幹・近位筋の制御との関連が考えられています。ただし両側性の筋反応には交叉性皮質脊髄線維や脳幹経由の投射も関わり得るため、前皮質脊髄路だけの働きとはいえません。",
      "course": "延髄の錐体交叉で交叉しなかった一部の線維が、同側の脊髄前索内側を下行します。一部は脊髄内で前白交連を通って交叉します。",
      "caution": "体幹の皮質表現は手領域と同じではありません。ただし健常ヒトで体幹・近位筋の皮質表現から前索成分に至る線維を選別した地図は確認できません。この教材では錐体交叉付近まで共通幹で示し、そこから交叉せずに同側前索へ進む枝を描きます。下行範囲には個体差があり、延髄で非交叉でも脊髄で交叉し得ます。",
      "sources": [
        {
          "title": "Nathanら：ヒト脊髄の病理標本",
          "url": "https://pubmed.ncbi.nlm.nih.gov/2328407/"
        },
        {
          "title": "Morecraftら：マカクの前索に入る手・肩・脚由来の線維",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10193491/"
        },
        {
          "title": "ヒト腹筋TMS：両側反応と両半球の交叉路",
          "url": "https://pubmed.ncbi.nlm.nih.gov/18372045/"
        }
      ],
      "clinical": "脳卒中後の体幹・姿勢障害は両側に出ることがあります。症候から前皮質脊髄路だけの障害とは判断できません。",
      "comparison": "マカクの直接追跡では、手・肩・脚のM1由来線維がいずれも延髄で交叉し、一部は前索にも入りました。ヒトの近位筋・体幹に同側または両側の反応が出ることは、非交叉皮質脊髄線維の割合や皮質起点を直接示しません。"
    },
    "Corticobulbar tract": {
      "function": "顔面、舌、咀嚼、嚥下などの随意運動を調節します。",
      "course": "顔面・口腔の運動関連皮質から放線冠、内包、大脳脚を経て脳幹へ。脳神経運動核ごとに分かれます。",
      "caution": "全線維を内包膝や一つの交叉点に固定できません。下顔面には対側優位ながら両側からの入力があり、顔面枝には橋内で向かう例のほか、延髄を経て対側へ渡り、再び上行する候補があります。健常成人の拡散MRIでも複数の経路が報告されており、顔面枝の変異を皮質核路全体の必須走行にはしません。",
      "sources": [
        {
          "title": "Yimら：ヒトの内包における皮質延髄路",
          "url": "https://pubmed.ncbi.nlm.nih.gov/24034408/"
        },
        {
          "title": "ヒト拡散MRI：皮質顔面線維の腹側・背側経路と延髄ループの個人差",
          "url": "https://pubmed.ncbi.nlm.nih.gov/41489745/"
        },
        {
          "title": "ヒト病変研究：延髄背外側を通る顔面枝の候補",
          "url": "https://pubmed.ncbi.nlm.nih.gov/34058995/"
        },
        {
          "title": "Pilurziら：ヒト下顔面の両側性投射",
          "url": "https://pubmed.ncbi.nlm.nih.gov/23297305/"
        }
      ],
      "clinical": "大脳半球側の障害では下顔面の随意運動が対側で障害されやすい一方、入力の左右差は筋・運動核ごとに異なります。"
    },
    "Reticulospinal tract": {
      "function": "姿勢や歩行を支え、筋活動や反射を調節します。",
      "course": "橋・延髄の網様体から出る複数の投射群が、脊髄の前索や側索を下行します。",
      "caution": "左右両側への投射があり、一つの交叉点や単一の細い束では表せません。索内の位置は髄節により変わり、隣接する下行線維と重なります。",
      "sources": [
        {
          "title": "Nathanら：ヒト脊髄の下行線維",
          "url": "https://pubmed.ncbi.nlm.nih.gov/9009990/"
        },
        {
          "title": "Baker：網様体脊髄路と運動機能",
          "url": "https://pubmed.ncbi.nlm.nih.gov/21878519/"
        }
      ],
      "clinical": "皮質脊髄系の障害後にみられる共同運動や姿勢制御の変化を考える際、並行する下行系の一つです。個々の機能変化から経路は同定できません。"
    },
    "Lateral vestibulospinal tract": {
      "function": "前庭入力を体幹・四肢の姿勢調節に伝えます。抗重力筋の活動調節に関与します。",
      "course": "主に外側前庭核から、主に同側を下行します。ヒトの病理研究では延髄脊髄移行部とC1〜C3で前根より外側の表層、その下の頸髄では前正中裂近くに移り、胸髄で再び外側寄りに至りました。",
      "caution": "全髄節を同じ前索・側索位置で通る束ではありません。",
      "sources": [
        {
          "title": "ヒトの前庭・網様体脊髄線維の病理研究（Brain）",
          "url": "https://doi.org/10.1093/brain/119.6.1809"
        },
        {
          "title": "PAM50の白質ラベル一覧：左右18・19",
          "url": "https://spinalcordtoolbox.com/7.3/overview/concepts/pam50.html#white-and-gray-matter-atlas-pam50-atlas"
        }
      ],
      "clinical": "前庭から脊髄へ至る姿勢反応に関わります。立位の偏りだけから、この束に病変を限定することはできません。"
    },
    "Medial vestibulospinal tract": {
      "function": "前庭入力に応じた頭頸部の姿勢・安定化に関与します。",
      "course": "主に内側前庭核周辺から両側へ投射します。ヒト拡散MRIでは背内側延髄から頸髄前索の内側へ下る候補が示されています。",
      "caution": "同側・対側の個々の線維や尾側終止髄節を拡散MRIだけで確定できません。",
      "sources": [
        {
          "title": "ヒトでの内側・外側前庭脊髄路の拡散MRI再構成（Frontiers）",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5996120/"
        }
      ],
      "clinical": "頭頸部の安定や前庭頸反射を考える経路の一つです。眼球運動を伝える内側縦束全体とは区別します。"
    },
    "Dorsal column–medial lemniscus pathway": {
      "function": "体幹・四肢の精細触覚、振動覚、意識的固有感覚を伝えます。",
      "course": "脊髄の同側後索 → 延髄の薄束核・楔状束核 → 内弓状線維として交叉 → 対側内側毛帯 → 視床VPL → 一次体性感覚野。",
      "caution": "薄束は後索の内側。楔状束は上位胸髄から頸髄でその外側に加わります。延髄と視床で中継するため、全区間が一本の軸索ではありません。",
      "sources": [
        {
          "title": "Purvesら：後索―内側毛帯系（NCBI Bookshelf）",
          "url": "https://www.ncbi.nlm.nih.gov/books/NBK11142/"
        },
        {
          "title": "Parkら：ヒトの脳幹連続断面（感覚交叉を含む）",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10010912/"
        }
      ],
      "clinical": "脊髄の後索障害では病変より下で同側の振動覚・位置覚が障害され得ます。延髄での交叉を越えると病変との左右関係が変わります。"
    },
    "Spinothalamic tract": {
      "function": "主に体幹・四肢の痛覚と温度覚を伝えます。",
      "course": "脊髄後角で中継し、前白交連を通って交叉します。対側の前外側白質から脳幹を上行し、視床へ達します。",
      "caution": "交叉を一つの髄節に固定できません。脊髄視床路は前外側系の一部で、前外側白質全体がこの束ではありません。",
      "sources": [
        {
          "title": "Purvesら：脊髄視床路（NCBI Bookshelf）",
          "url": "https://www.ncbi.nlm.nih.gov/books/NBK10967/"
        },
        {
          "title": "ユタ大学：体性感覚路の解剖",
          "url": "https://neurologicexam.med.utah.edu/adult/html/sensory_anatomy.html"
        }
      ],
      "clinical": "脊髄の片側性病変では反対側の痛温覚低下が手がかりになりますが、感覚障害の上限とその高さは必ずしも一致しません。"
    },
    "Dorsal spinocerebellar tract": {
      "function": "下肢・体幹の無意識的な固有感覚を小脳へ伝えます。",
      "course": "主に胸髄から上位腰髄のクラーク柱で中継し、同側側索の背外側を上行。下小脳脚から同側小脳に入ります。",
      "caution": "入髄した髄節にクラーク柱がない場合は、一次線維が後索を上行して中継します。上肢の楔状束小脳路は別経路です。",
      "sources": [
        {
          "title": "ヒト病理：C3・T5・T10の後脊髄小脳路",
          "url": "https://pubmed.ncbi.nlm.nih.gov/6220851/"
        },
        {
          "title": "ウィスコンシン大学：後脊髄小脳路",
          "url": "https://www.neuroanatomy.wisc.edu/sc97/text/p3/Pathway.htm"
        },
        {
          "title": "ウィスコンシン大学：下小脳脚",
          "url": "https://neuroanatomy.wisc.edu/cere/text/p1/icp.htm"
        }
      ],
      "clinical": "この系や関連する小脳回路の障害は協調運動を乱し得ます。意識的な位置覚を伝える後索系とは役割が異なります。"
    },
    "Ventral spinocerebellar tract": {
      "function": "下肢の運動に関わる脊髄回路の活動や感覚入力を小脳へ伝えます。",
      "course": "主に腰仙髄のニューロンから出て脊髄内で交叉し、対側の前外側白質を上行。主に上小脳脚を通り、小脳内で再交叉する線維があります。",
      "caution": "二重交叉は代表的な経路ですが、全線維が同じ走行をとるとは限りません。後脊髄小脳路とは小脳への入口が異なります。",
      "sources": [
        {
          "title": "テキサス大学：脳幹の脊髄小脳路",
          "url": "https://nba.uth.tmc.edu/neuroanatomy/L3/Lab03p18_index.html"
        },
        {
          "title": "テキサス大学：前・後脊髄小脳路",
          "url": "https://oac22.hsc.uth.tmc.edu/courses/neuroanatomy/L05P16.html"
        }
      ],
      "clinical": "下肢の協調運動を支える並行経路の一つです。運動失調だけで前脊髄小脳路の単独障害とは判断できません。"
    },
    "Medial lemniscus": {
      "function": "体幹・四肢の精細触覚、振動覚、意識的固有感覚を視床に届けます。",
      "course": "延髄で内弓状線維が交叉した後に形成され、橋・中脳を経て視床VPLへ向かいます。",
      "caution": "後索―内側毛帯路のうち、延髄で感覚交叉した後の区間です。脊髄後索や視床から皮質への投射は含みません。束の向きは脳幹の高さにより変わります。",
      "sources": [
        {
          "title": "Purvesら：後索―内側毛帯系（NCBI Bookshelf）",
          "url": "https://www.ncbi.nlm.nih.gov/books/NBK11142/"
        },
        {
          "title": "Adilら：ヒト脳幹MRIアトラス",
          "url": "https://pubmed.ncbi.nlm.nih.gov/33951517/"
        },
        {
          "title": "ヒトの手筋・髄節支配",
          "url": "https://pubmed.ncbi.nlm.nih.gov/10735734/"
        }
      ],
      "clinical": "脳幹の内側毛帯を障害すると、反対側の体幹・四肢で振動覚や位置覚が低下し得ます。顔面の感覚路とは区別します。"
    },
    "Superior thalamic radiation": {
      "function": "視床と大脳皮質の間で、体性感覚や運動に関わる情報を伝えます。",
      "course": "視床と同側の中心前回・中心後回周辺を、主に内包後脚と放線冠を介して結びます。VPLから中心後回への投射はその一部です。",
      "caution": "上視床放線全体を単一の感覚路として扱いません。内側毛帯とは視床で中継し、皮質まで連続する同じ軸索ではありません。",
      "sources": [
        {
          "title": "ヒト視床中継核の投射の描出",
          "url": "https://doi.org/10.1016/j.neuroimage.2022.119558"
        },
        {
          "title": "ヒトの体性感覚性視床皮質線維",
          "url": "https://pubmed.ncbi.nlm.nih.gov/19879333/"
        }
      ],
      "clinical": "視床と皮質の連絡が障害されると感覚・運動症状が生じ得ます。単一の核や機能に対応する束ではありません。"
    },
    "Optic radiation": {
      "function": "外側膝状体から一次視覚野へ視覚情報を伝えます。",
      "course": "同側の外側膝状体から後頭葉の鳥距溝周囲へ。一部は側脳室側頭角の上方で前に回り込んでから後方へ向かいます（Meyerループ）。",
      "caution": "視交叉や視索はこの区間に含みません。Meyerループの前端は個人差が大きく、側頭角先端との距離は一定ではありません。",
      "sources": [
        {
          "title": "Ebeling・Reulen：ヒト視放線の連続断面・解剖",
          "url": "https://pubmed.ncbi.nlm.nih.gov/3407471/"
        },
        {
          "title": "Sherbondyら：生体ヒトの視放線",
          "url": "https://pubmed.ncbi.nlm.nih.gov/19146354/"
        }
      ],
      "clinical": "視放線の片側病変では対側の同名視野障害が起こり得ます。側頭葉のMeyerループでは上方視野が障害されやすくなります。"
    },
    "Dentatorubrothalamic tract": {
      "function": "小脳の出力を運動に関わる視床へ伝え、運動の調整に関わります。",
      "course": "主な交叉性線維は歯状核から同側の上小脳脚を通り、尾側中脳で交叉して対側の赤核周辺から運動性視床へ向かいます。",
      "caution": "全線維が赤核で中継するわけではありません。非交叉性の投射も報告され、視床から大脳皮質への投射は別区間です。",
      "sources": [
        {
          "title": "Mollinkら：ヒトの髄鞘染色と拡散MRI",
          "url": "https://pubmed.ncbi.nlm.nih.gov/26438333/"
        },
        {
          "title": "Meolaら：ヒトの非交叉性投射",
          "url": "https://pubmed.ncbi.nlm.nih.gov/26452117/"
        }
      ],
      "clinical": "小脳出力路は振戦や運動失調を考える際の解剖学的な手がかりです。描画した束と個人の病変・刺激効果を直接対応づけることはできません。"
    }
  };
})();
