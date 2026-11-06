# REVIEW_公版v1.1.0｜二次審查（Codex＋Figwright，唯讀）

狀態：二次審查完成，待 lead 用不同工具複核發現與證據不足項。本檔已逐列保存。只修改本檔，未修改 Figma、未發留言、未執行 git。

讀到的 Skill：v2.10.0（本 repo 正本，與 TASK_SPEC 一致）｜Figwright：server／plugin v0.7.0
時間（Asia/Taipei）：2026-11-06 開始 10:01:47（首次 Figwright 連線起算）；11:46 接續；結束 11:57（中間包含中斷等待，非連續工作時間）
用量：截至第 2 次中斷，Figwright **71 次**（含參數錯誤 1 次、逾時 0 次）；成功截圖 **30 張／6 次呼叫**，另 1 次截圖呼叫因 nodeIds 含 null 在參數驗證時失敗，未產生圖片。
中斷：**2 次**。11:46 接續時工具記憶體已清空，以下沿用對話中已回傳的證據；未保存的中間資料不當成已核實結論。
最終用量：累計 **89 次**＝中斷前 71＋續作 18（參數錯誤仍為 1、逾時 0）；截圖仍為 **30 張／6 次成功呼叫**，總截圖呼叫 7 次含上述失敗。未達 150 次預算。續作連線檢查發現同時開著另一檔，僅讀連線清單，隨即 use_file 再綁公版 session；六頁清單與版號探針均再次符合。未讀取客戶檔的設計節點。
連線：先前 ping 成功；list_files 僅有 `公版_UI設計系統`；use_file 綁定 session `id-mw4bqhf6-5yxprkqo`；六頁 ID 與規格一致；探針 `11025:4` 的 characters 為「v1.1.0｜2026-11-05｜不屬於任何客戶，新專案一律 Duplicate 本檔，不發佈成 Team Library」。圖層名稱仍留舊版文字，判讀版號以 characters 為準。
試做：`get_design_context(nodeId="9287:5696", detail="compact", depth=2)` 成功；序列化工具回傳長度 **18,961 字元**（不是 byte 數）；55 個 icon、12 個 illustration，後以 Section 節點樹確認。

續作限制（使用者追加）：`get_nodes_info` 每次最多 5 節點；不再讀展示 Section `11173:1183` 或 Guide 群；畫面只讀 TASK_SPEC 的 8 張代表畫面；design-context 先 compact、depth ≤ 2。空陣列不視為不存在。

中斷前範圍：元件庫 14 區完整節點樹合計 12,900 節點／2,502 實例；8 張代表畫面 3,001 節點／940 實例。曾讀展示 Section 的 compact depth 1 外層結構及 63 個 Guide（當時單次超過續作新增的 5 節點限制），不再重讀或擴大。Archive 僅查遠端主元件及業務字樣。需求來源 `11011:1454`、風格提案 `11011:1455` 的 `scan_nodes_by_types(types=[INSTANCE,COMPONENT,TEXT])` 曾各回空陣列，**不據此宣告兩頁為空或違規數為 0**；尚未取得各頁 Section ID，不能以頁面 ID 冒充 Section 呼叫 design-context，列入需要決定。

## 結論

- Q1～Q15、D1～D8 共 23 列：**成立 14、部分成立 9、不成立 0、整列證據不足 0**。部分成立中仍含未證實的子項，例如 G14 內部組合、變數說明與全展示範圍，不能當成完整通過。
- **有條件接受作為新專案起點。** 批 7 的指定修正仍在，代表畫面的主要布局可用；正式採用前，優先以不同工具釐清 RV-5 的 P1 屬性引用風險，並決定 List 的元件組關係、元件組外框補綁與字級例外。未覆核的畫面與空陣列頁面保持未驗證，不宣告整檔全 0。
- 補充 **5 項**（3 項讀值／結構差異、1 項規格邊界、1 項待獨立工具複驗），需要決定 **7 項**。所有發現均未修改；未製造原規格以外的解法或新例外。
- 展示畫面內部只讀指定 8 張；固定框架在讀取範圍內為本地實例（例如 Sidebar 11255:9895、Nav bar 11242:7227），未見新增的整塊文字意外裁掉。S03 備註與 M S05 連結的省略／固定欄遮邊是有限寬度呈現，未僅憑截圖判定故障；未執行互動、任意寬度或長文字壓力測試。

## 逐列

| # | 判斷（成立／部分成立／不成立／證據不足） | 證據（節點、讀到的值、用的工具與參數） | 嚴重度 | 修法風險 |
|---|---|---|---|---|
| Q1 | 部分成立 | 中斷前 get_node 逐一限定 14 區＋8 張代表畫面；主元件 ID 對照 get_local_components(nodeId=9169:1260) 的 836 個本地主元件／88 個元件組。2,502＋940 個實例均找到本地主元件；Archive scan_nodes_by_types(root=11011:1456) 另讀 940 個實例，也均在本地清單。未覆核其餘展示畫面的 6,342 個實例，不能把抽查推成整個展示 Section 的 0。 | P1（若發現遠端；本次未見） | 不可直接換主元件；需先保存覆寫內容。 |
| Q2 | 部分成立 | get_variable_defs 回 266 個本地變數；14 區＋8 代表畫面 get_node 回傳的節點 boundVariables 均能對上本地 ID，未知 ID 0。涵蓋 15,901 節點，未對其餘展示畫面重掃；未把未抽查範圍宣告為 0。 | P1（若發現外部綁定；本次未見） | 重綁須驗證 Light／Dark 別名及實際色值。 |
| Q3 | 部分成立 | get_styles 回本地 paints 2、texts 23、effects 7、grids 0；14 區＋8 代表畫面節點 styleIds 均對上該清單，未知 ID 0。此結果不涵蓋其餘展示畫面，也不聲稱已逐段重驗所有 mixed text segments。 | P1（若發現外部樣式；本次未見） | 替換樣式可能改字寬／換行／陰影，需視覺複驗。 |
| Q4 | 部分成立 | scan_text_nodes 每次以 14 區或 8 張代表畫面 ID 為 root，合計 4,170 個文字節點；搜尋慈濟、欣晨、萬事通、iTrade、復華、行政、法務及 .com／.tw／www.／http，排除 example.com 後無命中。local components 的名稱／說明另查指定客戶字詞亦無命中；Archive 的 1,639 筆 INSTANCE／COMPONENT／TEXT 結果未見客戶字詞。未逐一讀全部屬性預設值與 QA 原始 21 詞全集，故不宣告與原報告全範圍等價。需求來源、風格提案空陣列未算 0，見 ND-5。 | P1（若有客戶資料殘留；本次未見） | 不要刪除中性範例網址或把一般業務範例誤判成客戶資料。 |
| Q5 | 部分成立 | 8 代表畫面的 get_node：以 componentPropertyReferences.characters 對照同一實例 TEXT property；祖先與自身 visible、opacity 均納入顯示判斷。實際比對 81 對可見文字，差異 0；24 個元件族各取到 2 個有可見綁定文字的實例，5 族只有 1 個（Date range、Pagination、Image preview、Textarea、Upload）。Nav bar／Bottom action bar／Steps 在這批畫面的 TEXT 屬性不呈現於可見文字，未當成通過。抽樣不足見 ND-6。 | P1（若文字不同步；本次未見） | 不能僅按屬性值重寫整個實例；會覆蓋情境資料。 |
| Q6 | 部分成立 | label-wrap 11331:22280／22281 的 gap、四內距、四角皆有 token；上內距 2→VariableID:687:17866，其餘 0→687:17878，四角→9779:39612。Layout=List 11291:735 的框亦已綁定；另抽 Progress 11130:2106、Timeline item 11118:1631、Transfer 11157:3342、Slider 11157:3579、Chart card 11165:3571，未見主元件內非實例 frame／component／slot 的未綁值。補綁本身成立；但 48 個元件組外框仍為未綁圓角 5，見 RV-1；原掃描漏掉頂層 COMPONENT_SET，不能將結果解讀成 Skill §6 全範圍 0。 | P2 | 補綁組外框低風險；List 結構差異另見 RV-2，不可順手搬動。 |
| Q7 | 成立 | 14 區 get_node 樹排除巢狀實例，使用基準掃描相同的預設名稱規則（Frame／Rectangle／Vector／Group 等）檢查，命中 0；03 Icon 55 個 icon 內層讀到 Geometry / Scale／path。重點 03、06、07、09、12 均已讀。成立限本次元件庫範圍。 | P3（無新增缺陷） | 改內層名可能影響換圖示後覆寫保留，勿只看名稱就批次改。 |
| Q8 | 成立 | 14 區＋8 代表畫面中，不帶 visible 屬性控制的隱藏節點逐一對照自己的主元件來源。32 筆候選均繼承來源 visible=false，如 Check 9328:513／518、Leading icon 9253:1505、Grip 11119:1595、Filter footer 9879:1126、Applied filters 9879:1127；未見本次範圍內來源可見卻被實例手動隱藏的情形。 | P2（無新增缺陷） | 勿把主元件預設隱藏層強制顯示；會改變既有狀態。 |
| Q9 | 成立 | 14 區 get_node 對非巢狀實例 TEXT 查 styleIds.text，僅 9413:738、9413:740、11024:1010 三個 Guide 標題未套樣式，符合 S80 已核准例外；03、06、07、09、12 區沒有新增命中。此項是節點層級檢查，不取代 mixed text segments 全段掃描。 | P3（核准例外） | 不應未經決定就給 96 Bold Guide 強套一般 UI 樣式。 |
| Q10 | 部分成立 | 已逐項對照 G01～G44，對照表見下。get_local_components(root=元件庫) 回 836 主元件／88 組及變體軸；14 區節點樹、代表畫面與 Input／table/cell／Toast API 補證：43 項可確認對應資產或組合存在；G14 僅有中斷前外層畫面名稱證據，未讀非代表 S08 內部 Modal，不能完整複核。存在不等於已測試互動／所有狀態。Stat group List 的紀錄差異另列 RV-2。 | P2（完整性證據；未發現 G 項確定缺件） | 不因名稱與盤點用詞不同而重建元件；補讀 G14 需先由 lead 決定範圍。 |
| Q11 | 成立 | 沿用中斷前 get_design_context(11173:1183, compact, depth=1) 的外層結構及 Guide 文字讀回：66 畫面（W43／M23）、63 Guide；組別 y 依序 400、2300、4850、6998、10731、13680、16247、18166、20250、22570、24731、26631、29117。每組起點距前組最底畫面 400；情境 Guide 與畫面語意一致（如圖片預覽／圖片預覽開啟）。依續作新限制不再讀 Section 或 Guide；此列證據時點是中斷前。 | P3（無排列缺陷） | 只改排列仍需檢查群組最底邊，不宜逐張套固定高度；矮於 900 的兩張另見 RV-4。 |
| Q12 | 成立 | get_nodes_info 的 11025:4 characters 是 v1.1.0｜2026-11-05；11025:10 有 Label=Top／Left、Geometry / Scale / path、12 字例外三條；11025:17 共 12 個編號且第 12 點指定展示 S01～S13 起手；11025:20 以 v1.1.0 變更紀錄開頭；11025:7 提及 12 Chart & Statistic。續作另以單節點再次確認版號。 | P3（無版本同步缺陷） | 文字內容已更新；舊圖層名稱不是舊版本證據。12 字例外與現況的範圍差異見 RV-3。 |
| Q13 | 部分成立 | 中斷前 8 代表畫面的可見 12px 文字共 7 個：W S05 三個 Badge 計數、M S05 三個 Badge 計數及瀏覽器工具列分頁數「1」（I11242:7431;11023:1278）。Slider／月曆事件／更多已讀回 14 並截圖。元件庫另讀到 Badge Small 的非數量預設「分類標籤」仍為 12（11232:10723／10726，續作再次節點讀回）；這與目前「12 只給 Badge 計數＋列舉例外」的文字邊界不完全一致。其他 58 張展示畫面未重數，不能確認整區只剩例外。 | P2 | 先決定 Small 的用途與例外文字；直接改 14 會影響所有計數實例。見 RV-3、ND-3。 |
| Q14 | 成立 | 批 7 指定修正本身仍在：Image preview 11156:3346／3377 綁 11331:2（88%）；Checkbox 12、Radio 8 個變體皆左右 0／上下 8；Select/option 4＋Tree node 15 個 Checkbox 都寬 24、x=8；Steps PC 高 48 且說明顯示。九組輸入類 90 個 Left 標籤均 HUG＋maxWidth 117（84 個有 Label 引用；另 6 個以文字圖層定位，引用疑點另列 RV-5）。card/field 上內距 2 已綁；Filter bar 9879:1118 minWidth=1048、NO_WRAP，9879:1117 WRAP 且靠右；S12 五列骨架；Failure 紅色 token；55 icon 的 path；Slider／月曆文字 14。8 張代表畫面與各修正元件族的 30 張截圖已檢視，未見本次指定修正消失。 | P2（修正驗證；新增引用風險另列 P1） | 大部分是共享主元件，任何後續調整均須保留實例文字／圖示覆寫；本列通過不抵銷 RV-1～5。 |
| Q15 | 部分成立 | get_variable_defs 抽查 11 個指定新 token：chart/1～6、chart/compare、bg/overlay-strong、illustration/danger/light／main／accent。全部有 WEB var(--...)，scopes 均明列且無 ALL_SCOPES；chart 為 FRAME_FILL／SHAPE_FILL／STROKE_COLOR，overlay 為 FRAME_FILL／SHAPE_FILL，danger 為 SHAPE_FILL／STROKE_COLOR。工具不回傳 description，故「都填了說明」仍證據不足，未以缺省欄位推測空白。 | P2（metadata 驗證限制） | 由 lead 讀說明補證，不應因工具未回傳就覆寫現有描述。 |
| D1 | 成立 | S68 已核准；11331:2 Light #111827E0、Dark #000000E0，alpha 約 0.88；既有 bg/overlay 9279:3177 仍 Light 約 0.48／Dark 約 0.64。與區分燈箱／彈窗的用途一致；透明度不是再乘一次。 | P3（已決定，無新增缺陷） | 調透明度會影響所有燈箱；目前不建議再改。 |
| D2 | 成立 | S69 已核准；續作 get_nodes_info 讀 Checkbox 12＋Radio 8 個變體皆 L/R=0、T/B=8；Select/option 4＋Tree node 15 個 Checkbox 子實例均 width=24、x=8。代表 S01／S06／S07／S09 截圖對齊。 | P3（已決定，無新增缺陷） | 改主元件與絕對位置子實例須一起驗收；不縮小 40 高點擊區。 |
| D3 | 成立 | S71 與 B2 允許新增 Left，並保留 Top 預設。九組 90 個 Left 標籤均 HUG、maxWidth=117，標籤欄 128；S06 星號跟隨文字，未被推到欄末。六個 Error_Valid 的引用疑點是另一問題，不能用尺寸正確抵銷。 | P3（版面決定合理） | 長標籤換行及屬性引用要另驗，不能自行縮字。 |
| D4 | 成立 | S73 明定 Mobile card/field 保持 text-sm 14／20、包 label-wrap 上內距 spacing/0-5；11331:22280／22281 讀到 2px 及正確變數 ID；M S05 截圖可讀。 | P3（已決定，無新增缺陷） | 新增包框會改層級；不要重建實例或破壞 Label 引用。 |
| D5 | 成立 | S75 已核准；9879:1118 為 minWidth=1048、NO_WRAP；9879:1117 為 WRAP、主軸 MAX；Actions 9879:1123 保持整組。1440 寬主元件截圖為單列，S03 的較窄內容區按鈕整組第二列靠右。 | P3（已決定，無新增缺陷） | 此證據僅涵蓋公版既定寬度，不能外推任意窄桌機容器；未自行新增斷點規格。 |
| D6 | 成立 | S76／S80 是明確的公版例外，優先於通用 Skill。圖表軸、縮圖文字、Avatar、系統／畫布標示作例外的決定可遵循；Slider／月曆改 14 的方向一致。現況尚有非計數 Small 與瀏覽器分頁數的例外邊界需釐清，另列 RV-3，未自行擴大 S76。 | P2（例外範圍待釐清） | 不重問已核准例外；只決定尚未明示的用途。 |
| D7 | 成立 | S77／S78 已核准；get_variable_defs 的 11331:3 Light→red/100、Dark→red/200；11331:4→red/600；11331:5→red/700。Failure 11133:2188 節點讀回與截圖均紅色系，白色 icon/on-color 保留。 | P3（已決定，無新增缺陷） | 改 alias 會影響全部使用該 token 的插圖；先確定淺深模式。 |
| D8 | 成立 | S79 明定只重排；中斷前外層讀回 S01～S13 的 y 順序與 400 組間距一致（見 Q11）。依續作限制不再讀展示 Section／Guide。無證據要求推翻此排列決定。 | P3（已決定，無新增缺陷） | 後續畫面高度變更會影響群組底邊，需重新計算間距，不能以歷史 y 當永久固定值。 |

## 補充

### Q10：G01～G44 對照

下表「存在」只確認 Figma 資產／變體／範例證據，不宣告程式互動可運作。主要方法為元件庫 `get_local_components(nodeId=9169:1260)`、各 Section `get_node`；額外 API 與代表畫面另註。

| 缺口 | 判斷 | 對應證據 |
|---|---|---|
| G01 Pagination | 存在 | 11135:2334（PC／Mobile）、11135:2270（Page／Prev／Next／Ellipsis，含 Current／Hover／Disabled） |
| G02 Checkbox 半選 | 存在 | 9170:1426 的 Selected=Indeterminate |
| G03 Nav tab 狀態 | 存在 | 3137:2579 的 Focus／Disabled |
| G04 Skeleton | 存在 | 11133:2211 的 Text／Card／Table row；代表 S12 可見骨架 |
| G05 Progress | 存在 | 11130:2106 的 Line／Circle，Default／Success／Error |
| G06 表頭排序 | 存在 | 9282:1747 API 有 Show sort、Sort icon，預設 11100:1413，三個 preferredValues；S03 表頭有排序圖示 |
| G07 勾選欄、批次列 | 存在 | table/cell 9282:1747 Type=Checkbox；table/batch-bar 11123:3407 PC／Mobile |
| G08 Input Group | 存在 | Input 9170:1336 API 有 Show prefix／Prefix、Show suffix／Suffix、前後圖示交換；S01 密碼欄有眼睛圖示 |
| G09 Dropdown／Popover | 存在 | Dropdown menu 11131:2128、Menu item 11131:2125（Danger／Disabled）、Menu divider 11131:2126、Dropdown button 11131:2270、Popover 11132:2142 |
| G10 Avatar | 存在 | 11115:1516：Image／Initials／Icon × Small／Default／Large |
| G11 Combobox／多選 | 存在 | 11152:3490：Mode=Single／Multiple；Select/tag 11150:2583 |
| G12 輸入類狀態 | 存在 | Input／Textarea／Select／Date range／Time 五組均列九個 State，含 Hover／Readonly／Error_Focus |
| G13 Notice | 存在 | 11094:2964：Info／Success／Warning／Error |
| G14 確認 Modal 範例 | 證據不足 | 中斷前外層讀到 S08 刪除確認 11257:11530、執行中 11257:11630；Modal 9275:1739 與 Danger Button 存在，但未讀 S08 內部組合。續作不超出指定代表畫面 |
| G15 圖表卡 | 存在 | Chart card 11165:3571（Default／Loading／Empty、Legend Top／Right）、Chart/plot 11164:3591（Line／Bar／Stacked bar／Donut）、legend item 11164:3463、tooltip 11164:3464 |
| G16 統計卡 | 存在 | Stat card 11163:4091、Stat item 11235:4190：Default／Compact、Up／Down／Flat。後增 Stat group List 的組織問題另見 RV-2 |
| G17 列表／資料表範例 | 存在 | S03 11179:4776 的 table/list 實例與截圖；table/list 9282:2006 有單元=展示 |
| G18 Accordion | 存在 | 11117:1597：Expanded=false／true、Default／Hover／Focus／Disabled；S05 有實例 |
| G19 單日日期輸入 | 存在 | S06 11255:9892 截圖「期望完成日」為單日輸入＋calendar；Input API 支援交換 calendar 圖示。不推導未寫的日期驗證規則 |
| G20 File item 上傳狀態 | 存在 | 9170:1504 State=Default／Uploading／Error |
| G21 步驟條 | 存在 | Steps 11136:2357 PC／Mobile、Steps/item 11136:2312 Wait／Process／Finish／Error；S07 11256:11303 有錯誤步驟與說明 |
| G22 通知項目 | 存在 | Notification item 11114:1560 Read=true／false；Default／Hover／Focus |
| G23 整頁狀態 | 存在 | Page state 11134:2344：404／403／500／Maintenance／Offline／Success／Failure |
| G24 Toast／Tooltip | 存在 | Toast 11020:987 API 有 Info、Show description／Description；Tooltip 11020:1015 有 Top／Bottom／Left／Right |
| G25 底部面板 | 存在 | Drawer 11095:2992 Side=Right／Bottom |
| G26 按鈕尺寸 | 存在 | Button 9170:1304 Size=Small；Icon button 11020:1091 Size=Small、Type=Ghost |
| G27 Sidebar | 存在 | Sidebar 11098:3033 Collapsed=false／true；Nav item 9315:481 Level=1／2、Focus |
| G28 圖表 token | 存在 | chart/1～6，VariableID:11074:8～13；get_variable_defs 確認 Light／Dark 別名與 scopes |
| G29 Cascader | 存在 | 11153:3279：Label Top／Left、九個 State |
| G30 Tree／Tree select | 存在 | Tree 11154:3311、Tree node 11154:3080（三級、含 Hover／Selected／Disabled）、Tree select 11155:3604；S09 11260:14726 有半選與展開層級 |
| G31 Input number | 存在 | 11150:2995：九個 State、Top／Left；Left Default 11150:2785 截圖有減／加按鈕 |
| G32 DateTime | 存在 | Date picker 9319:5484 Mode=DateTime |
| G33 水平表單 | 存在 | 九組輸入類均有 Label=Top／Left；S06 有水平標籤；不把 Left 變體用於 Mobile 的允許範圍自行擴大 |
| G34 圖片上傳／預覽 | 存在 | Image upload 11156:3313、item 11156:3312（Add／Done／Uploading／Error）、Image preview 11156:3392 PC／Mobile；S05 11245:8011 截圖 |
| G35 Timeline | 存在 | Timeline item 11118:1631：Default／Success／Error／Current；S05 有實例 |
| G36 Popconfirm | 存在 | 11132:2207：Top／Bottom |
| G37 通用 List item | 存在 | 11113:1624：Leading=Icon／None／Avatar、Read=true／false、四個 State |
| G38 表格工具列／欄位設定 | 存在 | table/toolbar 11119:1549、column-settings 11119:1627、column-option 11119:1610（Dragging／Disabled）；S03 有工具列 |
| G39 展開／固定欄 | 存在 | table/cell Type=Expand、Expand icon API；table/list 狀態=展開；S03 右側操作欄有固定欄分隔陰影。未執行捲動測試 |
| G40 固定底部操作列 | 存在 | Bottom action bar 11136:2402 PC／Mobile；代表 S05 Mobile、S06、S07、S09 有實例。未驗證執行期 sticky 行為 |
| G41 Transfer | 存在 | Transfer 11157:3342、Transfer/list 11157:3284；S09 截圖雙欄、搜尋、勾選與移入／移出按鈕 |
| G42 Calendar view | 存在 | 11125:2248：Month／Week；Month 11125:1666 截圖可見事件與「+3 更多」 |
| G43 行內編輯表格 | 存在 | table/cell Type=Editable；table/list 狀態=編輯中。此處僅證明對應資產，未把未抽查的完整錯誤／儲存流程當成已測試 |
| G44 Slider | 存在 | 11157:3579：Single／Range × Default／Hover／Focus／Disabled |

### 補充發現

RV-5 說明 Q5 的邊界：81 對文字相等，只驗到已有引用的可見文字；沒有引用的文字不會進入原 TXTMISMATCH 條件，兩者不能互相抵銷。

| # | 現象 | 證據 | 嚴重度 | 建議 |
|---|---|---|---|---|
| RV-1 | ❌ 未處理：48 個 COMPONENT_SET 外框仍為未綁定圓角 5；補綁掃描的 0 不涵蓋它們。 | 14 區 get_node 統計；get_nodes_info 抽讀 Input 9170:1336、Filter bar 9879:1192、Stat group 11235:4347 均 cornerRadius=5，無四角 boundVariables。基準掃描.js 雖把 COMPONENT_SET 放進 isFrameLike，但條件 「inComp 為真或 t 是 COMPONENT」 使頂層元件組本身被跳過。 | P2 | 交 lead 以 use_figma 複核後補綁組外框或明確核准例外；不要將這 48 個組外框與已補好的 64 處混算。見 ND-1。 |
| RV-2 | ❌ 未處理：紀錄稱 Stat group 的 Layout=List 變體，現況為獨立主元件。 | 11291:735 parentId=11163:3423（Section）；get_local_components、12 區 compact depth 2 都列為獨立 COMPONENT；get_component_api(11235:4347) 的 Layout 只有 Row／Grid 2×2，get_component_api(11291:735) 為空 properties。List 內容存在，並非整個元件遺失。 | P2 | 先決定恢復變體關係，或正式保留獨立元件並補命名／說明。合回元件組可能影響既有實例與覆寫，需先盤點；見 ND-2。 |
| RV-3 | ⚠️ 未處理：12px 的例外文字未完整描述現有可用資產。 | Badge Small 的 11232:10723、11232:10726 皆為「分類標籤」12px，非計數；M S05 的 I11242:7431;11023:1278 為瀏覽器分頁數 1。封面 11025:10 只寫 Badge 計數、圖表軸、縮圖、Avatar、手機狀態列、Guide；批 6 S26 曾批准 Small，批 7 S76 又收斂 12 的用途。 | P2 | 先釐清非計數 Small 與瀏覽器外框是否保留；不要自行加例外或把全部 Small 放大。見 ND-3。 |
| RV-4 | ❌ 未處理：外層幾何有兩張 W 1440 畫面高度 888，低於 Skill 的至少 900。 | 中斷前展示 Section compact depth 1 已回傳 11267:15444（S11 404）與 11267:16566（S12 整頁載入）皆 1440×888。依續作限制未再讀這兩張內部；只確認尺寸差異，不宣稱內容被裁切。 | P3 | 由 lead 確認高度規則的外框計算口徑，再調整或記例外；見 ND-4。 |
| RV-5 | 🔎 未處理：6 個 Left／Error_Valid 變體未回傳標籤的 characters 屬性引用，Q5 的差異掃描會漏掉無引用文字。 | 標籤 11085:2806、11085:3089、11152:2873、11152:3394、11153:3226、11155:3551 的 componentPropertyReferences 缺省；九組主元件中有五組的這六個變體呈此模式。另 get_nodes_info 抽讀 Select／Combobox／Tree select 三個標籤確認；Select Default 的 11085:2740 有 characters=Label#9170:61，Error_Valid 的 11085:2806 沒有；get_component_api(11085:2804) 仍列出同一 Label TEXT property。 | P1（待獨立工具複驗） | 由 lead 用 use_figma 確認引用是否真的缺失，並在受控測試實例驗證改 Label 是否更新畫面；本次唯讀不建立測試、不推定已發生文字錯誤。見 ND-7。 |

## 需要決定

| # | 問題 | 選項（建議放第一個） |
|---|---|---|
| ND-1 | RV-1：48 個組外框圓角 5 與 Skill「元件組也綁 token」不符，且原掃描漏查 | A（建議）：lead 複核後另列補綁清單，納入掃描條件；B：明文核准組外框例外並收窄「全 0」的說法。此處不修改腳本或 Figma |
| ND-2 | RV-2：List 應為 Stat group 變體，還是獨立元件？ | A（建議）：依批 6／7 紀錄恢復 Layout=List，先盤點實例覆寫並驗證；B：保留獨立元件，另決定語意名稱、說明及使用方式，修正紀錄。不能只因畫面可見就當成原變體已存在 |
| ND-3 | RV-3：非計數 Badge Small 與瀏覽器分頁數是否允許 12？ | A（建議）：保留計數用途，釐清並明記非開發瀏覽器外框的豁免，非計數 Small 範例依 S76 收斂；B：新增非計數 Small 的正式例外並說明場景。兩者都要由 lead／使用者決定，不在本次自行改字級或補規格 |
| ND-4 | RV-4：兩張 1440×888 是否符合「桌機至少 900」的口徑？ | A（建議）：lead 確認後讓外層畫面至少 900，檢查內部填滿方式；B：核准這兩張的明確例外。未讀內部，不推定裁切或缺內容 |
| ND-5 | 需求來源／風格提案掃描空陣列缺第二種證據，不能判 0 | A（建議）：由 lead 提供兩頁實際 Section ID，再以 compact depth≤2 的 design-context 與限定 Section 掃描交叉確認；B：將這兩頁明列為此次未驗證範圍。若後續證據顯示頁面尚未載入，應先停讀並請使用者切至該頁；本次沒有將空結果視為乾淨 |
| ND-6 | Q5 每族兩個實例與限定 8 張代表畫面的範圍不足；G14 也在代表畫面外 | A（建議）：lead 為 Date range／Pagination／Image preview／Textarea／Upload 補具體第二個實例 ID，並指定一張 S08 的小範圍 Modal 節點；另補 Q15 變數說明證據；B：接受本次抽樣界線，但不得將 Q5／G14／Q15 寫成完整複驗通過。Nav bar／Bottom action bar／Steps 未顯示的屬性，不算文字一致性的成功樣本 |
| ND-7 | RV-5：6 個 Error_Valid 標籤是否真的失去 TEXT 屬性引用？ | A（建議）：lead 以 use_figma 獨立讀回並在受控實例測試，成立後才出修正清單；B：若 Figwright 序列化漏欄位，記工具限制並以另一工具的完整證據結案。未確認前不把 Q5 的 0 當成屬性引用完整性保證 |

## 工具與截圖紀錄

所有 Figma 讀取使用 Figwright；沒有呼叫 use_figma、design_diff、寫入／留言／截圖存檔工具。

| 工具 | 次數 |
|---|---:|
| ping／list_files／use_file | 各 2（共 6） |
| get_pages | 4 |
| get_nodes_info | 10 |
| get_node | 22 |
| get_design_context | 3（全部 compact、depth 1 或 2） |
| get_local_components | 2 |
| get_variable_defs | 2 |
| get_styles | 1 |
| scan_text_nodes | 22（14 個元件庫 Section＋8 代表畫面，均非空） |
| scan_nodes_by_types | 3（Archive 非空；另兩頁空結果未判 0） |
| get_component_api | 7 |
| get_screenshot | 7（成功 6、參數驗證失敗 1） |
| **合計** | **89** |

成功截圖 30 張皆在中斷前回傳並檢視，沒有另存檔；續作沿用其時點，不聲稱截圖反映中斷期間可能發生的外部修改。

| 呼叫 | 節點與 scale |
|---|---|
| 1 | S01 11247:8299、S03 11179:4776、W S05 預覽 11245:8011；0.65 |
| 2 | M S05 11242:7203、S06 11255:9892、S07 11256:11303；0.8 |
| 3 | S09 11260:14726、S12 11267:16836；0.8 |
| 4 | Failure 11133:2188、Image preview 11156:3346、Checkbox 9170:1402、Radio 9170:1428、Select/option 9328:521、Tree node 11154:2885、Steps 11136:2313；1 |
| 5 | card/field 11023:1193、Filter bar 9879:1134、Slider 11157:3487、Calendar/event 11124:1648、day-cell 11124:1659、Calendar Month 11125:1666、Input Left 11085:2624；1 |
| 6（成功） | 其餘八組 Left：11084:2587、11085:2738、11085:2904、11085:3195、11150:2785、11152:2708、11153:3022、11155:3372；1 |

失敗截圖的原因：查找 Combobox 變體時未包含 Mode 軸，得到 null；工具在參數驗證階段拒絕。依實際變體名稱重新選到 11152:2708 後，八張一次成功，未反覆重試。

下一步：lead 依 Skill §4 用不同工具抽查成立項、RV-1～5 與所有「沒有／未回傳」判斷，再處理需要決定。這份 REVIEW 不代替修改後驗收。
