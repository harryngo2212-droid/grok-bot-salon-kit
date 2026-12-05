# Grok Bot Salon Kit

A draft-first kit for setting up a **Grok Bot** assistant for a small salon, nail, lash, spa or beauty studio. The owner is also the receptionist, so messages pile up, reviews go unanswered and no-shows leave empty chairs. The bot drafts replies, reminders and posts. **A person approves everything.** Nothing is sent, posted, booked or charged by the bot.

Built with Grok Bot and Grok Build by [Huy Ngo](https://x.com/minhhuy2212), an airline flight attendant who runs his own businesses with a fleet of Grok agents (3 always-on servers today, more to come). My mission: **I will build whatever a Vietnamese-owned business needs, in Vietnam or in the USA, no matter the type or size, using Grok Build and run it on Grok Bot.** This salon kit is one first example, and the [fleet starter](https://github.com/harryngo2212-droid/grok-bot-fleet-starter) is another. Neither is the limit. English and Vietnamese throughout.

**Live demo (fake data):** https://sable-reef-f6kz.here.now/ runs the booking engine in the browser. Pick a service and a day to see open start times that respect duration, a cleanup buffer and 12-hour notice.

## What's inside

| Folder | What it is |
|---|---|
| `bot/small-studio-desk.SKILL.md` | The playbook for a desk bot: a job card, 7 gates, voice rules and three phases (owner's desk, accounts linked, client runs it). |
| `bot/vi-salon-assistant.md` | Vietnamese instructions for a salon assistant. Paste into a Grok Bot. Needs a native-speaker read before real customers. |
| `package/` | 25-question intake, onboarding checklist, six routine templates, success metrics (real data only), blank client profile. |
| `booking-engine/` | Availability engine in plain JavaScript: time zones and DST, opening hours, duration, cleanup buffer, notice, no double booking. 9 tests. Draft database schema and a fake service catalog. |
| `templates/` | Customer message wording in English and Vietnamese, photo-consent log and form outline, site-launch checklist, DNS cutover runbook with rollback. |
| `specs/` | Reusable feature specs (booking request form, healing and touch-up planner, gift cards, reviews and rebooking) and a status checklist. |
| `pitch/` | One-page pitch for an owner, English and Vietnamese. |
| `demo/` | The browser demo of the booking engine. |
| `docs/use-with-grok-bot.md` | Step by step with Grok Bot and Grok Build. |

## Quick start

```bash
npm test          # 9 tests, Node 18 or newer, no dependencies
```

With Grok Bot: create a bot, paste `bot/small-studio-desk.SKILL.md` (or `bot/vi-salon-assistant.md`), fill in `package/client-profile.template.md`, and follow `package/onboarding-checklist.md`. With Grok Build: ask it to set the studio time zone and hours in `booking-engine/availability.js`, update the tests, and wire the engine into a booking page. See `docs/use-with-grok-bot.md`.

## Rules the bot keeps

1. No message to a customer without the approver's yes.
2. No customer photo without a consent record.
3. Reviews are asked of every finished customer or none: no rewards, no cherry-picking.
4. No license, "#1", "best", medical or results claims until verified.
5. The booking system books. The bot never does.
6. Health or reaction questions get no advice and go to the owner as urgent.
7. No passwords in chat or on pages.

## Status

- Booking engine: tested (9 tests pass).
- Everything else: written and used in one real studio engagement, then generalized. All names, addresses, phones, prices and photos were removed. Treat it as a strong draft.
- Time-saved figures are not claimed. The kit reports the owner's own minutes before and after.
- The default time zone and the tests assume `America/New_York`. Change both for your studio.

## Tiếng Việt (tóm tắt)

Mục tiêu của mình: **xây bất cứ thứ gì một doanh nghiệp của người Việt ở Việt Nam hoặc ở Mỹ cần, bất kể loại hình hay quy mô, bằng Grok Build và chạy trên Grok Bot.** Bộ công cụ cho tiệm làm đẹp này chỉ là một ví dụ đầu tiên.

Bộ công cụ **Grok Bot** cho tiệm nail, spa, lông mi và studio làm đẹp nhỏ, nơi chủ tiệm cũng là lễ tân. Trợ lý chỉ **soạn nháp** (nhắc lịch, trả lời tin nhắn, trả lời đánh giá, gợi ý bài đăng, nhắc khách hẹn lại) và **chủ tiệm duyệt từng tin**. Trợ lý không tự gửi, không tự đăng, không tự đặt hay hủy lịch.

Trong bộ có: hướng dẫn cho bot tiếng Việt (`bot/vi-salon-assistant.md`), bộ câu hỏi làm quen 25 câu, danh sách việc khi bắt đầu, mẫu routine, mẫu tin nhắn song ngữ, phiếu đồng ý dùng hình, và bộ máy xếp lịch có 9 bài kiểm tra. Bản demo chạy trên trình duyệt với dữ liệu giả: https://sable-reef-f6kz.here.now/

Cách dùng nhanh: tạo một Grok Bot, dán nội dung `bot/vi-salon-assistant.md` vào phần hướng dẫn, điền thông tin tiệm vào `package/client-profile.template.md`, rồi làm theo `package/onboarding-checklist.md`. Phần tiếng Việt cần một người bản ngữ đọc lại trước khi gửi cho khách thật.

## License

MIT. See `LICENSE`.
