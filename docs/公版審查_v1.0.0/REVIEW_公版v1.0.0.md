# REVIEW_公版v1.0.0｜二次審查（Codex＋Figwright，唯讀，2026-11-02）

審查者和檢查者為不同模型家族、使用不同工具（Claude＋use_figma；Codex＋Figwright）。只寫本檔，不改 QA_REPORT、TASK_SPEC、Figma 或其他檔案；未執行 git、未發留言、未保存截圖或匯出檔案。

輸入：同資料夾 QA_REPORT.md、TASK_SPEC.md 的相關決定，以及本 repo 的 skills/mingchang-uiux-workflow/SKILL.md。

讀到的 Skill：**mingchang-uiux-workflow v2.5.0**｜Figwright server／plugin **v0.7.0**。
來源：先嘗試 GitHub raw 正本，HTTP 404；隨後依 TASK_SPEC「私人 repo、啟動前已同步」指示讀本機正本，再讀 QA_REPORT。未將404判為 Skill 不存在。

時間（Asia/Taipei）：Figwright 連線開始 **2026-11-02 11:30:22**，最後讀取後彙整 **11:33:56**；報告填寫結束時間見文末。
用量：Figwright **106次**（工具錯誤／逾時 **0次**），截圖 **9張／4次呼叫**，只回傳對話。
另有 GitHub HTTP 404 一次、本機 AGENTS.md 不存在一次，不算 Figwright 用量。一次 get_nodes_info 中 11020:970 回傳 null；11020:933、11023:1195 實為子層，未充作主元件抽查，已由元件清單取得正確 ID 補讀。沒有迴圈重試。

連線：ping e2e OK，無版本過舊警告；use_file 綁定 **公版_UI設計系統**，session id-mvynyo9y-irxto38w；六頁名稱／ID完全符合規格。get_node(11025:4) 讀到「v1.0.0｜2026-10-30｜不屬於任何客戶，新專案一律 Duplicate 本檔，不發佈成 Team Library」。fileKey=null 符合預期。連線清單另有客戶檔，但未選取或讀取其內容。

試做：get_design_context({nodeId:"9287:5696",detail:"compact",depth:2}) 一次成功；封裝結果 JSON 長 **13,752字元**（不是UTF-8位元組數），含42個 icon/* 元件，另6個 illustration/*；後續完整圖示主元件讀取也得到42個 icon。

## 結論

- 20列：成立 **5**、部分成立 **13**、不成立 **1**、證據不足 **1**。成立：Q1、Q6、Q12、D4、D5；不成立：Q5；證據不足：Q14。
- **不能採用「四項門檻全部為0」作完整驗收。** 已確認 Guide 組別顯示文字與屬性值不一致，且仍有業務樣本詞。遠端元件數量核對通過。
- QA_REPORT 原無 P0～P3，無可直接調整的既有級別。本次建議 Guide 綁定 **P1**，樣本、契約及token缺口 **P2**；無確認到 P0。
- 補 **7項**（RV-1～RV-7）；其中 scopes 原始值及變數說明需不同工具複核，未宣稱已確認 ALL_SCOPES。
- 需要決定 **3項**；只記錄，未代替使用者決定或實作。

## 逐列

以下工具均為 Figwright。P值表示剩餘問題／驗證工作的優先度；成立列的P3僅供追蹤，不表示必須修改。

| # | 判斷（成立／部分成立／不成立／證據不足） | 證據（節點、讀到的值、用的工具與參數） | 嚴重度 | 修法風險 |
|---|---|---|---|---|
| Q1 | 成立 | get_local_components(nodeId=9169:1260)：324個本地component、47個set；scan_nodes_by_types(root=9169:1260,types=[INSTANCE])：**696**，root=11011:1453：**94**。790個實例的mainComponent.id全在本地清單，無null主元件。另掃封面、需求來源、風格提案、Archive的INSTANCE均0；範圍含回傳的隱藏節點與Archive，與原報告一致。 | P3 | 無需修正；未實測Duplicate後行為。 |
| Q2 | 部分成立 | get_variable_defs：四集合、231變數，所有回傳VARIABLE_ALIAS目標在本地清單。13區文字、Mockup文字、790實例及抽查子樹中15,501次VariableID字串引用均對到本地ID。但本地定義清單不等於全檔引用清單，未讀完每個非文字形狀／隱藏子層綁定，不保證全檔0。 | P2（驗證） | 補掃風險低；替換引用須保留模式與別名鏈。 |
| Q3 | 部分成立 | get_styles：23 text、5 effect、1 paint、0 grid。13區文字、實例及抽查子樹彙整1,286次styleIds引用均可對到本地清單（比較時僅正規化尾逗號，未寫回）；90區三個手機外框列於本地清單。未完整讀所有形狀／效果樣式，故全檔外部樣式0尚未完整驗證。 | P2（驗證） | 若換樣式須保持字型、色彩與效果，不憑同名直接替換。 |
| Q4 | 部分成立 | 各Section限定root呼叫scan_text_nodes：13區共1,151個文字，Mockup Section 11024:1011另53個；另檢查324 component＋47 set說明及47組API預設值。範圍內未見慈濟／欣晨／iTrade／復華，網址命中均example.com。但9328:512等仍顯示「民事」，Select/option API預設也為民事；9378:731、9449:9694及Link item API Title預設仍為「研究單位提供之原始合約範本」。反駁領域字已清。未提供舊品牌色完整基線，色碼全清無法確認。 | P2 | 改預設值可能傳播至未覆寫實例，須先列影響範圍。 |
| Q5 | 不成立 | 47組get_component_api中33組有TEXT；17組各讀2個現有實例，共34個，另16組無現有實例，未建立測試實例。Guide實例11024:1014的名稱#9413:0值為「組別名稱」，可見子文字I11024:1014;11024:1010為「單元名稱」。自身主元件11024:1009的文字11024:1010缺characters屬性引用；與正常情境變體9413:739／9413:740對照，且截圖一致，見RV-1。47個set及所有獨立元件說明非空；216個變體子元件說明空白，可沿用set說明，未直接判缺說明。 | **P1** | 修引用可能重設實例文字，先保存內容，修後比較所有Guide實例。 |
| Q6 | 成立 | get_pages六頁名稱／ID符合F8。需求來源11011:1454分別掃INSTANCE／SECTION／FRAME與TEXT／COMPONENT／COMPONENT_SET／VECTOR／RECTANGLE／GROUP均空，支持wireframe清空現況，未驗證歷史操作。 | P3 | 無需修正。 |
| Q7 | 部分成立 | 13區均compact depth=2；01～11、20、90齊全，Filter bar 9879:1192、Segmented tab 9203:723、tabs 9209:756都在09。四列等高1950／4582／5114／2026、相鄰區及上下列間隔64；首內容／組標籤y=160（標題y=48；Icon先有y=160組標籤，icon從196起）。組間並非全80：Button 900→1186為286、Input 612→660為48。四列右緣6956／4859／7028／4696，未成等寬外矩形；90區Guide外溢見RV-5。 | P2（外溢）；P3（排列） | 需先釐清F6的等寬及組距適用層級，再重排分區。 |
| Q8 | 部分成立 | compact結構＋get_nodes_info的42個icon主元件互相符合，全命名icon/*且說明Lucide 1.5px；截圖外觀一致。VECTOR已輪廓化為填色，無strokeWeight可直接驗1.5px。抽查9183:1432填色綁icon semantic VariableID:9039:1078。沒有替換前基線，不能確認原地換幾何及所有覆寫均保留。 | P3（驗證） | 重換幾何須保留節點／路徑／綁定，不只名稱相同。 |
| Q9 | 部分成立 | get_variable_defs：size40、font23、Primitives79、Semantic89；模式為Mode 1、Default、Value、Light/Dark。Semantic含bg／text／border／icon／ring／illustration，另theme/switch。spacing/0（687:17878）、rounded/none（9779:39612）皆0；border-width/default=1，四layout/*-offset=60／150／210／120；brand/500=#3B82F6，bg/inverse符合D2。231個都有WEB codeSyntax。**79個scopes=[]，工具不回傳變數description**，不能證明F3完整，見RV-3。 | P2 | 改scopes影響適用欄位；改別名／值影響所有使用處。 |
| Q10 | 部分成立 | 05～11所有set的compact變體名＋API交叉確認：Button Size=Default/Large、Show required、table/cell變體軸Type/Align英文；State無Disable／Focused，無Property 1／Variant4。11區單元中文軸符合封面例外。但基礎table/cell 9282:1747仍有中文TEXT屬性「內容#9282:0」；Input等說明仍用Required舊名，見RV-6。 | P2 | 改property key須保持引用與實例值，不可刪掉重建。 |
| Q11 | 部分成立 | F4逐項對照Section子層及本地清單，05～11清單均存在（詳下方覆蓋）。Modal四主元件實寬480／640／1040／335且有Content SLOT。90有Guide與手機外框，無獨立桌機瀏覽器外框。重建候選抽5：Icon button 11020:1054、Switch 11020:934、Drawer 11023:1148、card/field 11023:1183、Loading 11020:1020；非零間距／padding與顏色多有綁定，文字有Text Style，圖層命名有語意；零值與SLOT仍有缺口（RV-4）。未讀客戶原檔，不驗證「18個」來源／重建歷史。部分F4狀態缺口見RQ-2。 | P2 | 補建／改狀態會改API，來源數量需建置紀錄佐證。 |
| Q12 | 成立 | Mockup結構掃描＋get_design_context(11024:1011,compact,depth=1)：一個範例Section。W 11024:1082 x=200、11024:1214 x=2775，差2575；M 11024:1147 x=2260、11024:1279 x=4835，皆W＋2060。名稱W_範例_01 預設_預設／W_範例_02 空狀態_預設與相應M符合F7，Guide三類型存在。組別文字故障另歸Q5。 | P3 | 排列無需修正；Guide風險見Q5。 |
| Q13 | 部分成立 | 封面11025:2 full depth=4＋截圖：11025:10命名契約、11025:13不要改、11025:17的11項清單、11025:20版本與紀錄均在。主要涵蓋F2/F11/F12；F11的04替換Logo「與插圖」在第6項只寫Logo，插圖實在03，需釐清RQ-3。紀錄補建名稱列17項，沒有可驗算18個的編號完整清單。 | P2（交接）；P3（計數） | 文件風險低；搬元件須保留身分與實例關係。 |
| Q14 | 證據不足 | 本次另截封面、03、08、三個Button主變體及兩個Button實例，無empty／recovered提示；加Guide組別共9張。能確認本次樣本外觀，不能回溯證明原檢查者截圖及「覆寫正確」，QA未附其圖、實例ID或前後基線；截圖也不證明全狀態／模式。 | P3（驗證） | 補可追溯樣本風險低；不要只因override記錄存在就清除。 |
| D1 | 部分成立 | get_pages現無「❖ Symbol 元件庫」，元件／set說明檢索無Symbol。只確認清理後現況，無前態證明「一直不是頁面，只是來源註記」；刪過時來源註記本身未違反提供的決定。 | P3 | 無需恢復；歷史理由查建置紀錄。 |
| D2 | 部分成立 | bg/inverse VariableID:11021:921，Light alias→gray/900（9005:1084）、Dark→gray/800（9005:1083）；Toast Success 11020:974填色綁它，08截圖為深色實底。新增實底semantic合理，未違反衝突7；仍屬未逐條確認的擴充，未實測Dark對比。 | P2（確認） | 保留實底比改回半透明overlay合理；更名影響既有綁定。 |
| D3 | 部分成立 | Guide API有單元／情境／組別；9413:739情境固定填色約#1D4ED8，與目前中性brand/700一致。三類型符合F7，組別綁定卻失效（RV-1）。說明的「展示固定色、不綁Semantic」應限展示例外；無舊色基線，不證明換色歷史。 | P1（綁定）；P3（例外） | 綁定修法同Q5；未自行改色彩政策。 |
| D4 | 成立 | get_node(11023:1254)：Sidebar含本地Logo及六個Nav item實例11023:1238～1248，主元件組皆Nav item。F4只要求Sidebar，未要求另建Navigation Item；重用合理。 | P3 | 保留重用，避免重複元件。 |
| D5 | 成立 | 11區compact＋本地清單／API：table/title 9282:1804單元=範例；table/list 9282:2006單元=範例、狀態預設／Hover／Focus／載入中；card 11023:1358單元=範例。符合F4各一範例，不必搬客戶業務元件。 | P3 | 保留範例；未驗證完整開發規格。 |
| D6 | 部分成立 | 未建桌機外框的事實成立：全本地元件清單＋90 full depth=2只有Guide、mobile/chrome、mobile/chrome-2、mobile/header group；90限定root的search_nodes(name=browser／瀏覽器)均空。**來源檔沒有不能豁免F4/F10**，交RQ-1決定，不把手機chrome當桌機外框。 | P2 | 補本地外框風險低；豁免須同步決定與規格。 |

## 補充（檢查者漏掉的）

| # | Section／節點 | 問題 | 依據（Skill條目或F／衝突編號） | 確認方法 | 建議嚴重度 |
|---|---|---|---|---|---|
| RV-1 | 90／Mockup；11024:1009、11024:1010、11024:1014 | **❌ Guide組別TEXT未綁定。** 實例屬性「組別名稱」卻顯示「單元名稱」。主元件文字無characters引用；正常情境文字9413:740有名稱#9413:0。 | §4自身主元件對照、§9 clone後重綁／Checkpoint、F7 | 先讀實例目前屬性與子樹，再讀自身主元件及正常變體；Section／實例／文字visible=true、opacity>0；截圖顯示「單元名稱」。修後比較全部Guide實例文字。 | **P1** |
| RV-2 | 06；9328:512／517／522／527、9378:731、9449:9694 | **❌ 業務樣本未清完。** 選項仍有民事／刑事，連結仍有「研究單位提供之原始合約範本」。 | F1、Q4領域字已清宣稱、§6用法面 | scoped scan_text_nodes＋Select/option／Link item API預設值；9329:702實例亦顯示民事。 | P2 |
| RV-3 | Primitives 78個及Semantic theme/switch 1個 | **🔎 scopes／description待驗。** 79個scopes=[]，另152個為非空；未見字面ALL_SCOPES。工具可能正規化空值，故不直接斷言原始ALL_SCOPES。工具不序列化description，也不因此判無說明。 | F3、§6明確scopes／說明 | get_variable_defs；lead另用use_figma讀brand/500（VariableID:9005:1069）、theme/switch（9817:48295）及全數計數。WEB codeSyntax本次231/231齊全。 | P2（待驗） |
| RV-4 | 05／08／10；11020:1054、11023:1148／1154、11023:1183／1182；Modal SLOT 9275:1614等 | **❌ 抽查零值佈局未綁。** Icon button gap=0未綁spacing/0；Drawer根層四邊padding及gap=0未綁；card/field根及value-group四邊padding=0未綁。Drawer Content SLOT有非零padding／gap綁定，但未回傳圓角綁定；Modal四Content SLOT僅gap綁定。 | §6 Tokens／Slots count too、spacing/0／rounded/none契約 | get_nodes_info完整layout與boundVariables對照；Switch、Loading非零值綁定正例亦已讀。圓角原始欄位留lead複核，先修明確零值佈局缺口。 | P2 |
| RV-5 | 90 Section 9413:741、Guide set 9413:742 | **❌ Guide set超出Section。** Section寬1208，set x=48、寬1648，右緣1696、外溢488。 | F6矩形排列／內距48 | compact depth=2與full depth=2幾何一致；需重排或放大Section並重算同列配置，不以縮小內容硬塞。 | P2 |
| RV-6 | Input 9170:1336、Textarea 9170:1368、Select 9170:1400、Date range 9253:1557、table/cell 9282:1747 | **❌ API／說明未同步契約。** 前四組說明仍寫Required，實際已Show required；table/cell變體軸英文，但TEXT屬性仍「內容」。 | 衝突5、F2、§6矛盾說明 | get_local_components說明＋get_component_api對照；不把圖層名Required誤判成屬性。 | P2 |
| RV-7 | Toast 11020:987／Success 11020:974／Message 11020:972 | **❌ 主訊息沒有TEXT屬性。** API只有Action label、Show action、Type；Message「已儲存變更」未引用TEXT，使用者只能改子層文字。 | F2、§6文字用TEXT | get_component_api＋主元件完整子樹；Message有Text Style但無characters property reference，非憑override記錄推測。 | P2 |

## 需要決定

只交lead彙整，本輪不要求使用者即時回答；依§4先用不同工具抽查確認項及「找不到」判斷。

| # | 問題 | 選項 | 審查者建議 |
|---|---|---|---|
| RQ-1 | D6缺桌機瀏覽器外框，與F4/F10衝突 | A. 補中性網址的本地桌機外框；B. 明文豁免並修改公版範圍 | **A**。來源檔沒有不構成豁免；選B須lead更新決定及QA。 |
| RQ-2 | F4的Hover／Disabled如何適用互動基礎元件？ | A. 明列必要狀態並補齊；B. 逐族記錄豁免及實作責任 | **A**。compact變體名＋API確認Input無Hover、Checkbox／Radio無Hover、Choice card無Disabled、Upload無Disabled、Filter chip無Disabled。這是變體集合差異，未測產品行為，不宣稱不可操作。Focus依既定全域ring政策，不任意擴大豁免。 |
| RQ-3 | F11稱04換Logo與插圖，現況插圖在03；D2又新增bg/inverse未逐條採認 | A. 接受現況，修封面替換位置並採認bg/inverse；B. 插圖移04，bg/inverse另議 | **A**。明寫「04換Logo、03換illustration/*」，保留元件身分與合理實底token，將D2正式記錄。選B須確認搬移後本地實例關係。 |

## 未完成／抽查範圍

- 預算內結束：**106／120**，未觸及132停線；沒有因額度／逾時中止。沒有為了驗證建立實例、切模式或修改Figma。
- 六頁均有讀取覆蓋：封面全文與圖；元件庫13區結構、文字；Mockup唯一Section結構／文字／部分實例；其餘三頁結構及實例掃描。未逐種窮盡其餘頁所有形狀類型。
- F4逐項存在核對：05 Button／Icon button；06 Input／Textarea／Select＋option／Date picker／Date range／Time／Upload／File item／Link item；07 Checkbox／Radio／Switch／Choice card／Badge／Filter chip／Badge/count；08 Modal／Drawer／Toast／Notice／Tooltip／List feedback／Loading／Load more；09 header PC/Mobile／Sidebar／Nav bar／Nav menu／Nav tab／Breadcrumb／Page header／Title/內頁／Filter bar／User menu；10 table/cell／card/field／card/note／Group header；11 table/title／table/list／card。90有Guide／手機外框，桌機外框缺項另列。
- 規則面讀全元件／set清單、47組API、變數／樣式；五個重建候選抽查token、Text Style、語意圖層名，樣本未見Frame 123等預設編號名。未做全檔預設名、等幾何重複元件、每個未使用元件的完備掃描；基礎元件庫保留未使用元件本身不作缺陷。790實例皆有本地主元件，不代表驗證所有刪除歷史。
- 用法面已核對790實例歸屬、各區說明／文字／API預設值，找到Guide失綁與舊樣本；未動態測所有狀態切換，也未用override清單本身判錯。
- Q5有TEXT的33組，17組各讀2個現有實例。無現有實例的16組為Textarea、Upload、File item、Link item、Time、Checkbox、Radio、Choice card、Switch field、Modal、Load more、Toast、Tooltip、Title/內頁、Nav bar、Group header，未建立測試實例。Guide組別實例存在且故障已確認。
- Q2/Q3只對回傳引用確認本地性，尚缺所有形狀／效果／隱藏子層完備掃描。變數description不可見、scopes=[]需獨立驗證。沒有舊客戶色碼／覆寫基線，也未開客戶原檔，不能證明歷史清理／原地替換。
- 圖示已輪廓化；確認42個名稱／本地身分，未從像素估計1.5px或逐一路徑比對Lucide原檔。
- 截圖9張：11025:2、9287:5696、9287:5701、9170:1267／1269／1275、11024:1014、I9329:767;9319:5388及I9329:767;9319:5396。未測Dark、鍵盤操作、prototype或實作無障礙。
- lead下一步：用use_figma抽查RV-1～RV-7及桌機外框缺項，優先Guide文字、scopes原始值、樣本預設值；再彙整RQ-1～RQ-3請使用者決定。本輪未接受例外、未改公版。

報告填寫結束：2026-11-02 11:38:43 CST。逐列表20列與結論計數已核對。
