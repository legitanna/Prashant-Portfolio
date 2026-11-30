---
title: "Flow Management System (FMS): What It Is and What It Should Track"
description: "A flow management system tracks every order or job through its stages, with an owner, a due date and an ageing figure. What it covers, how it works, how it is built, and what it earns."
category: "Systems"
date: "2026-11-30"
readMinutes: 14
keywords:
  - flow management system
  - what is FMS
  - FMS for manufacturing
  - order tracking system
  - work in progress tracking
figure: "flow"
---

An order in a trading or manufacturing business passes through six to ten hands before it becomes an invoice. Booking, approval, material, job work, quality, packing, dispatch. Each handoff is a place where a day can disappear without anyone noticing.

A flow management system exists to make those handoffs visible. Not the ledger, not the factory floor: the gap between them, where a job sits with nobody responsible.

## What an FMS is

A flow management system is a record of where every open order or job currently is, who owns it at this moment, when it is due, and how long it has been in that state.

Four properties separate it from a spreadsheet of orders:

**One row per order.** Not per stage, not per line item. One row that always knows the current state of that job.

**A fixed set of stages.** A controlled list, not free text. This is what makes counting and ageing possible.

**An owner per stage.** A person's name, not a department. "Stores" cannot be chased; a person can.

**An ageing figure.** Days in the current stage, measured against a standard. This is the whole point.

If a system has the first three but not the fourth, it is an order register. Useful, but it tells you what exists, not what is late.

## What an FMS is not

It is not an ERP. An ERP records transactions; an FMS tracks the movement of work between them. Most ERPs have a workflow module that can do this, and most businesses still run a sheet beside it, because the ERP workflow is built for compliance rather than for chasing.

It is not a dashboard. A dashboard reports on the past. An FMS is a working tool that someone opens every morning to decide what to chase.

It is not project management software. Projects have a start and an end; trading flows have a repeating shape and a promised date per order.

## How it works

Underneath, it is a state machine with a log.

**State.** Each order sits in exactly one stage at any moment. The stage is a single field, chosen from a list.

**Transition.** When work moves, the stage changes and the date changes. That is the only edit most users make.

**Log.** Each transition writes a row: order, from stage, to stage, timestamp, user. The log is append-only and never edited by hand. This is what turns "how long does dyeing take" from an opinion into a median.

**Exception rule.** Each stage has an allowed number of days. When days-in-stage exceeds it, the order raises a flag. The flag is the product; everything else is bookkeeping.

**Exception list.** The filtered view of flagged orders, sorted by days over. This list, reviewed for ten minutes a day, is the return on the entire system.

## What it should track

The scope decides whether the system survives. Too narrow and people keep a private list beside it; too wide and nobody maintains it.

Track:

- **The order itself:** number, party, item or design, quantity, unit, value, promised date.
- **Current stage and stage-in date.**
- **Owner of the current stage.**
- **Days in stage, and days against the promised date.**
- **A short exception reason** when something is blocked, chosen from a list.
- **A stage history** built automatically.

Do not track:

- Prices and margins. That is the ledger's job.
- Every internal sub-step. Five to eight stages is enough; twenty is a data entry project.
- Free-text notes as the primary status. Notes are for exceptions, not state.
- Documents. Link to them, do not store them in the row.

## How it is built

Five phases, in order. Skipping the first is why most of these projects fail.

**1. Map the real flow.** Walk one live order through the business and write down every place it physically stops. Not the process as designed, the process as it happens. You will find two stages nobody documented and one that exists only to fix an earlier mistake.

**2. Set the stages and the standards.** Six stages, each with a name, an owner, and an allowed number of days. The standards come from data if you have it and from the oldest operator's judgement if you do not. Write them down; they will be argued about, which is the point.

**3. Build the record.** One sheet or table, one row per order, with the fields above. Stage as a dropdown from a settings tab. Date fields validated. Nothing else editable.

**4. Automate the bookkeeping.** A script that stamps the stage-in date when the stage changes, appends to the log, and emails or messages the next owner. This is where Google Apps Script, a Power Automate flow or an ERP trigger earns its keep. It must be invisible to the user.

**5. Instrument it.** Two views: orders by stage this week, and the exception list. Add cycle time by stage after a month, when the log has enough rows to mean something.

Tools, in ascending order of cost: a Google Sheet with a script, Airtable or similar, the ERP's workflow module configured properly, or a purpose-built system. The tool matters far less than the stage definitions and the daily exception review.

## What it changes in the business

**Cash cycle.** Orders that move predictably get invoiced sooner. In a trading business, a week off the average cycle is a week of working capital returned.

**Fewer status calls.** The most immediate benefit is boring: the salesperson stops ringing stores to ask where the order is. That call is usually ten minutes of two people's time, several times a day.

**Accountability without confrontation.** "Nine days in dyeing against a standard of five" is a fact about the order, not an accusation about a person. That distinction is why the system survives politics.

**Forecasting.** With a log, promised dates stop being guesses. You learn that QC takes two days at month end and four at the start, and you quote accordingly.

**Visible capacity.** Work in progress by stage shows where the queue is, which is usually not where management assumes.

## What to measure

- **Cycle time by stage**, median not average. Averages hide the tail that customers complain about.
- **On-time delivery**, against the promised date, not the internal target.
- **Ageing profile**: how many orders are over standard, and by how much.
- **Stuck count**: orders with no transition in seven days. This single number catches more problems than any chart.
- **Stage load**: orders per stage per owner, to see who is the constraint.

## Why they fail

**The sheet becomes a second job.** People update it after the fact, from memory, at 6pm. Fix: make the sheet the input to the morning meeting, so the sheet is where the conversation comes from.

**No owner for exceptions.** A list of forty late orders with nobody assigned is noise. Assign the twelve oldest, with names.

**Built for management, not for staff.** If the person doing the work gets nothing from it, they will not maintain it. Give them their own queue and a reason to close it.

**Stages copied from the ERP rather than the floor.** The ERP's stages reflect accounting events, not physical ones. The floor's stages are the ones people can act on.

**No standard, only a date.** Without an allowed-days figure, ageing has no meaning and nobody can say what late is.

## The one-page test

Print the exception list. If a manager can look at it for two minutes and know which three orders to chase today, the system works. If they have to open four tabs to understand it, the problem is the stage model, not the report.

The build guide, with the exact sheet structure, formulas and script, is in [building an FMS in Google Sheets](/guides/flow-management-system-google-sheets).
