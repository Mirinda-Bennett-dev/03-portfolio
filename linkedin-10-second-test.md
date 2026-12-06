# LinkedIn Series: "The 10-Second Test" (interactive)

A seven-day text series for designers and developers. Days 1–6 each share one quick test readers can run on their own site, then ask them to vote in a **LinkedIn poll**. Each new post opens with the results of yesterday's poll, so the posts connect naturally and people come back to see how they compared. Day 7 wraps up with a scorecard and a soft ask.

---

## How it works

**Creating a poll:** start a post → click **More (+)** → **Create a poll**. Use the question and options below, and set the duration to **1 day** so the results are ready for the next post. The post text goes in the main post box above the poll.

**Linking the series:**
1. After posting each day, add yesterday's link as the first comment: "Missed yesterday's test? 👉 [link]"
2. Comment on yesterday's post with today's link: "Results are in, and test #2 is up 👉 [link]"

**Filling in results:** each post from Day 2 on has `[__]%` blanks for yesterday's poll results. Copy the numbers from the poll. If only a few people voted, swap the numbers for something like "Most of you passed this one, but the comments told a different story…" and quote a comment.

**Engagement:** reply to every comment, especially people who admit their site failed. Those conversations are where you get noticed.

**Same poll options every day**, so results are easy to compare:

| Option | Characters (30 max) |
| --- | --- |
| ✅ Passed easily | 16 |
| 🤔 Mostly passed | 16 |
| 😬 Failed, fixing it now | 24 |
| 👀 Never tried this before | 25 |

---

## Day 1 — The Tab Key Test

**🧪 The 10-Second Test #1: The Tab Key**

I'm starting a series this week: quick tests you can run on any website or design in about 10 seconds. One a day, with a poll so we can see how we all did.

Today's test:

Put your mouse away. Open your website. Press Tab.

Can you always see where you are?

If the focus outline vanishes, or someone removed it because it "looked ugly," keyboard users are lost. That includes people with motor disabilities, power users, and anyone whose trackpad just died.

The fix is usually a few lines of CSS. Use `:focus-visible` to style the outline in your brand colors instead of hiding it.

Run the test, then vote 👇
Tomorrow: the Squint Test.

#UXDesign #Accessibility #WebDesign #FrontendDevelopment

**Poll question:** Press Tab on your site. Can you always see where you are?

---

## Day 2 — The Squint Test

**🧪 The 10-Second Test #2: The Squint Test**

Yesterday's Tab Key results:
✅ [__]% passed easily
🤔 [__]% mostly passed
😬 [__]% are fixing it now
👀 [__]% had never tried it

(Test #1 is linked in the comments.)

Today's test:

Open your page and squint until it's blurry.

What stands out?

It should be the most important thing on the page, like your headline or your main button. If everything is the same weight, or a decoration wins, your visual hierarchy needs work.

Squinting removes the details and leaves only size, contrast and spacing. That's what a visitor's eye notices first.

Run the test, then vote 👇
Tomorrow: the Grayscale Test.

#UXDesign #VisualDesign #WebDesign #UIDesign

**Poll question:** Squint at your page. Does the most important thing stand out first?

---

## Day 3 — The Grayscale Test

**🧪 The 10-Second Test #3: The Grayscale Test**

Yesterday's Squint Test results:
✅ [__]% passed easily
🤔 [__]% mostly passed
😬 [__]% are fixing it now
👀 [__]% had never tried it

Today's test:

Take all the color out of your page. You can screenshot it and remove the color, or in Chrome DevTools open **Rendering → Emulate vision deficiencies → Achromatopsia**.

Now ask yourself:
→ Can you still tell what's clickable?
→ Can you tell an error from a success?
→ Do your charts still make sense?

If color was the only signal, the meaning just disappeared. Add a second cue, like an icon, an underline or a written label.

About 1 in 12 men has some form of color blindness, so this test matters for real visitors.

Run the test, then vote 👇
Tomorrow: the 200% Zoom Test.

#Accessibility #UXDesign #ColorBlindness #UIDesign

**Poll question:** Remove all color from your page. Does everything still make sense?

---

## Day 4 — The 200% Zoom Test

**🧪 The 10-Second Test #4: The 200% Zoom Test**

Yesterday's Grayscale Test results:
✅ [__]% passed easily
🤔 [__]% mostly passed
😬 [__]% are fixing it now
👀 [__]% had never tried it

Today's test:

Open your site and press Ctrl + (or Cmd +) until you reach 200%.

Look for:
→ Text that overlaps or gets cut off
→ Menus or buttons that disappear
→ Sideways scrolling just to read a sentence

Lots of people zoom every day, from people with low vision to anyone reading on a small laptop. The WCAG accessibility guidelines ask that text can be resized to 200% without losing content or features.

The usual fix is to size text in `rem` instead of `px` and let containers grow instead of fixing their heights.

Run the test, then vote 👇
Tomorrow: the Button-Only Test.

#Accessibility #ResponsiveDesign #WebDesign #FrontendDevelopment

**Poll question:** Zoom your site to 200%. Does everything still work and fit?

---

## Day 5 — The Button-Only Test

**🧪 The 10-Second Test #5: The Button-Only Test**

Yesterday's Zoom Test results:
✅ [__]% passed easily
🤔 [__]% mostly passed
😬 [__]% are fixing it now
👀 [__]% had never tried it

Today's test:

Read only the buttons and links on your page. Ignore everything else.

Do they still make sense?

"Click here." "Learn more." "Submit." Out of context, those tell you nothing. Screen reader users often jump through a page's links and buttons as a list, so out of context is exactly how they hear them.

Try writing the action instead:
❌ Submit → ✅ Create account
❌ Learn more → ✅ See pricing plans
❌ Click here → ✅ Download the résumé (PDF)

It's better for everyone, and it's often better for SEO too.

Run the test, then vote 👇
Tomorrow: the Thumb Test.

#UXWriting #Accessibility #UXDesign #ContentDesign

**Poll question:** Read only your buttons and links. Do they make sense on their own?

---

## Day 6 — The Thumb Test

**🧪 The 10-Second Test #6: The Thumb Test**

Yesterday's Button-Only Test results:
✅ [__]% passed easily
🤔 [__]% mostly passed
😬 [__]% are fixing it now
👀 [__]% had never tried it

Today's test:

Open your site on your phone. Use one hand, just your thumb.

→ Can you tap every button without hitting its neighbor?
→ Can you reach the main actions without stretching?
→ Do you ever need to zoom in just to tap something?

Small, crowded tap targets frustrate everyone, and they're a real barrier for people with tremors or limited dexterity. Aim for targets at least 44×44px, with space between them.

Run the test, then vote 👇
Tomorrow is the last day, with a scorecard to see how your site did overall.

#MobileDesign #UXDesign #Accessibility #ResponsiveDesign

**Poll question:** Use your site one-handed on a phone. Is everything easy to tap?

---

## Day 7 — The Scorecard (wrap-up + soft ask)

**🧪 The 10-Second Test: the final scorecard**

Yesterday's Thumb Test results:
✅ [__]% passed easily
🤔 [__]% mostly passed
😬 [__]% are fixing it now
👀 [__]% had never tried it

That's all six tests. Give yourself 1 point for each one your site passed:

⌨️ 1. Tab Key: can you always see where you are?
👀 2. Squint: does the most important thing stand out?
⚫ 3. Grayscale: does it make sense without color?
🔍 4. 200% Zoom: does everything still fit and work?
🔘 5. Button-Only: do your labels make sense alone?
👍 6. Thumb: is everything easy to tap?

**Comment your score out of 6 👇** No judgment. Mine wasn't 6/6 the first time either. [Optional: name the test your site failed first and what you changed.]

The hardest test this week was [__] (based on your votes).

None of these need a big budget or a redesign, just a habit of checking.

I'm a UI engineer and front-end developer, and I build these checks into everything I make. I'm currently looking for front-end and UI experience: a full-time role, a contract, or a freelance project. If you need someone who sweats these details, my DMs are open.

Portfolio: https://03-portfolio-three.vercel.app/

#UXDesign #Accessibility #FrontendDevelopment #OpenToWork

*(No poll today. The scorecard comments are the interaction.)*

---

## After the series

- **Pin Day 7** to your Featured section. It holds the whole checklist and your ask.
- **Reuse it later.** A "10-Second Test #7" (ideas: the slow-connection test, the dark-mode test, the reading-length test) can bring readers back next month.
- **Save the poll results.** Your own data, such as "47% had never tried the Tab test," makes a strong one-off post or portfolio note.
