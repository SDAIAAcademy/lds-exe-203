# المختبرات

| المختبر | الصفحة | الذكاء الاصطناعي | حالة البداية | الحل |
|---|---|---|---|---|
| 1.1 فرز عشرين مهمة | `D1_1_task_sort.html` | دون ذكاء اصطناعي | `files/tasks_20.csv`، `files/sort_sheet.csv`، `files/pilot_assistant.csv` | `solutions/reference/sort_reference.csv` |
| 1.2 إعادة تصميم مراجعة الإعلانات | `D1_2_redesign.html` | مرشد | `files/start_1_2/sort_reference.csv`، `files/process_asis.csv`، `files/handoffs_template.csv` | `solutions/reference/handoffs_reference.csv` |
| 2.1 «نَقّاد» على عشرين إعلانًا | `D2_1_agent_test.html` | مرشد (اختيار المقرر) | `tools/sandbox.html`، `files/listings_20.csv`، `files/failure_log.csv` | `solutions/reference/failure_log_reference.csv` |
| 2.2 بطاقة الدور وسيناريو القوى العاملة | `D2_2_role_card_scenario.html` | استخدام كامل | `files/role_card_template.md`، `files/workforce_*.csv`، `files/scenario_template.csv` | `solutions/role_card_reference.md`، `solutions/reference/scenario_reference.csv` |

مفتاح المدرّب لكل مختبر وللمراجعة الختامية: `solutions/answer_key.md`.

## التشغيل والتحقق

لا يحتاج أي مختبر حسابًا أو مفتاحًا أو تثبيتًا: الملفات تُفتح في المتصفح أو جدول بيانات، والصندوق صفحة واحدة. للتحقق (Node 18 أو أحدث، دون حزم):

```
node labs/solutions/check.mjs
```

يعيد بناء الملفات ويقارنها بالموجود، ثم يشغّل محرك الصندوق نفسه ويتحقق من أرقام كل مختبر. لإعادة كتابة الملفات بعد تعديل الحالة في `_tools/case.mjs`:

```
node labs/_tools/build_files.mjs
```

## ما لم يُشغَّل على نموذج

لم يُشغَّل أي مختبر على نموذج لغوي عند البناء. «نَقّاد» في الصندوق برنامج مكتوب السلوك (`_tools/engine.js`) يقوم مقام الوكيل المستضاف، لتكون النتائج واحدة لكل من في القاعة. الخطوة الإضافية في المختبر 2.1 (تجربة وضع الوكيل في منتج تجاري) لم تُجرَّب. البيانات كلها اصطناعية كتبها المقرر.
