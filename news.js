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
    },
    {
      tag: "原料",
      title: "國內鋼筋、廢鋼、型鋼本週基價平盤，鐵礦砂漲至 94.25 美元",
      points: ["本週國內鋼筋、廢鋼、型鋼產品基價均開平盤", "美國貨櫃廢鋼每噸持平 346 美元", "澳洲鐵礦砂每噸由 92.35 美元漲至 94.25 美元"],
      watch: "原料成本小幅墊高但盤價持穩，營建用鋼需求仍偏觀望。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9924485",
      time: "2026-12-07 10:48"
    },
    {
      tag: "制度",
      title: "盤中零股新制首日：8:30 收單、9:00 撮合，ETF 包辦成交前段",
      points: ["盤中零股委託提前至 8:30，首次撮合由 9:10 提前至 9:00，與整股同步開盤", "8:30～9:00 每 5 秒試算撮合並揭露最佳五檔，增設暫緩開盤機制", "統計至 10 時，零股成交量前 10 名有 9 檔為 ETF，第一名達 671 萬股"],
      watch: "零股與整股同步開盤，有助提升盤初量能與價格發現，小額資金參與度可望提高。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9924390",
      time: "2026-12-07 10:13"
    },
    {
      tag: "國際",
      title: "AI 疑慮未散，日韓股盤中翻黑、那斯達克 100 期指跌 0.8%",
      points: ["MSCI 亞太指數跌 0.2%，日經 225 轉跌 0.5%、Kospi 跌 0.2%（早盤數字）", "那斯達克 100 期貨跌 0.8%；比特幣在 46,500 美元附近盤整", "RBC BlueBay：期貨市場反映 Fed 未來幾季升息 3 次，實際次數可能較少"],
      watch: "Fed 週三公布利率決策、隔日公布通膨數據，之前亞股與美股期指恐維持震盪。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9924300",
      time: "2026-12-07 09:37"
    },
    {
      tag: "制度",
      title: "美股 23/5 交易今上路，台灣時間每週一 10:00 開市",
      points: ["那斯達克、NYSE Arca 改為每週 5 天、每天 23 小時交易，冬令台灣時間 9:00～10:00 停機維護", "新增美東晚間 9 時至凌晨 4 時大夜時段，與台股等亞洲盤交易時間幾乎重疊", "國內複委託夜盤僅收限價單、設上下 20% 價格帶，成交交割歸入次一營業日"],
      watch: "美股夜盤即時反映消息，台股與台指期盤中將多一個參考訊號，但初期流動性薄、價差大。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/123398/9924092",
      time: "2026-12-07 06:21"
    },
    {
      tag: "焦點",
      title: "輝達延後申報季報並重查台灣出貨，美司法部稱無證據顯示犯罪",
      points: ["輝達因內控缺失延後向 SEC 申報 10-Q，並重查部分在台灣的受管制產品出貨是否合法", "經濟日報估台廠約 303 億美元（約新台幣 9,696 億元）營收受影響", "美司法部表示無證據顯示輝達或黃仁勳犯罪，Hyperliquid 上追蹤輝達股價合約漲 4.6%"],
      watch: "是否涉及地區營收歸類尚未說明，AI 伺服器供應鏈出貨與財報風險仍待釐清。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9924099",
      time: "2026-12-07 06:46"
    },
    {
      tag: "產業",
      title: "AI 需求外溢，通用型 MLCC 報價最高漲 93%",
      points: ["筆電、路由器常用 0603 尺寸部分報價較本季漲近五成至逾七成，最高一款漲 93%", "手機及穿戴裝置常用 0402 小尺寸多款調高三至五成，部分高容值品項限制接單", "急單成交價可達原價數倍，主要廠商規劃明年擴產約一成至 15%，新產能最快第 2 季開出"],
      watch: "被動元件漲價由高階擴散到通用品，留意對 PC、手機組裝成本與電子類股毛利的影響。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9923840",
      time: "2026-12-07 02:40"
    },
    {
      tag: "科技",
      title: "Anthropic、OpenAI 將後量子密碼遷移提前至明年上半年",
      points: ["兩家公司 12/5 聯合聲明，加速轉向後量子密碼學（PQC），時程提前數年", "FT 引述消息稱，相關發現不影響網站、網銀等採用的 RSA-2048 加密", "美國 NSA 上週已敦促聯邦部會與國安系統供應商「立即轉向」PQC"],
      watch: "多數機構原本認為 PQC 到 2030 年代初才必要，轉換提前可能帶動資安硬體與晶片升級需求。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/123398/9923880",
      time: "2026-12-07 03:01"
    },
    {
      tag: "台股",
      title: "台股反彈 2 成融資僅增 68 億元，法人估 11 月營收守 6.86 兆元高檔",
      points: ["加權指數自低點 35,442 點反彈約 20%，同期融資餘額僅由 4,301 億元增至 4,369 億元", "法人估上市櫃 11 月營收可望持穩 10 月 6.86 兆元，樂觀看 7 兆元", "Fed 台灣時間 12/10 凌晨公布利率決議與點陣圖，市場押注升息"],
      watch: "融資未明顯追價代表籌碼相對穩定，本週營收公布與 Fed 點陣圖是年底作帳行情的兩大變數。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9923878",
      time: "2026-12-07 01:27"
    },
    {
      tag: "政策",
      title: "美 BIS 新規防堵跨境租用 AI 晶片，先進製程部分設計案暫停",
      points: ["BIS 臨時最終規則限制透過海外資料中心取得先進運算能力，收緊新加坡、馬來西亞出口許可", "晶圓代工廠驗證要求提高，未取得 BIS CCATS 分類認定的部分設計案已暫停", "大摩評估新規對中國大陸 AI 加速器挑戰大於機會，對台灣供應鏈影響有限"],
      watch: "出口管制持續加碼，東南亞轉運與海外算力租用受限，留意對 AI 晶片出貨節奏的影響。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9923686",
      time: "2026-12-07 01:19"
    },
    {
      tag: "期貨",
      title: "外資台指期淨空單減 3,102 口至 103,586 口，12 月買權最大 OI 在 50,000 點",
      points: ["12/4 三大法人台指期淨空單減 1,103 口至 4,029 口", "十大交易人特定法人全月份淨多單減 3,443 口至 13,582 口", "週選買權最大 OI 43,000 點、賣權 41,000 點；外資買權淨金額 5.35 億元"],
      watch: "台指期上週三度在 42,000 點上方遇壓，短線關卡在 42,000～42,500 點。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9923617",
      time: "2026-12-07 01:04"
    },
    {
      tag: "期貨",
      title: "期貨年成交量 4.81 億口創新高，本週可望突破 5 億口",
      points: ["過去單年最高為 2024 年 3.95 億口，今年全年日均量約 218 萬口，12 月以來約 220 萬口", "股票期貨成交量年增逾 1.2 倍，微型台指期暴增近 1.5 倍", "期交所 7 月起千金股期貨跳動單位縮小為 1 元"],
      watch: "量能放大反映避險與短線交易需求升溫，也顯示市場波動度維持高檔。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9923873",
      time: "2026-12-07 01:01"
    },
    {
      tag: "政策",
      title: "立院財委會今審國安基金管理條例，擴編規模藍提 2 兆、綠提 1 兆",
      points: ["依標題整理：財委會 12/7 審查國安基金管理條例", "依標題整理：國安基金擴編規模，國民黨主張 2 兆元、民進黨主張 1 兆元", "依標題整理：台股近一個月波動近萬點"],
      watch: "擴編規模與動用條件若定案，將影響市場對急跌時護盤力道的預期。",
      source: "TVBS新聞、經濟日報",
      url: "https://news.google.com/rss/articles/CBMiTkFVX3lxTE1wNnBEdlJNcmFmcXVqUWtMNjJsRzJOcWJ6b29aYzYtbEswWEdISWt5bXJkSXJBTXNvWVNnNWg4TnZmbHd5cXMzaS0tb3o5UQ?oc=5",
      time: "2026-12-06 18:56"
    },
    {
      tag: "利率",
      title: "Fed 本週升息 1 碼至 4%～4.25% 近乎定局，焦點轉向點狀圖",
      points: ["Fed 預計台灣時間 12/10 凌晨公布決議，市場預期升息 1 碼至 4%～4.25%", "10 月核心 PCE 年增 3.3% 創 3 年高點，第 3 季 GDP 上修至 4.3%", "大摩預估點狀圖多數官員看明年再升 1 碼至 4.25%～4.5%，3～4 人轉向預測降息"],
      watch: "升息幅度已被定價，點狀圖對明年升息次數的分歧才是影響台指期與匯率的關鍵。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9923565",
      time: "2026-12-06 18:59"
    },
    {
      tag: "利率",
      title: "共同社：日銀已告知政府，下週擬升息 1 碼至 1.5%",
      points: ["日銀 12/17～18 決策會議，擬將政策利率由 1.25% 調升 1 碼至 1.5%", "部分市場人士預期明年 6 月前利率將升至 1.75% 或 2%", "日銀評估成本居高、食品通膨回升、日圓走弱與政府擴大支出將加重明年物價壓力"],
      watch: "美日同步升息，日圓套利交易回補風險升高，留意亞股資金流向與新台幣波動。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9923685",
      time: "2026-12-06 20:30"
    },
    {
      tag: "產業",
      title: "輝達加強審查台灣出口 AI 伺服器，2 家被點名組裝廠否認停貨",
      points: ["輝達 12/4 申請延遲提交 10-Q 季報，坦承內控有重大缺失，並將重查台灣出口的 AI 伺服器", "經濟日報周末精選另估，台廠約 303 億美元（約新台幣 9,696 億元）營收可能受影響", "外媒點名的 2 家組裝廠 12/6 均否認暫停出貨，稱營運正常"],
      watch: "目前仍屬加強審查而非正式停貨，後續看是否有書面規範，影響範圍決定 AI 供應鏈 12 月營收。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9923151",
      time: "2026-12-06 12:54"
    },
    {
      tag: "產業",
      title: "經濟部研議擴大高階晶片出口管制，已有數起轉運案進入司法程序",
      points: ["依台美對等貿易協定（ART）承諾與貿易法授權，研議擴大高階晶片等高科技貨品出口管制", "已與美方合作查緝 AI 伺服器經第三地違規轉運至中國，數起案件進入司法調查", "今年已辦 18 場出口管制宣導會，要求業者落實盡職調查"],
      watch: "美台管制同步收緊，AI 伺服器出貨流程與交期可能拉長，留意第三地出貨占比高的業者。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9923701",
      time: "2026-12-06 20:45"
    },
    {
      tag: "大盤",
      title: "費半上週五重挫 6.4% 失守萬點，法人估台股本週恐回測 4 萬點",
      points: ["費半 12/4 跌 639.81 點（6.4%）收 9,362.48 點；那斯達克跌 586.24 點（2.37%）", "OpenAI 截至 11 月底年化營收約 500 億美元未達目標，加上輝達延遲申報季報", "台股上週收 40,963.46 點，週線漲 1,655.38 點；法人估本週恐回測 4 萬點支撐"],
      watch: "週一開盤先看費半跌勢有沒有反映到電子權值；Fed 決議前法人建議控制槓桿。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9923041",
      time: "2026-12-06 11:54"
    },
    {
      tag: "國際",
      title: "華爾街日報：輝達風波讓美國會對中轉趨強硬，晶片管制恐加碼",
      points: ["兩黨議員擬透過年度國防支出法案推動晶片管制，並施壓商務部嚴控出口", "若本屆受挫，更嚴格的管制預料成為明年國會首要議程", "眾院外委會主席已主持 3 場輝達簡報中的 2 場，主張實施更嚴格出口管制"],
      watch: "美中科技管制從行政部門轉向國會主導，政策不確定性將延續到明年，壓抑 AI 族群評價。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9923567",
      time: "2026-12-06 19:00"
    },
    {
      tag: "產業",
      title: "紐時：台積亞利桑那廠僅占全球供應約 1 成，美企仍依賴台灣先進製程",
      points: ["亞利桑那廠最先進為 4 奈米，月產約 3 萬片，落後最先進製程約 2 個世代", "台灣 2、3 奈米等先進製程月產能約 25 萬～30 萬片", "美國廠約占全球供應量 1 成至 1 成 2；台灣法規要求海外製程至少落後 1 個世代"],
      watch: "美國產能短期難取代台灣，有助維持台灣半導體戰略地位，但也讓管制壓力集中在台灣出口。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9922550",
      time: "2026-12-06 02:22"
    },
    {
      tag: "金融",
      title: "國銀高資產客戶資產規模增至 3.41 兆元，存款比率降至近 5 年新低",
      points: ["10 月底高資產客戶 3 萬 4,244 人、月增 1,918 人；管理資產 3 兆 4,105 億元、月增 1,722 億元", "存款比率降至 38.3% 為 2022 年 1 月以來新低；基金 17.6%、債券 15%、保險 13.9%", "高雄專區高資產客戶 1 萬 1,262 人、專區管理資產 1 兆 2,146 億元"],
      watch: "台股 10 月跌 5.69% 但富豪資金續增、存款比下降，顯示高資產族群仍偏向留在市場。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9923462",
      time: "2026-12-06 16:54"
    },
    {
      tag: "期貨",
      title: "12/4 台指期夜盤收 40,698 點，漲 16 點",
      points: ["台指期夜盤收 40,698 點、漲 16 點；電子期跌 26.25 點、半導體 30 期跌 161 點", "那斯達克 100 期貨跌 71 點、費半期貨跌 194 點、道瓊期貨跌 181 點", "黃金期貨漲 89.1 點至 3,740 點，布蘭特原油期貨跌 45 點"],
      watch: "夜盤大盤持平但半導體偏弱，週一開盤留意電子權值與費半能否止穩。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9921424",
      time: "2026-12-05 05:06"
    },
    {
      tag: "原油",
      title: "避險情緒加年底交投清淡，國際油價跌 1.4%",
      points: ["西德州原油 1 月期貨跌 1.4%，收每桶 83.15 美元", "布蘭特原油 2 月期貨跌 1.4%，收每桶 91.63 美元"],
      watch: "油價回落有助緩和通膨壓力，是央行升息循環中少數的正面變數。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9921431",
      time: "2026-12-05 05:30"
    },
    {
      tag: "經濟",
      title: "密大 12 月消費者信心升至 55.7，連 2 月回升",
      points: ["12 月初值 55.7，高於 11 月的 51.5，但仍低於伊朗衝突前水準", "一年期通膨預期略降至 3.5%，長期通膨預期同步下滑"],
      watch: "通膨預期小降對 Fed 是好消息，但信心絕對水準仍低，消費動能有限。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9921410",
      time: "2026-12-05 03:45"
    },
    {
      tag: "外匯",
      title: "外資 11 月匯出 350 億美元創新高，外匯存底減 67.99 億美元",
      points: ["11 月外資匯出 350 億美元創歷史新高，主因賣超台股約 1 兆元", "11 月底外匯存底 5,896.38 億美元；美元指數當月漲 2.46%，新台幣貶 0.94%", "外資持有台股、債券及新台幣存款折合 1 兆 5,527 億美元，為 4 月以來新低"],
      watch: "央行已進場賣匯穩匯，外資動向仍是新台幣與台股的關鍵變數。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5613/9921177",
      time: "2026-12-05 03:05"
    },
    {
      tag: "大盤",
      title: "法人看台股年底區間 40,000～44,500 點，外資期貨淨空單仍逾 10 萬口",
      points: ["台股本週漲 1,655 點（4.2%），但留 1,691 點長上影線，週成交量 4.7 兆元", "投信連 9 買、累計買超 1,531 億元；八大公股行庫 4 日承接 252.2 億元", "外資台指期淨空單回補 3,102 口至 103,586 口"],
      watch: "利多為國安基金護盤與年底作帳，變數是外資空單與下週 Fed 會議。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9921204",
      time: "2026-12-05 02:54"
    },
    {
      tag: "匯率",
      title: "美元指數升至 105.16 創 2025 年 3 月來新高，日圓一度貶至 161.13",
      points: ["DXY 本週漲 1%，有望連 6 週收高", "市場已完全反映下週 Fed 升息 1 碼，明年 1 月升息機率達 90%", "美日財長通話未提具體阻貶措施，日圓一度貶 0.2% 至 161.13"],
      watch: "強勢美元對亞幣與外資資金流向是壓力，Fed 會前干預日圓機率不高。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9921201",
      time: "2026-12-05 02:55"
    },
    {
      tag: "焦點",
      title: "量子加密疑慮延燒，比特幣再跌 7.8% 跌破 5 萬美元",
      points: ["前一交易日重挫 12% 後，再跌 7.8% 至 49,500 美元", "較 2025 年 10 月逾 126,000 美元高點腰斬逾六成，約回到 5 年前水準"],
      watch: "加密資產賣壓連帶推升美元，風險資產情緒仍需觀察。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9921391",
      time: "2026-12-05 02:30"
    },
    {
      tag: "經濟",
      title: "OECD 上修今年全球成長至 3.2%、明年 3.3%，警示 AI 循環融資風險",
      points: ["全球今明兩年成長率預測由 2.9%、3.0% 上修至 3.2%、3.3%", "美國今明年上修 0.3 個百分點至 2.5%、2.4%；中國 4.6%、4.3%", "若 AI 熱潮退燒疊加能源與財政風險，明、後年全球成長恐少 0.7、0.6 個百分點"],
      watch: "經濟韌性優於預期，但 OECD 點名 AI 投資報酬是最大下檔風險。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9921176",
      time: "2026-12-05 01:26"
    },
    {
      tag: "利率",
      title: "印度央行升息 2 碼至 6%，為 2022 年 9 月來最大升幅",
      points: ["附買回利率由 5.50% 升至 6%，市場原預期升 1 碼；投票 5 比 1", "10 月 CPI 年增 6.09%，央行預估未來三季通膨高於或接近 6%"],
      watch: "新興市場也加入鷹派行列，全球升息循環尚未結束。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9921178",
      time: "2026-12-05 01:24"
    },
    {
      tag: "政策",
      title: "川普簽署基建改革法案，加速電網、電廠與天然氣管線審查",
      points: ["500 頁「BAAJA」法案縮短環評、簡化跨州輸電與管線許可", "要求資料中心業者負擔數十億美元電網成本", "Rhodium 估至 2040 年家庭電費每年最多降 78 美元"],
      watch: "AI 資料中心用電瓶頸有望鬆綁，利於美國電網與發電設備需求。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9921180",
      time: "2026-12-05 01:24"
    },
    {
      tag: "產業",
      title: "PC 品牌將部分產能自泰越移回中國，東南亞關稅優勢縮小",
      points: ["AI 需求推升零組件成本，記憶體 12 個月漲約 500%", "美國 7 月擴大 301 關稅後，越南、泰國輸美稅率升至 12.5%，陸製平均 20%，差距縮至約 10 個百分點", "回流訂單多由陸系代工承接，台系代工產能多被 AI 伺服器占滿"],
      watch: "「中國＋1」成本優勢減弱，PC 供應鏈布局可能再調整。",
      source: "經濟日報（遠見雜誌授權）",
      url: "https://money.udn.com/money/story/5612/9921348",
      time: "2026-12-05 00:18"
    },
    {
      tag: "經濟",
      title: "美國 11 月非農就業意外減 6,000 人，失業率降至 4%",
      points: ["11 月非農減少 6,000 人，預估為增加約 9 萬人；10 月增幅下修至 14.4 萬人", "9～11 月就業移動平均每月增 4.7 萬人，遠低於 8～10 月的 11.1 萬人", "失業率 4%（預估 4.1%）；平均時薪月增 0.2%、年增 3.0%，勞參率降至 61.8%"],
      watch: "市場仍預期 Fed 下週升息，但就業轉弱可能降低後續再升息的空間，留意美債殖利率與美元反應。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9921099",
      time: "2026-12-04 22:01"
    },
    {
      tag: "期貨",
      title: "那斯達克電子盤跌逾 400 點，台指期夜盤 21 時約 40,800 點、漲 118 點",
      points: ["夜盤開 40,734 點，一度跌至 40,408 點、最高 40,894 點", "外電傳 OpenAI 11 月底年化營收約 500 億美元，較季度目標低近 20%，那斯達克電子盤跌逾 400 點", "台股日盤帶量長黑、跌破 5 日線，專家提醒 20 日均線為短線關鍵"],
      watch: "夜盤數據為非農公布前（約 21:00）的盤中狀況，非農後波動可能放大。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9921067",
      time: "2026-12-04 21:04"
    },
    {
      tag: "航運",
      title: "美國施壓船旗國反對 IMO 航運碳稅，談判恐延至明年",
      points: ["IMO 兩週談判 12/4 落幕，任何協議最快明年才能達成", "美方警告主要船旗國（賴比瑞亞、巴拿馬、馬紹爾群島）若支持將付出數十億美元代價", "提案目標 2050 年前後航運淨零；海運業約占全球排放 3%"],
      watch: "全球航運碳定價延後，短期減輕船公司成本壓力，但區域性碳費（如歐盟）仍持續擴大。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9921066",
      time: "2026-12-04 21:01"
    },
    {
      tag: "歐股",
      title: "倫敦 FTSE 100 盤中首度站上 11,000 點創新高",
      points: ["盤中突破 7 月底創下的 10,989.45 點紀錄", "FTSE 100 科技股比重低，較少受科技股波動拖累"],
      watch: "AI 疑慮升溫下，資金轉向低科技權重市場的輪動是否延續值得觀察。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9920996",
      time: "2026-12-04 20:13"
    },
    {
      tag: "航太",
      title: "IATA：航空供應鏈瓶頸至少延續至 2031 年，交機仍受限",
      points: ["波音 737 MAX 月產僅穩定在 47 架，787 月產約 8 架，主因引擎交付不足", "波音、空巴前三季交機量皆年增約 8%；空巴維持全年 870 架目標", "空巴預估全球民航服務市場將由 2026 年 2,090 億美元增至 2045 年 4,220 億美元"],
      watch: "訂單積壓與維修（MRO）需求同步升溫，航太零組件產業景氣能見度長。",
      source: "經濟日報（先探投資週刊轉載）",
      url: "https://money.udn.com/money/story/5607/9916090",
      time: "2026-12-04 20:07"
    },
    {
      tag: "礦產",
      title: "印尼稱新發現逾 2,000 億美元稀土儲量，目標 2027 年完成分離技術",
      points: ["過去 1 個月新發現稀土儲量估值逾 2,000 億美元（約新台幣 6.6 兆元）", "優先發展釹、鐠、鋱、鏑分離技術，成功分離後產品價格可提高至 10 倍", "計劃 2028 年在國內生產釹鐵硼永久磁鐵"],
      watch: "稀土供應來源多元化是長線議題，但從儲量到量產仍有技術與時程不確定性。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9920979",
      time: "2026-12-04 19:54"
    },
    {
      tag: "鋼鐵",
      title: "中鋼明年 1 月及首季盤價多數平盤，汽車鋼每噸漲 500 元",
      points: ["月盤熱軋鋼捲（軋延料）每噸漲 300 元，其餘平盤；季盤汽車用鋼漲 500 元、部分鍍鋅鋼捲漲 300 元", "鐵礦砂每噸 90～95 美元、冶金煤 250～260 美元盤整", "美國熱軋行情突破每噸 1,500 美元創近 4 年半新高；歐洲熱軋 860～870 美元"],
      watch: "國內鋼價以穩為主，國際鋼價偏強，留意下游年初補庫存力道。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9920836",
      time: "2026-12-04 18:00"
    },
    {
      tag: "大盤",
      title: "台股本週漲 1,655 點、週線連 2 紅，上市總市值回升至 134.26 兆元",
      points: ["週五收 40,963.46 點跌 1,079.63 點，全週仍漲 4.21%", "上市總市值 134 兆 2,617 億元，單週增約 5.46 兆元", "本週成交 4 兆 3,242 億元，半導體類占 34.88%、電子零組件占 28.81%"],
      watch: "資金高度集中電子，週五長黑後能否守住 41,000 點附近是下週觀察重點。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9920761",
      time: "2026-12-04 17:24"
    },
    {
      tag: "經濟",
      title: "摩根大通：美國 AI 投資年規模最高 1.2 兆美元，台韓列主要受惠國",
      points: ["預期美國每年 AI 投資未來幾年最高達 1.2 兆美元，之後在約 8,000 億美元趨穩", "上調韓國 2026 年起長期經濟成長預測 0.3 個百分點", "同時示警：產能擴張恐加劇價格競爭，台韓半導體高利潤率 10～15 年內難以維持"],
      watch: "外資對 AI 長期資本支出仍偏正向，但對產業利潤率的保留看法值得留意。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9920686",
      time: "2026-12-04 16:54"
    },
    {
      tag: "航運",
      title: "SCFI 連 2 漲至 3,606 點，歐洲線週漲 7.7%",
      points: ["SCFI 上漲 36.9 點至 3,606.44 點，週漲 1.03%", "遠東—歐洲每 TEU 2,623 美元、週漲 7.72%；地中海線 4,394 美元、漲 3.12%", "美西每 FEU 6,091 美元、跌 4.18%；美東 8,096 美元、跌 2%"],
      watch: "歐洲線進入長約談判尾聲帶動報價，美線則持續回落，運價呈現歐強美弱。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9920681",
      time: "2026-12-04 16:52"
    },
    {
      tag: "國際",
      title: "OpenAI 營收傳未達標，韓股收跌 5%、日經跌 2.7%",
      points: ["華爾街日報報導 OpenAI 第 4 季營收不如內部預期，KOSPI 由盤初漲約 3% 轉為收跌 5%", "日經 225 跌 1,665.17 點（-2.70%）收 59,944.73 點，終止連 6 漲；TOPIX 跌 1.73%", "東京、台北股市跌逾 2%，香港、上海等亞股同步收低；比特幣昨日跌 12% 後續弱"],
      watch: "AI 投資回報疑慮再起，亞股科技權值重的市場跌幅最深，短線情緒偏保守。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9920663",
      time: "2026-12-04 16:45"
    },
    {
      tag: "匯率",
      title: "新台幣收 32.981 元，貶 3.5 分",
      points: ["收盤 32.981 元、貶 3.5 分（-0.11%），成交金額 23.88 億美元", "開盤 32.92 元，盤中最高 32.914 元、最低 33.074 元"],
      watch: "外資賣超台股下新台幣小貶，盤中再度測試 33 元，該關卡仍是短線觀察點。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/12509/9920596",
      time: "2026-12-04 16:22"
    },
    {
      tag: "利率",
      title: "下週焦點：Fed 利率決議、美國 11 月 CPI",
      points: ["依標題整理：下週將公布聯準會利率決議", "依標題整理：美國 11 月 CPI 同週發布"],
      watch: "經濟日報引述投顧看法指市場預期 Fed 下週升息 1 碼，決議與 CPI 將左右全球資金與匯率方向。",
      source: "富聯網",
      url: "https://news.google.com/rss/articles/CBMiiAFBVV95cUxNQ1hObXh1LTVYQ3dKSFY1clR2TlV6OFYzcm94M3ZzcWFTWmpDXzRlUlQzajQ1aHFSM2dWc3IyNXBMWWpKMko5M05aSXkxYk93dnlwbWV0Y2lVcDRUVTdfemhocW1FQUljdGdvdGdEQXYwWVB0eng0NzhjNGJWc2h0YW5pa1VDU21a?oc=5",
      time: "2026-12-04 16:19"
    },
    {
      tag: "產業",
      title: "TrendForce 下修 2027 年 AI 伺服器出貨年增至近 30%",
      points: ["2027 年 AI server 出貨年增率由 36% 下修至近 30%；GPU 加速器出貨年增約 30%", "九大 CSP 2027 年資本支出估約 1.46 兆美元，年增率收斂至約 55%", "2028 年 AI server 出貨年增恐降至約 10%；美國 BIS 新管制令衝擊東南亞 Neocloud 需求"],
      watch: "出口管制與 CSP 資本支出放緩是 AI 供應鏈 2027～2028 年的主要變數，成長仍在但斜率趨緩。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9920545",
      time: "2026-12-04 16:01"
    },
    {
      tag: "外資",
      title: "外資賣超 412.18 億，三大法人合計賣超 411.47 億",
      points: ["外資及陸資賣超 412.18 億元，前一交易日為買超", "投信買超 49.92 億元，自營商賣超 49.21 億元", "大盤成交值 8,507.67 億元"],
      watch: "外資單日由買轉賣逾 400 億，投信持續承接，年底前外資動向仍主導指數方向。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9920448",
      time: "2026-12-04 15:21"
    },
    {
      tag: "大盤",
      title: "台股開高走低收跌 1,079 點至 40,963 點，週線仍連 2 紅",
      points: ["加權指數收 40,963.46 點、跌 1,079.63 點；盤中高低差 1,528.73 點，成交 8,507.67 億元", "上市 284 家上漲、813 家下跌；8 大類股全黑，電子組件跌 3.96%、半導體跌 2.47%", "週線漲 1,655.38 點；資訊服務類股逆勢漲 4.59%"],
      watch: "費半大漲 3.9% 卻未能撐住台股，下週 Fed 利率決議前買盤轉觀望，41,000 點得而復失。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9920447",
      time: "2026-12-04 15:21"
    },
    {
      tag: "能源",
      title: "再生能源占全球發電量近 34%，首度超過燃煤",
      points: ["Ember：去年再生能源占全球發電近 34%，高於燃煤 33%；新增發電容量近 86% 來自再生能源", "COP31 約 80 國支持自願協議，目標 2035 年電力占全球能源消費由約 21% 提高至 35%", "IEA：全球等待併網的再生能源與儲能計畫合計達 3,000GW"],
      watch: "發電成本下降與能源安全帶動投資，但電網與儲能不足仍是擴張瓶頸。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9920347",
      time: "2026-12-04 14:46"
    },
    {
      tag: "利率",
      title: "美國房貸利率衝破 7.4%，申請量單週減 3.6%",
      points: ["依標題整理：美國房貸利率升破 7.4%", "依標題整理：房貸申請量單週下滑 3.6%"],
      watch: "高利率持續壓抑美國房市需求，為 Fed 決策的觀察指標之一。",
      source: "商傳媒",
      url: "https://news.google.com/rss/articles/CBMi2wJBVV95cUxQaVFSZzRNTjlYYkNiYlROZFpYV0xmZkV5UHVqX3NwZWxkZTVNTWRuMDVhOU5xaTdoS3B0dEFzMHVKUjluRlRmNG05WDJTZHZYbE1fd3hLWkZDU2JsbVlLeUFOS21oalFXSTdKTVBRMXlBVHR2OE4yZWxaTkh3Q0J5emFxSDdiSk01aEtiRDBnSEtHVjg5bU1uY25ER2ZZaXR3amMwUFo5WHROQmx5VWVOeTdMTXVvcWJsekVIbjFVV0pkYzZsVXA4WkpQaTE4d2ZNU0VnSFJCbjZzZm4za1I3WG9DakZZZWhrS2dOWGMycWxQQ0ZYdmQ0YmhKa3hkM2VDSXYtVWhsX0J3ekxNR1JCa09nek5xWTlTb2N3X0l5X0dfbXg2NjBzQk9JTDZoaHdxblhXMTJ5elBiVmszWHctRVBabm5NRzd5RkZQMG5pRWotTE9scFRsUnFhTQ?oc=5",
      time: "2026-12-04 14:23"
    },
    {
      tag: "期貨",
      title: "12 月電子期跌 90 點、金融期跌 70 點，雙雙逆價差",
      points: ["12 月電子期收 2,545 點、跌 90 點，逆價差 13.8 點；成交 108 口", "12 月金融期收 3,160.2 點、跌 70 點，逆價差 13.26 點；成交 170 口", "電子現貨跌 72.49 點、金融現貨跌 55.99 點"],
      watch: "類股期貨跌幅大於現貨，反映盤後避險需求偏高。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9920270",
      time: "2026-12-04 14:13"
    },
    {
      tag: "期貨",
      title: "12 月台指期收 40,690 點跌 1,332 點，逆價差擴至 273 點",
      points: ["12 月台指期收 40,690 點、跌 1,332 點，成交 7 萬 4,928 口", "與現貨 40,963.46 點相比逆價差 273.46 點", "明年 1 月台指期收 40,804 點、跌 1,327 點"],
      watch: "期貨跌幅大於現貨、逆價差明顯擴大，夜盤能否守住 40,000 點是關鍵。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9920268",
      time: "2026-12-04 14:12"
    },
    {
      tag: "美債",
      title: "靜待非農就業報告，美 10 年債殖利率守穩 5%",
      points: ["依標題整理：美國 10 年期公債殖利率維持在 5% 附近", "依標題整理：市場等待美國非農就業報告"],
      watch: "10 年債殖利率在 5% 高檔，非農數據將影響下週 Fed 決議預期。",
      source: "MoneyDJ",
      url: "https://news.google.com/rss/articles/CBMikgFBVV95cUxOREREMEFfdzFtVlFNTFc3RUFnOEJVVlBDWFlGdXRNV3luS2JHZHNjX3FEdU82NG9Vczc0OHBWcm1ib3ZxajNOejhpYklOSHhpTW02a1JJbi03VlV1Q2Z3TlFBdGxVSlB2ZVMwMkdVaUJJcHN0aHo2Mmt2MDgtR1JhNmJ3M1gzZFBKNVpFbXJTTWU1QQ?oc=5",
      time: "2026-12-04 06:59"
    },
    {
      tag: "利率",
      title: "川普稱 Fed 主席沃什利率決策前致電，再喊應降息",
      points: ["依標題整理：川普表示聯準會主席沃什在利率決策前曾致電給他", "依標題整理：川普公開喊話美國應調降利率", "市場目前普遍預期下週 FOMC 升息，總統施壓方向與市場預期相反"],
      watch: "白宮與 Fed 立場分歧可能放大下週 FOMC 前的利率與美元波動，留意 Fed 獨立性疑慮。",
      source: "Investing.com（Google 新聞）",
      url: "https://news.google.com/rss/articles/CBMiakFVX3lxTFB3OTJHcUZjS19Sa0MxRlRYWGQwZWRwVGVaYVl0UmxnNE9qM1pNR19qcC1zemZicmpwZTR2MjR4UjAyVU1YRzVEVTN3Y3hVb1FHeWdFR2xscm9CNDVVaEJCd0RDQzA5Rl9MeUE?oc=5",
      time: "2026-12-04 05:45"
    },
    {
      tag: "期貨",
      title: "12/3 台指期夜盤收 42,261 點，漲 239 點",
      points: ["夜盤盤中一度跌至 41,033 點、晚間 10 點報 41,440 點跌 582 點，尾盤翻紅", "小台 42,256 點、微台 42,258 點；電子期 2,637.3 點、半導體 30 期 14,110 點", "美股期：那斯達克 100 期 27,625 點漲 100 點、費半期 10,006 點漲 189 點；黃金 US 期漲 77.5 點"],
      watch: "夜盤高低差逾千點，非農與下週 FOMC 前波動仍大，42,000 點攻防是日盤焦點。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9919282",
      time: "2026-12-04 05:21"
    },
    {
      tag: "原油",
      title: "美國庫存增加、產量創高，布蘭特跌 2.5% 收 92.94 美元",
      points: ["布蘭特原油期貨跌 2.39 美元、收每桶 92.94 美元", "西德州原油期貨跌 2.63 美元（-3%）、收每桶 84.36 美元", "美國原油庫存增加、國內產量創新高，壓過波斯灣油輪遇襲的供給疑慮"],
      watch: "供給面轉寬鬆壓抑油價，有助緩解通膨預期；地緣風險仍是反向變數。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9919283",
      time: "2026-12-04 05:21"
    },
    {
      tag: "管制",
      title: "黃仁勳參院作證：相信搭載輝達晶片的電腦遭走私至中國",
      points: ["參院銀行委員會兩黨議員就 AI 晶片走私與國安疑慮質詢", "黃仁勳稱輝達未將受管制晶片賣給認定會轉運中國的客戶，承諾持續調查 Megaspeed 案並配合政府", "書面證詞提及強化安全長職權與出口管制合規機制；商務部長盧特尼克 12/17 赴同委員會"],
      watch: "國會對 AI 晶片出口管制的監督持續升溫，後續立法或管制收緊是半導體供應鏈的政策風險。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9919271",
      time: "2026-12-04 04:45"
    },
    {
      tag: "資安",
      title: "八大科技公司籲升級後量子加密，比特幣一度跌 14.1% 至 50,790 美元",
      points: ["OpenAI、Anthropic、Google、亞馬遜、微軟、蘋果等 8 家發聯合聲明，敦促加速採用後量子密碼學", "比特幣 12/3 一度跌 14.1% 至 50,790.79 美元，為 2024 年 2 月來最低；乙太幣跌逾 9%", "黃金現貨盤中漲 3.2% 至每英兩 3,778.09 美元；美股資安類股普遍漲 8～9%"],
      watch: "AI 破解加密的疑慮從加密貨幣擴散到風險偏好，資金流向避險資產與資安題材。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9919075",
      time: "2026-12-04 03:50"
    },
    {
      tag: "匯率",
      title: "美日財長視訊會談日圓前景，市場預期聯合干預",
      points: ["貝森特與片山皋月討論日圓前景與外匯市場，日方重申過度波動必要時將行動", "日圓 3 日盤中升 0.3% 至 160.40，隨後在 160.6 附近；7 月低點 163.99", "CFTC：截至 11/24 當週避險基金日圓淨空單減逾一半，為 9/22 來最低"],
      watch: "美日利差仍大，干預效果恐有限；日銀 12 月會議是否升息是下一個觀察點。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9919244",
      time: "2026-12-04 03:00"
    },
    {
      tag: "經濟",
      title: "WEF：2032 年全球淨增 8,900 萬個工作，AI 是最大變數",
      points: ["2032 年前全球新增 2.17 億、消失 1.28 億個工作；AI 創造約 1,900 萬、取代約 1,800 萬", "農業、營建、照護合計可增 3,000 萬個；收銀員減約 1,100 萬個", "AI／機器學習職缺可望增 38%，網頁開發與軟體測試分別減 22%、16%"],
      watch: "AI 對勞動市場是結構重分配而非總量萎縮，再訓練缺口擴大值得政策面關注。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9919080",
      time: "2026-12-04 02:26"
    },
    {
      tag: "能源",
      title: "歐盟發布首個核融合策略，目標 2034 年前備妥商業化條件",
      points: ["將新建磁約束核融合示範電廠與雷射核融合技術支援廠兩座設施", "2027 年前投入 1.5 億歐元成立官民夥伴專案；EIC 另提供 4,000 萬歐元支持新創", "全球逾 40 國推動核融合研究、80 多家新創投入，相關設施約 160 座"],
      watch: "核融合從研究轉向商業化路線，歐洲能源政策長線加碼，短期金額規模仍小。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9919076",
      time: "2026-12-04 02:26"
    },
    {
      tag: "政策",
      title: "龍潭科學園區三期擴建獲政院核定，目標 2028 年底取得用地",
      points: ["竹科管理局：延宕三年的龍科三期擴建獲行政院核定", "水電規畫、環評、土地開發許可、用地取得採「平行作業」同步啟動", "供應鏈稱規劃 3 座 1.4 奈米及以下先進製程晶圓廠，投資規模估逾 1 兆元（業界估計）"],
      watch: "先進製程用地瓶頸鬆動，有利國內半導體資本支出延續，水電供應仍是關鍵。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9919071",
      time: "2026-12-04 01:50"
    },
    {
      tag: "晶片",
      title: "AI 代理帶動 CPU 需求，部分晶片傳漲價、2027 年伺服器 CPU 出貨估增逾四成",
      points: ["依標題整理：AI 代理人應用催生 CPU 新需求", "依標題整理：Intel、高通部分晶片傳出漲價", "依標題整理：2027 年伺服器 CPU 出貨量估年增逾 40%"],
      watch: "AI 需求由 GPU 外溢到通用運算，伺服器 CPU 報價與出貨是明年景氣觀察指標。",
      source: "Google 新聞",
      url: "https://news.google.com/rss/articles/CBMiqwRBVV95cUxOWXpKOHUtSWxQQTA0cEdFMEI0NHRtOHZRaVJjZDZLalVUMFBmWC1LcTIzdEFreXFJc3U3S0ptWHlHQ2dCSW9IbGNpdnVpakdLZUZVOXQ1TkxSRTZzc04wanNxVEVyT1ZLTWl3RXhGVzh0bmxQajFlNldiN0d3clJHU0hORmozVmFwQ2dKRERBUjUtdkRTdUdOZC1TdXJTTy05MmJOZFd4ZE83RXJXc2poYnRET3dZNmdCbEFGbVlBMXAxSmhLa09fbWlnVlJCZ2Q3VnVvUmpueXdQVGJhRi1Rd3VnTGRmdnBpSS11RnRTaEpHdlAwc0VCeFBRYkZSLTRHNmttaVFuMTlfWFRtak5Fd082b2k4cmlsT0xJUThEaXh3b0tRLVg4ZmtvQVpDVUZseGk1aWRHaE5UdVQtS2djcHg3YTZ3QWpUbXc0RFlwVXNNemxETFlnR19IREpMZjJFNnBfSldOb2l0VExBV2xGOVNRZ254TWh5dUQ0V1FUWTZ0bXdlRDN1aHlWMW5XcTBGV0J5bDVjQkRGSGFnOVVKcW9BRzY4Wjh5MmlIcVhQT2hSMjZzWnNVRUdHNVhzOXFXa2o0S0xwSU1abGFpS1JXZmdFWlhTY0ZWR0hCSW1qUV9xY0lESmxhcGtHd2JzZE5BZkNqSXZnWW5SSmVucUs0WUcyOWVSWVcxc1JGRHBkdDFTZDFhZk9VSGhmekw5bHhuUVVfcTg0bEVoZ0U?oc=5",
      time: "2026-12-04 00:05"
    },
    {
      tag: "產業",
      title: "陸雲端業者傳向輝達訂逾千萬顆 RTX Pro 5500，供需缺口大",
      points: ["The Information：字節、阿里、騰訊等陸 CSP 訂購逾 1,000 萬顆，總額逾千億美元", "輝達員工稱未來 1～2 年計畫生產約 600 萬顆；單價約 1.1 萬美元，約 660 億美元規模", "該晶片符合美國現行出口管制，最快年底前開始交付"],
      watch: "合規晶片成陸 AI 算力替代方案，出貨進度與美方管制是否再收緊為後續變數。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9918808",
      time: "2026-12-03 23:58"
    },
    {
      tag: "管制",
      title: "美商務部長盧特尼克 12/17 赴參院，就輝達問題接受詢問",
      points: ["參議院銀行委員會聲明：盧特尼克將於 12/17 出席，就輝達相關問題接受參議員詢問", "黃仁勳美東時間 12/3 已出席同一委員會聽證，輝達晶片轉運中國案為市場關注焦點"],
      watch: "AI 晶片出口管制的國會監督升溫，聽證內容可能牽動半導體與伺服器供應鏈評價。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9917176",
      time: "2026-12-03 20:08"
    },
    {
      tag: "國際",
      title: "比特幣一度跌 11.6% 至 52,286.5 美元創逾兩年低，金價漲 2.4%",
      points: ["比特幣盤中低點 52,286.5 美元，為 2024 年 8 月來最低；乙太幣跌逾 9%，4 小時內逾 10 億美元多頭部位遭清算", "國際金價漲 2.4% 至每英兩 3,747.57 美元", "導火線：美國國安局敦促加速轉向後量子加密，多家科技公司發布聯合聲明，市場擔憂 AI 破解加密技術"],
      watch: "風險偏好降溫、資金轉向貴金屬避險；下週 FOMC 若不如市場預期鷹派，美元可能轉弱。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9918722",
      time: "2026-12-03 19:52"
    },
    {
      tag: "展望",
      title: "統一投顧：2027 年台股區間 37,000～54,000 點，走勢先蹲後跳",
      points: ["預估明年台股企業獲利成長 25～29%；若獲利下修 10%、本益比 15～22 倍，區間為 33,000～48,000 點，高點估落在 Q4", "美股：標普 500 區間 7,000～9,000 點，走勢先抑後揚", "美國四大雲端業者 2027 年資本支出估成長四至五成"],
      watch: "上半年資金緊縮與 AI 平台庫存調整是主要風險，留意企業獲利下修幅度。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9918588",
      time: "2026-12-03 18:16"
    },
    {
      tag: "大盤",
      title: "台股收 42,043 點漲 791 點，外資買超 363 億元",
      points: ["盤中高點 42,212.98 點，高低差 1,178.77 點；成交值 7,592.34 億元", "三大法人買超 526.47 億元：外資 363.21 億、投信 90.96 億、自營商 72.3 億", "外資買超前十名有 7 檔為 ETF；賣超前十名中金融股占 5 檔"],
      watch: "量縮反彈收復 42,000 點，外資資金偏向 ETF、調節金融股，續航要看量能能否回升。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9918553",
      time: "2026-12-03 18:01"
    },
    {
      tag: "匯率",
      title: "台股勁揚、外資買超，新台幣升收 32.946 元",
      points: ["依標題整理：新台幣收 32.946 元，較前一日 32.991 元升 4.5 分", "依標題整理：台股大漲、外資轉為買超帶動"],
      watch: "外資回補帶動新台幣回升，留意下週 Fed 利率決議前的美元走勢。",
      source: "CMoney（Google News）",
      url: "https://news.google.com/rss/articles/CBMiekFVX3lxTE9zY2hnTVJRVmxxRDdycVVNRXJRVzEyTjh2QzYxS25jelhaa2ctclYzMF9vNHVFYUx1MzNmMlpNV2VINWx3dEg5eGxUQ25oUFItNS1vWlBSR2ZOeDBvX3B0c1ZSNHpvZXI0MGhVUUIzeklvYjRvaUxCa0p3?oc=5",
      time: "2026-12-03 17:43"
    },
    {
      tag: "期貨",
      title: "期交所首批主動式 ETF 期貨 12/14 上市",
      points: ["標的為 00981A、00991A，每口 1 萬受益權單位（相當於 10 張 ETF）", "每口原始保證金分別 4.1 萬元、2.6 萬元", "11 月以來 00981A 日均量逾 53 萬張、00991A 逾 19 萬張"],
      watch: "主動式 ETF 多了避險與多空工具，保證金交易須留意槓桿放大損益。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9918327",
      time: "2026-12-03 16:16"
    },
    {
      tag: "期貨",
      title: "12 月台指期收 41,999 點漲 882 點，逆價差 44 點",
      points: ["12 月台指期成交 5 萬 7,912 口；明年 1 月期收 42,114 點、漲 877 點", "電子期收 2,635 點、漲 56.4 點；金融期收 3,231 點、跌 20.2 點", "現貨收 42,043.09 點，12 月期逆價差 44.09 點"],
      watch: "電子強、金融弱的分化延續，逆價差能否收斂可觀察多方信心。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9917985",
      time: "2026-12-03 14:12"
    },
    {
      tag: "管制",
      title: "荷蘭總理批美 MATCH 法案「極其不明智」，將於 G20 與川普討論",
      points: ["MATCH 法案擬限制艾司摩爾對中出售晶片設備，可能本月併入美國國防開支法案", "荷蘭稱若法案通過將設法阻止實施，並爭取歐盟形成一致立場", "G20 峰會 12/14～15 於邁阿密舉行，屆時將與川普討論"],
      watch: "美歐對半導體設備出口管制的分歧擴大，設備供應鏈與對中銷售前景仍有變數。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9917460",
      time: "2026-12-03 11:26"
    },
    {
      tag: "大盤",
      title: "台股盤中翻紅漲逾 600 點，10:43 報 41,803.94 點",
      points: ["早盤低點 41,034.21 點，高點 41,928.33 點、漲 676.32 點，盤中震盪 894.12 點", "10:43 漲 551.93 點，成交值 4,603 億元", "電子類指數漲逾 1.8%；玻璃類漲逾 6%、塑膠類漲逾 5%；金融類跌逾 2%"],
      watch: "盤中數字，資金由權值股轉向傳產與電子零組件，收盤前能否守住 41,500 點以上仍待觀察。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9917390",
      time: "2026-12-03 11:08"
    },
    {
      tag: "經濟",
      title: "美國 11 月 ADP 民間就業增 7.6 萬人，略高於預期",
      points: ["10 月下修為增 6.7 萬人；11 月比市場共識多 1,000 人", "教育與醫療服務增 4 萬人領先，休閒餐旅增 1.8 萬、金融增 1.3 萬、營建增 1.2 萬", "製造業與專業商業服務各減 5,000 人"],
      watch: "就業「低裁員、低招聘」格局未變，週五官方非農與下週 Fed 決策才是利率走向關鍵。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9917340",
      time: "2026-12-03 10:54"
    },
    {
      tag: "外資",
      title: "外資今年賣超台股逾 3 兆元，近 9 成集中台積電與 0050",
      points: ["外資今年來累計賣超台股逾 3 兆元（依標題整理）", "賣超金額近 9 成集中在台積電與 0050（依標題整理）"],
      watch: "外資賣壓集中在最大權值部位，外資動向仍是指數與台指期籌碼的主要變數。",
      source: "經濟日報",
      url: "https://news.google.com/rss/articles/CBMizANBVV95cUxNazQwNzkzdkJIb1V1M1ZiclFPWEpkbVBpeEJnVENZZmxUTF8tRjFLb2lFSzBwWTNjYTdVb01udG92T0xEZU9pTlFURG5MbkN5V3M1T2dITUwzMDQxdGRwUnRPa3ZaXzFiYU9icEhWQjVvNGg1a1p4bGgyajhIOThSNzZaZlNPc0wzckh0VGhWT2FSRGdodXBLZTd6cGlzLXcxZVhrTkdHU3ZSejB4UTBDT1RDLXI1eHBwMERQZkVPYlB5SDkwWlhIcDFwRXVFQ25YZ0dFZGdIYU1hSUdyd2psa2l6UXV5U3hkT3JZM09XRE0tZzYwU0piR2ZjanNIeGFsQy05QURSWXZ5VFA5Q2JZenFNVTloV3pobTBtbUZBc25MVlFzbVgtTTRzVUJHLV9YZDhIVjZ1ajRGZGtTblZZdWFXNVNjYmFGbVVPcU80Vzk0VEtGbXJrVnFsZ3lXT2N4OXZrMTYxeU5BeXBwSWpZVkNoMzNHNnpQZDMwdVhsMlFfaUVCcmtHN3NjTUQxUnByOFdnRk16Z3RKUWtoTUZDM3hHRVJ3MkpqODBLeG5qRTByM2p3SXh2TkQ5YmU0NF9nYlRGUlA4LW5SS0V3?oc=5",
      time: "2026-12-03 10:53"
    },
    {
      tag: "產業",
      title: "應材：2027 年全球晶圓廠設備市場估成長逾三成",
      points: ["先進邏輯／晶圓代工、DRAM、先進封裝合計貢獻約八成新增設備需求", "先進邏輯製程中，資料中心晶片投片量已與手機晶片相當，預期很快達手機的 2 倍", "應材估今年先進封裝業務營收增約九成，面板級封裝為明年成長來源"],
      watch: "設備龍頭看法顯示 AI 資本支出尚未降溫，半導體設備與先進封裝景氣可望延續。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9917301",
      time: "2026-12-03 10:43"
    },
    {
      tag: "產業",
      title: "集邦：第 4 季部分消費性 MLCC 漲 25～30%，AI 伺服器用漲 10～20%",
      points: ["三星電機傳回絕科技大廠降價要求，並與多數客戶談妥明年第 1 季大幅調價", "集邦估第 4 季部分消費性 MLCC 漲 25～30%、AI 伺服器用產品漲 10～20%", "若 AI 拉貨力道延續，MLCC 報價仍有上修空間"],
      watch: "被動元件進入賣方市場，漲價能否延續到明年第 1 季合約是產業景氣觀察點。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9917295",
      time: "2026-12-03 10:42"
    },
    {
      tag: "匯率",
      title: "日圓盤中貶至 161.48 創 7 月下旬來新低，日美財長線上會商",
      points: ["日圓盤中一度貶 0.4% 至 1 美元兌 161.48 日圓，跌破 160 後再破 161", "日本財務大臣片山皋月擬與美財長貝森特線上討論日圓疲軟", "交易員押注日本可能等下週 Fed 決策後才干預匯市"],
      watch: "日圓逼近干預區間，若日本出手可能牽動美元與亞幣匯率波動。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9917219",
      time: "2026-12-03 10:12"
    },
    {
      tag: "展望",
      title: "高盛資管 2027 展望：標普 500 約 70% 市值與 AI 相關",
      points: ["標普 500 約 70% 市值歸類為構建或運用 AI 的企業，6 家 AI 服務商占指數約 17%", "美國實質殖利率接近 2008 年以來高點，AI 基礎建設日益依賴舉債", "預估除韓、台外的新興市場企業獲利未來兩年年均成長約 11%"],
      watch: "資金成本高企下，市場重心從擴大 AI 曝險轉向辨識重疊風險與定價能力。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9917154",
      time: "2026-12-03 09:58"
    },
    {
      tag: "美股",
      title: "12/2 美股漲跌互見，費半跌 2.59% 收 9,626.80 點",
      points: ["道瓊漲 321.99 點（0.63%）收 51,257.32 點", "標普 500 跌 0.04% 收 7,401.26 點；那斯達克跌 0.45% 收 24,689.01 點", "費半跌 256.39 點、2.59%"],
      watch: "AI 族群賣壓延續、資金轉向醫療等防禦類股，今日台股電子權值開盤壓力須留意。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/123398/9916891",
      time: "2026-12-03 05:36"
    },
    {
      tag: "期貨",
      title: "12/2 台指期夜盤收 41,394 點，漲 277 點",
      points: ["小台指收 41,400 點漲 283 點；微台指收 41,401 點漲 284 點", "半導體 30 期收 13,819 點漲 94 點；電子期收 2,581.55 點漲 2.95 點", "美費半期貨收 9,600 點跌 45 點；道瓊期貨漲 384 點"],
      watch: "夜盤收紅但費半期貨仍偏弱，日盤能否站穩 41,000 點以上是觀察重點。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9916884",
      time: "2026-12-03 05:23"
    },
    {
      tag: "商品",
      title: "中東風險未歇，西德州原油收 86.99 美元、布蘭特收 95.33 美元",
      points: ["西德州原油 2027 年 1 月合約漲 0.7%，收每桶 86.99 美元", "布蘭特原油 2027 年 2 月合約漲 0.6%，收每桶 95.33 美元", "美國石油供應報告好壞參雜，中東地緣政治風險持續"],
      watch: "油價維持高檔推升通膨壓力，是 Fed 下週升息決策與美債殖利率的變數之一。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9916881",
      time: "2026-12-03 05:12"
    },
    {
      tag: "國際",
      title: "川普籲國會通過 1.5 兆美元國防預算",
      points: ["川普要求國會通過 1.5 兆美元國防預算，稱「不得刪減」", "川普宣稱中國軍事支出含補貼逾 4 兆美元、創新高（川普說法，未經查證）"],
      watch: "國防預算若通過將擴大美國財政支出，留意對美債供給與殖利率的影響。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9916880",
      time: "2026-12-03 05:07"
    },
    {
      tag: "大盤",
      title: "法人：台股季線 44,880 點反壓，41,000 點守穩為短線關鍵",
      points: ["12/2 盤中高低點震盪 1,771 點（42,655～40,884 點）", "外資台指期空單 10.8 萬口，仍為歷史第三高；季線、半年線死亡交叉", "投信連七買、累計 1,364.6 億元；八大公股行庫買超 70.7 億元"],
      watch: "法人點名五大變數：AI 龍頭止穩、美國晶片管制、外資現貨賣壓、期貨空單降溫、下週 Fed 決議。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9916666",
      time: "2026-12-03 04:15"
    },
    {
      tag: "產業",
      title: "陸雲端業者擬將部分輝達晶片預算轉向國產方案",
      points: ["路透：大陸雲端業者將原訂 2027 年用於輝達晶片的部分預算轉向國產替代", "其中一家業者原規劃明年至少投入人民幣 300 億元（42 億美元）購買輝達晶片，考慮轉移多達半數", "美國新管制措施威脅陸企 AI 算力來源，可能使數十億美元轉向陸系晶片"],
      watch: "美國晶片管制正在改變大陸 AI 採購結構，留意對 AI 伺服器出貨與台灣供應鏈訂單的影響。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9916614",
      time: "2026-12-03 04:05"
    },
    {
      tag: "產業",
      title: "國產學名藥占藥證逾八成、健保藥費僅兩成，業界提藥價改革",
      points: ["國產學名藥占全台藥證逾八成，健保藥費占比約兩成", "學名藥協會主張延長國產新藥市場保護期、取消學名藥藥價加成天花板", "目標推動國產藥品用量達七成，並制定專法、設立基金"],
      watch: "屬業界政策倡議，後續須看健保署與立法進度，短期對產業影響有限。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9916667",
      time: "2026-12-03 03:21"
    },
    {
      tag: "商品",
      title: "美國 11 月海運進口銅 11.1 萬公噸，月減近半",
      points: ["11 月海運進口銅 11.1 萬公噸，較 10 月 21.4 萬公噸幾乎腰斬，為一年來最大單月跌幅", "仍為去年同期的三倍多", "精煉銅新關稅生效前的搶進口熱潮降溫，美國銅庫存已大增"],
      watch: "搶進口潮退燒後，留意美國與國際銅價價差收斂及銅價走勢。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9916651",
      time: "2026-12-03 02:52"
    },
    {
      tag: "政策",
      title: "經濟部：已輔導近 2 萬家中小企業導入 AI，2028 年滲透率目標 50%",
      points: ["已輔導近 2 萬家中小企業導入 AI，年底選出 100 家示範", "目標 2028 年國內 AI 滲透率由 38% 提升至 50% 以上", "機械公會攜手工研院，推動半導體、金屬切削等七大領域導入 AI"],
      watch: "政策推動百工百業 AI 化，有助製造業設備升級需求，實際效益仍待訂單與獲利驗證。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9916572",
      time: "2026-12-03 02:23"
    },
    {
      tag: "產業",
      title: "機械出口連 21 個月正成長，前 10 月 315.72 億美元、年增 21.8%",
      points: ["前 10 月機械出口值 315.72 億美元，年增 21.8%", "機械公會預期全年出口挑戰 360 億～380 億美元歷史新高", "美國新增 301 關稅措施，須留意成本轉嫁與高利率對設備投資的壓抑"],
      watch: "半導體與 AI 高精度設備撐起成長，傳統工具機仍受低價競爭，產業呈新舊消長。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9916573",
      time: "2026-12-03 02:20"
    },
    {
      tag: "期貨",
      title: "外資台指期淨空單減 2,509 口至 108,075 口",
      points: ["三大法人台指期淨空單減 395 口至 7,767 口", "十大特定法人全月份淨多單減 562 口至 12,804 口", "12 月第一週選擇權：買權最大 OI 44,300 點、賣權最大 OI 40,000 點"],
      watch: "外資空單小幅回落但仍處高檔，籌碼面偏保守，41,000 點附近支撐為短線觀察點。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9916463",
      time: "2026-12-02 23:05"
    },
    {
      tag: "經濟",
      title: "美國 11 月非農 12/4 公布，市場預估新增 9 萬人",
      points: ["市場預估 11 月非農新增 9 萬人，低於前值 16.5 萬人", "失業率預估維持 4.1%", "公布時間：台灣時間 12/4 晚間 21:30"],
      watch: "就業數據若優於預期，將強化 Fed 續升息預期、推升美元，對亞幣與台股資金面形成壓力。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11113/9916466",
      time: "2026-12-02 23:05"
    },
    {
      tag: "金控",
      title: "國銀新南向授信前 10 月增 6,273 億元，餘額 2 兆 6,267 億元",
      points: ["10 月底本國銀行對新南向國家授信餘額 2 兆 6,267 億元，月增 1,178 億元", "前 10 月累計增 6,273 億元，達全年目標 800 億元的 7.84 倍，有望超越 2022 年全年 2,657 億元高峰", "增額前四大市場：澳洲 1,972 億、越南 1,482 億、新加坡 1,158 億、印度 1,043 億元"],
      watch: "10 月新台幣貶 1.93% 放大放款規模，增幅部分來自匯率換算，留意海外授信集中度與區域景氣變化。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9916478",
      time: "2026-12-02 21:12"
    },
    {
      tag: "期貨",
      title: "黃仁勳國會聽證未平疑慮，台指期夜盤平盤附近整理",
      points: ["夜盤以 41,128 點開出，高點 41,272、低點 40,954 點，21 時約 41,186 點、漲 69 點", "那斯達克電子盤偏弱，輝達電子盤約跌 1.4%，美光、AMD、英特爾跌逾 2%；道瓊電子盤漲逾 200 點", "日盤高低震盪 1,771 點（42,655～40,884），41,000 點為短線支撐觀察"],
      watch: "聽證文字紀錄近日可能公布，加上美元、美債殖利率走高，夜盤方向仍受美科技股牽動。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9916473",
      time: "2026-12-02 21:04"
    },
    {
      tag: "利率",
      title: "鉅亨：93 名經濟學家全押 Fed 下週升息，明年恐再升",
      points: ["依標題整理：受訪 93 名經濟學家一致預期 Fed 下週升息", "依標題整理：明年可能續升息，利率尚未到頂"],
      watch: "與期貨市場篤定下週升 1 碼的定價一致，重點轉向點陣圖對明年利率路徑的指引。",
      source: "鉅亨網（Google News）",
      url: "https://news.google.com/rss/articles/CBMiT0FVX3lxTFAxeldZMTBMNnYzeXFNc1oxc202ZDEzZmVpdmxMZEljZS1ydFRMM2VNYkJDYml4aTlvTjJnZ2xGSjJaVkd0OS1CRGNSVG9GRmc?oc=5",
      time: "2026-12-02 21:00"
    },
    {
      tag: "利率",
      title: "SOFR 期權押注 Fed 最快 2027 年底轉向降息，部位約 27 萬口",
      points: ["SOFR 相關期權部位暴增至約 27 萬口，權利金約 4,000 萬美元", "期貨市場仍篤定 Fed 下週升息 1 碼，並預期明年中前再升 2～3 次", "阿波羅首席經濟學家斯洛克主張下週應按兵不動，以免升息過度傷害成長"],
      watch: "短期升息定價與遠期降息避險並存，反映市場擔心緊縮過頭拖累景氣，利率波動可能加大。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9916431",
      time: "2026-12-02 20:39"
    },
    {
      tag: "外資",
      title: "台股收 41,252 點跌 288 點，外資終止連 2 買、賣超 2.67 億元",
      points: ["加權指數收 41,252.01 點、跌 288.03 點，成交值 9,919.32 億元", "三大法人合計賣超 10.6 億元：外資賣 2.67 億、自營商賣 56.94 億、投信買 49.01 億元", "外資賣超集中金融股，買超以 ETF 為主"],
      watch: "大盤 8 個交易日自低點反彈逾 7,000 點、收復前波跌幅約一半，週五非農與下週 Fed 決議前資金觀望。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9916415",
      time: "2026-12-02 20:21"
    },
    {
      tag: "匯率",
      title: "英鎊兌美元收 1.3017，創逾 19 個月新低",
      points: ["英鎊周二跌 0.2% 至 1.3017，為 2025 年 4 月 10 日以來最低", "11 月英鎊跌 2.6%，為 2025 年 7 月以來最差單月表現", "今年料創 2022 年以來最差年度表現"],
      watch: "Fed 鷹派升息預期推升美元，非美貨幣普遍承壓，留意對亞幣與新台幣的外溢。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9914562",
      time: "2026-12-02 19:48"
    },
    {
      tag: "能源",
      title: "美眾院 249:176 通過能源項目審批改革法案，送交川普簽署",
      points: ["眾議院以 249 票贊成、176 票反對通過", "簡化輸電線路、管道等基礎設施的聯邦審批程序", "攸關電網現代化、資料中心建設與清潔能源開發"],
      watch: "審批提速有利美國電力與資料中心基建推進，電力設備需求能見度可望拉長。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9914631",
      time: "2026-12-02 19:43"
    },
    {
      tag: "產業",
      title: "離岸風電轉向企業購售電（CPPA），明年第 4 期釋出 8GW",
      points: ["第 3 階段區塊開發起新風場不再適用躉購，改以 CPPA 為主要收益來源", "經濟部規劃明年推動區塊開發第 4 期選商、釋出 8GW 容量", "目標 2035 年（民國 124 年）累計裝置容量 18.3～19.9GW"],
      watch: "半導體與 AI 用電帶動企業綠電需求，CPPA 價格與長約條件將是風場融資與開發進度的關鍵。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9916246",
      time: "2026-12-02 19:00"
    },
    {
      tag: "經濟",
      title: "野村投信：2027 年美國成長估 2.5%，Fed 升息循環可望明年 Q1 結束",
      points: ["預估 2027 年美國經濟成長約 2.5%，核心通膨有望降至 3% 以下", "全球企業獲利估仍有 15%～20% 成長空間", "2027 年 MSCI 美國科技股獲利預估成長 44%、本益比約 15 倍；壓力情境下仍約 +8%"],
      watch: "投信觀點，關鍵在升息何時結束與 AI 投資回報落地速度，非保證報酬。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9916051",
      time: "2026-12-02 17:02"
    },
    {
      tag: "匯率",
      title: "新台幣收 32.991 元，貶 4.8 分，盤中一度跌破 33 元",
      points: ["2 日收 32.991 元，貶 4.8 分、貶幅 0.15%", "盤中最高 32.93 元、最低 33.05 元", "成交金額 18.8 億美元"],
      watch: "美元走強加上外資轉賣，33 元關卡攻防是短線觀察重點。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/12509/9916003",
      time: "2026-12-02 16:43"
    },
    {
      tag: "期貨",
      title: "12 月台指期收 41,159 點跌 377 點，逆價差 93 點",
      points: ["12 月台指期收 41,159 點、跌 377 點，成交 6 萬 6,493 口；逆價差 93.01 點", "明年 1 月期貨收 41,266 點、跌 384 點"],
      watch: "期貨跌幅大於現貨、轉為逆價差，顯示期貨端避險偏重。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9915607",
      time: "2026-12-02 14:12"
    },
    {
      tag: "大盤",
      title: "台股午盤震盪逾 1,600 點，盤中高點 42,655、低點 41,051",
      points: ["2 日開高，盤中一度大漲 1,115 點至 42,655 點", "10 時後賣壓出籠由紅翻黑，盤中最低跌 488 點至 41,051 點，高低差逾 1,600 點", "10:30 加權指數 41,430.94 點、跌 109 點，成交值約 5,499 億元；櫃買指數跌 1.20%"],
      watch: "指數回到 11 月中旬相對高點遇壓，下週 Fed 利率決策前觀望氣氛濃，盤中數字仍待 13:30 收盤確認。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9915124",
      time: "2026-12-02 11:37"
    },
    {
      tag: "匯率",
      title: "日圓盤中貶破 160 創 7 月來新低，花旗估 162～164 日圓區間可能干預",
      points: ["日圓 2 日一度貶至 1 美元兌 160.85 日圓，為 7 月底美日聯手干預以來最低", "7 月底日圓曾貶至 163.99，日本三天干預動用 15.4 兆日圓（約 958 億美元）", "日銀 12/18 會議可能將基準利率自 1.25% 上調；財務大臣稱必要時將果斷出手"],
      watch: "美日利差仍大，市場預期當局可能等 Fed 決議後再評估干預，留意亞幣與新台幣連動。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9914911",
      time: "2026-12-02 10:50"
    },
    {
      tag: "能源",
      title: "經長：未來 10 年用電成長率估 2.5% 恐再上修，26GW 天然氣機組將上線",
      points: ["未來 10 年平均用電成長率估值自 1.7% 上調至 2.5%，明年可能再上修", "10 年內 25 部大型天然氣機組、約 26GW 上線；今年底前 4 部、合計 5.2GW", "太陽光電累計 16.3GW（屋頂型逾 10GW）；離岸風電逾 5GW，2035 年前可再增 15～18GW"],
      watch: "AI 帶動用電上修，電力設備、燃氣與綠能建置需求延續，核二、核三自主安檢進度也是觀察點。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9915061",
      time: "2026-12-02 11:21"
    },
    {
      tag: "產業",
      title: "日經：AI 伺服器十大供應商九家自由現金流為負，庫存升至多年高點",
      points: ["日經追蹤 10 家 AI 伺服器供應商，前三季累計自由現金流 9 家為負", "10 家第 3 季庫存全數升至多年高點，部分業者庫存較 2025 年 Q1 增逾 2.6 倍", "出口管制下已核准訂單須重新合規審查約 8 週，部分供應商要求 50%～100% 預付款"],
      watch: "供應鏈資金與庫存壓力升高，留意出貨審查時程是否拖累 Q4 至明年初的伺服器出貨節奏。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/123398/9914868",
      time: "2026-12-02 10:37"
    },
    {
      tag: "保險",
      title: "KPMG：上半年保險業稅前獲利 3,094 億元，創歷年同期新高",
      points: ["上半年全體保險業稅前獲利 3,094 億元，去年同期僅 194 億元", "壽險保費收入 1.63 兆元、年增 23.7%；產險保費 1,624 億元、年增 6.2%", "保險業國外投資 22.82 兆元，占資金運用約 67.4%"],
      watch: "壽險海外部位比重高，匯率與美債殖利率變化仍是金控獲利的主要變數。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9914863",
      time: "2026-12-02 10:36"
    },
    {
      tag: "展望",
      title: "富邦投顧：2027 年上市櫃獲利估 9.79 兆元，台股目標上看 55,000 點",
      points: ["預估 2027 年台灣上市櫃總獲利 9.79 兆元、年增 25.2%", "美國 5 大雲端業者資本支出估由 2026 年 7,896 億美元增至 2027 年 1.1 兆美元、年增 39.9%", "原定 2027 年完工的美國資料中心，截至 8 月中仍有 71.9% 未開發"],
      watch: "目標點位建立在資料中心如期建置的基本情境，下半年 2028 備貨訂單恐受建置延遲影響。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9915121",
      time: "2026-12-02 11:36"
    },
    {
      tag: "美股",
      title: "12/1 美股四大指數收高，費半大漲 4.71% 收 9,883 點",
      points: ["道瓊漲 111.60 點（+0.22%）收 50,935.33 點；S&P 500 漲 0.81% 收 7,404.20 點", "那斯達克漲 320.84 點（+1.31%）收 24,800.05 點；費半漲 444.48 點（+4.71%）收 9,883.19 點", "台股 12/1 收 41,540.04 點、連 4 紅，成交值 1 兆 131 億元"],
      watch: "半導體領漲但台股午盤未能延續，量能與外資回補仍是反彈能否續航的關鍵。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9914521",
      time: "2026-12-02 08:00"
    },
    {
      tag: "焦點",
      title: "巴菲特辭世享壽 96 歲，個人財富約 1,575 億美元",
      points: ["波克夏聲明巴菲特 2 日辭世，未公布死因", "60 多年將波克夏打造成市值約 1 兆美元集團；富比世估其財富約 1,575 億美元（約新台幣 5 兆元）", "已於 2026 年初將執行長交棒阿貝爾，9 月卸下董事長轉任榮譽董事長"],
      watch: "接班早已完成，對市場屬情緒面衝擊，後續留意波克夏資產配置是否調整。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/123398/9914932",
      time: "2026-12-02 10:54"
    },
    {
      tag: "原油",
      title: "波斯灣油輪頻遇襲，布蘭特油價大漲 4.8% 至 94.79 美元",
      points: ["WTI 1 月合約漲 4.01 美元（4.87%）至每桶 86.41 美元", "布蘭特 2 月合約漲 4.35 美元（4.81%）至每桶 94.79 美元", "期交所布蘭特原油期貨夜盤收 3,087.5 點、漲 63.5 點"],
      watch: "油價走高推升通膨預期，加重聯準會升息壓力，留意對債息與能源類期貨的連動。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9914426",
      time: "2026-12-02 05:36"
    },
    {
      tag: "期貨",
      title: "12/1 台指期夜盤收 42,279 點，漲 743 點",
      points: ["台指期夜盤收 42,279 點、漲 743 點；小台 42,277 點、微台 42,280 點", "那斯達克 100 期貨漲 450 點至 27,593 點，費半期貨漲 311 點至 9,880 點", "半導體 30 期貨小跌 18 點；黃金 US 期跌 46.2 點至 3,610 點"],
      watch: "夜盤站上 42,000 點，日盤開出後需觀察能否守住，以消化前波套牢賣壓。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9914420",
      time: "2026-12-02 05:22"
    },
    {
      tag: "經濟",
      title: "台灣 11 月製造業 PMI 升至 55.7，新訂單增速五年最快",
      points: ["台灣製造業 PMI 升至 55.7，新訂單成長速度為 2021 年 8 月以來最快", "生產成長速度已放慢，亞洲製造業 11 月持續擴張", "依經濟日報晨間摘要整理"],
      watch: "接單動能仍強，但中國需求疲弱與美國 AI 管制升級，是明年製造業前景的變數。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9914410",
      time: "2026-12-02 04:50"
    },
    {
      tag: "政策",
      title: "國安基金擬擴至兆元規模，立院財委會 12/7 排審",
      points: ["民進黨版本提案將國安基金規模擴大至 1 兆元，國民黨版本提案拉高至 2 兆元", "立法院財政委員會 12/7（下週一）排審擴增案", "國安基金官員：支持適度調整規模，額度尊重立法院審議", "依經濟日報晨間摘要整理"],
      watch: "規模擴大可強化護盤能量，但實際額度與動用時機仍待立法院審議結果。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9914410",
      time: "2026-12-02 04:49"
    },
    {
      tag: "產業",
      title: "集邦：Q3 DRAM 產業營收 1,926 億美元，本季合約價估漲 15～20%",
      points: ["Q3 全球 DRAM 營收季增 24.5%，達 1,926 億美元再創新高", "Q4 傳統標準型 DRAM 合約價估季增 10～15%，計入 HBM 後整體漲 15～20%", "近半數採購量受長約價格上限約束，PC、手機業者價格承受力接近極限"],
      watch: "原廠產能集中 HBM 與高階 DDR5，傳統 DRAM 供給仍有缺口，但終端轉嫁能力是後續漲幅的關鍵。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9914218",
      time: "2026-12-02 03:22"
    },
    {
      tag: "經濟",
      title: "南韓 11 月出口 1,216 億美元創單月新高，晶片外銷增 265%",
      points: ["11 月出口（排除工作天數）年增 95.9%，全年累計 1.05 兆美元首破兆元", "半導體出口 630 億美元、年增 265%，占總出口 52%；對美出口增 153%", "南韓央行上週升息 1 碼至 3.25%，2027 年成長率預測由 2.9% 上修至 4.1%"],
      watch: "南韓出口是全球半導體需求的領先指標，數據強勁有助緩和市場對 AI 需求見頂的疑慮。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9914244",
      time: "2026-12-02 03:07"
    },
    {
      tag: "礦業",
      title: "AI 行情反轉，全球礦業市值四個月蒸發近 5,000 億美元",
      points: ["MSCI 金屬與礦業類股指數 8 月觸頂後已跌約 25%", "銅價 9 月逼近每公噸 1.5 萬美元，本週跌至 12,170 美元", "市場解讀美國期中選舉結果恐使 AI 資料中心興建放緩、壓抑銅需求"],
      watch: "銅價走勢反映市場對 AI 基建需求的預期，可作為觀察 AI 資本支出景氣的輔助指標。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9914183",
      time: "2026-12-02 02:57"
    },
    {
      tag: "產業",
      title: "陸對腿式機器人祭出口管制，12/29 起實施",
      points: ["四足機器人含電池重 80 公斤以上、時速 20 公里以上、續航 15 公里以上等規格，出口須申請許可", "高扭矩一體化關節（扭矩逾 200 N·m）、作業系統、模擬軟體等關鍵技術同步納管", "陸廠上半年人形機器人全球出貨占比 78%～逾九成，四足機器人市占七成至九成"],
      watch: "全球機器人供應鏈面臨重組，非紅供應鏈需求可能升溫，後續留意實際許可審批的寬嚴。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9914342",
      time: "2026-12-02 00:42"
    },
    {
      tag: "外資",
      title: "外資台指期淨空單增至 110,584 口續創高，P/C ratio 升至 0.72",
      points: ["12/1 現貨漲 420 點收 41,540 點，台指期漲 292 點至 41,542 點、正價差 1.96 點", "三大法人台指期淨空單增 392 口至 8,162 口，外資淨空單增 601 口", "全月份 P/C ratio 由 0.6 升至 0.72，VIX 降 1.82 至 42.46"],
      watch: "外資期現貨不同調，現貨回補、期貨空單續增，42,000 點附近賣壓與本週非農數據是短線關鍵。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9913933",
      time: "2026-12-01 23:12"
    },
    {
      tag: "黃金",
      title: "金價連三個月收黑，11 月下跌 6.3%",
      points: ["現貨黃金 11 月跌 6.3%，9、10 月各跌約 6.6%，月線連三黑", "2 月底中東衝突爆發以來金價累計跌逾 31%", "CME FedWatch 幾乎完全反映聯準會下週會議再升息"],
      watch: "戰爭推升油價與通膨、高利率提高持有黃金的機會成本，週五非農數據將左右金價喘息空間。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11113/9913937",
      time: "2026-12-01 23:10"
    },
    {
      tag: "期貨",
      title: "台指期夜盤由黑翻紅，盤中站上 42,000 點",
      points: ["21:30 夜盤報 41,987 點、漲 451 點（1.0%），高低點 42,158／41,373 點、震盪 785 點", "日盤 12 月台指期收 41,542 點、漲 292 點，正價差 1.96 點；富櫃 200 期貨漲 729 點", "利率期貨預估美國明年底前升息 3 碼，時點落在 12 月、明年 1 月、4 月"],
      watch: "42,000 點附近仍有賣壓，本週留意黃仁勳國會約談與美國非農數據對夜盤的影響。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9914039",
      time: "2026-12-01 21:35"
    },
    {
      tag: "經濟",
      title: "歐元區 11 月通膨降至 3.7%，低於預期但仍高於目標",
      points: ["11 月 CPI 年增 3.7%，低於 10 月 4.0% 與預期 3.8%", "能源漲幅由 21% 放緩至 18.1%；核心通膨 2.4%，低於預期 2.6%", "市場仍預期歐洲央行 12 月升息 1 碼至 2.75%"],
      watch: "通膨降溫不改升息路徑，歐美同步偏鷹，留意歐元與美元指數走向。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9914041",
      time: "2026-12-01 21:36"
    },
    {
      tag: "利率",
      title: "多家機構押注 Fed 明年 1 月升息，花旗逆勢估降 3 碼",
      points: ["華爾街多家機構預估聯準會明年恐再升息，1 月動手機率最高（依標題整理）", "花旗看法相反，預估降息 3 碼（依標題整理）"],
      watch: "市場對 Fed 路徑分歧擴大，本週美國就業數據將是利率預期的關鍵檢驗。",
      source: "鉅亨網",
      url: "https://news.google.com/rss/articles/CBMiT0FVX3lxTE9mb196dHRlNjZmZFV0aDR2NmFvQmJDSmZlT0NtWG83dnNiTkJacmNmRkJaQ2pMWGlJZkxFZHpVXzhsdDZYXzZWOUpBX2hLV0U?oc=5",
      time: "2026-12-01 21:34"
    },
    {
      tag: "產業",
      title: "輝達聯手供應鏈擴大美國 AI 製造，估創 30 萬就業",
      points: ["輝達宣布與供應鏈擴大美國運算系統與零組件生產，估創造 30 萬個製造業就業", "美光在愛達荷、紐約、維吉尼亞投資逾 2,500 億美元，估創逾 9 萬個工作", "亞利桑那 3 座晶圓廠創 6,000 個工作；鴻海將在德州生產模組化 AI 工廠貨櫃"],
      watch: "AI 製造回流美國持續推進，台廠海外產能與成本結構變化值得追蹤。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9913906",
      time: "2026-12-01 20:00"
    },
    {
      tag: "政策",
      title: "美封堵中國海外租用算力，馬來西亞要求美方提供晶片進口名單",
      points: ["新規：全球資料中心向中國客戶出租超過門檻的算力，須取得美國許可", "美國務院肯定新加坡配合；傳輝達暫停對東南亞 4 國出貨伺服器，美方未證實", "馬國貿易部長要求美方提供進口先進晶片的企業名單，以防轉運"],
      watch: "東南亞資料中心出貨可能受許可流程影響，留意 AI 伺服器供應鏈出貨節奏。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9913895",
      time: "2026-12-01 19:54"
    },
    {
      tag: "金融",
      title: "TISA 第二階段租稅優惠拚 2027 年上路，每年最高減除 2.4 萬",
      points: ["每人每年投入 TISA，2.4 萬元內可自綜合所得總額減除（約月扣 2,000 元）", "優惠適用 2027/1/1～2046/12/31 開立專戶者；TISA 開戶數至 10 月底已逾 28 萬戶", "滿 60 歲且持有滿 30 年等條件可免稅提領，未符條件提領將補稅"],
      watch: "本週預告修法、預告期 14 天，若如期上路，長期定期定額資金有望流入基金市場。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9913855",
      time: "2026-12-01 19:36"
    },
    {
      tag: "匯率",
      title: "新台幣收 32.943 元，微升 0.3 分",
      points: ["收盤 32.943 元，較前日 32.946 元升 0.3 分", "盤中高低 32.873／32.992 元，成交量 23.85 億美元"],
      watch: "美元在近 20 個月高點附近，Fed 升息預期仍是新台幣主要壓力來源。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/12509/9913449",
      time: "2026-12-01 16:10"
    },
    {
      tag: "大盤",
      title: "台股收漲 420 點至 41,540 點，三大法人買超 257.3 億",
      points: ["加權指數收 41,540.04 點、漲 420.49 點，成交值 1 兆 106.6 億元", "投信買超 238.33 億元，外資買超 16.98 億元，自營商買超 1.99 億元"],
      watch: "上漲主要靠投信，外資現貨買超縮小，台指期空單仍高，後續看外資態度。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9913309",
      time: "2026-12-01 15:21"
    },
    {
      tag: "大盤",
      title: "台股午盤續漲逾 900 點，盤中收復 42,000 點",
      points: ["10:30 加權指數盤中報 41,983.86 點、漲 864.31 點，成交值約 5,251 億元", "盤中最多漲逾 900 點，PCB、玻纖布族群逾 10 檔亮燈漲停", "11:45 W1 小台指期報 41,606 點、漲 521 點（依標題整理）"],
      watch: "以上為盤中數字，非收盤；投信提醒仍需留意政策不確定性、外資流向與科技股評價變化。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9912484",
      time: "2026-12-01 10:54"
    },
    {
      tag: "資安",
      title: "傳 Anthropic 破解後量子加密標準，專家：暫無立即威脅",
      points: ["傳出演算法可破解 ML-KEM、ML-DSA 2 項後量子密碼學標準（皆採格基密碼學）", "衛報：目前不會立即威脅網銀與通訊安全，但企業與政府可能需調整防護策略", "另傳 RSA-2048 遭破解為不同事件，德國資安機關調查中，尚未證實"],
      watch: "消息仍待證實，但若屬實，資安與加密升級需求可能提前，留意後續官方與標準機構回應。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9912592",
      time: "2026-12-01 11:24"
    },
    {
      tag: "美股",
      title: "那斯達克 12/6 起 23 小時交易，台灣白天也能交易美股",
      points: ["台灣時間 12/7（周一）上午 10 點正式上路，NYSE Arca 跟進", "交易從美東周日晚間 9 時至周五晚間 8 時，每日暫停 1 小時（台灣上午 8～9 點或 9～10 點）", "夜盤時段涵蓋台股交易時間，但流動性較低、價差與滑價風險較高"],
      watch: "台美股盤中連動將更即時；複委託是否支援夜盤，需向往來券商確認。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/123398/9912570",
      time: "2026-12-01 11:15"
    },
    {
      tag: "科技",
      title: "穆迪：科技巨擘明年 AI 資本支出估破 1 兆美元，融資風險升高",
      points: ["五大科技巨擘加 CoreWeave 今年資本支出約 8,000 億美元，高於扣除股息後現金流 6,440 億美元", "截至年中調整後債務約 7,700 億美元，另有 2.8 兆美元承諾性支出", "晶片短缺與電力受限，資料中心建設恐延後、成本上升"],
      watch: "AI 投資對債務融資依賴加深，信用市場與融資成本將是 AI 行情的另一個觀察點。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/123398/9912365",
      time: "2026-12-01 10:18"
    },
    {
      tag: "證券",
      title: "台股 11 月底開戶數 1,486.4 萬人續創高，月增 3.6 萬人",
      points: ["11 月台股全月跌 4,092.28 點，連 2 個月回檔", "新增開戶以 20～30 歲最多（+23,491 人），19 歲以下次之（+18,877 人）", "61 歲以上開戶數月減 30,607 人"],
      watch: "大盤回檔期間年輕族群持續進場，留意後續散戶資金與融資水位變化。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9912304",
      time: "2026-12-01 10:00"
    },
    {
      tag: "櫃買",
      title: "櫃買市場迎第 900 家上櫃公司，今年申請家數拚超越去年",
      points: ["今年截至目前 41 家申請上櫃，去年全年 44 家", "第 900 家為今年第 33 家新掛牌公司", "外資每日交易量占櫃買市場約 30%，較 10 年前成長約 3 倍"],
      watch: "櫃買中心將扶植半導體、算力、雲端軟體、生技等產業，上櫃市場規模與外資參與度持續擴大。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9912483",
      time: "2026-12-01 10:54"
    },
    {
      tag: "美股",
      title: "美股 11 月收黑，歷史上 11 月跌逾 2% 後 12 月平均漲 3.3%",
      points: ["11 月那斯達克跌 3.8%、標普 500 跌 3.1%、道瓊跌 1.8%", "過去 50 年標普 500 指數 12 月平均漲 1.3%", "11 月跌逾 2% 的 6 個年份（含 1987、2000、2008），12 月平均漲 3.3%"],
      watch: "季節性僅供參考，過往績效不代表未來表現；本周非農與 Fed 預期仍是主導變數。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/123398/9912278",
      time: "2026-12-01 09:48"
    },
    {
      tag: "國際",
      title: "美國務院等三部會聯合示警：中國經商環境顯著惡化",
      points: ["國務院、國土安全部、USTR 3 單位聯合發布企業警示", "點名北京今年新規擴大對外企權限：限制供應鏈外移、查封資產、出入境禁令", "官員稱遵守美方法律、保護智財等作為都可能使美企風險升高"],
      watch: "美中在供應鏈議題上的角力延伸到企業端，留意後續對台廠轉單與海外布局的影響。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9912029",
      time: "2026-12-01 06:00"
    },
    {
      tag: "期貨",
      title: "台指期夜盤收 41,130 點跌 120 點，費半期貨夜盤漲 115 點",
      points: ["台指期夜盤收 41,130 點跌 120 點，小台 41,146 點跌 104 點", "費半期貨 9,500 點漲 115 點，那指期 27,147 點漲 57 點，道瓊期 50,945 點跌 85 點", "黃金 US 期 3,642.5 點跌 24.9 點"],
      watch: "夜盤守住 41K，美股科技股續強下，今日日盤留意能否延續反彈量能。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9912013",
      time: "2026-12-01 05:26"
    },
    {
      tag: "原油",
      title: "OPEC+ 產能評估起爭議，伊拉克擬暫停 OPEC 會籍",
      points: ["評估核定伊拉克日產能 490 萬桶，伊方認為過低；哈薩克也有異議", "現行產量目標維持至 2027 年 Q1，明年 6 月會議再定後續配額", "阿聯已於今年 5 月退出 OPEC"],
      watch: "OPEC+ 內部分歧擴大，減產紀律鬆動的風險值得留意，油價波動可能加大。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9911784",
      time: "2026-12-01 02:10"
    },
    {
      tag: "匯率",
      title: "美元 12 月季節性偏弱，過去十年 7 次月線收黑",
      points: ["DXY 11/30 一度升 0.23% 至 104.26，11 月漲幅可望達 2.26%、連 3 紅", "過去十年 12 月：2020 年貶 2.18%、2022 年貶 2.06%、2023 年貶 1.96%", "彭博美元指數十年中有 8 年 12 月收黑，跌幅 0.4%～2.1%"],
      watch: "季節性僅供參考，實際仍看 Fed 12 月決議與就業數據，留意新台幣匯率連動。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9911783",
      time: "2026-12-01 02:10"
    },
    {
      tag: "政策",
      title: "白宮：若先進 AI 晶片流入中國，將強化出口管制",
      points: ["白宮 NEC 主任哈塞特 11/29 受訪表態", "若證實最先進 AI 晶片流入中國，將加強高階半導體出口管制", "下一代先進晶片銷售程序也會更嚴格"],
      watch: "晶片管制政策仍有收緊變數，對半導體供應鏈出貨與評價屬潛在風險。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9911881",
      time: "2026-12-01 01:31"
    },
    {
      tag: "期貨",
      title: "外資台指期淨空單增至 109,983 口再創新高，P/C ratio 升至 0.6",
      points: ["外資淨空單增 2,480 口至 109,983 口，三大法人淨空單 7,770 口", "十大特定法人全月份淨多單增 3,211 口至 14,145 口", "全月份 P/C ratio 由 0.47 升至 0.6，VIX 降 7.66 至 44.28"],
      watch: "現貨買超與期貨空單創高並存，外資避險部位是否回補是反彈延續的關鍵。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9911540",
      time: "2026-11-30 23:37"
    },
    {
      tag: "產業",
      title: "南韓央行：AI 出口三年翻增四倍，國產中間財比率反降",
      points: ["南韓晶片國產中間財比率由 2020 年 54.5% 降至 2024 年 40.8%", "電子業國產中間財比重：南韓 75.6%→68.1%，台灣 62.4%→68%", "台灣占南韓 AI 出口比重由 8% 升至 14.8%，中國由 33.3% 降至 26.8%"],
      watch: "台灣 AI 供應鏈在地化程度提升，與南韓高度依賴記憶體出口形成對比。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9911888",
      time: "2026-11-30 23:29"
    },
    {
      tag: "美股",
      title: "AI 超大型 IPO 湧現，美股新股供給超越企業回購",
      points: ["Fed 資料：Q2 美股發行淨額 6,128 億美元，Q1 為 2,051 億、2023 年為 -6,029 億", "SpaceX 6 月 IPO 募 857 億美元，Anthropic 本月公開＋私募籌逾 1,000 億美元", "GMO 估供給增加恐使美股未來 30 個月跌 15%～20%"],
      watch: "新股禁售期陸續到期的賣壓與 OpenAI 可能的 IPO，是美股籌碼面的中長期變數。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/123398/9911711",
      time: "2026-11-30 22:00"
    },
    {
      tag: "產業",
      title: "歐洲化工產能利用率僅約 75%，德智庫憂波及晶片與國防",
      points: ["今年歐盟化工產能利用率約 75%，近年逾 20 處大型據點宣布關閉", "歐洲工業用天然氣價格平均為美國 5 倍、較中國高約 30%", "約 95% 製成品生產過程使用化學品"],
      watch: "歐洲基礎化工持續萎縮，全球石化供給結構與上游材料供應鏈的變化值得留意。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9911667",
      time: "2026-11-30 21:21"
    },
    {
      tag: "產業",
      title: "Q3 電腦及資訊服務業營業額 1,960.8 億元，年增 19.82%",
      points: ["Q3 營業額 1,960.8 億元、年增 19.82%，同季新高、連 3 季雙位數成長", "前 3 季 5,407.3 億元、年增 15.32%", "程式設計及諮詢服務 Q3 年增 20.2%、資訊服務業年增 18.72%"],
      watch: "數產署看 Q4 專案驗收旺季加上國家級 AI 算力建置進入認列，成長可望延續。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9911572",
      time: "2026-11-30 20:21"
    },
    {
      tag: "期貨",
      title: "12 月台指期日盤漲 1,932 點，夜盤開高走低暫守 4 萬點",
      points: ["日盤 12 月台指期收 41,282 點、漲 1,932 點，正價差 162.45 點、成交 67,825 口", "夜盤 41,305 點開出、最高 41,489 點；20 時報 41,072 點、跌 178 點", "夜盤最低 41,004 點，暫守 4 萬點大關"],
      watch: "期貨商看年底作帳行情，短線觀察外資能否續回流、量能是否放大。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9911560",
      time: "2026-11-30 20:14"
    },
    {
      tag: "關稅",
      title: "美擬對星關稅調高至 20%，星國總理：不會為降稅妥協",
      points: ["美新關稅政策鎖定 14 個貿易夥伴，新加坡在列", "星國估約 94 億星元（73 億美元）對美出口受影響，有效稅率由 7.8% 升至 10.3%", "去年美國對新加坡貿易順差擴大至 330 億美元"],
      watch: "以「產能過剩、內需不足」為由加稅，亞洲出口型經濟體恐面臨相同壓力。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9911548",
      time: "2026-11-30 20:08"
    },
    {
      tag: "經濟",
      title: "美國 10 月商品貿易逆差 1,495 億美元，連 4 個月擴大",
      points: ["10 月商品貿易逆差月增 10.7% 至 1,495 億美元，為 2025 年 3 月以來最高", "彭博調查預估中位數 1,360 億美元，實際高於預期", "資本財進口持續成長；數據未經通膨調整"],
      watch: "逆差擴大可能拖累美國 Q4 GDP 淨出口貢獻，也可能成為關稅政策加碼的理由。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9910165",
      time: "2026-11-30 15:53"
    },
    {
      tag: "外資",
      title: "外資終止連 10 賣、買超 342.87 億，三大法人合計買超 528.82 億",
      points: ["外資買超 342.87 億元、投信 116.02 億元、自營商 69.93 億元", "11 月三大法人合計賣超 1 兆 1,965.16 億元，其中外資賣超 1 兆 873.48 億元", "投信 11 月逆勢買超 3,342.26 億元"],
      watch: "單日回補相對 11 月賣超規模仍小，外資回補能否延續是 12 月關鍵。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9910989",
      time: "2026-11-30 15:24"
    },
    {
      tag: "大盤",
      title: "台股大漲 1,811 點收 41,119 點，史上第 4 大漲點",
      points: ["收 41,119.55 點、漲 1,811.47 點（+4.6%），成交 9,955 億元；盤中最高 41,208.27 點", "上漲 887 家、下跌 241 家，漲停 84 家", "半導體 +5.3%、電子組件 +6.78%、光電 +7.63%、金融 +1.28%"],
      watch: "MSCI 調整生效日強彈收復年線、月線，但 11 月全月仍跌逾 9%，後續看量能能否延續。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/12509/9910755",
      time: "2026-11-30 13:53"
    },
    {
      tag: "大盤",
      title: "台股午盤漲近千點守穩 4 萬點，盤中最高 40,692 點",
      points: ["盤中最高 40,692.56 點、漲 1,384.48 點，站回年線約 39,702 點與 4 萬點", "10:50 加權指數 40,286.6 點、漲 978.52 點；電子指數 +2.76%、金融 +0.38%、櫃買 +4.56%", "千元以上高價股增至 33 檔；盤中數字，非收盤"],
      watch: "法人看盤中反彈量縮、年線附近攻防，焦點在黃仁勳國會聽證結果。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9910302",
      time: "2026-11-30 11:12"
    },
    {
      tag: "外資",
      title: "彭金隆：外資持股比重未明顯變化，撤出跡象不明顯",
      points: ["立委指外資近 10 個交易日賣超台股約 5,000 億元", "金管會：賣超為買賣差額，外資持股比重未明顯變化", "近期台股成交量維持約兆元，未見明顯萎縮"],
      watch: "主管機關以持股比重看外資動向，後續留意外資賣超是否收斂。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9910354",
      time: "2026-11-30 11:26"
    },
    {
      tag: "景氣",
      title: "台經院：10 月製造業景氣燈號連 6 黃紅燈，信號值 17.02 分",
      points: ["10 月信號值月增 0.56 分至 17.02 分，連續第 6 個月黃紅燈", "電腦電子光學製品業生產指數年增 130.6%，續亮紅燈；金屬製品業由綠燈轉黃紅燈", "紅燈產值比重由 27.77% 升至 31.66%，黃紅燈由 27.70% 降至 21.75%"],
      watch: "AI 仍是製造業主要動能，但 AI 資本支出回報疑慮與美國資料中心審查是變數。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9910429",
      time: "2026-11-30 11:46"
    },
    {
      tag: "利率",
      title: "植田和男釋升息訊號，市場押日銀 12 月升息機率約 87%",
      points: ["日銀下次會議 12/17～12/18；植田稱將在包括下次在內的每次會議做出決定", "日銀 9 月已將基準利率升至 1.25%，今年 6 月、9 月已兩度升息", "植田警告本會計年度末 CPI 年增率有超過 3% 的風險"],
      watch: "若 12 月再升息將確立約每季一次步調，留意日圓與套利資金動向。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9910266",
      time: "2026-11-30 11:03"
    },
    {
      tag: "焦點",
      title: "台股本周四大觀察：外資、匯率、AI 資本支出、晶片管制",
      points: ["10 月證券劃撥存款餘額由 4 兆 6,981 億元降至 4 兆 1,963 億元，減少 5,018 億元創最大單月減幅", "留意 AI 融資利差、大型 CSP 是否下修 2027 年資本支出", "法人引 Anthropic 文件：算力相關採購與租賃承諾約 9,009 億美元、10 月年化營收約 810 億美元"],
      watch: "外資賣超是否收斂、新台幣能否止貶，是判斷資金面改善的先行指標。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9910215",
      time: "2026-11-30 10:50"
    },
    {
      tag: "能源",
      title: "OPEC+ 未能敲定 2027 年產量政策，現行目標延至明年 Q1",
      points: ["伊拉克質疑產能評估（核定每日 490 萬桶），會議未列出明年各國配額", "現行產量目標延續至 2027 年第 1 季；部分成員要求明年 3 月底前再磋商", "將於 2027 年 6 月會議或提前依產能評估決定後續目標"],
      watch: "OPEC+ 內部分歧加深，油價供給面不確定性延長。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9910155",
      time: "2026-11-30 10:30"
    },
    {
      tag: "國際",
      title: "AI 買盤回流，韓股盤中漲 3.5%、日股早盤漲 1.71%",
      points: ["MSCI 亞太指數漲 1%；那斯達克 100 期指 +0.7%、標普 500 期指 +0.5%", "市場預期聯準會 12/9 會議升息一碼，本輪循環合計還有三次升息", "本周焦點：美國就業報告、黃仁勳出席參眾兩院聽證"],
      watch: "避險基金淨多單降至多年低檔，情緒小幅改善也可能引發回補買盤。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9909986",
      time: "2026-11-30 09:06"
    },
    {
      tag: "經濟",
      title: "智庫：新興經濟體 2034 年 GDP 占比估超過已開發國家",
      points: ["新興經濟體占全球 GDP 目前 39%，2034 年過 50%，2050 年升至 53%", "BRICS+ 占比由 28% 升至 2050 年 40%", "印度 2050 年經濟規模估 19.5 兆美元，約目前 5.5 倍；印尼、墨西哥擠進前十"],
      watch: "長期預測假設生產力差距縮小與貨幣升值，屬趨勢參考而非短期訊號。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9910060",
      time: "2026-11-30 09:51"
    },
    {
      tag: "產業",
      title: "AWS re:Invent 本周登場，在手訂單 5,800 億美元",
      points: ["re:Invent 2026 於美西 11/30～12/4 舉行，與輝達 GTC DC 同日開跑", "賈西：2027 年 AI 算力已全數預訂、2028 年多數訂完，在手訂單 5,800 億美元", "單一客戶占比不超過 1/4；市場關注 Trainium 3 部署與 Trainium 4 動向"],
      watch: "觀察 CSP 自研 ASIC 進度能否延續 AI 算力需求、緩解近期 AI 市況雜音。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11162/9909643",
      time: "2026-11-30 02:33"
    },
    {
      tag: "產業",
      title: "威剛陳立白：DRAM 2027 年仍供不應求，NAND 短期震盪",
      points: ["DRAM：2027 年供給增幅有限，至少明年上半年供給難滿足需求", "NAND：主要供應商 6～7 家，近期供貨增加、需求未同步轉強，現貨價可能小幅回落", "NAND 若企業級 SSD 需求於明年 Q2 前後放量，可望支撐下半年行情"],
      watch: "記憶體 DRAM 與 NAND 明年走勢可能分歧，留意報價與企業級 SSD 滲透率。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11074/9909415",
      time: "2026-11-30 01:10"
    },
    {
      tag: "能源",
      title: "全球汽柴油降價，各國央行通膨壓力減輕",
      points: ["美國平均汽油價格降至近每加侖 3.50 美元；歐洲汽油連降 9 周、累計降 15%", "IEA 估今年全球燃料日消費量年減約 300 萬桶；11 月初至明年 2 月底歐洲釋出至少 1,500 萬桶庫存", "彭博模型：油價每桶跌 20 美元，美國 CPI 升幅約減 0.4 個百分點"],
      watch: "煉油廠歲修延至明年，5 月用油旺季燃料價格仍有翻升風險，荷莫茲海峽情勢是關鍵。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9909655",
      time: "2026-11-30 02:46"
    },
    {
      tag: "期貨",
      title: "外資台指期淨空單增至 107,503 口，期貨商看盤整",
      points: ["11/27 台指期跌 129 點至 39,363 點，正價差 54.92 點", "三大法人淨空單增 2,949 口至 6,714 口；外資淨空單增 1,228 口至 107,503 口", "加權指數連兩日逼近 39,500 點未能站穩，成短線主要壓力"],
      watch: "外資續賣、新台幣偏貶，期貨商預期指數站回年線前以震盪整理看待。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9909505",
      time: "2026-11-30 00:52"
    },
    {
      tag: "國際",
      title: "南韓擬將股市穩定基金倍增至 20 兆韓元",
      points: ["五大銀行已承諾出資 4.7 兆韓元，考慮各自提高至上看 2 兆韓元", "基金規模可望由 10.76 兆韓元倍增至 20 兆韓元（約 150 億美元）", "韓股 6 月底今年漲幅達 116%，目前僅剩 17%"],
      watch: "韓股波動與 AI 題材高度連動，可作為觀察亞洲 AI 資金情緒的參考。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9909612",
      time: "2026-11-30 02:06"
    },
    {
      tag: "產業",
      title: "AI 詞元用量增 44 倍、支出僅增 7.6 倍，傑文斯悖論失靈",
      points: ["OpenRouter：2026 年迄今詞元使用量增 44 倍，總支出只增 7.6 倍", "需求彈性 Q3 由 5.5 降至 1.6，Q4 迄今再降至 1.2", "Anthropic 上周以 83 美元掛牌、一度飆至 115 美元，本周一度跌破發行價；OpenAI 隱含估值由 1.7 兆降至 1.2 兆美元"],
      watch: "企業用 AI 更講效率，算力需求強不等於營收同步放大，AI 模型與雲端估值面臨檢驗。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/123398/9907860",
      time: "2026-11-28 18:21"
    },
    {
      tag: "產業",
      title: "法國聲援荷蘭，反對美國 MATCH 法案擴大對中設備管制",
      points: ["MATCH 法案擬納入 12 月國防法案，管制可能擴及艾司摩爾 DUV 銷售與維修", "中國預估占艾司摩爾今年營收約五分之一", "歐盟貿易部長 30 日在布魯塞爾開會，美國貿易代表葛里爾遠距與會"],
      watch: "美歐對晶片設備管制分歧擴大，留意 30 日歐盟會議與國防法案進度對設備股的影響。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9907780",
      time: "2026-11-28 17:21"
    },
    {
      tag: "能源",
      title: "中油：11/30 起汽柴油價格不調整，汽柴油各吸收 5.5、5.3 元",
      points: ["92／95／98 無鉛每公升 31.2／32.7／34.7 元，超級柴油 29.9 元", "貨物稅減徵吸收汽油 3.7 元、柴油 2.1 元，中油再加碼吸收 1.8 元、3.2 元", "2/28 至 11/29 平穩措施期間，中油汽柴油合計擴大吸收約 363.9 億元"],
      watch: "中東局勢使國際油價高檔震盪，油價凍漲有助壓抑通膨，但中油吸收成本持續累積。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9907779",
      time: "2026-11-28 17:21"
    },
    {
      tag: "消費",
      title: "美國黑五網購 97 億美元年增 12.8%，門市人潮年減 2.4%",
      points: ["Adobe：截至美東周五 18:30 網購金額 97 億美元，年增 12.8%", "Passby：同期門市造訪人次年減 2.4%；82% 消費者打算控制節慶支出", "PwC 估今年節慶支出成長 5.4%，扣除通膨後 2.8%"],
      watch: "線上強、門市弱，消費韌性集中在高收入族群，科技股回檔恐削弱財富效果。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/123398/9907650",
      time: "2026-11-28 15:32"
    },
    {
      tag: "期貨",
      title: "台指期夜盤收 39,153 點跌 197 點，費半期貨夜盤跌 310 點",
      points: [
        "台指期夜盤收 39,153 點、跌 197 點；小台 39,177 點跌 173 點，微台 39,180 點跌 170 點",
        "電子期 2,428.75 點跌 19.3 點；台積電期貨 2,176 點小漲 1 點",
        "美國那斯達克 100 期貨 26,750 點跌 103 點、費城半導體期貨 8,980 點跌 310 點；黃金 US 期 3,647 點跌 21 點"
      ],
      watch: "美股現貨收高、台指期夜盤卻收黑，週一開盤能否守住 39,000 點、與夜盤落差如何收斂是觀察重點。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9906954",
      time: "2026-11-28 05:15"
    },
    {
      tag: "美股",
      title: "AI 股領科技股跌深反彈，費半大漲 4.69%",
      points: [
        "道瓊漲 591.99 點（+1.18%）收 50,774.94 點；S&P 500 漲 1.60% 收 7,297.49 點",
        "那斯達克漲 543.70 點（+2.31%）收 24,129.50 點；費半漲 411.845 點（+4.69%）收 9,186.707 點",
        "美光、超微、晟碟領漲，主要指數全數收高"
      ],
      watch: "記憶體與 AI 晶片股反彈力道強，能否延續將影響台股電子權值股的修復速度。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/123398/9906945",
      time: "2026-11-28 04:12"
    },
    {
      tag: "產業",
      title: "日韓整併輕裂廠、各國設貿易壁壘，石化供需有望改善",
      points: [
        "日本預計 2030 年前削減逾 25% 乙烯年產能；韓國規劃削減 270 萬～370 萬噸，約占全國產能 20%～28%",
        "印度 10/26 初判對中國 PVC 課每噸 83.72～143.82 美元臨時反補貼稅；歐盟、英國、巴西也在調查",
        "業者看東北亞乙烯供給收緊，有助 PVC 等中游產品報價獲得支撐"
      ],
      watch: "東北亞減產與對陸貿易壁壘若落實，石化報價回升將是 2027 年塑化族群的關鍵變數。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9906771",
      time: "2026-11-28 02:19"
    },
    {
      tag: "產業",
      title: "AI 貨物撐腰，亞太航空貨運費率回跌幅度有限",
      points: [
        "長榮航 3～10 月貨運營收年增 35%、10 月年增 46%；華航貨運營收年增 37%、單位收益增 44%",
        "AI 相關貨物占台美線貨運量 40～50%",
        "全球空運費率 5 月達頂峰每公斤 3.40 美元、年增 41%；10 月戰事降溫，年增幅降至 29%"
      ],
      watch: "空運費率明年趨向正常化，但 AI 貨運需求與美伊和談進度將決定回落幅度。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9906762",
      time: "2026-11-28 01:56"
    },
    {
      tag: "產業",
      title: "AI 代理搶攻美國購物旺季，導流量估翻倍",
      points: [
        "Adobe 預估今年購物旺季 AI 導向美國零售網站的流量將達去年 2 倍以上",
        "麥肯錫估 AI 購物助理 2030 年可在美國帶動 1 兆美元經濟活動",
        "今年美國數位廣告支出估 4,180 億美元；OpenAI 廣告業務年化營收已達 10 億美元"
      ],
      watch: "AI 應用由基礎建設轉向代理，CSP 資本支出若不放緩，伺服器代工鏈需求可望延續。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11162/9906752",
      time: "2026-11-28 01:09"
    },
    {
      tag: "期貨",
      title: "台指期夜盤震盪 549 點，21 點暫收 39,298 點小跌 52 點",
      points: [
        "夜盤 39,350 點平盤開出，一度下殺至 38,801 點、跌 549 點，隨後翻紅再回平盤附近整理",
        "那斯達克電子盤彈逾 500 點、道瓊電子盤漲逾 500 點；美光、SK 海力士大漲逾 5%",
        "日盤成交僅 6,660 億元；專家看量需回到 5 日均量 8,500～8,600 億元、價突破 11/24 高點 40,180 點"
      ],
      watch: "美股電子盤偏強但台指期夜盤人氣冷，價穩量縮格局下，年線附近仍是多空拉鋸區。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9906576",
      time: "2026-11-27 21:04"
    },
    {
      tag: "關稅",
      title: "路透：美新一輪關稅劍指北京，對中再加徵 20%",
      points: [
        "美方計劃在第一任期 25% 關稅之外，對中國再加徵 20%，為休兵協議同意上限；若休兵破局恐升至 40%",
        "最新措施約將關稅提高 7.5 個百分點；美中休兵協議 2027/1/10 到期，下月邁阿密將有今年第 4 次高峰會",
        "USTR 越南報告提及中國逾 250 次、歐盟調查逾 300 次；中國貿易順差可望連 2 年超過 1 兆美元"
      ],
      watch: "美方透過第三國施壓中國，12 月峰會與 1/10 協議到期前，關稅消息面波動可能升溫。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9906518",
      time: "2026-11-27 20:21"
    },
    {
      tag: "產業",
      title: "SCFI 終止連三跌，歐洲線運價大漲",
      points: [
        "SCFI 上漲 65.76 點至 3,569.54 點，周漲 1.9%",
        "遠東—地中海每 TEU 4,261 美元、周漲 15.9%；遠東—歐洲 2,435 美元、周漲 8.1%",
        "北美線續弱：美西每 FEU 6,357 美元、跌 5.3%；美東 8,262 美元、跌 5.9%"
      ],
      watch: "物流業者估 12 月中旬起北美線有望隨農曆年前出貨反彈，美中貿易政策仍是變數。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9906349",
      time: "2026-11-27 18:26"
    },
    {
      tag: "產業",
      title: "集邦：DRAM 合約價悲觀情境下明年 Q4 反轉向下",
      points: [
        "基礎情境：2027 年一般型 DRAM 漲幅逐季收斂、下半年持平，2028 年 Q1 起全面下跌",
        "悲觀情境：伺服器出貨成長提前於 2027 年減速，合約價自 2027 年 Q4 反轉，2028 年跌幅擴大",
        "變數：美國期中選舉後資料中心政策、輝達對 neocloud 融資、BIS 算力新規；2026～2028 年位元供給仍明顯成長"
      ],
      watch: "記憶體報價循環高點的時間點被提前討論，後續留意雲端業者資本支出與原廠擴產節奏。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9906327",
      time: "2026-11-27 18:10"
    },
    {
      tag: "外資",
      title: "外資連 10 賣、累計逾 5,004 億元，投信連 4 買",
      points: [
        "三大法人合計賣超 213.04 億元：外資及陸資賣超 296.28 億元、投信買超 85.19 億元、自營商賣超 1.95 億元",
        "外資賣超台積電 8,711 張；賣超榜首為主動中信台灣收益約 15 萬張，永豐金逾 4.3 萬張居次",
        "台股週線大漲 3,274 點，但成交量縮"
      ],
      watch: "指數週線反彈但外資提款未停，買賣超集中在 ETF 與金融股，籌碼面仍偏內資撐盤。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9906300",
      time: "2026-11-27 17:54"
    },
    {
      tag: "大盤",
      title: "台股收漲 156 點，台積電尾盤萬張買單拉抬",
      points: [
        "收 39,308.08 點、漲 156.27 點（0.39%），成交 6,661 億元；盤中高 39,495 點、低 38,890 點",
        "台積電收 2,180 元、漲 35 元，最後一盤迸出萬餘張買單，指數由黑翻紅",
        "上漲 451 家、下跌 639 家；光電跌 2.17%、金融跌 1.03%"
      ],
      watch: "跌多漲少，指數靠台積電撐住，年線 39,648 點還沒站上。下週行事曆：12/1 黃仁勳眾議院閉門訪談、12/3 參議院聽證；12/8～9 FOMC，市場預期升息 1 碼。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9905754",
      time: "2026-11-27 13:58"
    },
    {
      tag: "期貨",
      title: "12 月台指期收 39,363 點跌 129 點，正價差縮至 55 點",
      points: [
        "成交 59,330 口；與現貨相比正價差 54.92 點（前一日 303 點）",
        "台積電期貨收 2,175 點、漲 16 點；美國費城半導體期貨漲 364.5 點"
      ],
      watch: "正價差一天少了約 250 點，期貨追價意願降溫，選前偏觀望。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9905858",
      time: "2026-11-27 14:21"
    },
    {
      tag: "外資",
      title: "外資 11 月賣超台股 1.09 兆元，創單月紀錄",
      points: [
        "約 331 億美元，超過 10 月的 9,940 億元；新台幣本月貶約 1.5%，落後亞洲貨幣",
        "台股較 10/6 高點回落約 21%、本月跌約 13%",
        "那斯達克 100 期指盤前漲 2.5%，韓股大漲逾 4%"
      ],
      watch: "亞洲科技股開始有逢低資金，但外資賣壓未停；外資何時停止賣超，是判斷反彈或落底的關鍵。",
      source: "經濟日報（彭博）",
      url: "https://money.udn.com/money/story/123398/9905693",
      time: "2026-11-27 13:17"
    },
    {
      tag: "產業",
      title: "美國封堵中國「遠端租算力」漏洞",
      points: [
        "中國約 24% 的 AI 算力來自租用海外資料中心，約 22% 來自走私",
        "新規溯及既往：已出租算力給中國客戶的業者，須在 90 天內（明年 2 月底前）取得許可，否則放棄中國客戶",
        "業者已在馬來西亞等地投資逾 300 億美元蓋資料中心，未來可能轉租美國企業"
      ],
      watch: "東南亞資料中心客戶可能由中國轉向歐美，台灣伺服器供應鏈的出貨地與節奏要跟著觀察。",
      source: "經濟日報（華爾街日報）",
      url: "https://money.udn.com/money/story/5599/9905743",
      time: "2026-11-27 13:37"
    },
    {
      tag: "產業",
      title: "AI 機櫃升級、伺服器換代，連接器與線束需求 2027 年喊衝",
      points: [
        "法人估 2027 年美國五大 CSP 資本支出年增 46%；通用伺服器出貨年增 29%；AI ASIC 出貨 1,325 萬顆、年增 83%",
        "機櫃功率提升：Power Whip 由 60A 升級至 100A，Busbar 須承載更大電流",
        "AMD Venice 2027 年滲透率估 20%、Intel Oak Stream 10%～15%，帶動 CPU Socket、PCIe 連接器需求"
      ],
      watch: "AI 投資從晶片擴散到電源、線束、連接器等基礎建設零組件。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9905361",
      time: "2026-11-27 11:25"
    },
    {
      tag: "產業",
      title: "301 稅率估 15%，工具機業：不怕競爭，關注匯率",
      points: [
        "台灣 15% 與日本、韓國持平；中國有效稅率可能由 19.9% 升至 24%～25%",
        "業者指日圓、韓元貶幅大於新台幣，匯率競爭條件相對吃虧"
      ],
      watch: "傳產對關稅大致可承受，真正變數是匯率；新台幣若升值，出口毛利會受壓。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9905390",
      time: "2026-11-27 11:32"
    },
    {
      tag: "產業",
      title: "美擬擴大對中晶片設備禁令，荷蘭表態抵制",
      points: [
        "美國會 MATCH 法案最快下個月納入國防授權法案，將 ASML 的 DUV 曝光機也納入限制",
        "中國約占 ASML 今年銷售額 20%；荷蘭正與歐盟、德國、法國聯手阻擋"
      ],
      watch: "美歐在晶片管制上的摩擦升溫，半導體設備鏈的供需與報價可能受影響。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9905405",
      time: "2026-11-27 11:36"
    },
    {
      tag: "產業",
      title: "「晶片美元」時代：半導體出口首度超越石油",
      points: [
        "德銀：截至 2026 年 Q1 一年累計，半導體出口約 1.61 兆美元，超過油氣 1.53 兆美元；Q2 為 1.6 兆對 1.47 兆",
        "荷莫茲海峽每日石油運量由 2,160 萬桶降至 490 萬桶，暴跌近 77%",
        "費城半導體指數上週重挫逾 17%，為 25 年來最慘單週"
      ],
      watch: "晶片出口國資金可能回流美國科技股，帶來更強成長，也帶來更大波動。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9905317",
      time: "2026-11-27 11:06"
    },
    {
      tag: "利率",
      title: "ECB 新總裁偏鴿，市場仍押 12 月升息",
      points: [
        "歐元區 10 月通膨 4%，為 ECB 目標的兩倍；戴柯斯將接任 2 月 7 日卸任的拉加德",
        "交易員加碼押注 ECB 12 月升息；歐元兌美元接近 19 個月低點"
      ],
      watch: "歐美同處升息循環，美元偏強，對新台幣與外資匯出是壓力。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9905445",
      time: "2026-11-27 11:53"
    },
    {
      tag: "大盤",
      title: "台股盤中漲逾 300 點，遇年線反壓漲勢收斂",
      points: [
        "盤中最低跌破 38,900 點、最高漲逾 340 點至 39,495 點，上下震盪約 600 點；年線約 39,648 點",
        "11:33 加權指數漲 219 點至 39,371 點；上櫃指數跌 1.29%",
        "台積電漲 25 元至 2,170 元；低軌衛星、無人機強，PCB、光通訊弱（大立光挫逾 6%、聯亞跌停）"
      ],
      watch: "大盤漲、櫃買跌，資金集中權值股與題材股；能否站上年線 39,648 點是今天關鍵。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9905427",
      time: "2026-11-27 11:45"
    },
    {
      tag: "匯率",
      title: "新台幣早盤閃現 33 元，午盤暫收 32.98 元",
      points: [
        "開盤 32.92 元，早盤最低 33.007 元",
        "午盤暫收 32.98 元、貶 3.3 分，成交金額 7.65 億美元"
      ],
      watch: "新台幣在 33 元關卡拉鋸，外資匯出壓力仍在。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9905526",
      time: "2026-11-27 12:21"
    },
    {
      tag: "金控",
      title: "10 月金控獲利月減 31.8%，國泰金、台新新光金逆勢月增",
      points: [
        "13 家金控前 10 月合計賺 6,679.88 億元、年增逾三成創同期新高；10 月單月月減 31.8%，為今年最低",
        "國泰金 10 月賺 90.9 億元、月增 35.3%，前 10 月 EPS 7.56 元；台新新光金前 10 月賺 692 億元、年增 141%",
        "台股 11 月至今跌約 13%，金控 11 月獲利恐再探低"
      ],
      watch: "國泰金、台新新光金、第一金今天下午法說，聽明年獲利展望與股債配置。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9905446",
      time: "2026-11-27 11:53"
    },
    {
      tag: "經濟",
      title: "11 月消費者信心 65.91 點，連 2 個月下滑",
      points: [
        "月減 0.36 點；「投資股票時機」32.86 點、月減 3.0 點，是 6 項分項中唯一下滑",
        "台經中心：AI 面臨投融資疑慮、民主黨綠電立場、晶片管制 3 大結構性轉變，看「短空長多」"
      ],
      watch: "調查期間 11/18～21 未涵蓋黃仁勳回任，下個月才看得出信心是否回溫。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9905527",
      time: "2026-11-27 12:21"
    },
    {
      tag: "大盤",
      title: "台股開高翻黑，多空激戰 39,000 點",
      points: [
        "開盤漲 16.76 點、以 39,168.57 點開出，盤中一度漲約 230 點，隨後一度跌約 145 點",
        "台積電以 2,145 元平盤開出；聯發科開高走低、台達電轉弱，金控股疲軟",
        "健策、奇鋐、華通等個股力守多方"
      ],
      watch: "今天是選前最後交易日，追價買盤偏觀望，先看 39,000 點與 5 日線能否守住。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9905052",
      time: "2026-11-27 09:18"
    },
    {
      tag: "產業",
      title: "輝達暫停東南亞伺服器出貨，法人：暫不影響台廠 AI 供應鏈",
      points: [
        "停止出貨馬來西亞、新加坡、泰國、印尼；輝達 2025 年經新加坡子公司認列營收 1,040 億美元、年增 72%",
        "受影響較大的是 Dell、Supermicro、HPE 等品牌廠，大型雲端業者影響相對小",
        "ODM 訂單未見調整、AI 資本支出未下修，法人續看好鴻海、廣達"
      ],
      watch: "短期影響小，中長期要看 AI 投資會不會因管制放緩。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9905067",
      time: "2026-11-27 09:26"
    },
    {
      tag: "產業",
      title: "台積電德國廠預計 2027 年底投產",
      points: [
        "歐積電（ESMC）由台積電與英飛凌、博世、恩智浦合資，首座晶圓廠 9 月完成廠房主體結構",
        "明年估有 500 至 800 名台灣人才赴德國薩克森邦；德勒斯登近兩年增加近 80 戶台灣家庭"
      ],
      watch: "主要供應歐洲車用與工業晶片，屬台積電海外布局進度，對短線股價影響有限。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9905023",
      time: "2026-11-27 09:00"
    },
    {
      tag: "焦點",
      title: "盤前：台股站上 5 日線，短線震盪築底",
      points: [
        "11/26 收 39,151.81 點、漲 956.38 點，93 檔漲停；電子零組件類股漲 8.31%",
        "外資台指期淨空單 106,275 口、增 583 口；融資餘額 4,344.84 億元",
        "KD、RSI 低檔翻揚，MACD 綠柱縮小；上檔仍有均線反壓"
      ],
      watch: "收盤守住 5 日線才有機會挑戰年線；外資期現貨都站賣方，避免過度槓桿。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9904990",
      time: "2026-11-27 08:34"
    },
    {
      tag: "焦點",
      title: "11/27 今日焦點：景氣燈號、Q4 GDP 預測、三大金控法說",
      points: [
        "國發會公布 10 月景氣對策信號；主計總處公布第 4 季經濟成長率預測",
        "法說會：國泰金、第一金、台新新光金，另有新纖、力麗、中再保等",
        "國際：東京 11 月 CPI、美國黑五購物節（美股提前收盤）",
        "中國大陸公布 10 月工業企業利潤，另有中美人工智慧對話"
      ],
      watch: "美股昨天感恩節休市、今天提前收盤，國際量能偏低，台股今天比較會看國內數據和金控法說。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9904927",
      time: "2026-11-27 07:09"
    },
    {
      tag: "期貨",
      title: "台指期夜盤收 39,492 點平盤，39K 多空拉鋸",
      points: [
        "11/26 夜盤台指期收 39,492 點，平盤作收；盤中最高 39,559 點、最低 39,008 點",
        "電子期收 2,427 點，跌 16.25 點；半導體 30 期收 12,796 點，跌 72 點",
        "日盤收盤正價差 303.19 點，期貨法人看短線震盪整理"
      ],
      watch: "美股休市沒有方向可參考，夜盤守住 39,000 點。正價差偏高，若外資空單不回補，開盤後價差可能收斂。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9904852",
      time: "2026-11-27 05:14"
    },
    {
      tag: "關稅",
      title: "科技業躲過 301 關稅，傳產與東南亞台廠壓力大",
      points: [
        "豁免：AI 伺服器、智慧手機、PC、晶片及大部分半導體設備",
        "未豁免：耳機、鋰離子電池、基地台、印表機、電視、電玩主機（多由中國大陸出口）",
        "傳產輸美關稅恐由 10% 升到 15%，工具機對日韓的關稅優勢歸零",
        "東南亞：越南擬課 35%、印尼與柬埔寨 18%，成衣、製鞋台廠受衝擊最大"
      ],
      watch: "電子權值股過了 301 這關，下一關是半導體 232 條款。傳產和東南亞設廠的台廠，接單壓力會比較明顯。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9904656",
      time: "2026-11-27 03:43"
    },
    {
      tag: "產業",
      title: "台積電德州設廠細節曝光，供應鏈跟進赴美",
      points: [
        "台積電已向美國德州政府申請設廠，傳擬投資 226 億美元建 2 奈米廠（依標題整理）",
        "聯合再生、中美晶將跟進德州設太陽能模組廠，搶台積電園區綠能工程",
        "中砂、環球晶等 12 檔擴產概念股 11/26 轉強"
      ],
      watch: "赴美擴產對台積電是長期題材，但會增加資本支出、壓縮毛利率，可以觀察法人怎麼調整目標價。",
      source: "經濟日報、永豐金證券",
      url: "https://money.udn.com/money/story/5612/9904789",
      time: "2026-11-27 00:34"
    },
    {
      tag: "利率",
      title: "美國 10 月 PCE 年增 3.8% 符合預期，Fed 12 月升息仍是主流看法",
      points: [
        "美國 10 月個人消費支出物價指數（PCE）年增 3.8%，符合市場預期",
        "國際金價回到每英兩 3,500 美元之上，但升息預期壓抑漲勢",
        "台股法人認為，Fed 可能還有 3～4 碼的升息空間",
        "高盛：聯準會 12 月仍將升息（依標題整理）"
      ],
      watch: "通膨沒有超出預期，市場沒有恐慌，但 3.8% 仍高。升息循環還沒結束，對高估值的 AI 股是壓力。",
      source: "經濟日報、三立新聞",
      url: "https://money.udn.com/money/story/11113/9904356",
      time: "2026-11-26 22:51"
    },
    {
      tag: "外資",
      title: "台股收漲 956 點，外資仍賣超 491.81 億元、連 9 賣",
      points: [
        "加權指數收 39,151.81 點，漲 956.38 點",
        "外資賣超 491.81 億元，連續 9 個交易日賣超；自營商結束連 8 賣，轉為買超",
        "外資單日賣超台玻 81,442 張最多，台積電、聯電也遭大賣",
        "三大法人合計賣超 132.65 億元"
      ],
      watch: "指數大漲但外資還在賣，主要靠內資撐盤。外資何時停止賣超，是反彈能不能延續的關鍵。",
      source: "經濟日報、永豐金證券",
      url: "https://money.udn.com/money/story/5607/9904107",
      time: "2026-11-26 17:47"
    },
    {
      tag: "期貨",
      title: "12 月台指期收漲 1,332 點，由逆價差轉為正價差",
      points: [
        "台指期收 39,455 點，漲 1,332 點；現貨收 39,151.81 點，正價差約 303 點",
        "電子期收 2,443.25 點，漲 122.85 點，正價差 23.4 點",
        "11/25 台指期還是逆價差約 133 點，一天內轉為正價差"
      ],
      watch: "期貨漲幅大於現貨、轉為正價差，代表短線情緒轉樂觀。但外資期貨空單還沒明顯回補，要留意正價差能不能維持。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9903563",
      time: "2026-11-26 14:02"
    },
    {
      tag: "利率",
      title: "科技股跌勢若擴大，Fed 主席華許面臨升息或暫停的抉擇",
      points: [
        "「Fed 傳聲筒」蒂米羅斯：若本月科技股跌勢擴大，華許要在履行抗通膨承諾與暫停升息之間做選擇",
        "英國央行三位官員表示，能源價格推升通膨的風險不容忽視，為 12 月升息保留空間",
        "華南金首席經濟學家蕭玉美認為，台灣央行不排除年底前升息（依標題整理）"
      ],
      watch: "全球央行偏鷹，但股市修正可能讓 Fed 放慢腳步。升息預期一旦鬆動，美元與股市都會跟著反應。",
      source: "經濟日報、鉅亨網",
      url: "https://money.udn.com/money/story/5599/9904250",
      time: "2026-11-26 19:01"
    },
    {
      tag: "關稅",
      title: "美國 301 關稅擴及 14 個經濟體，越南最高 35%",
      points: [
        "美國擬依 301 條款對 14 個經濟體加徵關稅，越南稅率最高，恐達 35%",
        "印度貿易產業商會估計，可能損失 50 萬個工作機會",
        "分析師：越南、印度是蘋果供應鏈重鎮，台廠在當地的隱形成本更難承擔"
      ],
      watch: "台灣的 15% 相對溫和，但在越南、印度設廠的台廠可能受衝擊，要留意蘋果供應鏈的個股。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5612/9904321",
      time: "2026-11-26 19:55"
    },
    {
      tag: "產業",
      title: "美國收緊 AI 晶片出口管制，東南亞資料中心投資恐放緩",
      points: [
        "美國加強先進 AI 晶片出口管制，防堵中國企業透過東南亞資料中心取得晶片",
        "馬來西亞、新加坡、泰國、印尼的資料中心業者受衝擊最大",
        "惠譽：亞太區資料中心投資將減緩，依賴中國客戶的新雲端業者信用壓力最大"
      ],
      watch: "東南亞是 AI 伺服器出貨的重要市場之一，台灣伺服器供應鏈的出貨節奏可能受影響。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9904362",
      time: "2026-11-26 20:27"
    },
    {
      tag: "大盤",
      title: "台股前一天重挫 1,926 點，今天盤中強彈逾千點",
      points: [
        "11/25 盤中最低 36,681 點（最多跌 3,440 點），收 38,195 點，跌 1,926 點",
        "11/25 權值股：台積電 −3.58%、鴻海 −8.83%、聯發科 −10%（跌停）",
        "11/26 盤中最高 39,396 點，漲 1,201 點；台積電最高 2,165 元",
        "新台幣午盤升 1.76 角，站回 32 元，股匯雙漲"
      ],
      watch: "兩天內先跌 3,440 點、再從低點彈 2,715 點，波動極大。法人認為短線會在前低附近反覆震盪。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9903283",
      time: "2026-11-26 12:17"
    },
    {
      tag: "期貨",
      title: "台指期夜盤殺逾 2,000 點後大 V 翻紅，外資淨空單創新高",
      points: [
        "11/25 夜盤一度跌約 2,190 點、跌破 36,000 點，終場反彈收漲 274 點",
        "台積電 ADR 收跌近 2%，輝達跌 3.9%；道瓊由跌轉漲逾千點",
        "外資台指期淨空單 11/25 再創歷史新高（報導未提供口數）"
      ],
      watch: "外資空單居高不下，反彈時要看空單有沒有回補，這是判斷籌碼方向的關鍵。",
      source: "經濟日報、Yahoo股市",
      url: "https://money.udn.com/money/story/11112/9902022",
      time: "2026-11-26 07:23"
    },
    {
      tag: "期貨",
      title: "11/25 期交所日盤：台指期跌 2,262 點，比現貨跌更多",
      points: [
        "台指期收 38,062 點，跌 2,262 點；微台指收 38,052 點，跌 2,272 點",
        "現貨收 38,195 點，台指期逆價差約 133 點",
        "金融期收 3,188 點，跌 261 點；電子期收 2,340.4 點，跌 143.15 點",
        "富櫃 200 期貨收 12,250 點，跌 685 點"
      ],
      watch: "期貨跌幅大於現貨、出現逆價差，代表市場對後市偏保守。逆價差收斂或擴大，可以看出空方力道的變化。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11112/9901085",
      time: "2026-11-25 14:00"
    },
    {
      tag: "外資",
      title: "外資 11/25 賣超台股 1,236.55 億元",
      points: [
        "外資單日賣超 1,236.55 億元，自營商與融資賣壓同步出籠，市場「多殺多」",
        "台玻是外資買超前十大中唯一個股，獲買超近 2.48 萬張",
        "11/26 台玻卻逆勢跌逾 3%，玻纖布族群富喬、南亞、德宏盤中大漲逾 5%"
      ],
      watch: "外資現貨大賣、期貨空單又創新高，兩邊方向一致，短線籌碼偏空。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9903000",
      time: "2026-11-26 11:05"
    },
    {
      tag: "匯率",
      title: "新台幣 11/25 重貶破 33 元，外匯成交創史上第三大量",
      points: [
        "11/25 新台幣收 33.126 元，重貶 1.87 角",
        "外匯市場成交 63.62 億美元，歷史第三大量",
        "11/24 盤中一度觸及 33 元，收 32.939 元",
        "11/26 午盤反彈 1.76 角，回到 32 元區"
      ],
      watch: "新台幣急貶通常代表外資匯出，匯率是觀察外資動向的即時指標。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/11113/9902027",
      time: "2026-11-25 23:51"
    },
    {
      tag: "關稅",
      title: "美國公布對台 301 調查：稅率 15% 不疊加，半導體豁免",
      points: [
        "對台建議稅率最高 15%，不疊加最惠國（MFN）稅率，也不疊加強迫勞動 301 關稅",
        "提議豁免：晶片與半導體設備、電腦、手機與網通設備",
        "報告保留日後加稅的空間"
      ],
      watch: "最大的不確定性暫時落地，但還有加稅伏筆，關稅消息仍會左右台指期。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5599/9903067",
      time: "2026-11-26 11:25"
    },
    {
      tag: "利率",
      title: "利率期貨反映 Fed 12 月升息機率約 97%",
      points: [
        "利率期貨反映聯準會 12 月升息機率約 97%",
        "美元指數從近 20 個月高點回落，AI 股回檔引發美國成長疑慮",
        "美銀 2027 年展望：預估 Fed 還會再升息 3 次",
        "南韓央行升息，利率來到兩年新高"
      ],
      watch: "接下來看 10 月 PCE 物價指數。通膨數據會影響升息預期，進而牽動美元與新台幣。",
      source: "經濟日報、鉅亨網",
      url: "https://money.udn.com/money/story/11113/9902028",
      time: "2026-11-25 23:51"
    },
    {
      tag: "產業",
      title: "研調：2027 年 AI 先進封裝由台積電主導，CoWoS 外溢封測廠",
      points: [
        "2027 年全球高階雲端 AI 加速器出貨預估 2,600 萬顆",
        "其中 85.8% 採台積電封裝，CoWoS-L 單一方案占 54.6%",
        "CoWoS 滿載，訂單外溢到日月光（含矽品）、艾克爾，封測（OSAT）需求增 5.5 倍"
      ],
      watch: "台積電是加權指數權重最大的個股，AI 需求展望是支撐台指期中長期走勢的核心。",
      source: "經濟日報（DIGITIMES 研究）",
      url: "https://money.udn.com/money/story/5612/9902945",
      time: "2026-11-26 10:47"
    },
    {
      tag: "產業",
      title: "SpaceX 獲准部署百萬顆衛星，台股低軌衛星 14 檔漲停",
      points: [
        "美國 FCC 核准 SpaceX 最多部署 100 萬顆衛星，打造太空 AI 資料中心",
        "11/26 台股低軌衛星族群 14 檔盤中一度漲停，包括台光電、華通、昇達科"
      ],
      watch: "目前還是題材階段，台廠能不能真的拿到新一代衛星訂單，才是後續關鍵。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5607/9902955",
      time: "2026-11-26 10:49"
    },
    {
      tag: "產業",
      title: "AI 電力需求爆發，華城訂單看到 2030 年，重電族群走強",
      points: [
        "華城：產能全開仍供不應求，台中新廠還沒完工產能就已被訂光，訂單能見度到 2030 年",
        "11/26 重電族群中興電、士電、東元、亞力、華城盤中漲逾 3%"
      ],
      watch: "AI 資料中心帶動電網升級，重電被法人視為「進可攻、退可守」的族群。",
      source: "經濟日報",
      url: "https://money.udn.com/money/story/5710/9901930",
      time: "2026-11-26 10:56"
    }
  ]
};
