// 台股財經精華新聞（期貨介紹網站 news.html 使用）
// 每則：tag 分類、title 標題、points 數字重點（條列）、watch 觀察重點、source 來源、url 原文
// 數字會自動加粗顯示。更新方式：替換這個檔案的內容即可。
window.NEWS_DATA = {
  updated: "2026-12-11 12:15",
  items: [
    {
      tag: "房市",
      title: "央行 17 日理監事會前，房仲全聯會提兩訴求：放寬換屋期限、上調豪宅線",
      points: ["2026 年前 10 月全國建物買賣移轉約 21.6 萬棟、年減 0.28%；全年估約 26 萬棟，近 10 年新低", "建議「先買後賣」切結期限由 18 個月放寬至 3 年", "建議豪宅門檻調升至台北市 1 億元、新北市 8,500 萬元"],
      watch: "央行理監事會將同時決定利率與信用管制，留意是否微調房市措施。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9933988",
      time: "2026-12-11 11:36"
    },
    {
      tag: "產業",
      title: "中國電子級玻纖布 12 月擬漲價，台廠 E-GLASS 傳漲 30%",
      points: ["AI 伺服器需求帶動，多家陸廠計畫 12 月調漲電子級玻纖布報價", "通路訊息：台廠擬於第 4 季調漲 E-GLASS 報價 30%、LDK 2 報價 10%", "法人預估 E-GLASS 吃緊至少到明年上半年，LDK 2 與 Low CTE 2027 全年吃緊"],
      watch: "上游織布機產能不足，成本將向下游 CCL 傳導，PCB 材料鏈報價走勢值得追蹤。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9933853",
      time: "2026-12-11 10:52"
    },
    {
      tag: "大盤",
      title: "台股午盤前重挫近 2,000 點、失守 37,000 點，電子與櫃買跌逾 5%",
      points: ["盤中最低 36,795.70 點、跌 2,084.42 點；10:05 報 36,884.42 點，跌 1,995.70 點（5.13%）", "電子類股指數跌 5.74%、金融跌 2%；櫃買指數挫 6.37%", "10:05 成交值約 2,856 億元，PCB 與 CPO 族群多檔觸及跌停"],
      watch: "盤中數字、非收盤；跌勢集中在高評價 AI 供應鏈，留意尾盤量能與能否收復 37,000 點。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9933810",
      time: "2026-12-11 10:36"
    },
    {
      tag: "匯率",
      title: "股匯雙殺：新台幣盤中貶破 33.1 元，最低 33.115 元",
      points: ["新台幣以 33.03 元開盤、貶 2.2 分，早盤區間 33.03～33.096 元", "台股重挫後盤中最低觸及 33.115 元、貶逾 1 角", "匯銀：外資匯出方向不變前，新台幣難擺脫偏弱格局"],
      watch: "盤中匯價；外資匯出與出口商拋匯力道消長，決定新台幣能否守穩 33 元關卡。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9933809",
      time: "2026-12-11 10:36"
    },
    {
      tag: "產業",
      title: "德州電網取消 18 項資料中心併網資格，合計用電 11,237 MW",
      points: ["ERCOT 審查後取消 18 項資料中心專案資格，涉及場地控制、財務承諾、設備採購等標準", "遭取消專案用電量合計 11,237 MW，足供數百萬戶", "德州公用事業委員會 12 月 17 日公開會議討論；專案可於後續批次重新申請"],
      watch: "電力取得成為 AI 資料中心擴建瓶頸，疊加 Neocloud 融資疑慮，留意 AI 資本支出節奏是否放緩。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9933784",
      time: "2026-12-11 10:30"
    },
    {
      tag: "匯率",
      title: "日圓貶至 161.70 逼近干預警戒，美元朝連 7 周上漲邁進",
      points: ["日圓一度貶至 1 美元兌 161.70 日圓，逾 4 個月低點；上次干預時接近 164", "Fed 點陣圖中位數示 2027 年再升 2 碼，18 名官員中 8 人預期升 3 碼", "美元指數本周漲 0.7%，升至 2025 年 4 月以來最高"],
      watch: "日銀 18 日升息至 1.5% 已大致反映，年底日本財務省干預風險升高，留意日圓急升對亞洲匯市的連動。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9933768",
      time: "2026-12-11 10:22"
    },
    {
      tag: "關稅",
      title: "滙豐調查：82% 台灣企業預期未來兩年成本續升，關稅與原物料為主因",
      points: ["原物料、關稅各有 50% 台企列為主要成本壓力，高於全球平均 39%、43%", "78% 企業表示關稅及貿易不確定性已推升整體成本；運輸成本占 48%", "日本為台企增加貿易依賴最高市場（37%），其次美國 32%"],
      watch: "成本壓力普遍且偏長期，留意製造業毛利率與通膨傳導。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9933730",
      time: "2026-12-11 10:07"
    },
    {
      tag: "大盤",
      title: "野村投信：台股評價、融資、基本面三訊號浮現才見底",
      points: ["加權指數未來一年預估本益比由 6 月逾 21 倍降至 14.2 倍，預估 EPS 升至 2,905.7 元", "融資市值比降至 0.32%，低於近三年平均 0.39%", "10 月上市櫃營收 6.86 兆元、169 家創新高"],
      watch: "評價已明顯收斂，但築底仍需觀察美債殖利率、外資動向與企業財測能否跟上。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9933712",
      time: "2026-12-11 10:01"
    },
    {
      tag: "政策",
      title: "美國擬立法要求外企比照出口管制，荷蘭赴華府爭取豁免",
      points: ["提案已納入年度國防預算法案，要求外國企業遵循與美國一致的對陸出口管制", "擬禁出口機型為成熟製程用設備；荷蘭設備龍頭預估 2026 年約 20% 營收來自中國大陸", "歐盟貿易執委表態爭取「盟友應有的待遇」"],
      watch: "管制若擴及成熟製程設備，將牽動全球半導體設備供應鏈與中國產能擴張節奏。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9933668",
      time: "2026-12-11 09:32"
    },
    {
      tag: "美股",
      title: "AI 疑慮與升息預期夾擊，道瓊重挫 1,586 點、費半跌 4.69%",
      points: ["道瓊跌 1,586.58 點（3.13%）收 49,148.59 點，失守 5 萬點", "標普 500 跌 2.91% 收 7,046.57 點；那指跌 3.03% 收 23,334.34 點", "費城半導體指數跌 433.20 點（4.69%）收 8,794.94 點"],
      watch: "AI 融資疑慮疊加升息預期，半導體跌幅最重，今日台股開盤恐面臨補跌壓力，留意權值股與量能。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/123398/9933451",
      time: "2026-12-11 05:36"
    },
    {
      tag: "期貨",
      title: "12 月 10 日夜盤：台指期跌 1,273 點收 37,695 點",
      points: ["台指期夜盤收 37,695 點、跌 1,273 點；小台、微台皆收 37,690 點", "電子期跌 81.75 點收 2,339 點；半導體 30 期跌 429 點收 12,572 點", "美道瓊期貨跌 1,218 點收 49,300 點；黃金 US 期跌 53.4 點收 3,740 點"],
      watch: "夜盤跌幅已反映美股重挫，日盤留意 38,000 點附近賣壓與外資台指期空單變化。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9933444",
      time: "2026-12-11 05:21"
    },
    {
      tag: "能源",
      title: "中東油輪遇襲抵銷供過於求疑慮，布蘭特油價小漲 0.5% 至 90.18 美元",
      points: ["布蘭特原油每桶漲 48 美分（0.5%）收 90.18 美元，前一日創兩週多低點", "西德州原油每桶跌 10 美分（0.12%）收 81.91 美元"],
      watch: "地緣風險與供給增加兩股力量拉鋸，油價在 90 美元附近震盪，牽動通膨預期。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9933445",
      time: "2026-12-11 05:21"
    },
    {
      tag: "經濟",
      title: "上市櫃 11 月營收 6.77 兆元創新高，前 11 月首破 60 兆元",
      points: ["11 月營收 6.77 兆元、月增 0.42%、年增 50.92%，連 4 月破 6 兆元", "前 11 月累計 62.15 兆元、年增 40.35%，史上首破 60 兆元", "年增公司約 1,390 家（占 69.5%），179 家單月營收創新高"],
      watch: "AI 供應鏈仍是主力，塑化、海運、鋼鐵等傳產也轉佳，基本面對年終盤勢具支撐；尚有 14 家未公布。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9933246",
      time: "2026-12-11 03:56"
    },
    {
      tag: "利率",
      title: "CPI 降溫難改升息路徑，市場押注 Fed 明年 1 月再升息機率 78%",
      points: ["11 月核心 CPI 月增 0.2%、年增 2.9%，高於 9 月的 2.6%", "FedWatch：明年 1 月升息 1 碼機率 78.1%，交易商預期明年共升 2 碼", "美元指數盤中升 0.4% 至 105，2 年期美債殖利率升 3 個基點至 4.82%"],
      watch: "汽油跌價屬一次性效應，核心通膨仍偏高，短天期利率與美元偏強格局恐延續。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9933248",
      time: "2026-12-11 03:46"
    },
    {
      tag: "國際",
      title: "IMF：伊朗海運石油出口已歸零，通膨逾 80%",
      points: ["伊朗海運原油出口由戰前每日約 180 萬桶，5～8 月降至約 30 萬桶，目前歸零", "過去 7 個月通膨率超過 80%，貨幣兌美元一年貶值 60%", "荷莫茲海峽控制權仍有爭議，美伊雙方均宣稱實施封鎖"],
      watch: "荷莫茲海峽航運風險仍是油價地緣溢價來源，需留意封鎖情勢變化。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9933415",
      time: "2026-12-11 03:45"
    },
    {
      tag: "產業",
      title: "美共和黨參議員提案 AI 資料中心暫停一年，估衝擊 1,980 億美元投資",
      points: ["參議員霍利提「AI 資料中心暫停法案」，新建與擴建暫停一年", "用電尖峰負載 20MW 以上即納管，估 106 座建案受阻或延後", "需過水電成本不轉嫁、土地補償按市價 150% 等「五關」"],
      watch: "兩黨皆出現反 AI 基建聲浪，法案能否通過仍待觀察，但已增添 AI 伺服器出貨的政策變數。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9933160",
      time: "2026-12-11 03:36"
    },
    {
      tag: "產業",
      title: "TrendForce：第 3 季前十大晶圓代工產值 609.4 億美元，季增 13.9%",
      points: ["全球前十大晶圓代工總產值 609.4 億美元、季增 13.9%，續創新高", "龍頭市占率升至 74% 創新高，第二、三名市占差距縮小", "先進製程靠手機新機與 HPC 拉動，成熟製程產能利用率維持高檔"],
      watch: "AI 與手機備貨同步支撐代工景氣，部分業者漲價自第 3 季生效，有利產業營收表現。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9933202",
      time: "2026-12-11 02:58"
    },
    {
      tag: "美股",
      title: "彭博調查：50 位經理人僅 2 人看淡明年全球股市，AI 為最大風險",
      points: ["彭博訪調亞歐美 50 位基金經理人與策略師，僅 2 人預估明年全球股市收低", "最樂觀預測：明年全球股市漲逾 20%、標普 500 上看 1 萬點（約 +37%）", "多數預期 AI 資本支出延續至 2027 年但增幅趨緩，信貸市場為早期警訊"],
      watch: "市場共識仍偏多但漲勢趨緩，AI 相關債券與貸款利差是觀察風險升溫的重要指標。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9933279",
      time: "2026-12-11 02:52"
    },
    {
      tag: "央行",
      title: "日媒：日銀 18 日擬升息 1 碼至 1.5%，創 1995 年來新高",
      points: ["日經報導日銀 18 日將升息 1 碼至 1.5%，為今年第 3 度升息", "日本 11 月躉售物價年增 7.7%，高於預期、較 10 月 7.4% 加速", "路透調查約 3/4 經濟學家預期明年 3 月底前升至 1.75%，年底達 2%"],
      watch: "美日同步緊縮，日圓與日債殖利率走勢牽動套利交易，留意亞洲資金流向。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9933245",
      time: "2026-12-11 02:51"
    },
    {
      tag: "美國",
      title: "美國參眾兩院撥款案不同調，政府 11 日關門風險升高",
      points: ["眾院 9 日以壓倒性票數通過臨時撥款，資金延至明年 3 月 19 日", "參院提出規模更大的撥款案闖關失利", "眾院版本是否送交參院表決仍未確定"],
      watch: "若政府關門，經濟數據發布恐延後，增添 Fed 決策與市場的不確定性。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9933255",
      time: "2026-12-11 02:49"
    },
    {
      tag: "產業",
      title: "機械公會：AI、半導體帶動，明年機械出口可望再創新高",
      points: ["台灣機械出口今年 11 月已提前創歷史新高", "今年對馬來西亞機械出口大增約 95%，印度市場亦顯著成長", "美 301 報告建議對台稅率 15%、不疊加，公會認與日韓站相近起跑點"],
      watch: "高科技設備需求補上傳統工具機缺口，加上日本工具機交期拉長帶來轉單，機械景氣有望延續回溫。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9933123",
      time: "2026-12-10 22:18"
    },
    {
      tag: "期貨",
      title: "美國 11 月 CPI 年增 3.7%、月減 0.1% 符合預期，台指期夜盤由紅翻黑",
      points: ["11 月 CPI 年增 3.7%、月減 0.1%，皆符合市場預期", "台指期夜盤 39,017 點開高，最高 39,433 點、最低 38,615 點", "21:50 報 38,870 點、跌 98 點（0.2%），在 5 日線附近震盪"],
      watch: "通膨數據未出意外，夜盤仍受 5 日均線反壓，短線偏區間整理，留意權值股能否止穩帶量收復均線。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9933094",
      time: "2026-12-10 21:54"
    },
    {
      tag: "金控",
      title: "金管會首度就行員收回扣開罰，15 家銀行合計罰 3,800 萬元",
      points: ["15 家銀行、65 名行員涉轉介房貸客戶給地政士收取酬金", "4 家銀行各罰 400 萬元、11 家各罰 200 萬元，合計 3,800 萬元", "最長個案收取回扣達 8 年 9 個月，每人每次約 1,000 元至數千元"],
      watch: "金管會要求強化行員異常行為與外部協力人員往來內控，金融業合規成本與裁罰風險持續受關注。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9932991",
      time: "2026-12-10 20:45"
    },
    {
      tag: "利率",
      title: "景順 2027 展望：Fed 這波升息可能已到尾聲，看好非 AI 類股與短天期投資級債",
      points: ["Fed 9 日升息 1 碼（0.25 個百分點），點陣圖預期明年再升息 2 次", "景順認為油價衝擊減弱、通膨趨緩，本次可能是這波最後一次升息", "債券看好 1～3 年投資等級債、新興市場當地貨幣債；新興市場偏好台、韓、陸、印"],
      watch: "外資機構對升息終點看法與 Fed 點陣圖出現分歧，後續通膨與油價數據是驗證關鍵。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9932971",
      time: "2026-12-10 20:36"
    },
    {
      tag: "利率",
      title: "Fed 主席華許預告 2027 年調整溝通方式，利率點狀圖恐走入歷史",
      points: ["12 月決策升息 1 碼，點狀圖暗示明年至少再升息 2 碼", "華許：預計 2027 年溝通方式將改變，調整前會事先通知", "華許 5 月上任以來未提交個人利率預測"],
      watch: "若取消點狀圖與經濟預測（SEP），市場判讀利率路徑的難度上升，利率期貨與美債波動可能放大。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9932954",
      time: "2026-12-10 20:31"
    },
    {
      tag: "焦點",
      title: "傳東京證交所擬延長交易時間，明年成立小組研議盤前盤後交易",
      points: ["目前交易時間 9:00～15:30，中午休市 1 小時", "若實施，將是東證成立以來第 5 次延長交易時間", "美國紐約證交所、那斯達克已啟動 23 小時交易，南韓擬明年實施 12 小時交易"],
      watch: "亞洲交易所陸續跟進延長時段，台股是否跟進仍待政策共識，跨市場連動時段將拉長。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9932897",
      time: "2026-12-10 20:05"
    },
    {
      tag: "利率",
      title: "瑞士央行連續第 6 次維持零利率不變，對通膨風險更警惕",
      points: ["政策利率維持在 0%", "連續第 6 次季度會議按兵不動", "暫緩升息，但更關注通膨風險"],
      watch: "Fed 升息、瑞士央行按兵不動，主要央行政策分歧擴大，留意瑞郎與美元走勢。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9932599",
      time: "2026-12-10 19:51"
    },
    {
      tag: "關稅",
      title: "越南已完成與美國對等貿易協定談判，蘇林 12～15 日訪美可望宣布",
      points: ["越南國家主席蘇林 12～15 日訪美出席 G20，預期會晤川普", "越南總理 9 日表示已完成對等貿易協定（ART）談判", "今年第 3 度訪美；雙方合作延伸至半導體、AI、核能"],
      watch: "越美協定內容（稅率與原產地規則）將影響在越南布局的台商出口成本，宣布細節值得追蹤。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9932854",
      time: "2026-12-10 19:36"
    },
    {
      tag: "產業",
      title: "Counterpoint：中國先進 AI 晶片瓶頸轉向製造端，供應短缺估延續至 2028 年底",
      points: ["受 EUV 與先進 DUV 出口管制，中國需靠多重圖案化，良率降、成本升", "長鑫 HBM3 仍在試產、8 層堆疊；國際大廠已邁向 12～16 層 HBM4", "若完全依賴本土設備與代工，AI 模型開發可能落後美國 1～2 年"],
      watch: "中國先進製程與 HBM 產能受限延續，全球 AI 算力供應仍集中在既有供應鏈，管制政策變化是主要變數。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9932808",
      time: "2026-12-10 19:10"
    },
    {
      tag: "能源",
      title: "中經院 RE100 年報：企業綠電採購量 10 年增至近 9 倍，每度約 5.6～6 元",
      points: ["綠電採購量估由 2026 年約 46.9 億度增至 2035 年約 421.5 億度", "台灣 RE100 會員逾 170 家、用電占全台 12.8%，符合標準綠電僅約 6%", "2035 年綠電價格區間每度 5.581～5.974 元，半導體業為最大買方"],
      watch: "AI 用電增加、綠電供給缺口大，綠電價格與長約機制將影響電子業成本與供應鏈評比。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9932799",
      time: "2026-12-10 19:09"
    },
    {
      tag: "匯率",
      title: "新台幣收 33.008 元、小升 0.8 分，股匯尾盤翻紅",
      points: ["新台幣收盤 33.008 元，升值 0.8 分（依標題整理）", "外資連 5 日賣超台股（依標題整理）"],
      watch: "Fed 升息後美元偏強，外資續賣下新台幣仍在 33 元附近整理，留意外資匯出力道。",
      source: "Yahoo股市",
      url: "https://news.google.com/rss/articles/CBMingJBVV95cUxPc21oRUZ5OVNQdk9KNVAtRzFUbE9GcElNNlFoam1IR0dfNVBrRmRPRG1keDdpMnE2RGRma3dabUZ4MWVZblFVQnhrOHlYaTNhLW5OREs5cF9RdXJqbGpydGxRaWVqZEYzU0lleGxUR2xieWdPakhvVTA3ZmxsN2RiZHNtOFZNR1JfaDBYeGx1ZmFqZTNMcVlUM1VOemRxbjRfRVUwVXRjQ3FEYUh1dUhVR2VVem1MSHNiNVZfTmhUTmZBUXRLY214c2FuTWJGWU1XUURyc0toSTYxZDgwN014STRnYUR0RXkzNzIzNlJRa1RaSUtjOTZlMFMzdmpDcDlCS2dZYXFaSkZybWIxa2ROenh5RWRZbF9QSWEzTjR3?oc=5",
      time: "2026-12-10 18:16"
    },
    {
      tag: "經濟",
      title: "第 3 季製造業投資年增 56%、營收年增 36%，半導體與伺服器供應鏈帶動",
      points: ["第 3 季製造業投資年增 56%（依標題整理）", "第 3 季製造業營收年增 36%（依標題整理）", "主要動能來自半導體、伺服器供應鏈（依標題整理）"],
      watch: "資本支出與營收同步高成長，反映 AI 投資仍是內需投資主軸，但成長集中於科技供應鏈。",
      source: "經濟日報",
      url: "https://news.google.com/rss/articles/CBMiW0FVX3lxTE1aaHRXalFVeDN4MTl4TFZ5SFRpTTFEendmclJMZk5weFlZVkxOVl9DODI3QWdLbWQ5REJUUVVyZ2k5OEhFWmxPUnRKYndDRnUtdWN6UlZUbk9JQ0HSAWBBVV95cUxONFVlbVJwRzNZcXRWTHRfSVlka01BS21GdUhNVWFabVU5akFjdU1ma3FfV0psRF9uNU0za3hMSmFnSzlKc05MMkhkWVhlMFc5OS1ueE9kbnloWmQ2cWFaQUI?oc=5",
      time: "2026-12-10 17:24"
    },
    {
      tag: "外資",
      title: "外資賣超 82.98 億元、連 5 賣累計 1,209 億元，台指期空單再破 10 萬口",
      points: ["外資賣超 82.98 億元，連 5 日累計賣超約 1,209 億元（依標題整理）", "三大法人合計賣超 74.92 億元（依標題整理）", "外資台指期淨空單重返 10 萬口以上（依標題整理）"],
      watch: "現貨賣壓較前幾日收斂，但期貨空單再度擴大，外資避險部位未鬆動前指數上檔仍有壓力。",
      source: "鉅亨網",
      url: "https://news.google.com/rss/articles/CBMiT0FVX3lxTE1WMHBISjVEcDdZZFZJa2ozelJhQk5zS3M2VlN0Y1d5THNCemZTWE1TRUZnOU54SGFKdS1GdW9qMWRXeXVWQ2pCNUJKTWFBZUU?oc=5",
      time: "2026-12-10 15:00"
    },
    {
      tag: "產業",
      title: "AI 熱潮改寫美墨貿易，美國自墨西哥進口電腦伺服器突破千億美元",
      points: ["美國自墨西哥進口電腦伺服器金額突破 1,000 億美元（依標題整理）"],
      watch: "北美 AI 伺服器組裝重心移往墨西哥，美墨貿易與關稅政策對伺服器供應鏈影響加大。",
      source: "商傳媒",
      url: "https://news.google.com/rss/articles/CBMilwNBVV95cUxNbldSSENZQmd4Q19raEx3SG1Kb08wcXY3bV9RQnJyZk1PWWpSVUwtSUVDNXJ2MERSY2RwOE1NZy1tZlozajFXelhzYzhoeXRaTlBHQ3lRcXo3MU5ZZnR4S1Z3OGZWSUlhSlNSR3BuS0Y1YlRjVzY4YV9lMnNudmFmWE9ldzQ3T3BaN0hjYlBMNUNFWmtGTG84RkQtdm5UQU9VWDFuQlhZb0JtSXI2Z0lFb052UUpNYWVWNE1qYTYzbDdUYWVrNHRNeXJkeWZHVHhzRzhMOWh2bmVQWUdlTmhRUGZKV3d1VmhCS0RabWtiM1U4Q2h4c0o3dkt6U1piZ1pic0RiWGRrTkVWQ0dlVHo4Q05FRHpHYVlQSmswUF8ybXNJc0xPaHc5QTAzOWdVaEJES251UFp6T01QVl9iVTBYT192S3dUYTdtTGdWMkRDTUlRZnVUY25MMnd2QXYwRTk2NzlnUVR0SUQxYUtfbGpVSlg5ZmlaY1hmcWw2eFFqUEdqWS1DQURwZWNqdkR5ckpUNTM5WlVSdw?oc=5",
      time: "2026-12-10 14:22"
    },
    {
      tag: "期貨",
      title: "12 月電子期漲 22.2 點、金融期漲 28.8 點，金融期逆價差 12.86 點",
      points: ["12 月電子期收 2,420.35 點、漲 22.2 點，正價差 14.11 點", "12 月金融期收 3,062 點、漲 28.8 點，逆價差 12.86 點", "金融現貨收 3,074.86 點、漲 28.96 點"],
      watch: "電子、金融期同步上漲但成交口數偏少，類股期貨主要反映現貨走勢。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9932137",
      time: "2026-12-10 14:21"
    },
    {
      tag: "大盤",
      title: "台股收漲 246.83 點至 38,880 點，12 月台指期漲 306 點、正價差 49.88 點",
      points: ["加權指數收 38,880.12 點、漲 246.83 點，成交 5,825.1 億元", "12 月台指期收 38,930 點、漲 306 點，成交 58,646 口", "明年 1 月台指期收 39,080 點、漲 322 點"],
      watch: "Fed 決策落地後指數收紅但未站回 39,000 點，期貨轉正價差，留意外資期貨空單變化。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9932110",
      time: "2026-12-10 14:12"
    },
    {
      tag: "大盤",
      title: "台股午盤：早盤衝上 39,601 點後回落逾 740 點，盤中漲約 224 點（盤中）",
      points: ["加權指數早盤高點 39,601 點、一度大漲近千點，盤中回落至 38,858 點、漲 224 點（0.6%）", "盤中成交金額 2,683 億元", "台積電除息 7 元影響指數約 55 點，早盤填息後回到除息平盤"],
      watch: "Fed 升息與輝達補交季報利空落地後反彈力道收斂，留意 39,000 點能否守住及今晚美國 CPI。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9931321",
      time: "2026-12-10 10:09"
    },
    {
      tag: "美股",
      title: "亞洲盤中那指期貨跌 1.9%、標普期貨跌 1.2%，市場轉憂 Fed 緊縮過頭",
      points: ["那斯達克 100 期貨跌 1.9%、標普 500 期貨跌 1.2%，美債延續漲勢", "18 位官員中 17 人預估 2027 年再升息 2～3 次", "比特幣跌 1.8% 至約 4 萬 9,100 美元，黃金跌 1.8% 至每英兩約 3,760 美元"],
      watch: "股跌債漲顯示市場擔心升息傷及成長，加上 AI 供應鏈出口管制調查風險，今晚美股開盤方向牽動台指期夜盤。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/123398/9931416",
      time: "2026-12-10 10:45"
    },
    {
      tag: "利率",
      title: "Fed 12 票全數同意升息 1 碼，投顧預期 1 月可能再升息",
      points: ["利率目標區間升至 4.0%～4.25%，12 位投票官員全數同意", "點陣圖：2027 年 9 位支持升息 2 碼、8 位支持升息 3 碼", "中性利率預估由 3.2% 上調至 3.4%"],
      watch: "中性利率上修代表高利率可能維持更久，1 月 FOMC 是否續升成為下一個利率與匯率焦點。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9931168",
      time: "2026-12-10 08:59"
    },
    {
      tag: "匯率",
      title: "Fed 升息後日圓貶至 161.68，創 7 月底以來約 4 個半月新低",
      points: ["紐約匯市日圓一度貶至 1 美元兌 161.68 日圓", "為 7 月下旬以來日圓兌美元最低水準", "美日利差擴大預期帶動賣日圓、買美元，之後有回補買盤"],
      watch: "日圓逼近 162 關卡，留意日本當局口頭干預與日銀升息態度對亞幣與美元指數的影響。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9931472",
      time: "2026-12-10 10:56"
    },
    {
      tag: "經濟",
      title: "美國 11 月成屋銷售年率 349 萬戶，創 16 年多來低點",
      points: ["成屋銷售月減 6.2%、年減 14.7%，低於預估的約 368 萬戶", "連續第 4 個月低於 400 萬戶，歷史常態約 520 萬戶", "30 年期房貸利率自 9 月底以來維持在 7% 以上"],
      watch: "Fed 續升息下房市降溫加劇，房地產數據轉弱可能成為市場質疑緊縮過頭的依據。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9931487",
      time: "2026-12-10 11:01"
    },
    {
      tag: "利率",
      title: "Fed 升息後美 10 年債殖利率反跌至 4.93%，市場已提前定價",
      points: ["聯準會升息 25 個基點（依標題整理）", "美 10 年期公債殖利率反跌至 4.93%（依標題整理）"],
      watch: "利多出盡式回落能否延續，留意今晚美國 11 月 CPI 對長債的影響。",
      source: "CMoney（Google 新聞）",
      url: "https://news.google.com/rss/articles/CBMikAFBVV95cUxNWEJYU1gweUFoOThxa1gtczdnQ0lQSHRrazZBN1Bod1diQlFuOTRpaEl0WjFyaUpyQ2N2N05fSm9LdkZqZDZwa1ZPMzdPTm5xZ2pMbHZyOGU5aFozZzFRSk5sYmNEbW16bVZ4YVhTb2dDTnN5Y3dhMXlIREpWeUFjNnNISlhqVEt2U3RvTXZzNmU?oc=5",
      time: "2026-12-10 05:32"
    },
    {
      tag: "期貨",
      title: "Fed 決策後台指期夜盤收 39,695 點、大漲 1,071 點",
      points: ["台指期夜盤收 39,695 點、漲 1,071 點；小台收 39,704 點、漲 1,080 點", "電子期收 2,449.15 點、漲 51 點；半導體 30 期收 13,066 點、漲 223 點", "費半期貨收 9,125 點、漲 328.5 點；那斯達克 100 期貨收 26,929 點、漲 432 點"],
      watch: "夜盤已反映 Fed 結果，日盤另需扣除權值股除息約 55 點，留意跳空後量能是否回溫。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9930986",
      time: "2026-12-10 05:17"
    },
    {
      tag: "經濟",
      title: "11 月出口 927.3 億美元、年增 44.8%，連 37 紅、歷年單月次高",
      points: ["11 月出口 927.3 億美元，年增 44.8%，連續 37 個月正成長", "財政部預期今年出口將破 9,000 億美元、進口破 7,000 億美元"],
      watch: "AI 帶動出口動能仍強，可對照明年出口基期墊高後的成長放緩幅度。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9930978",
      time: "2026-12-10 04:50"
    },
    {
      tag: "能源",
      title: "經長：核三自主安檢需 18 個月至 2 年，核二再運轉計畫年底前提出",
      points: ["核安會已通過核三再運轉計畫，台電自主安全檢查預計 18 個月至 2 年完成", "核二廠燃料棒正移出，再運轉計畫預計今年底前提出"],
      watch: "核電重啟時程牽動中長期電價與產業用電穩定，進度仍待後續審查。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9930978",
      time: "2026-12-10 04:50"
    },
    {
      tag: "大盤",
      title: "台股 3 天累跌 2,330 點、量縮觀望，外資連 4 賣、9 日賣超 357.3 億元",
      points: ["本週以來 3 個交易日累計下跌 2,330 點", "9 日外資賣超 357.3 億元、連 4 賣；三大法人合計賣超 353.3 億元；八大公股行庫買超 119.7 億元", "分析師看上檔 40,456～40,937 點缺口壓力、下檔 36,681 點支撐"],
      watch: "今日 Fed、輝達動向、美國 CPI 同日登場，量能能否回到 7,000～8,000 億元是止穩關鍵。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9930822",
      time: "2026-12-10 04:19"
    },
    {
      tag: "美債",
      title: "外資持有美債比率降至 32%，創 30 年新低",
      points: ["外資持有美國公債比率降至 32%，為 30 年新低（依標題整理）", "報導指全球資金有「棄債買股」趨勢（依標題整理）"],
      watch: "海外買盤減弱可能使美債殖利率對供給更敏感，留意標售結果。",
      source: "Yahoo 股市（Google 新聞）",
      url: "https://news.google.com/rss/articles/CBMi6wJBVV95cUxNbDh6TldKd1Qzbk0tY3lkSVJJRlphdzhySVVQdkRELTBXaWljYnV0MUxGeGxrT092R0F3LTZTd0RQYlRhc2RrU2JuMnJCNUlfZ2FieEVta043bzZFSWI1cXZVcTBJMl84aGFBNWRWd3o2bHJTN3JFV0R6czdETTBTX29sWG4zWWk3bk5DQ1pYQXA1SE4tRkQ2UXo5NDQxdzZqU3JHRnVIN3RRTThHVGFCOFJHbXFUTHdIa0w4aWYwZEgtdDJ2aW8zcDVqWG9qVkhmMWduaEhmYXR2MDRaeE5iaGk3am03dVZ1ZHdIQW5JZkJrd01uYTNLSE9maUZVVS1xNlExVmU5Wkwwa0wwRUt0SXdBa3ExUzBPV1FPMmpwalM3NHRCNVFiWFRkZDlidUF0UEtFaTg3M0hpOHdfRFk1V284akcwYmlMNDR3dXJwdTRZU2JwZkVNWnlWb242NW43M3pjLUZOZUxzRzQ?oc=5",
      time: "2026-12-10 04:14"
    },
    {
      tag: "利率",
      title: "Fed 全票升息 1 碼至 4%～4.25%，點陣圖示明年再升 2 碼",
      points: ["FOMC 全票通過升息 1 碼，利率區間 4%～4.25%（依標題整理）", "點陣圖顯示明年利率中位數 4.6%，暗示 2027 年再升 2 碼（依標題整理）", "聲明指通膨仍然偏高，川普同時喊話要求低利率（依標題整理）"],
      watch: "升息幅度符合預期，市場焦點轉向明年升息次數與後續通膨數據。",
      source: "動區動趨（Google 新聞）",
      url: "https://news.google.com/rss/articles/CBMihgFBVV95cUxQMy1JQWRVcVV3OVQ0aDhkTXZ5RXVDM0FIU1N5VG1DMEw3VFRxdEVuNFVLeGM1Qk5fa2prVE1mVm8xbHNKb1pZeGtkM1VnOXRVOUZCSUxFdlgtZUFMUUJEUXRyejVqUHFFSnBDV1JmTzNsN25iY2docklUZ0Myd085aTFYeXRwUQ?oc=5",
      time: "2026-12-10 03:10"
    },
    {
      tag: "產業",
      title: "研究機構示警記憶體價格一年內觸頂，11 月 NAND 均價跌約 8%",
      points: ["DRAMeXchange：11 月基準 NAND 平均價格下跌約 8%，標準記憶體合約價為近兩年首見下跌", "TrendForce 預估明年 Q1 NAND 合約價較本季持平至下跌 5%", "法國巴黎銀行把記憶體供需平衡時點由 2028 年中提前至 2027 年中"],
      watch: "記憶體報價轉弱若擴及 DRAM，將影響半導體族群評價與出口動能。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9930728",
      time: "2026-12-10 03:02"
    },
    {
      tag: "期貨",
      title: "外資台指期淨空單增至 97,463 口，期貨商：化解賣壓前維持震盪",
      points: ["9 日台指期跌 410 點收 38,633 點，逆價差 0.29 點", "外資淨空單增加 378 口至 97,463 口；特定法人淨多單減少 1,836 口至 13,942 口", "12 月第二週結算買權最大 OI 在 40,800 點、賣權在 38,000 點"],
      watch: "週選結算區間 38,000～40,800 點，可觀察夜盤大漲後外資空單是否回補。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9930622",
      time: "2026-12-09 23:26"
    },
    {
      tag: "匯率",
      title: "美元指數創 19 個月新高，市場上調 Fed 升息路徑預期",
      points: ["美元指數創 19 個月新高（依標題整理）", "市場同步上調聯準會利率路徑預期（依標題整理）"],
      watch: "美元走強若延續，新台幣與亞幣承壓，外資匯出動向需留意。",
      source: "商傳媒（Google News）",
      url: "https://news.google.com/rss/articles/CBMiqgNBVV95cUxNbnVQWU1QVTAwOVFzbGZmN0ZRaGEwSVI0MVpoaS1FejZiQmlQRkdJLU96d3oyWEtxb3hlMk4wQXJEZFZzdUhtb1FkSUVzQUJxYWotS2JkTGpzY29UN011ZVBvWWpLem9WTHRLb1FhcHlEUzBMZ1Njd2JQbWJnbll5U3J2cWhjT3ZWakRuX3F0bFNBX1RsNThESURxbGVsMzBmX1JfMGdwT0VCWTQzRkZLNjVGelMxeGtRWUxaRExXWkV2WW56dUFDdklkNXh3aUhhTzJSQS15QXZzT2g4WWNoMWZkLXlPdlJBMFJUSDJyUFlVN2tnbVR1Vjd1WHZ1RkQ0QTVkVnJwMmtPZ3lmRjE1ZmVET3RrcjBTWF8zTTU3c3BodDlzQXpncTlpc2VtRHdzTml0b1Q3RDBhWk1BeThQdTBjeXJJTm02SnlNeHZNcWU4XzV6Z1cwSWdRUmh0X1BlbmNMMkd1bW1FOHFOVTNnVXJ6dWZCRmVCZ3o5S2hrTEdFbGNyWGdpc2pjS2UtYl9OUmpsbUI0MmJqMVdmMzdXSHExQjNQcVFJeWc?oc=5",
      time: "2026-12-09 21:53"
    },
    {
      tag: "產業",
      title: "中科前 10 月營業額 1.15 兆元、年增 26.3%，全年估破 1.3 兆元新高",
      points: ["前 10 月營業額 1.15 兆元，較 2025 年同期成長 26.3%", "全年營業額預估突破 1.3 兆元，動能來自 HPC 晶片與記憶體需求", "園區 1.4 奈米新廠首座廠房預計明年 4 月完工裝機、下半年投產"],
      watch: "園區營收創高反映 AI 半導體投資延續，先進製程擴產時程是設備鏈訂單指標。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9930618",
      time: "2026-12-09 21:34"
    },
    {
      tag: "利率",
      title: "Fed 本週升 1 碼幾成定局，市場轉看明年還升幾次",
      points: ["美國核心通膨（截至 10 月底三個月）年增率由 3.3% 加速至 3.6%", "決策於台灣時間 10 日凌晨 3 時公布，預期升息 1 碼（0.25 個百分點）", "期貨市場估明年 1 月再升息機率略高於五成，4 月前可能再升一次"],
      watch: "升息路徑線索在經濟預測、聲明措詞與是否有異議票，點陣圖將牽動美債與台股資金面。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9930609",
      time: "2026-12-09 21:28"
    },
    {
      tag: "利率",
      title: "利率期貨押注全球主要央行 2029 年前難降息",
      points: ["利率期貨顯示美、英 2029 年中利率約 4.5%；歐元區近 3%（現 2.5%）、日銀達 2%（現 1.25%）", "IMF 預測美英歐 2027 年通膨將連續第 7 年高於央行目標，為 1999 年以來最長", "ECB 預估下週升息至 2.75%；多數經濟學家仍預期明年起轉向寬鬆，與市場看法分歧"],
      watch: "市場與經濟學家對利率路徑分歧大，AI 交易若反轉可能成為政策轉向的關鍵變數。",
      source: "經濟日報（金融時報）",
      url: "https://money.udn.com/money/story/5599/9930594",
      time: "2026-12-09 21:18"
    },
    {
      tag: "期貨",
      title: "Fed 決策前台指期夜盤翻紅，21 點約 38,922 點、漲 298 點",
      points: ["夜盤以 38,669 點開出，一度下探 38,527 點、跌 97 點", "21 點約 38,922 點、漲 298 點；電子期約漲 0.90%、半導體期約跌 0.30%、中型 100 期約漲 1.18%", "技術面上檔看 12/7 缺口 40,456～40,937 點，下檔支撐 11/25 低點 36,681 點"],
      watch: "凌晨 Fed 決策、博通財報與輝達補交 10-Q 期限三事件疊加，夜盤波動可能放大。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9930582",
      time: "2026-12-09 21:10"
    },
    {
      tag: "大盤",
      title: "10 日權值股除息，加權指數估減少約 55.62 點",
      points: ["10 日計 2 檔指數採樣股除息，指數估減少約 55.62 點", "其中最大權值股發行市值減少約 1,815 億元，約占 55.53 點", "除息不調整指數基值，市值減少直接反映在加權指數"],
      watch: "開盤指數漲跌需扣除除息點數判讀，台指期價差也會隨之調整。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9930476",
      time: "2026-12-09 20:14"
    },
    {
      tag: "產業",
      title: "彭博上調 2027 年全球 AI 伺服器銷售預測 9.5% 至 1.08 兆美元，2028 後轉保守",
      points: ["2027 年全球 AI 伺服器銷售額預測上調 9.5% 至 1.08 兆美元；美系大型雲端業者上修 5%、新雲端業者上修 22.8%", "2028–2030 年全球預測下調 13.9%，美系大型雲端業者採購額下修 12.7%", "台灣四大伺服器代工廠 2028 年營收成長估放緩，但仍維持二位數"],
      watch: "短期訂單能見度高，但電力、建廠許可與新雲端融資是 2028 年後的主要風險。",
      source: "經濟日報（彭博）",
      url: "https://money.udn.com/money/story/5612/9930445",
      time: "2026-12-09 19:54"
    },
    {
      tag: "國際",
      title: "花旗下調 2027 年 KOSPI 目標至 7,500 點，加入華爾街下修韓股行列",
      points: ["花旗預估 KOSPI 明年達 7,500 點，先前 2026 年目標為 10,000 點", "下修主因為對 AI 交易前景存疑，盈利成長不確定"],
      watch: "韓股與台股同屬 AI 硬體權重市場，外資對亞洲科技股配置態度值得對照。",
      source: "經濟日報（彭博）",
      url: "https://money.udn.com/money/story/5599/9929047",
      time: "2026-12-09 19:40"
    },
    {
      tag: "產業",
      title: "SEMI：半導體設備銷售估連 5 年創高，2028 年達 2,790 億美元",
      points: ["2026 年晶圓廠設備銷售估增 34.1% 至 1,567 億美元（年中估 1,439 億美元）；2027 年增 32%、2028 年達 2,396 億美元", "2026 年測試設備估增 50.8% 至 177 億美元、封裝設備增 25.8% 至 77 億美元", "2026 年 DRAM 設備估增 65% 至 461 億美元、NAND 設備增 56.3% 至 166 億美元"],
      watch: "記憶體與後段測試封裝是成長最快的區塊，設備景氣上修有利相關供應鏈接單。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9930408",
      time: "2026-12-09 19:36"
    },
    {
      tag: "經濟",
      title: "中國 11 月 CPI 降至 0.6%、PPI 仍高",
      points: ["中國 11 月 CPI 降至 0.6%（依標題整理）", "PPI 仍處高檔（依標題整理，未見具體數字）", "同日美債殖利率走高，亞洲股市普遍回檔（依標題整理）"],
      watch: "中國消費端物價偏弱、生產端偏強，內需復甦力道仍待觀察。",
      source: "CMoney（Google News）",
      url: "https://news.google.com/rss/articles/CBMijgFBVV95cUxPNm5YSlRTenpmQjJYUzBTT1hWTGJYZnpVUGJ0aXRQbThkYWt6RGJkeWREMWVCYkFkbG00d0tZUk04dkpreEEteV9fQ0Q4Mmo1Z1VGcFd0XzNYNjBtQlloVnFRc3FwbThIY25mcHNRYW5lS0ZkbVlOMUpkWDdoeWRXQmNXOFJ3Nmo0aHB6MWdn?oc=5",
      time: "2026-12-09 16:34"
    },
    {
      tag: "大盤",
      title: "台股收跌 343 點至 38,633 點，12 月台指期跌 410 點",
      points: ["加權指數收 38,633.29 點、跌 343.52 點，成交 5,395.33 億元", "12 月台指期收 38,633 點、跌 410 點，成交 5 萬 9,397 口，逆價差 0.29 點", "金融期跌 50.4 點、電子期跌 10.35 點；費半期跌 284.5 點"],
      watch: "量能縮至 5,400 億元附近，Fed 決策前觀望濃，金融期跌幅相對較大。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9929645",
      time: "2026-12-09 14:21"
    },
    {
      tag: "制度",
      title: "千金股升降單位縮為 1 元、零股撮合 1 秒，金管會：準備好可早於明年 7 月上路",
      points: ["千金股升降單位由 5 元縮為 1 元、零股撮合縮為每 1 秒一次，原訂明年 7 月上路，券商系統就緒可提前", "零股占大盤成交量 12/7 為 3.85%、12/8 降至 2.5%；零股與整股價差約 1.7%～2%", "第三波處置制度調整最快年底、最晚 1 月底公布；前次調整後處置股上市減 50%、上櫃減 35%"],
      watch: "處置制度可能納入預收款券調整，將影響短線熱門股的交易熱度，留意細則。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9929134",
      time: "2026-12-09 11:27"
    },
    {
      tag: "產業",
      title: "研調：台系 IC 設計 Q4 營收估 147.8 億美元、年增 37.8%，明年估增 45.9%",
      points: ["Q3 合計營收 140 億美元、年增近 3 成；Q4 估 147.8 億美元、年增 37.8%", "2026 全年估年增 21.2%、2027 年估年增 45.9%，AI ASIC 與企業級 SSD 控制晶片為主要動能", "顯示驅動 IC Q4 估季減 8.8%，與資料中心供應鏈成長差距擴大"],
      watch: "成長集中在 AI 資料中心相關，消費性 IC 落後，產業內部分化持續。",
      source: "經濟日報（DIGITIMES 研究）",
      url: "https://money.udn.com/money/story/5612/9929105",
      time: "2026-12-09 11:21"
    },
    {
      tag: "制度",
      title: "美股 23 小時交易上路，金管會：台股無社會共識不跟進、盯 6 檔 ADR 連動",
      points: ["那斯達克、NYSE Arca 推出週一至週五每天 23 小時交易，夜盤僅限價交易", "台股有 6 檔在美掛牌 ADR（5 檔在那斯達克），金管會密切關注與台股盤中連動", "證期局將要求投信發行海外 ETF 須訂定因應措施；台股無 ATS 架構，暫不延長交易"],
      watch: "美股夜盤與台股交易時段重疊，ADR 即時報價可能成為台股權值股的盤中參考。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9929099",
      time: "2026-12-09 11:18"
    },
    {
      tag: "大盤",
      title: "Fed 決策前觀望，台股午盤跌逾 400 點、盤中低點 38,496（盤中）",
      points: ["盤中最低 38,496.53 點、下挫逾 480 點；10:50 報 38,575.37 點，跌 401.44 點（1.03%）", "10:50 成交值 3,003.14 億元；電子類股跌 1.07%、金融類股跌 1.38%，櫃買指數跌 0.86%", "半導體權值股走弱壓抑指數，資金轉進塑膠族群，塑膠指數盤中漲逾 1%"],
      watch: "以上為盤中數字，以 13:30 收盤為準；Fed 決議前電子、金融權值股賣壓是主要壓力。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9929078",
      time: "2026-12-09 11:13"
    },
    {
      tag: "晶片",
      title: "美 3 項對中晶片管制法案納入國防授權法案，國會擬數日內通過",
      points: ["AI 監督法案：至少 18 個月禁止 Blackwell 等級晶片售往中國等受關切國家，並防堵遠端使用海外資料中心", "對等管制法案：限制半導體設備銷中，維修受管制設備也須取得美方許可", "晶片安全法案：出口先進晶片須具位置追蹤或庫存監控機制"],
      watch: "若 NDAA 年底前過關即同步立法，留意 AI 伺服器與半導體設備供應鏈的出貨節奏。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9929075",
      time: "2026-12-09 11:12"
    },
    {
      tag: "期貨",
      title: "台指期早盤跌勢擴大，週小台 10:45 報 38,510 點、跌 526 點（盤中）",
      points: ["12 月台指期開盤跌 163 點，報 38,880 點", "10:45 週小台指期（W2）報 38,510 點、跌 526 點", "依標題整理，以上為盤中數字"],
      watch: "Fed 決議前多方保守，留意午盤後是否守住 38,500 點附近。",
      source: "Google News",
      url: "https://news.google.com/rss/articles/CBMiiAFBVV95cUxOMXRNbjR0dWRuenNKM2lZWTFZbDVJYXZlRjlNcWZJSG1FSnNjZjI3QzNDQW1HS3pudFF1a24xMW5Qam1VLURlbHlSOTVNVjJrSGhBNnpPOWhCRnlfbU9mTVhNWXVoUXBwY0RCdnhsclpfaXdEYXYydUo3WDRWOFkyajVrSTRfYnFw?oc=5",
      time: "2026-12-09 10:51"
    },
    {
      tag: "晶片",
      title: "美列東南亞 4 國為高轉運風險，經長：晶片出貨可能稍延但仍正常",
      points: ["美方將印尼、馬來西亞、新加坡、泰國列為高轉運風險國家，出口先進晶片須審查", "經長龔明鑫：審查可能使出貨時間稍微延遲，目前仍可正常出貨", "經濟部持續觀察延遲是否造成較大影響"],
      watch: "留意審查時程是否拉長，影響 AI 伺服器供應鏈的出貨與營收認列時點。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9928927",
      time: "2026-12-09 10:30"
    },
    {
      tag: "利率",
      title: "Fed 決策前夕川普再喊降息，市場預期本週升 1 碼至 4%～4.25%",
      points: ["目前政策利率 3.75%～4%，市場預期升息 1 碼至 4%～4.25%", "Fed 偏好的通膨指標 10 月升至 3.8%、2023 年來最高；美 Q3 經濟成長年率 4.3%", "彭博調查：經濟學家預期未來 4 個月至少升息 2 次（含本週）"],
      watch: "決議於台灣時間週四凌晨公布，留意利率預測與政治施壓對美元、美債殖利率的影響。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9928773",
      time: "2026-12-09 09:46"
    },
    {
      tag: "央行",
      title: "紐西蘭央行升息 1 碼至 3%，年內第 3 度升息並預告可能續緊縮",
      points: ["官方現金利率升 1 碼至 3%，符合彭博調查 23 位經濟學家中 22 位預期", "央行預測顯示 2027 年初仍可能再升息；6 名委員一致同意", "紐元盤中升 0.61% 至 0.5445 美元"],
      watch: "與本週 Fed、加拿大央行決策接力，全球升息循環尚未結束。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9928747",
      time: "2026-12-09 09:36"
    },
    {
      tag: "債市",
      title: "Fed 升息 1 碼懸念低，美 10 年債殖利率突破 5%",
      points: ["美 10 年期公債殖利率突破 5%", "市場普遍預期 Fed 本週升息 1 碼", "依標題整理"],
      watch: "長債殖利率站上 5% 對高評價科技股評價形成壓力。",
      source: "Google News",
      url: "https://news.google.com/rss/articles/CBMikgFBVV95cUxOUmxjT3hnZ29XVzVndzkyaXo2bUdFRlFkOXh2ZE1EcmVaS1BGbWM5aWw4d1FtaC1oQ1NqTmtQODlmU3BqOC1zXzZTRWdoNXdxQzhuanpXU1RnOS0tMHNpeG9peUlNNVM3cm13bXd0elNIV3RpUklsSlR3dzltRnJfMXk5b3FUS0hnZ29MTUtJYlY5Zw?oc=5",
      time: "2026-12-09 07:04"
    },
    {
      tag: "原油",
      title: "波斯灣油輪遇襲但交投清淡，WTI 收 82.29 美元、布蘭特 90.75 美元",
      points: ["WTI 1 月合約漲 0.70 美元（0.86%），收每桶 82.29 美元", "布蘭特 2 月合約漲 0.86 美元（0.96%），收每桶 90.75 美元"],
      watch: "油價維持高檔，能源成本持續推升通膨預期，Fed 升息壓力難解。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9928526",
      time: "2026-12-09 05:45"
    },
    {
      tag: "期貨",
      title: "12/8 台指期夜盤收 38,942 點、跌 101 點，費半期跌 205 點",
      points: ["臺指期夜盤收 38,942 點跌 101 點；小臺 38,933 點、微臺 38,927 點", "電子期 2,409.05 點小漲 0.55 點，半導體30期 13,046 點漲 31 點", "美股期貨：道瓊期 50,777 點漲 247 點、那指期漲 100 點，費半期 8,876 點跌 205 點"],
      watch: "夜盤守在 39,000 點下方，費半期偏弱，日盤留意半導體權值股表現。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9928515",
      time: "2026-12-09 05:16"
    },
    {
      tag: "管制",
      title: "美司法部起訴中國籍商人，涉轉運逾 25 億美元含輝達晶片伺服器至中國",
      points: ["起訴書指控被告與新加坡雲端業者 Megaspeed 合作，違反美國出口管制", "涉案伺服器價值逾 25 億美元，客戶包括與中國軍方有關的科技集團", "同案另 2 名被告今年 3 月已遭起訴"],
      watch: "美方持續查緝 AI 晶片轉運，出口管制執法趨嚴，AI 伺服器出貨流向審查恐更嚴格。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9928500",
      time: "2026-12-09 04:21"
    },
    {
      tag: "大盤",
      title: "台股小漲 90 點收 38,976 點，成交值 6,299 億元、今年第四低量",
      points: ["加權指數收 38,976 點漲 90 點，終止連 2 跌；成交值 6,299.3 億元", "三大法人合計賣超 282.1 億元：外資賣 249.4 億、投信賣 50.8 億、自營買 18.1 億", "八大公股行庫買超 162.8 億元，連 3 買"],
      watch: "量縮觀望 Fed 決策與輝達財報，投顧看封關前 38K～42K 區間震盪。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9928381",
      time: "2026-12-09 02:39"
    },
    {
      tag: "歐股",
      title: "AI 獲利疑慮拖累科技股，歐股三大指數全面收低",
      points: ["英國 FTSE 100 跌 0.23% 收 10,951.74 點", "德國 DAX 跌 0.16% 收 25,758.99 點", "法國 CAC 40 跌 0.43% 收 8,310.46 點"],
      watch: "AI 獲利與輝達風波仍壓抑全球科技股評價。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9928463",
      time: "2026-12-09 01:54"
    },
    {
      tag: "產業",
      title: "CRIF：台灣百大集團資產 168.2 兆元、營收 43.7 兆元，雙創新高",
      points: ["2025 年百大集團資產總額 168 兆 1,972 億元、年增 7.5%；營收 43 兆 7,395 億元、年增 13.7%", "分子企業增至 9,657 家，海外投資家數增 2.8% 至 3,778 家，高於國內 1.1% 增幅", "布局「東協歐美加速擴張、中國大陸連三年收斂」"],
      watch: "AI 投資帶動科技製造業擴張，集團資本持續往東協、歐美移動。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9928396",
      time: "2026-12-09 01:51"
    },
    {
      tag: "央行",
      title: "澳洲央行連 5 升後按兵不動，利率維持 4.85% 的 18 年高點",
      points: ["基準利率維持 4.85%，今年 2 月以來已升息 5 次", "10 月 CPI 年增 4.9%、核心 3.8%；失業率升至 4.9% 五年高點", "房價自 4 月高點跌 8.5%；經濟學家預估明年 6～8 月降息"],
      watch: "澳洲率先停升，與本週美、加、紐料升息形成對比，留意澳幣利差變化。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9928341",
      time: "2026-12-09 01:50"
    },
    {
      tag: "日圓",
      title: "日本資金回流降溫，機構投資人已買回約四分之三先前賣出的海外證券",
      points: ["2026 年前三季日本投資人淨賣出 2.6 兆日圓（160 億美元）海外證券", "至 10 月底已買回約四分之三，並削減日本公債部位、為 18 個月來首次", "日本投資人掌控逾 800 兆日圓海外資產"],
      watch: "資金回流不如預期，日圓走強動能受限，全球債市遭大規模撤資的風險暫降。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9928362",
      time: "2026-12-09 01:49"
    },
    {
      tag: "美國",
      title: "美撥款法案 11 日到期，預測平台估本週政府關門機率 27～28%",
      points: ["聯邦撥款法案美東 11 日午夜到期，最快 12 日停擺", "Polymarket 與 Kalshi 估本週六關門機率 27～28%", "兩黨在國防及移民執法經費仍有分歧；上次停擺為 2025/10/1～11/12 史上最長"],
      watch: "關門機率不高，但若停擺恐延誤經濟數據公布，增加 Fed 判斷難度。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9928359",
      time: "2026-12-09 01:48"
    },
    {
      tag: "利率",
      title: "Fed 兩天會議登場，FedWatch 顯示本週升息 1 碼機率 95%",
      points: ["目前利率區間 3.75%～4.00%，決議台北時間 10 日凌晨 3 時公布", "Fed 偏好的通膨指標 10 月升至 3.8%，創 3 年高點", "多數分析師認為至少還需再升息 2 次；理事華勒 11 月曾稱 12 月可能升 2 碼"],
      watch: "升 1 碼已大致反映，市場焦點在點陣圖與主席華許對後續升息路徑的說法。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9928461",
      time: "2026-12-09 01:36"
    },
    {
      tag: "產業",
      title: "傳三星調漲 DDR5 封裝載板採購價約 15%，SK 海力士也在協商",
      points: ["PC 與伺服器用 DDR5 載板採購價上調約 15%，高於上半年約 1 成漲幅", "南韓記憶體雙雄占全球 DRAM 產能逾 7 成，記憶體載板產值集中韓系供應鏈", "AI 造成載板缺料外溢，BT 載板需求持穩"],
      watch: "載板漲價由 ABF 擴散到記憶體用 BT 載板，反映 AI 帶動的上游缺料仍在延續（市場傳聞，待官方確認）。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9928315",
      time: "2026-12-09 01:16"
    },
    {
      tag: "能源",
      title: "法國核能政策委員會同意新建 8 座反應爐，最終上看 20 座",
      points: ["新批准 8 座反應爐；先前 6 座 EPR2 融資計畫已獲歐盟核准", "6 座 EPR2 分布 3 處廠址，預定 2038 年開工、2043 年完工", "要求 EDF 於 2030 年底前研議另 3 處、各 2 座 EPR2 可行性"],
      watch: "歐洲核電擴建長期推升核能設備與電力基建需求。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9928412",
      time: "2026-12-08 23:45"
    },
    {
      tag: "期貨",
      title: "特定法人台指期淨多單增至 15,778 口，期貨商：化解賣壓前維持震盪",
      points: ["台指期收 39,069 點，正價差擴大至 92.19 點；三大法人淨空單 1,894 口", "十大交易人中特定法人全月份淨多單增 1,975 口至 15,778 口", "週三結算週選：買權最大 OI 40,800 點、賣權最大 OI 34,300 點"],
      watch: "上漲家數近下跌家數 3 倍但量縮，期貨商短線以震盪保守看待。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9928183",
      time: "2026-12-08 23:42"
    },
    {
      tag: "金融",
      title: "金管會公布 2027 年金檢重點 111 項，新增公司治理、槓桿與信用風險",
      points: ["金檢重點共 111 項、5 大面向，對象涵蓋金控、銀行、證券、投信、壽險、VASP 等 11 個業別", "因應「四貸同堂」，增列銀行對同一借款人多項貸款的預警控管", "證券商融資與不限用途借貸的額度及維持率管理、壽險保戶以貸款投保的控管也列入查核"],
      watch: "槓桿風險納入金檢主軸，券商信用交易與不限用途借貸的控管可能趨嚴。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9928184",
      time: "2026-12-08 22:03"
    },
    {
      tag: "保險",
      title: "金管會研議壽險資產負債改善獎勵，看 3 指標、明年 4 月底前提方案",
      points: ["3 大指標：國內投資比例、外幣保單占比、利率匯率風險", "改善有成者可在 TIS 15 年過渡期還款享彈性，例如當年應還 10 億元只還 8 億元，差額可後補，總額不變", "CSM 監理：自律規範與精算指引年底出爐，TIS 監理措施明年 4 月底前，健康險精算假設設上下限"],
      watch: "引導壽險資金回流國內、降低幣別錯配，長期可能影響壽險海外債配置與匯市避險需求。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9928182",
      time: "2026-12-08 22:03"
    },
    {
      tag: "期貨",
      title: "台指期夜盤多空拉鋸，21 點約 39,053 點、漲 10 點",
      points: ["夜盤以 39,100 點開出，最高 39,159 點，盤中一度翻黑後再翻紅", "台積電期約 2,137 元、跌 6 元；電子期漲約 0.40%、半導體期漲約 0.24%", "8 日現貨最低 38,243 點，接近波段支撐 38,197 點"],
      watch: "輝達 10-Q 期限、Fed 利率決議與點陣圖、美 11 月 CPI 集中在週三晚至週四，波動風險高。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9928139",
      time: "2026-12-08 21:11"
    },
    {
      tag: "匯率",
      title: "美銀建議逢低買美元，預估 Fed 將連續升息 3 次",
      points: ["美國銀行策略師預計聯準會連續升息三次", "認為美元強勢將延續至 2027 年下半年", "內文僅取得導言，細節依導言整理"],
      watch: "外資機構看升息循環未完，新台幣與亞幣短線仍承受美元強勢壓力。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9926383",
      time: "2026-12-08 20:03"
    },
    {
      tag: "債市",
      title: "AI 融資潮推升美投資級公司債規模至約 8.2 兆美元，超越房貸債",
      points: ["科技巨頭建資料中心，今年發行數千億美元債券", "彭博美國綜合債券指數中投資級公司債面值約 8.2 兆美元", "數十年來房貸債規模大於公司債的格局被改寫；內文僅取得導言"],
      watch: "AI 資本支出愈來愈仰賴舉債，公司債供給增加可能墊高信用利差，是 AI 行情的資金面觀察點。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9926226",
      time: "2026-12-08 19:49"
    },
    {
      tag: "能源",
      title: "卡達 LNG 運輸船在荷莫茲海峽遇襲起火",
      points: ["英國海事貿易行動辦公室證實，一艘 LNG 運輸船在荷莫茲海峽遭不明物襲擊", "船員安全，但火勢尚未控制", "市場擔憂運往歐洲、亞洲的天然氣供應受威脅"],
      watch: "留意歐亞天然氣價格與航運保費變化，地緣風險可能再度推升能源價格。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9926895",
      time: "2026-12-08 19:38"
    },
    {
      tag: "產業",
      title: "台灣 AI 伺服器市占 9 成，經長：未接獲輝達供應鏈延遲出貨訊息",
      points: ["依標題整理：經濟部長龔明鑫稱台灣 AI 伺服器市占約 9 成", "依標題整理：目前未接獲輝達供應鏈延遲出貨的訊息"],
      watch: "官方暫無停貨訊息，但輝達內控審查仍在進行，12 月 AI 伺服器出貨數據是驗證點。",
      source: "民視新聞網",
      url: "https://news.google.com/rss/articles/CBMiYEFVX3lxTE55RGhVMUh0aEp2NGhOSTJodHp5cFhUekd5RFE0RXlDSVlPbFRrREt2bWN4NVY2Y2xlaTJMUXNXVjdhTGN0dm1lN0xrM2lpY0VTZkZpNUp2Z3k2OVFFaXRyXw?oc=5",
      time: "2026-12-08 19:35"
    },
    {
      tag: "匯率",
      title: "市場觀望 Fed，新台幣小貶 2.4 分收 32.979 元",
      points: ["收 32.979 元，盤中最低 33.02 元，全日高低差僅 7 分", "台北及元太總成交 19.21 億美元，連 2 日清淡", "外資賣超台股 249.46 億元、連 3 賣；美元指數站穩 104"],
      watch: "Fed 決議 12/10 凌晨揭曉，台灣央行 12/17 理監事會，台美利差是後續匯率關鍵。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9927925",
      time: "2026-12-08 18:55"
    },
    {
      tag: "外資",
      title: "外資賣超台股 249.46 億元，連 3 日累計賣超 768.71 億元",
      points: ["依標題整理：外資及陸資 12/8 賣超 249.46 億元", "依標題整理：連三日累計賣超 768.71 億元"],
      watch: "大盤收紅但外資持續提款，現貨量縮下反彈力道仍待觀察。",
      source: "TradingView",
      url: "https://news.google.com/rss/articles/CBMid0FVX3lxTFAzcFNtVTFCb20xeVBiSTFMT1lwQWdBcUd5VTItOWFjcHR1MzVjNVl1cTVSN2E3MFNhQlR1SzZDSWc5d0N4WGJCTzlPWklBUHFOYXk2UWhMUzBLVXRYWGNmNU1wS3U5Z2JxbVR3d19HMHNyZUV0R3Zn?oc=5",
      time: "2026-12-08 15:12"
    },
    {
      tag: "期貨",
      title: "12 月台指期收 39,069 點漲 158 點，正價差 92 點",
      points: ["加權指數收 38,976.81 點，漲 90.53 點，成交 6,077.08 億元", "12 月台指期成交 5 萬 7,237 口；明年 1 月期收 39,181 點、漲 166 點", "期交所訂開盤參考價：12 月 38,911 點、1 月 39,015 點"],
      watch: "期貨轉為正價差、盤中由黑翻紅，短線看 39,000 點能否站穩。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9927278",
      time: "2026-12-08 14:31"
    },
    {
      tag: "期貨",
      title: "12 月電子期收 2,408.5 點跌 10.9 點，金融期漲 3 點",
      points: ["電子期收 2,408.5 點，逆價差 10.53 點；電子現貨 2,419.03 點、漲 2.36 點", "金融期收 3,077.6 點，逆價差 5.16 點；金融現貨 3,082.76 點、漲 6.12 點"],
      watch: "電子期仍呈逆價差，顯示期貨端對電子權值股看法偏保守。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9927275",
      time: "2026-12-08 14:30"
    },
    {
      tag: "大盤",
      title: "台股盤中由黑翻紅，高低震盪逾千點、10:43 漲 262 點",
      points: ["早盤最低 38,243.98 點、最高 39,253.95 點，高低差 1,009.97 點", "10:43 加權指數 39,148.66 點，漲 262.38 點，成交值 3,539 億元", "電子類股指數漲 0.95%；紡織漲逾 3%、電纜漲逾 2%，傳產多數走強"],
      watch: "費半前一晚跌近 4% 下早盤急殺後回穩，留意午後能否守住 39,000 點與收盤量能。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9926664",
      time: "2026-12-08 11:07"
    },
    {
      tag: "政策",
      title: "國安基金：仍全力維持台股穩定，未縮手",
      points: ["國安基金 11/6 臨時委員會授權後已進場護盤", "媒體估已動用近 2,000 億元；國安基金表示護盤期間不說明金額", "法定向銀行借款上限為 2,000 億元"],
      watch: "護盤額度接近上限的疑慮仍在，市場關注後續資金來源與退場時點。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9926434",
      time: "2026-12-08 09:54"
    },
    {
      tag: "政策",
      title: "國會證詞：美政府曾考慮對 H200 銷中抽成最高 25%",
      points: ["川普政府曾考慮 5%、10%、15%、25% 等抽成比例", "原期望 H20 銷中營收分潤 15%，因出貨量少未支付", "晶片追蹤系統目前納入逾 10 萬顆 GPU，不適用舊世代晶片"],
      watch: "對中晶片出口條件與追蹤要求可能趨嚴，AI 晶片輸中政策不確定性升高。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9926692",
      time: "2026-12-08 11:12"
    },
    {
      tag: "經濟",
      title: "萬寶華：台灣明年首季就業展望淨值 25%，金融保險業降溫",
      points: ["台灣 600 位雇主中 39% 預計增聘、15% 減少；季調後淨值 25%，亞太第 9", "飯店觀光業 37% 居冠、季增 19 個百分點；科技資訊業 34%", "金融保險業降至 14%，較上季下降 17 個百分點"],
      watch: "科技業徵才仍強、金融業轉趨保守，反映銀行合併整合與股市波動影響。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9926825",
      time: "2026-12-08 11:49"
    },
    {
      tag: "利率",
      title: "五大銀行看 Fed 年底升息一碼，明年利率有機會攀 4.75%",
      points: ["依標題整理", "五大銀行預期 Fed 本週（年底）升息 1 碼", "明年政策利率上看 4.75%"],
      watch: "本週 FOMC 結果與點陣圖將牽動美債殖利率與新台幣走勢。",
      source: "聯合新聞網",
      url: "https://news.google.com/rss/articles/CBMiUEFVX3lxTE5ENDRqTTd4S0dLYTFJYlNjYkRpSnVELU9uRHRtRzlLbzZhNkpfc09qQXl5c004bUlUMHF6R2R2eUJiZ1FCTm54YjRFUHQ5Q0hD0gFWQVVfeXFMTnBKcFFIUmJEczBycHU0dWJOWlpQNUh3bHJlS0JjeGFpdUNoSmQ3czF5UXJncnM2dHhuZlEzQmZPQUMyamJvWnR0MGxUQXJ5cUpmN1c2QWc?oc=5",
      time: "2026-12-08 10:50"
    }
  ]
};
