# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Static HTML, CSS, and vanilla ES-module JavaScript (zero build step, instant launch on mobile Safari / iPadOS / desktop, localStorage persistence for custom rules and active circle rules, self-contained SVG iconography and card art).

## Users

Friends gathered around a table in a Thai social drinking circle (วงเหล้า), typically in dim evening or late-night ambient light (home table, bar, rooftop, or party room), sharing a single smartphone or iPad placed in the middle of the circle or passed hand-to-hand.

## Product Purpose

Replace a physical 52-card deck and remembered rule lists for the classic Thai "เกมไพ่โดเรม่อน" (Doraemon drinking card game). Players tap the screen to draw one card at a time from a fair, non-repeating 52-card deck, immediately see the card's rank, suit, and Thai rule at arm's length, track how many Kings (1–4) have been drawn alongside active circle rules, inspect drawn-card history, and customize any of the 13 rank rules to match their group's local variation.

## Positioning

A tabletop-grade Thai drinking card game built specifically for shared phone and iPad play: zero emojis, instant single-tap card drawing across a full 52-card deck, live King 1–4 tracking with editable circle rules, full 13-rank customization, and legible arm's-length typography designed for dimly lit social tables.

## Operating Context

- Played in person around a table; an iPad often sits flat or propped at center-table so multiple players read the drawn card simultaneously, while on a phone the device is passed or held up after each tap.
- Ambient lighting is typically warm, dim, or low-glare evening lighting; accidental glare, tiny touch targets, or accidental text selection/zoom ruin the flow.
- Each session runs through one full 52-card deck (no duplicates until reshuffled), then reshuffles cleanly for the next round.
- The classic Thai Doraemon card game includes a standing taboo rule ("ห้ามชี้นิ้ว") plus 13 rank rules (A–K), where drawing Kings 1–3 lets players add persistent table rules and King 4 triggers the final penalty ("ดื่มหมดแก้ว").

## Capabilities and Constraints

- Full 52-card standard French deck (4 suits: โพดำ, โพแดง, ข้าวหลามตัด, ดอกจิก × 13 ranks: A, 2–10, J, Q, K), Fisher-Yates shuffled, drawn one card at a time with remaining-card counter.
- Immediate tap-anywhere-on-card / primary draw interaction for effortless one-handed or tabletop tapping, with deck-end reshuffle state and manual reshuffle with confirmation so players don't accidentally reset mid-deck.
- Default Thai Doraemon drinking game ruleset:
  - A: โดนคนเดียว
  - 2: ดูโอ้ (เลือกเพื่อน 1 คนดื่มด้วย)
  - 3: ทรีโอ้ (เลือกเพื่อน 2 คนดื่มด้วย)
  - 4: เพื่อนฝั่งซ้ายโดน
  - 5: เฮฮา (ดื่มทุกคน)
  - 6: เพื่อนฝั่งขวาโดน
  - 7: เกมเลข 7 (นับเลขห้ามมี 7 หรือหาร 7 ลงตัว / ดวลปอด)
  - 8: รีแลกซ์ (พักผ่อน / บัตรผ่านเข้าห้องน้ำ)
  - 9: มินิเกม
  - 10: ทาแป้ง / บัดดี้
  - J: เกมจับหน้า
  - Q: แหม่มเพื่อนไม่คบ (ห้ามคุยด้วย)
  - K: กฎเหล็กประจำวง (ใบที่ 1–3 ตั้งกฎประจำวง, ใบที่ 4 ดื่มหมดแก้ว)
  - กฎโดเรม่อนประจำวง: ห้ามชี้นิ้วเด็ดขาด
- King counter (1–4) showing how many Kings have appeared in the current deck, plus an on-screen active circle rules list where players can add/remove rules created during the round.
- Drawn-card history drawer/sheet showing previously drawn cards in order and remaining count by rank/deck.
- Full 13-rank rule reference and rule editor (saved locally in `localStorage`, with one-tap restore to default Thai rules).
- Responsive for both mobile portrait (375–430px) and iPad portrait/landscape (768–1366px), respecting iOS/iPadOS safe areas and preventing accidental double-tap zoom or text selection on the draw zone.
- Strict constraint from user: **No emojis anywhere** in the UI, cards, rules, or icons. All visual symbols, card pips, court crests, and UI icons must be crisp custom SVG or typographic craft.

## Brand Commitments

- Thai-first interface and authentic Thai drinking-circle terminology ("เกมไพ่โดเรม่อน").
- Zero emojis — elevated, refined, visually striking craft ("ทำแบบสวยๆ ไม่มีอิโมจิ สวยๆ").

## Product Principles

1. **Arm's-length legibility**: Card rank, suit, and the active rule title must read cleanly from across a table in low light.
2. **Effortless single-tap rhythm**: Drawing the next card takes one forgiving tap with tactile visual confirmation and zero accidental resets.
3. **Table-state clarity**: Players always know how many cards remain, how many Kings have fallen (1–4), and which active circle rules are in force without leaving the game.
4. **Adaptable to any circle**: Every Thai friend group has slight house-rule tweaks; viewing and editing all 13 rules takes seconds and persists across rounds.
5. **Craft without clutter**: Expressive playing-card elegance and bespoke SVG geometry replace generic party clichés and emojis.

## Accessibility & Inclusion

- High-contrast text and suit distinction (shape + color, never color alone) for dim lighting and color-vision accessibility.
- Generous touch targets (≥44px) for relaxed, one-handed or slightly tipsy tabletop tapping.
- Respects `prefers-reduced-motion` while keeping crisp card state transitions.
