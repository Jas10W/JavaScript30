# 🕰️ JavaScript Analog Clock

A simple analog clock built with vanilla JavaScript, CSS, and an unreasonable amount of curiosity about how clock hands actually move.

What started as:

> "Just rotate the second hand every second."

quickly turned into:

> "Wait... why doesn't the hour hand move smoothly?"

and eventually:

> "Fine. I'll calculate everything from real-world time."

---

## Preview

Features:

* Analog clock face
* Moving hour, minute, and second hands
* Real-time synchronization with the system clock
* Smooth minute and hour hand movement
* Blinking second hand because clocks deserve personality too
* Background image support

---

## What I Learned

### Version 1 — The Naive Clock

The first attempt used three separate intervals:

* Second hand → every second
* Minute hand → every minute
* Hour hand → every hour

This technically worked.

It was also completely disconnected from reality.

Opening the page at 7:43 PM would still show 12:00.

---

### Version 2 — Smoother Motion

Instead of waiting:

* 60 seconds for the minute hand
* 3600 seconds for the hour hand

the hands started moving every second using smaller angle increments.

This looked much better but still suffered from timer drift.

---

### Version 3 — Refactoring

Three nearly identical blocks of code became one reusable helper function.

Less duplication.
Less pain.
More maintainable.

---

### Version 4 — Real-World Time

The clock finally started reading the current time using:

```js
new Date()
```

Now opening the page at 7:43 PM actually shows 7:43 PM.

A surprisingly useful feature for a clock.

---

### Final Version — Accurate Hand Calculations

Instead of incrementing stored angles, every update recalculates:

* Hour angle
* Minute angle
* Second angle

directly from the current time.

This prevents accumulated timing errors and keeps the clock synchronized.

---

## Clock Math

### Second Hand

```text
360° / 60 = 6° per second
```

### Minute Hand

```text
minutes × 6
+
seconds × (6 / 60)
```

### Hour Hand

```text
hours × 30
+
minutes × (30 / 60)
+
seconds × (30 / 3600)
```

The hour hand moves continuously instead of jumping between numbers, just like a real clock.

---

## Commit History Philosophy

The commit history intentionally preserves the evolution of the solution:

1. Basic implementation
2. Smoother movement
3. Refactoring
4. Real-world time synchronization
5. Accurate angle calculations

The final version matters.

The mistakes that led there matter too.
