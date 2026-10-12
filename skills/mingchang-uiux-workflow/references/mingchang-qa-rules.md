# Working conventions

Follow [SKILL.md](../SKILL.md) for review modes, evidence status, and priority.

**Client feedback.** Identify the intended problem and constraints before judging a requested visual change. A confirmed requirement mismatch can be ❌; a preference or undocumented assumption cannot automatically become a defect.

**Desktop/Mobile QA.** Compare text, meaning, required content, and functions first, then responsive behavior. Quote mismatched visible strings. Layout differences are not defects by themselves. Before reporting missing content, account for scrolling, cropping, alternative disclosure, and documented intentional changes.

**Examples** (scoped, not automatic conclusions):

🔎 P1 · 重複送出  
目前畫面無法確認送出處理中再次點擊的結果。  
→ 用慢速回應測試重複操作，核對是否產生重複資料。

❌ P1 · 必要內容  
已提供的完整 Mobile 頁面缺少需求指定的申請資格說明。  
→ 在使用者送出前補回說明；若另有折疊入口，也需確認可發現性。

⚠️ P2 · CTA 層級  
主要與次要操作的視覺權重接近，建議強化主要操作辨識。
