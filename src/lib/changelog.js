// The version history people see in the mail (inbox) pop-up, newest first. A plain-language version of what went out.
// Add a new entry at the TOP with every release: the first entry's version is the one shown top left (src/lib/version.js).
// { version, date: 'YYYY-MM-DD', title, points: [short bullet, ...] }
export const CHANGELOG = [
  {
    version: '2.60', date: '2026-11-30', title: 'Fairer study time, and safety fixes',
    points: [
      'Strikes now reset on the 1st of each month. Strikes 1 and 2 are warnings. After 3 strikes, a forgotten timer is removed automatically for the rest of that month. Automatic removal keeps the time you confirmed by pressing "Still studying?".',
      'Unusually large amounts of study time are now checked, and study time can only be dated up to 3 days back.',
      'Safety fixes for pictures, the Shop and profiles.',
    ],
  },
  {
    version: '2.59', date: '2026-11-13', title: 'Strikes for forgotten timers',
    points: [
      'If a count-up timer is left running and the admin cuts or removes the time, that is a strike. Strikes 1 and 2 are warnings: the time up to your last check-in plus 5 hours is kept. From the third strike (strikes last 30 days) the full cut applies, so remember to stop your timer.',
    ],
  },
  {
    version: '2.58', date: '2026-11-04', title: 'Study time checks tell you the result',
    points: [
      'If the admin reviews a study clock that may have been left running, you now get a pop-up and a note in your mail saying what was decided: kept, changed to the real time, or removed.',
      'A count-up clock nobody answers "Still studying?" for can no longer save more than 6 hours past your last check-in.',
    ],
  },
  {
    version: '2.57', date: '2026-11-02', title: 'Nostalgic Menu style pack',
    points: [
      'A new Style pack in the Shop, 600 coins: a bright, soft game-menu look with frosted white glass, a gradient title, capsule buttons with a glossy coloured dot, a shelf bar with the clock along the bottom, shapes drifting slowly behind, and its own soft sounds.',
    ],
  },
  {
    version: '2.56', date: '2026-11-02', title: 'Did my work, and Still studying?',
    points: [
      'Each work day on your planner now has a separate "Did my work?" button, so you can say you did what you planned without finishing the whole task.',
      'The Count up timer asks "Still studying?" after 5 hours, with a big flash and a loud ping. If nobody answers within an hour, the time is still saved, the clock stops, and the admin reviews it.',
      'All six Style packs now cost 600 coins. The OWNER tag next to names is gone.',
    ],
  },
  {
    version: '2.55', date: '2026-11-01', title: 'Phantom Heist style pack',
    points: [
      'A new Style pack in the Shop, 700 coins: red, black and white with black dialogue-box cards, white name-tag titles and a slanted dock, plus its own sharp sound pack.',
    ],
  },
  {
    version: '2.54', date: '2026-10-31', title: 'Terms and privacy',
    points: [
      'Two short pages in plain language: the Terms of Service and the Privacy Policy. Find them under Settings, Help, and on the sign-up form.',
    ],
  },
  {
    version: '2.53', date: '2026-10-26', title: 'Animated banners',
    points: [
      'A new Shop perk, Animated banner (GIF), 500 coins: put your own picture or an animated GIF across your profile banner. It also shows behind your name in the top bar. Add it on your profile under Style.',
    ],
  },
  {
    version: '2.52', date: '2026-10-26', title: 'A clearer Shop',
    points: [
      'The Shop is split into categories you pick from (Themes, Style packs, Banners, Frames, Timer styles, Perks) instead of one long page.',
      'A new tab, How XP & coins work, shows exactly what earns XP and coins, the daily limits, how levels work, and where you are now.',
    ],
  },
  {
    version: '2.51', date: '2026-10-23', title: 'Scrapbook comes alive',
    points: [
      'The Scrapbook look now has a moving background: washi tape, polaroids, star stickers, buttons and torn notes drift slowly across the paper.',
      'Its bars (study time each day, level, timer) are strips of washi tape with torn edges on a line of stitches, and today gets a star sticker.',
    ],
  },
  {
    version: '2.50', date: '2026-10-23', title: 'Old Library theme',
    points: [
      'A new Shop theme, Old Library (500 coins): walls of bookshelves in warm lamplight with dust drifting by, and a dock where every button is a leather-bound book. The open page is the book pulled halfway off the shelf.',
    ],
  },
  {
    version: '2.49', date: '2026-10-21', title: 'Repeat weekly',
    points: [
      'Tasks can repeat every week on the days you choose (for example a class every Monday and Wednesday). Open a task, pick the days under Repeat weekly, and a copy appears on each of those days, a few weeks ahead. Tick them off one at a time. Deleting or moving one copy does not stop the rest.',
    ],
  },
  {
    version: '2.48', date: '2026-10-21', title: 'Updates reach you faster',
    points: [
      'When a new version is published, the app now tells you ("A new version is ready. Update now") instead of staying on the old one until you close it.',
    ],
  },
  {
    version: '2.47', date: '2026-10-21', title: 'Coming up, your way',
    points: [
      'Coming up has buttons to only show what is due in the next 1, 3, 7, 14 or 30 days, or all of it. You can also type any number of days. It remembers your choice.',
    ],
  },
  {
    version: '2.46', date: '2026-10-21', title: 'A note for each work day',
    points: [
      'Each work day of a task can have its own note: what exactly you are doing that day. Add them in the task (under the work-day calendar). The note shows under the task in that day\'s pop-up and on the Overview.',
    ],
  },
  {
    version: '2.45', date: '2026-10-21', title: 'A calendar that shows more',
    points: [
      'The week shows all seven days across without sideways scrolling. A small month sits at the bottom left with how many things are on each day (red when something is due), plus a Coming up list. Tap any day to see it as a pop-up.',
      'Task details has a new Schedule section with two kinds of day: WORK (every day you will work on it, tap as many as you like on a little calendar, for example half one day and half another) and DUE (the deadline). A live strip shows how it will look on your calendar, and the pop-up for a day groups its tasks the same way.',
      'The five Style packs each have their own side dock (and bottom bar on a phone). They are 700 coins because they change the most: every box, button and field is reshaped, plus their own sounds and music. Anyone who already owns one keeps it. The Shop now groups themes into colour themes, signature themes and Style packs.',
      'Changing week slides the day tiles in and counts the numbers up.',
    ],
  },
  {
    version: '2.44', date: '2026-10-15', title: 'Two more Style packs',
    points: [
      'Cybercore (neon on black, glowing outlines, a terminal font) and Scrapbook (kraft paper, taped notes, handwritten titles) join Clay Pop, Neo Brutal and Wabi-Sabi in the Shop, 700 coins each.',
    ],
  },
  {
    version: '2.43', date: '2026-10-15', title: 'Style packs',
    points: [
      'Three new Style packs in the Shop for 700 coins each: Clay Pop (soft puffy claymorphism), Neo Brutal (thick outlines and hard shadows) and Wabi-Sabi (paper, ink and imperfect edges).',
      'A Style pack is a step above a theme: it reshapes the boxes, buttons and fields, and brings its own sounds and background music.',
      'The log in page is split in two: a short welcome that explains the app on one side and the form on the other.',
    ],
  },
  {
    version: '2.42', date: '2026-10-15', title: 'Digital clock fits',
    points: [
      'The digital timer no longer spills out of its box and over the buttons on wide, short screens like Chromebooks.',
    ],
  },
  {
    version: '2.41', date: '2026-10-14', title: 'Timer in the corner, coin icon fixed',
    points: [
      'Pop out timer (Chrome or Edge on a computer): a small timer window that stays on top of other tabs and apps, with a Start/Pause button. Find it under Timer style on the Study page.',
      'While your timer runs, a faint clock sits in the bottom corner of every page so you can move around the app and still see it. You can not click it. Turn it off in Settings under Notifications.',
      'The coin icon is drawn now, so it no longer shows as a broken box on older Windows.',
    ],
  },
  {
    version: '2.40', date: '2026-10-14', title: 'No more refreshing',
    points: [
      'The Feed updates itself: new posts, reactions and comments appear within about 20 seconds without refreshing. If you are scrolled down, a "New posts" button waits at the top instead of moving the page.',
      'Open comment boxes and the leaderboard refresh on their own too.',
    ],
  },
  {
    version: '2.39', date: '2026-10-14', title: 'Post, then double coins',
    points: [
      'Post to the Feed and your next focus session earns double coins: the session coins are added again, up to +30. It can happen once a day.',
      'The Study page shows a "Post boost ready" note when one is waiting, and a pop-up tells you when the bonus lands.',
    ],
  },
  {
    version: '2.38', date: '2026-10-14', title: 'Typing minutes on the timer',
    points: [
      'The Focus and Break minute boxes can be typed into normally, so you can enter 45 or 25 on a phone. Before, the box refused to go empty and stuck on 1, so only 10 to 19 or 100+ were possible.',
    ],
  },
  {
    version: '2.37', date: '2026-10-14', title: 'Weekly leaderboard prizes',
    points: [
      'The study leaderboard now pays out every week: 1st place wins 150 coins, 2nd 100 and 3rd 50. You need at least 30 focus minutes that week to qualify.',
      'The week runs Monday to Sunday and resets Sunday night. Winners get a pop-up the next time they open the app, and the previous winners are listed on the leaderboard.',
    ],
  },
  {
    version: '2.36', date: '2026-10-14', title: 'Badge fix for Windows 10',
    points: [
      'The "All Set Up" badge no longer breaks apart on older computers (Windows 10 drew a person and a graduation cap side by side, spilling out of the badge). It now shows a graduation cap everywhere.',
      'Badges can no longer be squeezed or overlap the "All achievements" link.',
    ],
  },
  {
    version: '2.35', date: '2026-10-14', title: 'A tour that points at the right things',
    points: [
      'The welcome tour spotlights the correct area on every step again: the whole Home page, the whole To Do page, the Feed post box, the study timer and the profile edit panel (two steps used to highlight nothing).',
      'Two new steps: Find people on the Feed, and your study streak.',
    ],
  },
  {
    version: '2.34', date: '2026-10-14', title: 'Your colour on your banner',
    points: [
      'The default banner now uses the colour you picked for yourself ("My color") as two slightly different shades, so it looks like yours instead of plain grey. Friends see their own colour on their profile.',
    ],
  },
  {
    version: '2.33', date: '2026-10-14', title: 'Due-date reminders',
    points: [
      'Tasks with a due date now remind you with a sound and a pop-up: the day before, the day of, an hour before, 10 minutes before and when it is due, plus a nudge about anything overdue.',
      'If you allowed notifications, a reminder also shows as a system notification when the app is in the background.',
      'Turn it off any time in Settings under Notifications.',
    ],
  },
  {
    version: '2.32', date: '2026-10-14', title: 'University of Maine theme',
    points: [
      'A new free base theme for University of Maine: Black Bear navy and ice blue, a bluer winter sky with snow and pine trees. Simple and static, like the other college themes. Find it in the Shop under the free themes.',
    ],
  },
  {
    version: '2.31', date: '2026-10-14', title: 'A fuller Study page',
    points: [
      'The streak card now sits under the timer and fills the left side, so both sides of the Study page are filled and the friends panel has more room.',
    ],
  },
  {
    version: '2.30', date: '2026-10-14', title: 'Study streaks',
    points: [
      'The Study page has a streak card: a flame with your day count on it that glows brighter and hotter the longer the streak.',
      'Focus 10 minutes in a day to count it, then press Claim for coins: 3 per streak day, up to 30 a day from day 10, plus +75 at 14 days and +250 at 30 days.',
      'One missed day in a week is forgiven. Your best streak is kept.',
    ],
  },
  {
    version: '2.29', date: '2026-10-14', title: 'Turn the globe off',
    points: [
      'Settings > Animations has a new switch, "Show the welcome globe when the app opens". Turn it off and the app opens straight to your page. It is saved on that device.',
    ],
  },
  {
    version: '2.28', date: '2026-10-14', title: 'A calmer intro',
    points: [
      'The globe now stays for about 1.5 seconds, then fades out slowly over 2 seconds by itself. Tap or press a key to skip it.',
    ],
  },
  {
    version: '2.27', date: '2026-10-14', title: 'The globe on every fresh start',
    points: [
      'The globe intro now plays each time you fully close and reopen the app, even when you are already logged in. Switching back to the app from the background does not replay it.',
    ],
  },
  {
    version: '2.26', date: '2026-10-14', title: 'Take a photo or choose a file',
    points: [
      'Posting to the Feed has two photo buttons: Take a photo (phones and tablets) and Choose a file (everywhere). You can also remove a chosen photo before posting.',
      'The Feed titles are tidier: plain headings on a computer, proper dropdowns on a phone.',
    ],
  },
  {
    version: '2.25', date: '2026-10-14', title: 'Daily bonus',
    points: [
      'Finish every task you planned for a day (at least 3) and earn a bonus: 5 XP per task, up to 50 XP. It turns into coins like any other XP.',
      'Due today shows how many are left to unlock it. Un-tick a task and the bonus is recalculated.',
      'Only tasks that have existed for 30 minutes count, so a bunch of just-made tasks can not be ticked off at once.',
    ],
  },
  {
    version: '2.24', date: '2026-10-14', title: 'You choose where Canvas tasks go',
    points: [
      'Adding a Canvas / Brightspace assignment now lets you pick: On due date (planned on the day it is due) or To plan (the unplanned list, to schedule later).',
      'Add all has the same choice, and the due date is kept either way.',
    ],
  },
  {
    version: '2.23', date: '2026-10-14', title: 'Tour first, rules after',
    points: [
      'New accounts now get the welcome tour first. The community rules open right after the tour is finished or skipped, so they no longer sit on top of it.',
    ],
  },
  {
    version: '2.22', date: '2026-10-14', title: 'Find people, steadier profile',
    points: [
      'The Feed is two sections: your posts on the left, and a Find people panel on the right that lists everyone and narrows as you type a name or @username. On a phone they are two dropdowns (Find people, Posts).',
      'Background music: pick Ambient, Coffee morning or Slow burn (lofi) in Settings. Every track is levelled to the same loudness.',
      'A new Crisp UI sound style: levelled to one volume, and sounds no longer overlap when you close things.',
      'A startup sound plays when the globe appears (if your browser blocks sound until you interact, it plays when you tap).',
      'The number tiles on your profile no longer show a scrollbar when you hover them.',
      'A long bio scrolls inside its own card and the four number tiles resize to fit, so nothing gets pushed off the page.',
    ],
  },
  {
    version: '2.21', date: '2026-10-14', title: 'Phone fixes',
    points: [
      'On a phone the top bar is just Settings, Mail, Help and Log out. Your level and coins are on the Me and Shop pages, and the sound switch lives in Settings.',
      'Your study time chart on the profile page shows its bars on a phone instead of being squashed flat.',
      'On a phone, tap a day (Mon, Tue ...) in the week planner to open it full screen.',
      'Tapping a notification in the mail now opens that post in the feed, highlighted at the top.',
      'Sounds on a phone play when a tap finishes, not while you scroll.',
      'The app icon is fixed (it was a blue square with a stray white blob), so it can be added to your home screen with the right picture.',
    ],
  },
  {
    version: '2.20', date: '2026-10-14', title: 'A roomier profile',
    points: [
      'The profile page uses its space better: who you are and your four numbers on the left, posts and a much bigger study-time chart in the middle, editing on the right.',
      'The study-time bars stretch to fill their card, so each day is easy to read.',
    ],
  },
  {
    version: '2.19', date: '2026-10-14', title: 'A tidier Study page',
    points: [
      'The study leaderboard now lives only on the Overview page.',
      'Study with a friend and Open to study now are one card, and each person is easier to read: name, where, until when, then a full-width Study together button.',
      'The timer has the left half of the page to itself and no longer scrolls.',
      'Count up: Reset now asks first, and can save your time before clearing it.',
    ],
  },
  {
    version: '2.18', date: '2026-10-14', title: 'A clearer Overview',
    points: [
      'A single LOCK IN: Focus button now sits at the top of Due today.',
      'Canvas / Brightspace assignments moved under your week and show a short summary ("Found 3 assignments") for this week and next. Open shows the full list by day with Add, or Add all.',
      'Your week card fits without scrolling: your name, level and XP share one line, and the day bars stretch to the space available.',
      'The leaderboard has the whole right side: your place and how far the next person is, a podium for the top three, and bars for everyone else.',
    ],
  },
  {
    version: '2.17', date: '2026-10-14', title: 'Notifications and tagging friends',
    points: [
      'The mail button has a new "For you" tab: comments on your posts, reactions (grouped, so three people is one line) and when someone tags you.',
      'Type @ in a post or a comment to tag a friend. Their name becomes a link to their profile and they get a notification.',
      'Up to 5 people per post or comment. Notifications clear themselves after 30 days.',
    ],
  },
  {
    version: '2.16', date: '2026-10-14', title: 'Share cards and pinned posts',
    points: [
      'Share a badge you earned from the Achievements page: it appears on the feed as a card with the badge and its name.',
      'Share your study time for today or this week from the Study page. The numbers come from your real sessions, so a card cannot be made up.',
      'The admin can pin up to 3 posts to the top of the feed. Pinned posts stay until they are unpinned.',
      'Share buttons now show what will be posted and wait for "Post to feed", so nothing is posted by accident.',
      'Deleting a post is two taps in the post itself (no browser pop-up), and shows a message if it could not be deleted.',
    ],
  },
  {
    version: '2.15', date: '2026-10-14', title: 'A richer feed, and a lighter site',
    points: [
      'Posts can be just words, with an optional photo and a tag: Study session, Finished something, Question, Win or Need motivation.',
      'New on the feed: filter tabs (All, Mine, Questions, Wins), a "Has photo" switch, Load more, times like "2h ago", tap a photo to enlarge it, and hold a reaction to see who gave it.',
      'You can fix the words of your post for 10 minutes. Reactions now update at once.',
      'Posts disappear after 14 days to keep the site free. "Download my posts" on your profile saves yours, with photos, as one file.',
      'Finished tasks tidy away after two weeks, and tasks you never finished after three. Your XP and achievements are not affected.',
      'Photos load smaller and faster, and profile pictures are stored at a sensible size.',
    ],
  },
  {
    version: '2.14', date: '2026-10-13', title: 'Top bar card follows your saved profile, and a calmer default background',
    points: [
      'The small profile card at the top now updates as soon as you save your picture, colour or banner.',
      'The default banner is now called Checker: a very light grey and white checkerboard, turned on its side in large squares.',
      'The edit-profile form is one field per row on narrow screens, so names and the file picker are no longer cut off.',
    ],
  },
  {
    version: '2.13', date: '2026-10-13', title: 'Inbox for announcements and version history',
    points: [
      'A new mail button at the top, next to Settings. It holds announcements from the admin and the version history, and shows a small dot when something is new.',
      'Big updates now pop up once when you open the app. Close it and the dot stays until you open the inbox.',
      'The Settings button is just the gear now.',
      'A calmer top bar: your level and coins are together in one small card with your banner and picture, and the version number moved into Settings and Mail.',
    ],
  },
  {
    version: '2.12', date: '2026-10-13', title: 'Version label and a fully still side bar',
    points: [
      'The version number is shown at the top and in Settings.',
      'Turning off "Animate the side bar" now means it really is still, even when you hover.',
      'A clearer gear icon for Settings.',
    ],
  },
  {
    version: '2.11', date: '2026-10-13', title: 'Profile fits short screens',
    points: [
      'Fixed the profile being cut off on small laptops and Chromebooks.',
      'Posts are a short strip you scroll sideways, with your numbers and study bars under it.',
      'New setting: turn off the side bar animations on their own.',
    ],
  },
  {
    version: '2.8 to 2.10', date: '2026-10-13', title: 'Community rules, one at a time',
    points: [
      'The rules are read and agreed to one by one, each with a short pause, then confirmed together.',
      'Everyone re-accepts the new version the next time they open the app.',
    ],
  },
  {
    version: '2.7', date: '2026-10-13', title: 'Rules, reporting and moderation',
    points: [
      'A community rules page, and a Report link on other people\'s posts and comments.',
      'Mutes and bans from posting and commenting, applied by the database itself.',
      'An admin dashboard for people, reports, posts and announcements.',
    ],
  },
  {
    version: '2.6', date: '2026-10-13', title: 'Count-up timer, timer bundles and Brightspace',
    points: [
      'Study now has a Count up stopwatch for the whole day, saved as study time at midnight.',
      'Six new timer styles, sold in bundles. Every style works for both timers.',
      'Brightspace calendars can be connected as well as Canvas.',
      'A small ? button on every page explains how to use it.',
    ],
  },
  {
    version: '2.4 to 2.5', date: '2026-10-13', title: 'Achievements',
    points: [
      '21 achievements with badges on your profile, coin rewards, and a few styles you can only earn.',
      'Everyone\'s badges are visible on their profile, the leaderboard and the feed.',
    ],
  },
  {
    version: '2.3', date: '2026-10-13', title: 'More banners and lighter on old phones',
    points: [
      'Ten new banners: chalkboard, terminal, circuit board, science lab, stadium, hardwood, campus, skyline, library and paint.',
      'Theme cards now show a picture of the page and its colours.',
      'Small pop-ups for posting, commenting, choosing a photo and planning tasks.',
      'Calm mode also drops the frosted blur, which helps older phones.',
    ],
  },
  {
    version: '2.1 to 2.2', date: '2026-10-13', title: 'Handheld Glow, Coral Shore shells and fair prices',
    points: [
      'New Handheld Glow theme with glossy console-style buttons.',
      'Coral Shore\'s side buttons are seashells.',
      'One clear price scale for themes, banners and frames.',
    ],
  },
  {
    version: '2.0', date: '2026-10-13', title: 'Smoother theme changes',
    points: [
      'A short loading page when you switch themes, and a pop-up when your picture, frame or banner updates.',
      'Study-time bars fill in their own way in each theme.',
    ],
  },
  {
    version: '1.5 to 1.9', date: '2026-10-13', title: 'A calmer To Do and more themes',
    points: [
      'Tasks are added in one place (To plan) and dragged onto days.',
      'The planner has Day, Week and Month views and a class filter.',
      'Canvas assignments are shown a week at a time, and finished tasks tidy themselves away after a week.',
      'Dusty Rose and Glazed Tile themes, a liquid tab bar on phones, and an install-the-app section.',
    ],
  },
  {
    version: '1.0 to 1.4', date: '2026-10-13', title: 'Settings, a logo and more ways to look',
    points: [
      'A Settings menu for sounds, motion and notifications, and a new LOCK IN logo.',
      'Calm mode, many new frames, animated GIF profile pictures, themed side buttons and Frutiger Aero.',
      'Canvas assignments and an install prompt.',
    ],
  },
  {
    version: '0.1 to 0.95', date: '2026-10-12', title: 'The first versions',
    points: [
      'To Do and a weekly planner, a focus timer, a progress feed, a leaderboard and Study Buddy.',
      'XP, levels, coins and the Shop, with themes, banners, frames and timer styles.',
      'A welcome tour and a login splash.',
    ],
  },
]
