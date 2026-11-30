---
title: "Inventory Management System (IMS): What It Is and What It Should Track"
description: "An IMS built on movements rather than typed balances: items, lots, inward, outward, reorder points, valuation and stock counts. How it works, how it is built, and what it earns."
category: "Systems"
date: "2026-11-30"
readMinutes: 14
keywords:
  - inventory management system
  - what is IMS
  - stock control system
  - reorder point
  - stock valuation
figure: "stock"
---

Most businesses believe they have an inventory system. What they have is a spreadsheet with a balance column, and the balance is typed.

That distinction matters more than any feature list. A typed balance is an opinion. An inventory management system produces a number you can defend in a stock count, an audit, or an argument with a supplier.

## What an IMS is

An inventory management system records every movement of stock and derives the balance from those movements.

Four properties define it:

**Movements, not balances.** Every receipt, issue, transfer and adjustment is a row. The balance is a calculation.

**Signed quantities.** Inward positive, outward negative. One convention, enforced, so no one has to remember which way a number points.

**One item master.** Codes, descriptions, units, lead times, minimum order quantities. Defined once.

**A valuation method.** Weighted average, FIFO, or standard cost. Chosen once, written down, applied everywhere.

If the balance can be edited by hand, it is not an inventory system. It is a list that happens to add up until it does not.

## What it should track

**Items.** Code, description, unit of measure, category, supplier, lead time, safety stock, minimum order quantity, storage location.

**Movements.** Date, item, type, quantity, rate, value, document reference, party, and — for anything traceable — a lot or batch number.

The movement types that matter in a trading or manufacturing business:

- Purchase receipt
- Sale or issue to customer
- Return in and return out
- Job work out and job work in
- Transfer between locations
- Adjustment, with a reason code
- Opening balance

**Commitments.** Quantity sold but not dispatched, and quantity on order but not received. Stock on hand is half the picture; available stock is the number that decides whether you can promise a delivery.

**Valuation.** Quantity times rate, using the method you chose. If the method is unclear, closing stock has two answers and month end becomes an argument.

## How it works

The engine is a ledger.

**The balance** is a filtered sum:

```text
balance(item, as_of) = sum of signed quantity where item = x and date <= as_of
```

Because it is filtered by date, the system can answer "what did we hold on the 15th" without a separate report. That single property is why movement-based systems survive audits and balance-typed sheets do not.

**The reorder point** is usage during lead time plus a buffer:

```text
reorder point = (average daily usage × lead time days) + safety stock
```

Average daily usage comes from the movements, not from a guess. When usage changes, the reorder point moves with it.

**The buy list** is the items where stock on hand plus on order is below the reorder point, with a suggested quantity rounded to the minimum order quantity.

**The count** compares book to physical and posts the difference as an adjustment with a reason, never as an overwrite.

## How it is built

**1. Master data first.** Every item with a unique code, a unit, a category and a lead time. This takes longer than people expect, and everything downstream depends on it. Two codes for the same item is the most common cause of a stock report nobody trusts.

**2. Opening balances.** A single dated adjustment per item. Not typed into a balance column: posted as a movement, so the ledger explains itself from day one.

**3. Capture discipline.** Whoever receives or issues stock records it at the moment it happens, against a document. If capture happens weekly from memory, the system is a rumour.

**4. Controls.** Negative stock blocked or flagged. Adjustment reasons mandatory. Units locked in the master. Nobody edits history; corrections are new movements.

**5. The monthly count.** Physical count with a witness, variance report, investigation, then adjustment. Half a percent tolerance is normal for most goods.

**6. Reporting.** Three views: stock value by category, days of cover by item, and the exception list — out of stock, below reorder, no movement in 90 days, negative balance.

Tools: Google Sheets with Apps Script for small volumes, Excel with Power Query, a dedicated system such as Zoho Inventory or Odoo, or the ERP module. Volume, not ambition, should decide. Under about 50,000 movement rows a year, a well-built sheet is genuinely sufficient.

## What it changes in the business

**Working capital.** Dead stock and over-ordering are invisible in a balance-typed sheet and obvious in a movement-based one. The first dead stock report usually pays for the project.

**Fewer stockouts.** Reorder points that follow actual usage, rather than a number someone set in 2019, reduce both stockouts and panic buying.

**Purchasing discipline.** A generated buy list replaces the "order what feels low" method, and it is defensible to a manager.

**Cleaner audits.** Every balance has a trail. The auditor's question "why is this 240" has an answer that takes a filter, not a week.

**Better promises.** Available stock, not on-hand stock, is what sales should quote against. Most businesses cannot produce that number today.

## What to measure

- **Stock value**, and its trend against sales.
- **Inventory turns**: cost of goods sold divided by average stock value.
- **Days of cover** by item: stock divided by average daily usage.
- **Fill rate**: order lines shipped complete, divided by order lines.
- **Dead stock percentage**: value with no movement in 90 or 180 days.
- **Stock accuracy**: physical count agreement, by category.
- **Shrinkage**: unexplained adjustment value as a share of stock.

Six numbers are enough. A dashboard with thirty inventory metrics is a way of avoiding the dead stock conversation.

## Why they fail

**The balance gets typed "just this once".** Then twice. Six months later nobody knows what is real.

**Two item codes for one item.** Purchases land on one, sales on the other, and both look wrong.

**No valuation method.** Finance uses weighted average, operations uses last purchase rate, and the two closing stocks differ by a number nobody can explain.

**Job work treated as a sale.** Material leaves the books while it is still yours, and stock quietly understates.

**Counts done without investigation.** Adjusting to the physical number hides the cause and guarantees the same gap next month.

## The test

Ask for the stock value on a date three months ago. If the answer takes a filter and a minute, you have a system. If it takes a phone call, you have a spreadsheet with a balance column.

The build guide, with the ledger structure, reorder formulas and count process, is in [building an IMS in Google Sheets](/guides/inventory-management-system-google-sheets).
