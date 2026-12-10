// 台股財經精華新聞（期貨介紹網站 news.html 使用）
// 每則：tag 分類、title 標題、points 數字重點（條列）、watch 觀察重點、source 來源、url 原文
// 數字會自動加粗顯示。更新方式：替換這個檔案的內容即可。
window.NEWS_DATA = {
  updated: "2026-12-10 06:15",
  items: [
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
      tag: "匯率",
      title: "新台幣開盤貶 0.2 分，報 32.957 元",
      points: ["新台幣兌美元以 32.957 元開盤，貶 0.2 分", "開盤交易區間 32.956～32.957 元"],
      watch: "Fed 本週利率決策前美元偏強，盤中匯價走勢留意外資匯出動向。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9926380",
      time: "2026-12-08 09:30"
    },
    {
      tag: "政策",
      title: "美國會研議 3 法案，加嚴對中先進晶片管制",
      points: ["「晶片安全法案」：建立出口晶片位置驗證機制，疑遭轉運須通報", "「AI 看守法案」：強化國會對商務部晶片出口決策的監督", "「MATCH 法案」：要求盟國對晶片製造設備輸中採類似限制"],
      watch: "兩黨擬在年底前附加於必過法案，設備出口限制若擴及盟國，半導體設備鏈影響值得追蹤。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9926420",
      time: "2026-12-08 09:45"
    },
    {
      tag: "產業",
      title: "紐時：東南亞約 6 成算力由中企使用，美資投入近 75 億美元",
      points: ["截至 9 月底美國投資人投入東南亞涉中資料中心相關企業近 75 億美元", "馬、星、印尼、泰國 85 座大型資料中心中至少 29 座具中資背景或中國客戶", "SemiAnalysis 估東南亞資料中心產業已吸引約 500 億美元外部資金"],
      watch: "美方新規預計明年 2 月全面生效，東南亞資料中心須取得許可才能向中企提供算力，AI 伺服器出貨流向恐受影響。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9926364",
      time: "2026-12-08 09:22"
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
      tag: "國際",
      title: "日本 Q3 GDP 下修為年化萎縮 0.8%，市場仍押日銀下週升息",
      points: ["Q3 實質 GDP 季減 0.2%、年化萎縮 0.8%（初估萎縮 0.1%）", "出口季減 0.9%、進口增 2.5%；企業資本支出上修至季增 1.8%", "10 月實質薪資年增 0.9%（連 10 個月成長），家庭支出減 1.4%"],
      watch: "市場預期日銀 12/17～18 升息 1 碼至 1.5%，日圓與套利交易變化牽動亞股資金。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9926417",
      time: "2026-12-08 09:41"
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
      tag: "原料",
      title: "澳洲對 4 名涉中投資人提訴，要求處分重稀土礦商持股",
      points: ["4 名投資人未依令在 7 月前出售北方礦業持股", "該礦場主產鏑、鋱等重稀土，定位為非中國供應鏈", "澳洲 5 月曾對 6 名涉中投資人發出處分令"],
      watch: "各國收緊關鍵礦產外資審查，稀土供應鏈「去中化」持續推進。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9926349",
      time: "2026-12-08 09:12"
    },
    {
      tag: "利率",
      title: "五大銀行看 Fed 年底升息一碼，明年利率有機會攀 4.75%",
      points: ["依標題整理", "五大銀行預期 Fed 本週（年底）升息 1 碼", "明年政策利率上看 4.75%"],
      watch: "本週 FOMC 結果與點陣圖將牽動美債殖利率與新台幣走勢。",
      source: "聯合新聞網",
      url: "https://news.google.com/rss/articles/CBMiUEFVX3lxTE5ENDRqTTd4S0dLYTFJYlNjYkRpSnVELU9uRHRtRzlLbzZhNkpfc09qQXl5c004bUlUMHF6R2R2eUJiZ1FCTm54YjRFUHQ5Q0hD0gFWQVVfeXFMTnBKcFFIUmJEczBycHU0dWJOWlpQNUh3bHJlS0JjeGFpdUNoSmQ3czF5UXJncnM2dHhuZlEzQmZPQUMyamJvWnR0MGxUQXJ5cUpmN1c2QWc?oc=5",
      time: "2026-12-08 10:50"
    },
    {
      tag: "央行",
      title: "超級央行週登場，美、加、紐料接力升息",
      points: ["依標題整理", "本週美國、加拿大、紐西蘭央行料相繼升息"],
      watch: "多國同步緊縮，全球資金成本走高，留意風險資產評價壓力。",
      source: "信傳媒",
      url: "https://news.google.com/rss/articles/CBMiWkFVX3lxTE45UVJRUEFySWRlSGFuSER5U3NXNmxrcWdlcFZwb1EySE1nQWY1VWZsZV8zQ1VQblRRZ196SzNiOE5mV3JxNUFxQk5TZ0l6bFZXd1gtVnlKbzN1dw?oc=5",
      time: "2026-12-08 08:15"
    },
    {
      tag: "債市",
      title: "Fed 決策倒數，美 10 年債殖利率逼近 5% 關卡",
      points: ["依標題整理", "美國 10 年期公債殖利率在 5% 附近，快跌破 5%"],
      watch: "殖利率 5% 關卡攸關股市評價，Fed 會後走向是關鍵。",
      source: "MoneyDJ",
      url: "https://news.google.com/rss/articles/CBMikgFBVV95cUxONWFmcFgxRFp6WVRObFFaVWMzVEtCZHRiX2UzWThybFUxcl9ZczhQX3VjUFVaS3NNZU1MeS0zeEIwZGk0WF9JQVZtVWpsOXkwY2FDbzRJLXZWdV9PWm82Z2VrOURfZnR3X01QMjdtWTVXalU2QmszRDRjZ09rVzhKMWpxQVZUNEVrQ2RVQU1YbndtUQ?oc=5",
      time: "2026-12-08 06:53"
    },
    {
      tag: "黃金",
      title: "金價自逾兩週高點回落，投資人獲利了結等待 Fed",
      points: ["依標題整理", "金價自逾兩週高點回落，投資人獲利了結", "市場等待本週 Fed 利率決策"],
      watch: "升息預期壓抑金價，CPI 若高於預期恐加大波動。",
      source: "鉅亨網",
      url: "https://news.google.com/rss/articles/CBMiS0FVX3lxTE9Ndmh0UWNNazg4WGdMRF8yYkFnbFNIR25TS3RrNnNQZ2Y3TU5UdDJqV0VOY0YxRmpLYXcwY3p4NFZMMmRhMjZyY3h5aw?oc=5",
      time: "2026-12-08 06:53"
    },
    {
      tag: "政策",
      title: "川普：政府若停擺恐撤回駐亞洲、歐洲美軍",
      points: ["美國國會須在 12/11 期限前通過聯邦政府經費，避免耶誕節期間停擺", "川普稱若停擺將被迫自亞洲、歐洲、非洲等地撤軍，並停止對外援助（含烏克蘭）"],
      watch: "本週同時有 Fed 決議與 CPI，若預算談判卡關，美股波動與避險需求可能再升溫。",
      source: "經濟日報（法新社）",
      url: "https://money.udn.com/money/story/5599/9926142",
      time: "2026-12-08 05:21"
    },
    {
      tag: "期貨",
      title: "12/7 台指期夜盤收 38,534 點，跌 377 點",
      points: ["台指期夜盤 38,534 點（-377）、電子期 2,397.5 點（-21.9）、半導體 30 期 12,845 點（-170）", "那斯達克 100 期貨 26,454 點（-259）、費半期貨 8,980 點（-211）、道瓊期貨 50,400 點（-215）", "台幣黃金期 15,260 點（+110.5）、黃金 US 期 3,782 點（+10.5）"],
      watch: "夜盤延續日盤跌勢，今日開盤先看 38,500 點附近能否守住，以及美股科技股賣壓是否收斂。",
      source: "經濟日報（期交所）",
      url: "https://money.udn.com/money/story/11112/9926134",
      time: "2026-12-08 05:11"
    },
    {
      tag: "利率",
      title: "Fed 四劇本推演：本週升息 1 碼機率最高",
      points: ["11 月非農就業減少 6,000 人，但失業率由 4.1% 降至 4.0%、兩年新低", "非農三個月移動平均仍增 4.7 萬人，就業市場未明顯轉弱", "不升息、一次升 2 碼機率低；主流情境為升 1 碼，差別在是否暗示明年 1 月再升"],
      watch: "決議後點陣圖對 2027 年升息次數的分布，將是美元與美債殖利率下一步方向的關鍵。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9925961",
      time: "2026-12-08 02:29"
    },
    {
      tag: "利率",
      title: "Fed 利率展望分歧創 2023 年來最大，選擇權升降息兩頭避險",
      points: ["SOFR 期貨選擇權隱含的明年底利率區間，創 2023 年以來同期最寬：高端遠高於 5%、低端低於 4%", "交易員預期本週升 1 碼，未來幾個月合計升息 3 次", "滙豐估 10 年期美債殖利率：經濟放緩可降至 3.5%，通膨頑強可升至 5.7%"],
      watch: "市場對利率路徑沒有共識，債市波動放大，利率敏感資產的評價也較難定錨。",
      source: "經濟日報（彭博）",
      url: "https://money.udn.com/money/story/5599/9925974",
      time: "2026-12-08 02:25"
    },
    {
      tag: "產業",
      title: "新雲端業者 2027～2030 年資本支出預估下修約 40%",
      points: ["彭博行業研究將新型雲端業者 2027～2030 年資本支出預估，由 1.27 兆美元下修至 7,548 億美元", "微軟、亞馬遜支出預測分別下修 11%、2%", "主因：融資、建照與施工難題，以及期中選舉後多位當選人主張限制資料中心興建"],
      watch: "AI 資本支出成長放緩疑慮擴大，對伺服器、散熱、電力等台灣供應鏈訂單能見度是觀察重點。",
      source: "經濟日報（彭博）",
      url: "https://money.udn.com/money/story/123398/9925925",
      time: "2026-12-08 02:10"
    },
    {
      tag: "政策",
      title: "美 NSA 擬限制 AI 業界密碼學研究，三大 AI 公司已暫停",
      points: ["路透：NSA 考慮要求從事敏感密碼學研究的 AI 業界人員須取得政府安全許可", "並考慮限制商用 AI 協助找出加密演算法弱點，重大發現須先交 NSA 檢視", "Google 相關研究 11 月幾乎停擺，Anthropic 自 10 月起停滯；若實施，將是 1990 年代以來最嚴格的密碼技術管制"],
      watch: "AI 破解加密的疑慮持續發酵，資安、後量子密碼（PQC）相關支出與政策動向值得追蹤。",
      source: "經濟日報（路透）",
      url: "https://money.udn.com/money/story/123398/9925915",
      time: "2026-12-08 02:19"
    },
    {
      tag: "關稅",
      title: "歐盟擬推「終止開關」，以關稅、進口限額降低對陸依賴",
      points: ["歐盟盤點 835 項高度仰賴外國供應的產品，占進口約 16%，近半來自中國", "首批鎖定永久磁鐵與逆變器，可能採關稅配額、最低價格、出口限制等措施；另評估鋰電池、半導體等 8 個領域", "ReadyEU 工具可在無須會員國同意下開徵關稅、限制外資；反傾銷與反補貼稅可提前 2 個月開徵"],
      watch: "歐盟貿易防禦轉趨強硬，電動車、風電、電池供應鏈的貿易流向可能重新調整。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9925835",
      time: "2026-12-08 01:46"
    },
    {
      tag: "匯率",
      title: "美元走強，大型資產管理公司仍有四分之三看好新興市場貨幣",
      points: ["花旗調查管理資產逾 20 兆美元的投資人：四分之三對新興市場貨幣樂觀", "估美元指數每漲 1%，新興貨幣籃約跌 0.7%，2022 年時約跌 1.2%；新興國家約九成政府債務以本幣計價", "美元指數今年漲逾 6%；彭博新興市場本幣債指數今年報酬 3.2%，美債虧損 0.7%"],
      watch: "新興貨幣對美元的敏感度下降，Fed 升息對亞幣的衝擊可能較以往溫和。",
      source: "經濟日報（彭博）",
      url: "https://money.udn.com/money/story/5599/9925840",
      time: "2026-12-08 01:45"
    },
    {
      tag: "經濟",
      title: "南韓 KERI 估明年經濟成長 3.9%，扣除半導體僅 1.6%",
      points: ["韓國經濟研究院預估南韓今、明兩年經濟成長率皆為 3.9%", "半導體占南韓出口比重由去年 24.4% 升至今年前 10 月 42.7%", "多數機構預期半導體榮景延續至明年，2028 年可能放緩"],
      watch: "韓國成長高度集中於半導體，與台灣結構相近，記憶體與 AI 景氣是兩地出口共同變數。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9925841",
      time: "2026-12-08 01:43"
    },
    {
      tag: "商品",
      title: "資安疑慮升溫，高資產族群轉向實體黃金",
      points: ["截至 10 月底，倫敦金庫黃金存量 9,850 公噸，創至少 10 年新高，價值約 1.2 兆美元", "花旗、摩根大通擴大實體黃金質押貸款業務", "近期多家金融機構系統故障，加上 NSA 對 AI 與數位資產安全示警，帶動實體金需求"],
      watch: "金價自高點回落但實體需求未降溫，避險買盤對金價下檔仍有支撐。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9925926",
      time: "2026-12-08 01:39"
    },
    {
      tag: "大盤",
      title: "台股融資兩日減逾百億，八大公股行庫連二日護盤",
      points: ["12/7 加權指數跌 2,077 點、跌幅 5.07%，成交量降至 6,914 億元；日、韓、陸股跌幅均不到 1%", "融資餘額上市減 93.4 億元至 4,276.4 億元，上市櫃合計減 104.2 億元", "八大公股行庫買超 82.2 億元，連二日累計 334.8 億元；投信轉賣超 67.2 億元"],
      watch: "法人列出四大觀察：12/10 輝達閉門聽證、FOMC、美國 CPI、台股除息填息表現。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9925956",
      time: "2026-12-08 01:22"
    },
    {
      tag: "產業",
      title: "財政部對陸、韓冷軋鋼品展開反傾銷調查",
      points: ["調查涵蓋 41 項稅則號別，厚度 0.13～3.70 毫米，涉及南韓 4 家、大陸 21 家鋼廠", "申請方主張傾銷差率：中國大陸 37.39%、韓國 3.15% 與 32.55%（立案階段，非最終稅率）", "產品用於汽車、家電、電子、建築等，2022 年至 2026 年上半年進口量與市占持續增加"],
      watch: "若課徵反傾銷稅，國內冷軋鋼品價格結構可望改善，下游汽車、家電成本則需留意。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/10871/9925898",
      time: "2026-12-08 01:07"
    },
    {
      tag: "產業",
      title: "AI 伺服器搶艙，12 月空運急單報價上看每公斤 400 元",
      points: ["11 月航空貨運平均運價每公斤約 280～310 元", "12 月指定班機急單報價預估每公斤 400 元起，較 11 月高約 3～4 成", "業者表示第一線尚未感受輝達暫停部分出貨影響，AI 伺服器包機需求有增無減"],
      watch: "空運運價是 AI 伺服器出貨的即時指標，若後續運價回落，需留意出貨審查是否擴大影響。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/10871/9925870",
      time: "2026-12-08 01:03"
    },
    {
      tag: "能源",
      title: "原油供給過剩疑慮壓過地緣風險，本週看 Fed 與 CPI",
      points: ["美國原油產量每日 1,409 萬桶，連續 6 週創新高；EIA 原油庫存增 330 萬桶", "IEA：10 月全球原油庫存每日增加 170 萬桶，開戰以來首度供過於求；麥格理估 2027 年每日過剩約 300 萬桶", "荷莫茲海峽通行量約戰前 53%，但波灣 11 月出口仍維持戰前八成以上"],
      watch: "油價在供給過剩與中東地緣風險間拉鋸，Fed 偏鷹、美元走強恐壓抑油價。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11113/9925712",
      time: "2026-12-07 23:22"
    },
    {
      tag: "匯率",
      title: "高市早苗：日美將就日圓貶勢密切協調",
      points: ["日美曾於 7/31 罕見聯手買進日圓干預匯市", "日本財務省 8/3 聲明：必要時將再度聯手干預", "高市表示日圓走貶推升進口成本與消費端通膨"],
      watch: "日圓接近干預敏感區，若再度出手，日圓急升可能引發套利交易平倉波動。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9925803",
      time: "2026-12-07 21:45"
    },
    {
      tag: "利率",
      title: "歐洲央行官員 Moulin：12 月「可能有必要」升息",
      points: ["依導言整理：歐洲央行管委 Moulin 表示 12 月會議可能需要調高政策利率", "同時表示通膨可能迅速回落，因應上將保持審慎"],
      watch: "Fed、日銀、歐洲央行同步偏鷹，全球利率上行壓力對股市評價不利。",
      source: "經濟日報（彭博）",
      url: "https://money.udn.com/money/story/5599/9924733",
      time: "2026-12-07 21:37"
    },
    {
      tag: "國防",
      title: "SIPRI：全球百大軍火商 2025 年銷售額 7,660 億美元創新高",
      points: ["百大軍火商銷售額年增 7.7%，受烏克蘭與中東衝突推升", "AI 企業首度擠進百大，軍用 AI 業務成長幅度最大", "軍事 AI 與自主武器需求增加，傳統軍火商加速自建或合作"],
      watch: "地緣衝突延續，國防支出與軍用 AI 成為中長期產業趨勢。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9925762",
      time: "2026-12-07 20:45"
    },
    {
      tag: "期貨",
      title: "台指期夜盤失守年線，39,000 點附近多空拉鋸",
      points: ["夜盤以 39,041 點開出，截至 20:10 報 39,057 點、漲 146 點；高點 39,391、低點 38,978", "外資台指期淨空單增加、現貨轉賣超，微台指散戶多空比同步上升", "依標題整理：其後小彈翻黑，失守 39,000 點"],
      watch: "外資空單續增、散戶偏多，籌碼結構偏弱，明日開盤留意期現貨價差能否收斂。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9925713",
      time: "2026-12-07 20:14"
    },
    {
      tag: "外資",
      title: "外資 12 月首週回補亞股，台股淨買超 10.9 億美元、10 週來首見",
      points: ["截至 12/4 當週：南韓獲外資淨買超 38.8 億美元、印度 13.7 億美元、台股 10.9 億美元", "單週漲幅：南韓 6.6%、台股 4.2%", "今年來外資仍賣超南韓 1,493.4 億美元、台股 1,008.3 億美元"],
      watch: "資金短暫回流後今日再遇輝達利空，能否延續須看本週 FOMC 結果。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9925671",
      time: "2026-12-07 19:57"
    },
    {
      tag: "大盤",
      title: "台股 11 月有交易戶數 683 萬戶，創歷史次高",
      points: ["11 月有交易戶數 683.66 萬戶，月增約 54.44 萬戶，連 3 月成長", "外資成交比重升至 41.88%，自然人降至 45.11%", "當沖占比升至 43.08%，ETF 成交占比升至 13.69%"],
      watch: "散戶愈跌愈買、當沖比重偏高，市場震盪時籌碼穩定度較低。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9925628",
      time: "2026-12-07 19:37"
    },
    {
      tag: "外資",
      title: "外資現貨賣超 107 億元，台指期淨空單減 6,608 口、跌破 10 萬口",
      points: ["依標題整理：外資今日賣超 107 億元，連 2 日賣超", "依標題整理：台指期淨空單反減 6,608 口，降至 10 萬口以下", "三大法人合計賣超 207.31 億元（依標題整理）"],
      watch: "大盤重挫但外資賣超金額不大、期貨空單反減，賣壓來源與明日續航待觀察。",
      source: "UDN、鉅亨網（Google News）",
      url: "https://news.google.com/rss/articles/CBMiT0FVX3lxTE83NXNneXU5SDg0YTJ1WkkxMnlSQ3M0ZHZoWVRGX3JmZEdvekczSG1qSDBGdDlMSFYxMG1Sd3hPTnJYVkc1NXAwc0ZpMDlTbDg?oc=5",
      time: "2026-12-07 18:41"
    },
    {
      tag: "面板",
      title: "集邦：12 月電視、顯示器、筆電面板報價全面持平",
      points: ["第 4 季主要電視品牌面板採購量季減幅擴大至 7%～8%", "顯示器面板第 4 季需求季減約 9.6%，筆電面板拉貨可能季減約 25% 或更多", "電視用 SOC 載板吃緊，影響品牌拉貨意願"],
      watch: "面板需求淡季疊加載板缺料，報價短期難漲，須看面板廠減產力道。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9925543",
      time: "2026-12-07 18:13"
    },
    {
      tag: "大盤",
      title: "台股重挫 2,077 點收 38,886 點，12 月台指期跌 1,795 點",
      points: ["加權指數跌 2,077.18 點，收 38,886.28 點，成交 6,606.36 億元", "12 月台指期收 38,887 點、跌 1,795 點，成交 8 萬 76 口，正價差 0.72 點", "明年 1 月台指期收 39,029 點、跌 1,758 點"],
      watch: "指數跌破 4 萬點與年線，量能放大，後續看 39,000 點附近能否止穩。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9924988",
      time: "2026-12-07 14:12"
    },
    {
      tag: "期貨",
      title: "電子期跌 125.6 點、金融期跌 89 點，台幣黃金期逆勢漲 556 點",
      points: ["12 月電子期收 2,419.4 點、跌 125.6 點；金融期收 3,075.8 點、跌 89 點", "中型 100 期跌 1,332 點、費半期貨跌 354.5 點至 9,203.5 點", "台幣黃金期收 15,124 點、漲 556 點；布蘭特原油期貨漲 27 點"],
      watch: "科技類期貨領跌、避險商品走強，風險偏好明顯轉弱。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9924950",
      time: "2026-12-07 14:02"
    },
    {
      tag: "利率",
      title: "川普再喊「大幅降息」，市場估 Fed 本週升息機率達 98%",
      points: ["依標題整理：川普批 Fed 利率太高，要求「巨大」降息", "依標題整理：市場預測本週升息機率約 98%", "依標題整理：遠見彙整 93 位經濟學家一致預期 12 月升息 1 碼"],
      watch: "白宮施壓未改變市場預期，本週 FOMC 點陣圖對 2027 年升息次數的暗示才是焦點。",
      source: "PChome、遠見（Google News）",
      url: "https://news.google.com/rss/articles/CBMiiAFBVV95cUxQQ01jNExpMllfWTBsUUkxQ2tIOTJFMXpDd0E4TXg5T1RzZXFHaDluby15bFJ4VW1ERjh3dUY1b3VEcHQ3aDljN0JIYnNEWVdDMFRYbHhnT1JTdlJuSEFtT3ZPTUVCcEhzVUZXandfZW51NXRCNW14TWdxcnVyWWg4MUEtQzQ1OVVz?oc=5",
      time: "2026-12-07 11:16"
    },
    {
      tag: "匯率",
      title: "新台幣午盤暫收 32.992 元，盤中貶 1.1 分",
      points: ["依標題整理：開盤 32.99 元、貶 0.9 分", "盤中 9:30 一度來到 33.024 元、貶 4.3 分，午盤暫收 32.992 元", "上週五收 32.981 元，全年累計貶 4.83%（依標題整理）"],
      watch: "台股盤中重挫但匯價貶幅收斂，外資匯出力道是否擴大，留意下午收盤價。",
      source: "富聯網（Google News）",
      url: "https://news.google.com/rss/articles/CBMiiAFBVV95cUxOUnBHc0g4aWJyUlA2RFlrVHA1N2ZlSTBtZjR5LXZuUEd5NmJQWWlqM0p4Rkxzd0w5cFQ4U2VnY1JhWW9FcmNZZnJBSENZTnNkTjdibkc5TjRIYmh2a3RsWk1tZ19CQXJUZHYxWlhfUWl5NjVoQUREbkUzR3p3c1hkLXRnLU5ZcGZI?oc=5",
      time: "2026-12-07 12:01"
    },
    {
      tag: "原油",
      title: "中東襲擊升溫，布蘭特油價連跌 2 日後反彈逼近 93 美元",
      points: ["布蘭特前 2 日累跌近 4% 後回升近 93 美元，西德州約 84 美元", "布蘭特 2 月期貨 11 月重挫近 20%；波灣出口估僅恢復戰前約 85%", "沙烏地連 3 個月調降 1 月亞洲官價，上週布蘭特未平倉量降至 2024 年來低點"],
      watch: "年底交投清淡放大波動，地緣風險溢價與明年供給過剩預期拉鋸。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9924717",
      time: "2026-12-07 11:58"
    },
    {
      tag: "航運",
      title: "AI 出貨推升空運艙位吃緊，海運亞歐線運價承壓",
      points: ["AI 伺服器、半導體出貨加上年末旺季，台灣、新加坡空運樞紐艙位持續緊張", "蘇伊士航線復航使亞歐有效運力增加，運價面臨壓力；跨太平洋年末需求仍有支撐", "美方新增 301 關稅涉 16 個經濟體，最快 2027 年 2 月生效；178 項對中關稅排除延至 2027/1/9"],
      watch: "301 新關稅生效前可能出現提前拉貨，農曆年提前也會影響年初出貨節奏。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9924651",
      time: "2026-12-07 11:36"
    },
    {
      tag: "期貨",
      title: "12 月台指期午盤 39,391 點，跌 1,291 點",
      points: ["依標題整理：11:30 報 39,391 點、跌 1,291 點，成交 48,963 口", "盤中 9:30 一度 39,177 點、跌 1,505 點，跌幅隨後收斂", "法人提醒 12/16 台指期結算前，Fed 決議、美國 CPI 等變數密集"],
      watch: "現貨跌破 4 萬點與年線，期貨能否守住 39,000 點、價差變化是觀察重點。",
      source: "富聯網（Google News）",
      url: "https://news.google.com/rss/articles/CBMiiAFBVV95cUxPcEl6andPZnJQTE56UE14WnZlbnhVYi1HLWNMUkV5VERPazRyRU03Qks5TzAzcXpvb1FrbXhVbjY0LUZtMF9MTW5XSVoydldaczFsbWxWcDRlQ2NpWGZSZWlUS2pjaVVSb2Jfdmx2YzlDUTI3WU5WTUQzc0lDUS1KOXI5TS01ckpa?oc=5",
      time: "2026-12-07 11:32"
    },
    {
      tag: "科技",
      title: "Altman：美政府有意監管 AI 密碼學研究，Google 明年 3 月停認 P-256 憑證",
      points: ["OpenAI 執行長稱密碼學攸關國安，研究進度與揭露時機應由政府主導", "OpenAI、Anthropic 已通報各自發現的部分網路密碼技術弱點", "Google 自明年 3 月中旬起不再認可 P-256 橢圓曲線（ECC）憑證"],
      watch: "後量子密碼遷移時程提前，資安軟硬體升級需求與加密資產波動持續受關注。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9924598",
      time: "2026-12-07 11:21"
    },
    {
      tag: "大盤",
      title: "台股午盤重挫逾 1,600 點，失守 4 萬點與年線",
      points: ["盤中最低 38,905.65 點、跌 2,057.81 點；10:47 報 39,300.42 點、跌 4.06%", "電子指數跌 4.26%、金融指數跌 3.08%，櫃買指數跌 5.39%；成交值約 4,314.86 億元", "暫失月線約 40,476 點與年線約 39,980 點，千元以上高價股多數走弱"],
      watch: "本週 Fed 決議（12/8～9）與美國 11 月 CPI 接連登場，盤勢短線高波動；以上為盤中數字，非收盤。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9924576",
      time: "2026-12-07 11:12"
    },
    {
      tag: "制度",
      title: "美股夜盤首日上路，亞洲時段交易以 AI 科技股為主",
      points: ["新增夜盤約台北時間 10:00～17:00，亞洲投資人可於白天直接交易美股", "上週五標普 500 跌 1.5%、那斯達克 100 跌 2.6%，今早美股期指小跌", "交易所預期初期交投清淡，市場憂夜盤流動性不足、買賣價差偏大"],
      watch: "美股夜盤與台股時段重疊，台股、台指期盤中連動性可望提高，也可能分流亞洲資金。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/123398/9924578",
      time: "2026-12-07 11:12"
    },
    {
      tag: "加密",
      title: "AI 破解加密疑慮，比特幣在近 3 年低點 4.6 萬美元附近徘徊",
      points: ["比特幣報 46,272.5 美元、跌 0.6%，週末低點 40,952.89 美元為 2024 年 1 月來最低", "自 12/3 起累跌約 20%；以太幣約 1,438 美元", "渣打將 2027 年底比特幣預測自 20 萬美元下修至 10 萬美元"],
      watch: "加密資產波動牽動全球風險偏好，留意舊式錢包升級進度與市場情緒是否止穩。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9924506",
      time: "2026-12-07 10:54"
    }
  ]
};
