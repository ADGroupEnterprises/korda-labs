'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { USE_CASES } from '@/lib/usecases'
import { Face, WHO, type Agent } from '@/components/usecase/kit'
import { ProductMark } from '@/components/marks/Brand'
import { Icon } from '@/components/showcase/KeelUI'

/* The product on a device, one per audience and use case, in the app's own frame: the rail down
   the side on a laptop, the tab bar along the bottom on a phone. Each example is one job carried
   through the screens the app has today: the chat where you ask, then Overview, Planner, Tasks,
   Goals, Projects, Journal and Agents showing what that one ask turned into. The same device is
   used in the drifting "Centerboard for" row and on the page it links to. Renderings of intent
   built from each page's own example, not screenshots. Only what is live today is on a screen. */

type Line = { who: Agent; text: string }
export type Item = {
  href: string
  label: string
  device: 'laptop' | 'phone'
  ask: string
  replies: Line[]
  goal: { name: string; due: string; pct: number; steps: [string, boolean][] }
  week: [number, string, string][] // day (0 = Mon), time, what
  tasks: [string, string, Agent, boolean?][] // what, when, who, done
  project: { name: string; cols: [string, string[]][] }
  note: { title: string; body: string }
  crew: [string, string, string] // what Zoe, Compass and Bob are each doing
}
type Rest = Omit<Item, 'href' | 'label' | 'device' | 'ask' | 'replies'>

const T = true

const AUDIENCES: Item[] = [
  {
    href: '/use-cases/parents', label: 'Parents', device: 'laptop',
    ask: 'What does this week look like for the house?',
    replies: [
      { who: 'bob', text: 'Soccer moved to Thursday at 5, so grocery pickup is now Friday.' },
      { who: 'compass', text: 'The science project is due Monday. Two short evenings will cover it.' },
    ],
    goal: { name: 'A calmer school term', due: 'Dec 18', pct: 58, steps: [['One calendar for the house', T], ['Ten-minute week ahead, Sundays', T], ['Science project in by Monday', false], ['Holiday travel booked', false]] },
    week: [[0, '8:00', 'School photos'], [1, '3:30', 'Dentist · Maya'], [2, '4:15', 'Piano · Leo'], [3, '5:00', 'Soccer · Maya'], [4, '5:30', 'Grocery pickup'], [5, '12:00', 'Grandma’s birthday'], [6, '4:00', 'Science project']],
    tasks: [['Sign the field-trip form', 'Today', 'bob', T], ['Buy poster board', 'Wed', 'bob'], ['Book the dentist follow-up', 'Thu', 'bob'], ['Gift for Grandma', 'Fri', 'bob'], ['Plan the week ahead', 'Sun', 'compass']],
    project: { name: 'Science project', cols: [['To do', ['Print the photos', 'Write the labels']], ['This week', ['Buy poster board', 'Build the model']], ['Done', ['Pick the topic', 'Library book']]] },
    note: { title: 'Sunday, the week ahead', body: 'Thursday is the tight one: soccer at 5, and pickup moved to Friday. Dana has Tuesday. The science project gets Wednesday and Sunday.' },
    crew: ['Watching the week for clashes', 'Holding the term and the project deadline', 'Moved grocery pickup to Friday'],
  },
  {
    href: '/use-cases/students', label: 'Students', device: 'laptop',
    ask: 'Three midterms and a paper in two weeks. Help.',
    replies: [
      { who: 'compass', text: 'Paper first. Outline by Friday, draft by Tuesday, then the midterms in order.' },
      { who: 'bob', text: 'Study blocks are on your calendar, around your shifts.' },
    ],
    goal: { name: 'Through midterms, rested', due: 'Oct 21', pct: 35, steps: [['History paper outline', T], ['History paper draft', false], ['Chemistry midterm', false], ['Statistics and Economics', false]] },
    week: [[0, '9:00', 'Paper outline'], [1, '6:00', 'Chem · chapters 5–6'], [2, '2:00', 'Paper draft'], [3, '4:00', 'Shift, 4 to 9'], [4, '10:00', 'Chem practice exam'], [5, '10:00', 'Stats problem set'], [6, '3:00', 'Econ review']],
    tasks: [['Outline the history paper', 'Today', 'compass', T], ['Chem chapters 5 and 6', 'Tue', 'bob'], ['Draft 1,500 words', 'Wed', 'bob'], ['Practice exam, timed', 'Fri', 'bob'], ['Stats problem set 4', 'Sat', 'bob']],
    project: { name: 'History paper', cols: [['To do', ['Second source', 'Citations']], ['This week', ['Draft', 'Argument check']], ['Done', ['Topic approved', 'Outline']]] },
    note: { title: 'What worked last term', body: 'Mornings for writing, evenings for problem sets. A timed practice exam two days out beat rereading notes. No studying after a closing shift.' },
    crew: ['Keeping the two weeks in one view', 'Ordered the paper and the midterms', 'Fitted study blocks around your shifts'],
  },
  {
    href: '/use-cases/young-professionals', label: 'Young professionals', device: 'laptop',
    ask: 'I want to run, cook more and still see people.',
    replies: [
      { who: 'compass', text: 'Three goals, one week: runs on Tuesday, Thursday and Saturday, two dinners in.' },
      { who: 'bob', text: 'It is all on your calendar. Friday night is left open.' },
    ],
    goal: { name: 'A week with room in it', due: 'Every week', pct: 66, steps: [['Three runs', T], ['Two dinners cooked', T], ['See a friend', false], ['One evening with nothing', false]] },
    week: [[1, '6:30', 'Run · 5k'], [2, '7:00', 'Cook · salmon'], [3, '6:30', 'Run · intervals'], [4, '7:30', 'Dinner with Priya'], [5, '9:00', 'Long run'], [6, '5:00', 'Cook · big batch']],
    tasks: [['Run 5k', 'Today', 'bob', T], ['Shop for two dinners', 'Wed', 'bob'], ['Text Priya about Friday', 'Wed', 'zoe'], ['Renew the gym pass', 'Thu', 'bob'], ['Look back at the week', 'Sun', 'compass']],
    project: { name: 'Life outside work', cols: [['Health', ['Three runs', 'In bed by 11']], ['Home', ['Cook twice', 'Sunday batch']], ['People', ['Dinner Friday', 'Call home']]] },
    note: { title: 'Friday, looking back', body: 'Two runs done, the third is tomorrow. Cooking on Wednesday was easier with the shop done Tuesday. Keep Friday nights unplanned.' },
    crew: ['Keeping work from eating the evenings', 'Holding three goals in one week', 'Put the runs and dinners on your calendar'],
  },
  {
    href: '/use-cases/creators', label: 'Creators', device: 'laptop',
    ask: 'Two videos a week, without the admin eating my evenings.',
    replies: [
      { who: 'compass', text: 'Shoot both on Monday. Edit Tuesday and Thursday. Post Wednesday and Saturday.' },
      { who: 'bob', text: 'Edit blocks are on your calendar. Evenings stay clear.' },
    ],
    goal: { name: 'Two videos a week', due: 'This month', pct: 50, steps: [['Week one: two posted', T], ['Week two: two posted', T], ['Week three', false], ['Week four', false]] },
    week: [[0, '10:00', 'Shoot both'], [1, '9:00', 'Edit one'], [2, '12:00', 'Post'], [3, '9:00', 'Edit two'], [4, '2:00', 'Plan next week'], [5, '11:00', 'Post']],
    tasks: [['Script the two videos', 'Today', 'compass', T], ['Shoot, one session', 'Mon', 'bob'], ['Edit and caption one', 'Tue', 'bob'], ['Thumbnail and title', 'Wed', 'bob'], ['Reply to comments, 20 min', 'Thu', 'bob']],
    project: { name: 'This month’s videos', cols: [['Ideas', ['Studio tour', 'Gear I regret']], ['In the edit', ['Morning routine', 'Q&A']], ['Posted', ['Desk setup', 'One-bag trip']]] },
    note: { title: 'Notes after the shoot', body: 'Batching both on Monday saved a whole evening. The second take is always better. Write the hook before the script next time.' },
    crew: ['Keeping the admin off your evenings', 'Holding the two-a-week rhythm', 'Blocked the shoot and the edits'],
  },
]

/* What each use case's one ask turns into on the other screens. The ask and the replies come from
   the use case itself (lib/usecases.ts), so the device and the page never disagree. */
const REST: Record<string, Rest> = {
  'training-for-a-race': {
    goal: { name: 'Half marathon, April 18', due: 'Apr 18', pct: 31, steps: [['Weeks 1–4: build the habit', T], ['Weeks 5–10: add distance', false], ['Weeks 11–14: peak at 11 miles', false], ['Taper, then race', false]] },
    week: [[1, '6:30', 'Easy run · 3 mi'], [3, '6:30', 'Tempo · 4 mi'], [4, '6:30', 'Run · moved from Thu'], [6, '8:00', 'Long run · 6 mi']],
    tasks: [['Easy run, 3 miles', 'Today', 'bob', T], ['Tempo run, 4 miles', 'Fri', 'bob'], ['Long run, 6 miles', 'Sun', 'bob'], ['Replace running shoes', 'This week', 'bob'], ['Sign up for the race', 'Done', 'compass', T]],
    project: { name: 'Sixteen weeks to April 18', cols: [['Build', ['3 runs a week', 'Long run 4 → 6']], ['Distance', ['Long run 7 → 10', 'One tempo run']], ['Peak and taper', ['11 miles, Mar 28', 'Race, Apr 18']]] },
    note: { title: 'After Sunday’s long run', body: 'Six miles felt steady until mile five. Started too fast again. Eat earlier, and take the first mile slower than feels right.' },
    crew: ['Keeping the plan around your travel', 'Built sixteen weeks back from race day', 'Moved Thursday’s run to Friday'],
  },
  'planning-a-trip': {
    goal: { name: 'Lisbon with Sam, under $2,500', due: 'May 7', pct: 25, steps: [['Dates agreed: May 7 to 12', T], ['Flights by February 1', false], ['Somewhere to stay by February 15', false], ['Two anchor days chosen', false]] },
    week: [[0, '7:00', 'Compare flights'], [2, '8:00', 'Call Sam: dates'], [4, '12:00', 'Book flights'], [5, '10:00', 'Shortlist places to stay']],
    tasks: [['Agree the dates with Sam', 'Done', 'compass', T], ['Compare flights, two airlines', 'Mon', 'bob'], ['Book flights', 'By Feb 1', 'bob'], ['Shortlist three places', 'Sat', 'bob'], ['Pick two anchor days', 'April', 'compass']],
    project: { name: 'Lisbon · May 7–12', cols: [['To book', ['Flights · $900', 'A place in Alfama']], ['To decide', ['Sintra day', 'The long dinner']], ['Before you fly', ['Packing list', 'Airport transfer']]] },
    note: { title: 'What we want from the trip', body: 'Slow mornings, one big day out, one dinner worth dressing for. Sam wants the tiles museum. Keep two afternoons empty.' },
    crew: ['Keeping the budget in view', 'Set the three things to lock first', 'Put a date on every step'],
  },
  'moving-home': {
    goal: { name: 'Moved in by June 27', due: 'Jun 27', pct: 20, steps: [['Notice given by May 28', false], ['Movers booked', false], ['Utilities and address changed', false], ['Final week: only boxes', false]] },
    week: [[0, '6:00', 'Measure the new rooms'], [2, '12:00', 'Call two movers'], [5, '10:00', 'Mover quotes'], [6, '2:00', 'Start the donate pile']],
    tasks: [['Give notice', 'By May 28', 'zoe'], ['Three mover quotes', 'Sat', 'bob'], ['Measure the new rooms', 'Mon', 'bob', T], ['Order boxes', 'Next week', 'bob'], ['Start the donate pile', 'Sun', 'bob']],
    project: { name: 'Eight weeks, four stretches', cols: [['8 weeks out', ['Give notice', 'Mover quotes']], ['6 weeks out', ['Book movers', 'Order boxes']], ['3 weeks out', ['Power and internet', 'Change address']]] },
    note: { title: 'Things to remember about the new place', body: 'The sofa will not fit the stairwell: measure the window. Parking permit takes ten days. Keys are collected on the 26th, after 3.' },
    crew: ['Pinned the notice date', 'Split eight weeks into four stretches', 'Spread the admin over the month'],
  },
  'meals-and-groceries': {
    goal: { name: 'Dinner sorted, every week', due: 'Every week', pct: 71, steps: [['Seven dinners planned', T], ['Two vegetarian', T], ['One list, by aisle', T], ['Shop once', false]] },
    week: [[0, '6:30', 'Lentil soup'], [1, '6:30', 'Roast chicken'], [2, '7:15', 'Pesto pasta · 20 min'], [3, '6:30', 'Chickpea curry'], [5, '6:00', 'Tacos'], [6, '4:00', 'Slow ragù']],
    tasks: [['Shop from the list', 'Today', 'bob'], ['Take the chicken out', 'Tue am', 'bob'], ['Soak the chickpeas', 'Wed', 'bob'], ['Use up the basil', 'Wed', 'bob', T], ['Plan next week', 'Sun', 'bob']],
    project: { name: 'This week’s shop', cols: [['Produce', ['Onions, carrots', 'Basil, limes']], ['Pantry', ['Lentils, chickpeas', 'Pasta, tomatoes']], ['Fridge', ['Chicken', 'Parmesan']]] },
    note: { title: 'What went down well', body: 'The curry is a keeper. Double the ragù and freeze half. Nobody missed meat on Monday. Wednesday needs to stay at twenty minutes.' },
    crew: ['Left Friday open', 'Kept two dinners vegetarian', 'Built one list with nothing doubled'],
  },
  'learning-something-new': {
    goal: { name: 'Conversational Spanish by May', due: 'May', pct: 18, steps: [['Sounds and the basics', T], ['Sentences you will use', false], ['First real conversation, March', false], ['Trip practice', false]] },
    week: [[0, '7:40', '20 min'], [1, '12:30', '20 min · moved to lunch'], [2, '7:40', '20 min'], [3, '7:40', '20 min'], [4, '7:40', '20 min'], [5, '10:00', '40 min session']],
    tasks: [['Today’s twenty minutes', 'Today', 'bob', T], ['Tomorrow, at lunch', 'Tue', 'zoe'], ['Saturday long session', 'Sat', 'bob'], ['Find a tutor for March', 'This month', 'compass'], ['Ten food words', 'This week', 'bob']],
    project: { name: 'Twenty-two weeks to May', cols: [['Now', ['Sounds', 'The basics']], ['February', ['Ordering', 'Directions']], ['March on', ['A real conversation', 'Trip practice']]] },
    note: { title: 'Nine days in a row', body: 'Right after coffee works. Evenings never happen. Speaking out loud feels silly and helps the most. Ask for the bill without thinking by February.' },
    crew: ['Moved tomorrow to lunch', 'Laid out twenty-two weeks', 'Put it after your coffee'],
  },
  'hosting-an-event': {
    goal: { name: 'Mom’s 60th, March 14', due: 'Mar 14', pct: 30, steps: [['Venue and date fixed', T], ['Invites out February 1', false], ['Menu and cake chosen', false], ['Numbers confirmed', false]] },
    week: [[0, '12:00', 'Call the venue'], [2, '7:00', 'Guest list with Dad'], [4, '5:00', 'Ask Aunt Jo for photos'], [5, '11:00', 'Taste two cakes']],
    tasks: [['Book the venue', 'Done', 'compass', T], ['Finish the guest list', 'Wed', 'bob'], ['Ask her sister for photos', 'Fri', 'bob'], ['Send the invites', 'Feb 1', 'bob'], ['Chase eleven replies', 'Late Feb', 'zoe']],
    project: { name: 'Ten weeks to March 14', cols: [['January', ['Guest list', 'Photos']], ['February', ['Invites out', 'Menu and cake']], ['Final two weeks', ['Last replies', 'Catering numbers']]] },
    note: { title: 'Ideas for the toast', body: 'The camping trip with the flat tyre. How she learned to swim at forty. Keep it under three minutes and let her sister go first.' },
    crew: ['Tracking who has not replied', 'Put the venue and date first', 'Gave every step a day'],
  },
  'life-admin': {
    goal: { name: 'No late fees this year', due: 'Dec 31', pct: 42, steps: [['Every date in one place', T], ['Car registration, April 2', false], ['Passport renewed', false], ['Insurance, June 14', false]] },
    week: [[1, '12:00', 'Dentist check-up'], [3, '8:00', 'Car registration · 30 min'], [5, '10:00', 'Passport form']],
    tasks: [['List the dates you know', 'Done', 'compass', T], ['Car registration', 'Apr 2', 'bob'], ['Passport photos', 'Sat', 'bob'], ['Passport form', 'Sat', 'bob'], ['Gather tax documents', 'Next month', 'bob']],
    project: { name: 'The year, kept', cols: [['This month', ['Car registration', 'Dentist']], ['Next three months', ['Passport', 'Home insurance']], ['Every year', ['Heating service', 'Smoke alarms']]] },
    note: { title: 'Where things are', body: 'Car papers are in the blue folder. Passport photos must be under six months old. The insurer wants the policy number from last year’s letter.' },
    crew: ['Keeping the year in one place', 'Brings each date up three weeks ahead', 'Set aside thirty minutes on April 2'],
  },
  'health-habits': {
    goal: { name: 'In bed by 11, three workouts', due: '8 weeks', pct: 38, steps: [['Week one', T], ['Week two', T], ['Week three', T], ['Weeks four to eight', false]] },
    week: [[0, '6:30', 'Strength'], [0, '10:15', 'Wind-down'], [2, '6:30', 'Strength'], [4, '12:30', 'Walk'], [5, '9:00', 'Long session'], [6, '5:00', 'Review']],
    tasks: [['Strength session', 'Today', 'bob', T], ['Wind-down at 10:15', 'Tonight', 'bob'], ['Strength session', 'Wed', 'bob'], ['Lunch walk', 'Fri', 'bob'], ['Sunday review', 'Sun', 'compass']],
    project: { name: 'A week that fits', cols: [['Move', ['Mon strength', 'Sat long session']], ['Sleep', ['Wind-down 10:15', 'Phone out of the room']], ['Review', ['Sunday, ten minutes', 'Adjust next week']]] },
    note: { title: 'Sunday review, week three', body: 'Two of three workouts. In bed by 11 on four nights. Wednesday keeps slipping after late meetings: try the morning.' },
    crew: ['Keeping the week realistic', 'Two habits, looked at every Sunday', 'Put wind-down on your calendar'],
  },
  'a-side-project': {
    goal: { name: 'First draft by September 1', due: 'Sep 1', pct: 12, steps: [['Part one: 26,000 words', false], ['Part two: 52,000 words', false], ['Part three: 80,000 words', false], ['A month away from it', false]] },
    week: [[1, '6:00', 'Write · 500'], [3, '6:00', 'Write · 500'], [5, '9:00', 'Write · 500'], [6, '9:00', 'Write · 500']],
    tasks: [['Write 500 words', 'Today', 'bob', T], ['Write 500 words', 'Thu', 'bob'], ['Fix the chapter 3 timeline', 'Sat', 'bob'], ['Write 500 words', 'Sun', 'bob'], ['Read part one aloud', 'End of Feb', 'compass']],
    project: { name: 'Eighty thousand words', cols: [['Part one', ['Chapters 1–9', '26,000 words']], ['Part two', ['Chapters 10–18', '52,000 words']], ['Part three', ['Chapters 19–27', '80,000 words']]] },
    note: { title: 'Chapter 3, loose ends', body: 'Marta cannot know about the letter yet. Move the storm a day earlier. The brother needs a name before chapter five.' },
    crew: ['Noticed you are 1,400 words ahead', 'Two thousand words a week, in four sessions', 'Blocked the four sessions as busy'],
  },
  'home-projects': {
    goal: { name: 'Back garden done by June', due: 'June', pct: 17, steps: [['Clear out', false], ['Raised beds', false], ['Paving', false], ['Planting, after the frost', false]] },
    week: [[2, '12:00', 'Order timber and soil'], [5, '8:00', 'Dumpster arrives'], [5, '9:00', 'Clear out'], [6, '10:00', 'Clear out']],
    tasks: [['Book the dumpster', 'Done', 'bob', T], ['Order timber and soil', 'Wed', 'bob'], ['Clear the old shed', 'Sat', 'bob'], ['Price the paving', 'Next week', 'bob'], ['Ask Sam to help with paving', 'Weekend 4', 'zoe']],
    project: { name: 'Six weekends · $1,800', cols: [['Weekend 1', ['Clear out', 'Dumpster']], ['Weekends 2–3', ['Raised beds', 'Timber · $420']], ['Weekends 4–6', ['Paving', 'Planting']]] },
    note: { title: 'Budget so far', body: '$1,240 spent or set aside, paving still to buy. It fits, just. The beds can lose a plank each if the paving quote comes in high.' },
    crew: ['Watching the $1,800 budget', 'Ordered the six weekends', 'Booked the dumpster for Saturday'],
  },
  'caring-for-family': {
    goal: { name: 'Dad’s care, on top of it', due: 'Ongoing', pct: 60, steps: [['His dates beside yours', T], ['Cardiology, Tuesday at 2', false], ['Refill collected Friday', false], ['Week ahead, Sundays', false]] },
    week: [[0, '9:00', 'Call the pharmacy'], [1, '2:00', 'Cardiology · you drive'], [2, '9:00', 'Refill reminder'], [4, '5:00', 'Collect refill'], [5, '12:00', 'Visit · lunch'], [6, '6:00', 'Week ahead']],
    tasks: [['Call the pharmacy', 'Today', 'bob', T], ['Drive Dad to cardiology', 'Tue 2 pm', 'bob'], ['Questions for the doctor', 'Tue', 'compass'], ['Collect the refill', 'Fri', 'bob'], ['Look at next week', 'Sun', 'compass']],
    project: { name: 'This week, his and yours', cols: [['Appointments', ['Cardiology Tue', 'Eye test, 21st']], ['Prescriptions', ['Refill Friday', 'Check the dosage']], ['You', ['Thursday is yours', 'Sunday, ten minutes']]] },
    note: { title: 'Questions for Tuesday', body: 'Is the evening dose still right? He has been dizzy getting up. Ask about the walking plan, and when the next blood test is.' },
    crew: ['Set the refill reminder for Wednesday', 'Keeps his dates beside yours', 'Blocked travel time and moved your 3 pm'],
  },
}

// Shown on a laptop; the rest are on a phone. Half and half, so the row alternates.
const ON_LAPTOP = new Set(['planning-a-trip', 'moving-home', 'hosting-an-event', 'a-side-project'])

const CASES: Item[] = [
  {
    href: '/use-cases/daily-planning', label: 'Daily planning', device: 'phone',
    ask: 'Plan my day.',
    replies: [{ who: 'bob', text: 'Run at 7, the letter draft at 9, the venue call at 4. Lunch is clear.' }],
    goal: { name: 'Days that fit', due: 'Every day', pct: 80, steps: [['Morning briefing', T], ['Three things that matter', T], ['Review at day’s end', false]] },
    week: [[0, '7:00', 'Easy run · 5k'], [0, '9:00', 'Letter draft'], [0, '4:00', 'Venue call'], [1, '8:00', 'Study session'], [2, '12:00', 'Lunch with Jamie']],
    tasks: [['Easy run, 5k', '7:00', 'bob', T], ['Read the letter draft', '9:00', 'bob'], ['Call the venue', '4:00', 'bob'], ['Reply to Jamie', 'Today', 'bob'], ['Review the day', '9 pm', 'compass']],
    project: { name: 'Today', cols: [['Morning', ['Run', 'Letter draft']], ['Afternoon', ['Venue call', 'Reply to Jamie']], ['Evening', ['Review', 'Plan tomorrow']]] },
    note: { title: 'End of day', body: 'Three of four done. The venue call ran long. Tomorrow starts with the study session.' },
    crew: ['Briefed you at 7', 'Kept the week’s goals in view', 'Ordered the day around your calendar'],
  },
  ...USE_CASES.filter((u) => REST[u.slug]).map((u): Item => {
    const laptop = ON_LAPTOP.has(u.slug)
    return {
      href: `/use-cases/${u.slug}`, label: u.pill, device: laptop ? 'laptop' : 'phone',
      ask: u.ask,
      replies: u.replies.filter((r) => r.k === 'now').slice(0, 2).map((r) => ({ who: r.who as Agent, text: r.text })),
      ...REST[u.slug],
    }
  }),
]

// Laptop, phone, laptop, phone: eight of each.
export const ITEMS: Item[] = (() => {
  const laptops = [...AUDIENCES, ...CASES.filter((c) => c.device === 'laptop')]
  const phones = CASES.filter((c) => c.device === 'phone')
  const mixed = [0, 4, 1, 5, 2, 6, 3, 7].map((i) => laptops[i]).filter(Boolean)
  const out: Item[] = []
  mixed.forEach((l, i) => { out.push(l); if (phones[i]) out.push(phones[i]) })
  return out
})()

// ─── One person, several things going on ──────────────────────────────────────

/* Nobody has one project. Every example is shown inside a fuller life: its own goal, events and
   tasks sit beside two other things the same person plausibly has going, drawn from the other use
   cases. The example's own items carry the accent colour; the rest are there so the screens look
   like someone's actual week. */
const ALSO: Record<string, [string, string]> = {
  parents: ['meals-and-groceries', 'life-admin'],
  students: ['health-habits', 'learning-something-new'],
  'young-professionals': ['training-for-a-race', 'planning-a-trip'],
  creators: ['health-habits', 'home-projects'],
  'daily-planning': ['training-for-a-race', 'hosting-an-event'],
  'training-for-a-race': ['meals-and-groceries', 'life-admin'],
  'planning-a-trip': ['training-for-a-race', 'life-admin'],
  'moving-home': ['life-admin', 'health-habits'],
  'meals-and-groceries': ['health-habits', 'hosting-an-event'],
  'learning-something-new': ['planning-a-trip', 'health-habits'],
  'hosting-an-event': ['meals-and-groceries', 'caring-for-family'],
  'life-admin': ['home-projects', 'caring-for-family'],
  'health-habits': ['meals-and-groceries', 'a-side-project'],
  'a-side-project': ['health-habits', 'life-admin'],
  'home-projects': ['hosting-an-event', 'meals-and-groceries'],
  'caring-for-family': ['life-admin', 'meals-and-groceries'],
}
const TONES = ['#3D64AE', '#C9773F', '#3FA672']
type Area = Rest & { tag: string; tone: string; own: boolean }
type Ev = { d: number; t: string; w: string; a: Area }
type Tk = { w: string; when: string; who: Agent; done?: boolean; a: Area }
type Life = { areas: Area[]; week: Ev[]; tasks: Tk[]; board: [string, Tk[]][] }
const LIVES = new Map<string, Life>()
function lifeOf(it: Item): Life {
  const hit = LIVES.get(it.href)
  if (hit) return hit
  const slug = it.href.split('/').pop() as string
  const own: Area = { ...it, tag: REST[slug] ? it.label : it.project.name, tone: TONES[0], own: true }
  const areas: Area[] = [own, ...(ALSO[slug] ?? []).map((o, i): Area => ({ ...REST[o], tag: USE_CASES.find((u) => u.slug === o)?.pill ?? o, tone: TONES[i + 1], own: false }))]
  const week: Ev[] = areas.flatMap((a) => a.week.slice(0, a.own ? 5 : 2).map(([d, t, w]) => ({ d, t, w, a }))).sort((x, y) => x.d - y.d)
  const tasks: Tk[] = areas.flatMap((a) => a.tasks.slice(0, a.own ? 4 : 2).map(([w, when, who, done]) => ({ w, when, who, done, a })))
  const cols: Record<string, Tk[]> = { Inbox: [], Assigned: [], 'In progress': [], Review: [], Done: [] }
  const order = [['In progress', 'Assigned', 'Review', 'Inbox'], ['Inbox', 'In progress'], ['Assigned', 'Review']]
  areas.forEach((a, ai) => { let n = 0; tasks.filter((t) => t.a === a).forEach((t) => { if (t.done) cols.Done.push(t); else { cols[order[ai][n % order[ai].length]].push(t); n++ } }) })
  const life: Life = { areas, week, tasks, board: Object.entries(cols) }
  LIVES.set(it.href, life)
  return life
}

// ─── The screens ──────────────────────────────────────────────────────────────

type ScreenId = 'chat' | 'overview' | 'planner' | 'tasks' | 'goals' | 'projects' | 'journal' | 'crew'
const TITLES: Record<ScreenId, string> = { chat: '', overview: 'Overview', planner: 'Planner', tasks: 'Tasks', goals: 'Goals', projects: 'Projects', journal: 'Journal', crew: 'Agents' }
const RAIL: ScreenId[] = ['overview', 'planner', 'tasks', 'goals', 'projects', 'journal', 'crew']
const LAPTOP_FLOW: ScreenId[] = ['chat', ...RAIL]
const PHONE_FLOW: ScreenId[] = ['chat', 'overview', 'planner', 'tasks', 'goals']
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const tag = 'text-[0.5rem] font-semibold uppercase tracking-[0.12em]'
const card = 'rounded-xl bg-white border border-ink/[0.07] shadow-[0_8px_18px_-14px_rgba(15,41,66,0.35)]'
const AGENTS: Agent[] = ['zoe', 'compass', 'bob']

function Tick({ done }: { done?: boolean }) {
  return <span className={`w-3 h-3 rounded-full flex items-center justify-center flex-shrink-0 ${done ? 'bg-accent text-white' : 'border border-ink/25'}`}>{done && <Icon.check className="w-2 h-2" />}</span>
}
function Dot({ a }: { a: Area }) { return <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: a.tone }} /> }
function Bar({ v, tone = '#3D64AE' }: { v: number; tone?: string }) {
  return <span className="block h-1.5 rounded-full bg-ink/[0.08] overflow-hidden"><span className="dev-bar block h-full rounded-full" style={{ width: `${v}%`, background: tone }} /></span>
}
function Ring({ v, size = 64, tone = '#3D64AE' }: { v: number; size?: number; tone?: string }) {
  const c = 2 * Math.PI * 15
  return (
    <span className="relative inline-flex items-center justify-center flex-shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 36 36" width={size} height={size} className="-rotate-90"><circle cx="18" cy="18" r="15" fill="none" stroke="rgba(15,41,66,0.08)" strokeWidth="4" /><circle className="dev-ring" cx="18" cy="18" r="15" fill="none" stroke={tone} strokeWidth="4" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v / 100)} style={{ ['--c' as string]: c }} /></svg>
      <span className="absolute font-display font-bold text-ink" style={{ fontSize: size * 0.2 }}>{v}%</span>
    </span>
  )
}
function Ask({ children }: { children: React.ReactNode }) {
  return <p className="ml-auto w-fit max-w-[90%] rounded-[14px_14px_4px_14px] border border-accent/20 bg-gradient-to-b from-[#DCEEFF] to-[#E7F0FA] px-3 py-2 text-[0.7rem] leading-snug text-ink">{children}</p>
}
function Reply({ r }: { r: Line }) {
  return (
    <div className="flex items-start gap-1.5">
      <Face agent={r.who} size={20} className="mt-0.5" />
      <div className="min-w-0">
        <p className="text-[0.56rem] font-semibold text-accent mb-0.5">{WHO[r.who].name}</p>
        <p className="text-[0.7rem] text-ink leading-snug">{r.text}</p>
      </div>
    </div>
  )
}
function Composer({ text = 'Message Zoe…' }: { text?: string }) {
  return (
    <div className="flex items-center gap-2 rounded-2xl bg-white border border-ink/[0.08] pl-3 pr-1.5 py-1.5 shadow-[0_8px_20px_-14px_rgba(15,41,66,0.4)]">
      <span className="text-[0.64rem] text-ink-soft flex-1 truncate">{text}</span>
      <span className="w-5 h-5 rounded-full bg-accent text-white flex items-center justify-center flex-shrink-0" aria-hidden="true"><Icon.up className="w-2.5 h-2.5" /></span>
    </div>
  )
}
function Who({ t }: { t: Tk }) {
  return <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#F3F7FC] text-accent text-[0.5rem] font-semibold"><Face agent={t.who} size={11} />{WHO[t.who].name}</span>
}
function TaskLine({ t }: { t: Tk }) {
  return (
    <li className="flex items-center gap-2 py-[5px] border-t border-ink/[0.06] first:border-t-0">
      <Tick done={t.done} />
      <span className={`text-[0.66rem] flex-1 truncate ${t.done ? 'line-through text-ink-soft' : 'text-ink'}`}>{t.w}</span>
      <Dot a={t.a} />
      <span className="text-[0.54rem] font-semibold text-accent whitespace-nowrap">{t.when}</span>
    </li>
  )
}
function EvLine({ e }: { e: Ev }) {
  return (
    <li className="flex items-center gap-2 py-[4px] border-t border-ink/[0.06] first:border-t-0">
      <span className="text-[0.54rem] font-semibold text-accent w-[3.5rem] flex-shrink-0">{DAYS[e.d]} {e.t}</span>
      <span className="text-[0.66rem] text-ink truncate flex-1">{e.w}</span>
      <Dot a={e.a} />
    </li>
  )
}
function GoalCard({ a }: { a: Area }) {
  return (
    <div className={`${card} p-3`}>
      <p className={`${tag} text-accent mb-1`}>Goal · {a.goal.due}</p>
      <p className="font-display font-bold text-ink text-[0.9rem] leading-tight mb-2">{a.goal.name}</p>
      <Bar v={a.goal.pct} tone={a.tone} />
    </div>
  )
}
/* The pane down the left of Planner, Tasks, Projects and Journal: lists on top, the person's
   projects under, the one this example is about picked out. */
function Side({ life, head, top, pick = true }: { life: Life; head: string; top: [string, number][]; pick?: boolean }) {
  return (
    <div className="flex-none w-[7.4rem] border-r border-ink/[0.07] p-2 bg-white/40">
      <p className={`${tag} text-accent mb-1 px-1.5`}>{head}</p>
      {top.map(([n, c], i) => <p key={n} className={`flex justify-between text-[0.6rem] px-1.5 py-1 rounded-md ${i === 0 && !pick ? 'bg-accent text-white font-semibold' : 'text-ink'}`}><span>{n}</span><span className="tabular-nums opacity-70">{c}</span></p>)}
      <p className={`${tag} text-accent mt-2.5 mb-1 px-1.5`}>Projects</p>
      {life.areas.map((a) => <p key={a.tag} className={`flex items-center gap-1.5 text-[0.6rem] px-1.5 py-1 rounded-md ${a.own && pick ? 'bg-accent/10 text-accent font-semibold' : 'text-ink'}`}><Dot a={a} /><span className="truncate">{a.tag}</span></p>)}
      <p className="flex items-center gap-1.5 text-[0.6rem] px-1.5 py-1 text-ink-soft"><span className="w-1.5 h-1.5 rounded-full bg-ink/25" /><span className="truncate">Everything else</span></p>
    </div>
  )
}

function Screen({ it, id, wide, canvas }: { it: Item; id: ScreenId; wide: boolean; canvas?: React.ReactNode }) {
  const life = lifeOf(it)
  const own = life.areas[0]
  if (id === 'chat') {
    const pin = canvas && (
      <div className="dev-pin-wrap">
        <p className={`${tag} text-accent mb-1.5 flex items-center gap-1`}><Icon.pin className="w-2.5 h-2.5" />Pinned to your canvas</p>
        <div className="dev-pin">{canvas}</div>
      </div>
    )
    const talk = (
      <div className="flex flex-col gap-2.5 p-3.5 min-h-0 h-full">
        <div className="flex-1 flex flex-col justify-end gap-2.5 min-h-0 overflow-hidden">
          <Ask>{it.ask}</Ask>
          {it.replies.slice(0, wide ? 2 : canvas ? 0 : 1).map((r) => <Reply key={r.text} r={r} />)}
          {!wide && (pin || <GoalCard a={own} />)}
        </div>
        <Composer />
      </div>
    )
    if (!wide) return talk
    return (
      <div className={`grid h-full ${canvas ? 'grid-cols-[minmax(0,3fr)_minmax(0,8fr)]' : 'grid-cols-[minmax(0,4fr)_minmax(0,6fr)]'}`}>
        <div className="border-r border-ink/[0.07] min-h-0">{talk}</div>
        <div className="dev-canvas p-3.5 space-y-2.5 min-h-0 overflow-hidden">
          {pin || (
            <>
              <GoalCard a={own} />
              <div className={`${card} p-3`}>
                <p className={`${tag} text-accent mb-1`}>On your calendar</p>
                <ul>{life.week.filter((e) => e.a.own).slice(0, 4).map((e) => <EvLine key={e.d + e.t + e.w} e={e} />)}</ul>
              </div>
              <div className={`${card} p-3`}>
                <p className={`${tag} text-accent mb-1`}>Tasks</p>
                <ul>{life.tasks.filter((t) => t.a.own).slice(0, 3).map((t) => <TaskLine key={t.w + t.when} t={t} />)}</ul>
              </div>
            </>
          )}
        </div>
      </div>
    )
  }
  if (id === 'overview') {
    const goals = (
      <div className={`${card} p-3 ${wide ? 'col-span-2 grid grid-cols-3 gap-3' : 'space-y-2.5'}`}>
        {life.areas.map((a) => (
          <div key={a.tag} className="flex items-center gap-2.5 min-w-0">
            <Ring v={a.goal.pct} size={wide ? 50 : 40} tone={a.tone} />
            <div className="min-w-0"><p className={`${tag} mb-0.5 truncate`} style={{ color: a.tone }}>{a.tag}</p><p className={`font-display font-bold text-ink leading-tight ${wide ? 'text-[0.78rem]' : 'text-[0.76rem]'}`}>{a.goal.name}</p></div>
          </div>
        ))}
      </div>
    )
    const today = <div className={`${card} p-3`}><p className={`${tag} text-accent mb-1`}>Today</p><ul>{[...life.tasks.filter((t) => t.a.own).slice(0, 2), ...life.tasks.filter((t) => !t.a.own).slice(0, 2)].map((t) => <TaskLine key={t.w + t.when + t.a.tag} t={t} />)}</ul></div>
    const next = <div className={`${card} p-3`}><p className={`${tag} text-accent mb-1`}>Up next</p><ul>{life.week.slice(0, wide ? 4 : 3).map((e) => <EvLine key={e.d + e.t + e.w} e={e} />)}</ul></div>
    const crew = (
      <div className={`${card} p-3`}>
        <p className={`${tag} text-accent mb-1.5`}>Your crew, right now</p>
        {AGENTS.map((a, i) => <p key={a} className="flex items-center gap-2 py-[3px]"><Face agent={a} size={16} /><span className="text-[0.64rem] text-ink truncate">{it.crew[i]}</span></p>)}
      </div>
    )
    const note = <div className={`${card} p-3`}><p className={`${tag} text-accent mb-1`}>Journal</p><p className="font-display font-bold text-ink text-[0.84rem] leading-tight mb-1">{it.note.title}</p><p className="text-[0.62rem] text-ink-soft leading-snug line-clamp-3">{it.note.body}</p></div>
    return wide
      ? <div className="p-3 grid grid-cols-2 gap-2.5 content-start">{goals}{today}{next}{crew}{note}</div>
      : <div className="p-3 space-y-2">{goals}{today}</div>
  }
  if (id === 'planner') {
    if (!wide) return (
      <div className="p-3 space-y-1.5">
        {life.week.slice(0, 6).map((e) => (
          <div key={e.d + e.t + e.w} className={`${card} px-3 py-2 flex items-center gap-2.5`}>
            <span className={`${tag} w-7 text-center text-ink-soft`}>{DAYS[e.d]}</span>
            <span className="w-0.5 self-stretch rounded-full" style={{ background: e.a.tone }} />
            <span className="min-w-0"><span className="block text-[0.66rem] text-ink truncate">{e.w}</span><span className="block text-[0.54rem] text-ink-soft truncate">{e.t} · {e.a.tag}</span></span>
          </div>
        ))}
      </div>
    )
    return (
      <div className="flex h-full">
        <Side life={life} head="Calendars" top={[['Mine', life.week.length], ['Crew holds', 3]]} />
        <div className="flex-1 min-w-0 p-2.5">
          <div className="grid grid-cols-7 gap-1 h-full">
            {DAYS.map((d, i) => (
              <div key={d} className="rounded-lg bg-white/60 border border-ink/[0.05] p-1 min-w-0">
                <p className={`${tag} text-ink-soft text-center mb-1.5`}>{d}</p>
                <div className="space-y-1">
                  {life.week.filter((e) => e.d === i).map((e) => (
                    <div key={e.t + e.w} className="rounded-md px-1.5 py-1 border-l-2" style={{ borderColor: e.a.tone, background: e.a.own ? '#DCEEFF' : '#fff' }}>
                      <p className="text-[0.46rem] font-semibold" style={{ color: e.a.tone }}>{e.t}</p>
                      <p className="text-[0.56rem] text-ink leading-tight">{e.w}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }
  if (id === 'tasks') {
    if (!wide) return <div className="p-3"><div className={`${card} p-3`}><p className={`${tag} text-accent mb-1`}>All tasks · {life.tasks.length}</p><ul>{life.tasks.slice(0, 8).map((t) => <TaskLine key={t.w + t.when + t.a.tag} t={t} />)}</ul></div></div>
    return (
      <div className="flex h-full">
        <Side life={life} pick={false} head="Lists" top={[['All tasks', life.tasks.length], ['Mine', 3], ['With the crew', life.tasks.length - 3], ['In review', life.board[3][1].length]]} />
        <div className="flex-1 min-w-0 p-2.5 flex flex-col">
          <div className="flex items-center gap-1.5 mb-2">
            <span className="flex-1 h-6 rounded-md bg-white border border-ink/[0.07] px-2 flex items-center text-[0.58rem] text-ink-soft">New task title</span>
            <span className="h-6 px-2.5 rounded-md bg-accent text-white text-[0.58rem] font-semibold flex items-center">Create</span>
            <span className="flex h-6 rounded-md border border-ink/10 bg-white p-0.5 text-[0.54rem]"><span className="px-2 flex items-center rounded bg-accent text-white font-semibold">Board</span><span className="px-2 flex items-center text-ink-soft">Detail</span></span>
          </div>
          <div className="flex-1 min-h-0 grid grid-cols-5 gap-1.5">
            {life.board.map(([name, items], ci) => (
              <div key={name} className="rounded-lg bg-white/60 border border-ink/[0.05] p-1.5 min-w-0 border-t-2" style={{ borderTopColor: ['#C8CED8', '#A7D7FF', '#3D64AE', '#E0A96D', '#27405A'][ci] }}>
                <p className="font-display font-bold text-[0.68rem] text-ink mb-1.5 flex justify-between">{name}<span className="font-sans font-normal text-[0.54rem] text-ink-soft">{items.length}</span></p>
                {items.map((t) => (
                  <div key={t.w + t.when + t.a.tag} className={`rounded-lg bg-white border p-1.5 mb-1.5 ${t.a.own ? 'border-accent/40 shadow-[0_6px_14px_-10px_rgba(61,100,174,0.9)]' : 'border-ink/[0.07]'}`}>
                    <p className={`text-[0.58rem] leading-snug mb-1 ${t.done ? 'line-through text-ink-soft' : 'text-ink'}`}>{t.w}</p>
                    <p className="flex items-center justify-between gap-1"><Who t={t} /><Dot a={t.a} /></p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }
  if (id === 'goals') {
    const steps = (
      <div className={`${card} p-3`}>
        <p className={`${tag} text-accent mb-1`}>Milestones · {own.tag}</p>
        <ul>{own.goal.steps.map(([st, d]) => <li key={st} className="flex items-center gap-2 py-[5px] border-t border-ink/[0.06] first:border-t-0"><Tick done={d} /><span className={`text-[0.66rem] ${d ? 'text-ink-soft line-through' : 'text-ink'}`}>{st}</span></li>)}</ul>
      </div>
    )
    const list = life.areas.map((a) => (
      <div key={a.tag} className={`${card} p-3 ${a.own ? 'ring-1 ring-accent/50' : ''}`}>
        <p className={`${tag} mb-1 flex justify-between`} style={{ color: a.tone }}><span className="truncate">{a.tag}</span><span className="text-ink-soft">{a.goal.due}</span></p>
        <p className="font-display font-bold text-ink text-[0.86rem] leading-tight mb-2">{a.goal.name}</p>
        <Bar v={a.goal.pct} tone={a.tone} />
        <p className="text-[0.54rem] text-ink-soft mt-1">{a.goal.pct}% of the way</p>
      </div>
    ))
    return wide
      ? <div className="p-3 grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-2.5 content-start"><div className="space-y-2.5">{list}</div><div className="space-y-2.5">{steps}<div className={`${card} p-3`}><p className={`${tag} text-accent mb-1`}>This week, toward it</p><ul>{life.tasks.filter((t) => t.a.own).slice(0, 3).map((t) => <TaskLine key={t.w + t.when} t={t} />)}</ul></div></div></div>
      : <div className="p-3 space-y-2">{list[0]}{steps}{list[1]}</div>
  }
  if (id === 'projects') {
    const flat = it.project.cols.flatMap(([, c]) => c)
    return (
      <div className="flex h-full">
        <Side life={life} head="Lists" top={[['Active', life.areas.length], ['Done', 4]]} />
        <div className="flex-1 min-w-0 p-3 dev-canvas">
          <p className={`${tag} text-copper`}>Goal-linked project</p>
          <p className="font-display font-bold text-[1.05rem] text-ink leading-tight flex items-center gap-2 mb-2"><Dot a={own} />{it.project.name}</p>
          <div className="grid grid-cols-4 gap-1.5 mb-2">
            {[['Total', flat.length], ['In flight', 2], ['Awaiting you', 1], ['Done', it.project.cols[2][1].length]].map(([k, v]) => <p key={k} className={`${card} px-2 py-1.5`}><span className="font-display font-bold text-[0.95rem] leading-none block text-ink">{v}</span><span className={`${tag} !text-[0.44rem] text-ink-soft`}>{k}</span></p>)}
          </div>
          <div className="mb-2.5"><Bar v={own.goal.pct} tone="#C9773F" /></div>
          <div className="grid grid-cols-3 gap-1.5">
            {it.project.cols.map(([name, cards]) => (
              <div key={name} className={`${card} p-2`}>
                <p className={`${tag} text-ink-soft mb-1.5`}>{name}</p>
                {cards.map((c) => <p key={c} className="flex items-center gap-1.5 py-[3px] text-[0.6rem] text-ink"><Tick /><span className="truncate">{c}</span></p>)}
              </div>
            ))}
          </div>
        </div>
        <div className="flex-none w-[9rem] border-l border-ink/[0.07] p-2.5 flex flex-col">
          <p className="flex items-center gap-1.5 text-[0.64rem] font-semibold text-ink"><ProductMark size={12} />Project chat</p>
          <p className="text-[0.52rem] text-ink-soft mb-2 truncate">{it.project.name}</p>
          <div className="flex-1 flex flex-col justify-end gap-2 min-h-0 overflow-hidden">
            <p className="ml-auto max-w-[94%] rounded-[10px_10px_3px_10px] border border-accent/20 bg-gradient-to-b from-[#DCEEFF] to-[#E7F0FA] px-2 py-1.5 text-[0.58rem] text-ink">What is left this week?</p>
            <p className="text-[0.58rem] leading-snug text-ink">{life.tasks.filter((t) => t.a.own && !t.done).slice(0, 2).map((t) => t.w).join(', then ')}.</p>
          </div>
          <div className="mt-2"><Composer text="Ask about this project" /></div>
        </div>
      </div>
    )
  }
  if (id === 'journal') return (
    <div className="flex h-full">
      <div className="flex-none w-[9.5rem] border-r border-ink/[0.07] p-2 bg-white/40">
        <p className={`${tag} text-accent mb-1 px-1.5`}>Notes</p>
        {life.areas.map((a) => (
          <div key={a.tag} className={`px-1.5 py-1.5 rounded-md mb-0.5 ${a.own ? 'bg-accent/10' : ''}`}>
            <p className={`text-[0.6rem] leading-tight truncate ${a.own ? 'text-accent font-semibold' : 'text-ink'}`}>{a.note.title}</p>
            <p className="flex items-center gap-1 text-[0.5rem] text-ink-soft mt-0.5"><Dot a={a} /><span className="truncate">{a.tag}</span></p>
          </div>
        ))}
      </div>
      <div className="flex-1 min-w-0 p-3 space-y-2.5">
        <div className={`${card} p-4`}>
          <p className={`${tag} text-accent mb-1.5`}>Today</p>
          <p className="font-display font-bold text-ink text-[1.15rem] leading-tight mb-2">{it.note.title}</p>
          <p className="text-[0.7rem] text-ink leading-relaxed">{it.note.body}</p>
          <p className="mt-3 flex gap-1.5"><span className="rounded-full bg-accent/[0.08] text-accent text-[0.54rem] font-semibold px-2 py-0.5">{own.tag}</span><span className="rounded-full bg-ink/[0.05] text-ink-soft text-[0.54rem] font-semibold px-2 py-0.5">Linked to the goal</span></p>
        </div>
        <GoalCard a={own} />
      </div>
    </div>
  )
  return (
    <div className="p-3 grid grid-cols-3 gap-2.5 content-start">
      {AGENTS.map((a, i) => (
        <div key={a} className={`${card} p-3`}>
          <Face agent={a} size={30} />
          <p className="font-display font-bold text-ink text-[0.95rem] mt-2 leading-none">{WHO[a].name}</p>
          <p className="text-[0.54rem] font-semibold text-accent mt-1">{WHO[a].role}</p>
          <p className="text-[0.64rem] text-ink leading-snug mt-2">{it.crew[i]}</p>
          <p className="mt-2 flex items-center gap-1.5 text-[0.54rem] text-ink-soft"><span className="w-1.5 h-1.5 rounded-full bg-[#3FA672]" />On it</p>
        </div>
      ))}
      <div className={`${card} p-3 col-span-3`}>
        <p className={`${tag} text-accent mb-1.5`}>Latest, across everything</p>
        <ul>{life.tasks.filter((t) => t.done || !t.a.own).slice(0, 4).map((t) => <li key={t.w + t.a.tag} className="flex items-center gap-2 py-[4px] border-t border-ink/[0.06] first:border-t-0"><Face agent={t.who} size={15} /><span className="text-[0.64rem] text-ink flex-1 truncate">{t.done ? 'Finished' : 'Picked up'}: {t.w}</span><Dot a={t.a} /><span className="text-[0.52rem] text-ink-soft truncate max-w-[7rem]">{t.a.tag}</span></li>)}</ul>
      </div>
    </div>
  )
}

// ─── Stepping through the screens ─────────────────────────────────────────────

function useFlow(flow: ScreenId[], offset: number, dwell: number) {
  const [n, setN] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  useEffect(() => {
    if (picked !== null) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let id: ReturnType<typeof setInterval> | undefined
    const start = setTimeout(() => { setN((x) => x + 1); id = setInterval(() => setN((x) => x + 1), 3800) }, 1800 + (offset % 5) * 420)
    return () => { clearTimeout(start); if (id) clearInterval(id) }
  }, [picked, offset])
  // The chat holds for `dwell` beats, every other screen for one.
  const beat = n % (flow.length + dwell - 1)
  const i = picked ?? Math.max(0, beat - (dwell - 1))
  return [flow[i], setPicked] as const
}

type DevProps = { it: Item; offset?: number; live?: boolean; canvas?: React.ReactNode }

export function LaptopScreen({ it, offset = 0, live = false, canvas }: DevProps) {
  const [id, pick] = useFlow(LAPTOP_FLOW, offset, canvas ? 3 : 1)
  const Btn = live ? 'button' : 'span'
  return (
    <div className="dev dev-laptop theme-light text-left">
      <div className="dev-lid">
        <div className="dev-screen overflow-hidden bg-[#FBF9F4] flex">
          {/* The app's rail: Centerboard (chat) on top, then its seven screens, then settings. */}
          <div className="flex-none w-11 flex flex-col items-center py-2.5 gap-0.5 border-r border-ink/[0.07] bg-white/40">
            <Btn {...(live ? { type: 'button' as const, onClick: () => pick(0), 'aria-label': 'Chat' } : { 'aria-hidden': true })} className={`w-7 h-7 rounded-[0.6rem] flex items-center justify-center mb-1.5 transition-all duration-300 ${id === 'chat' ? 'bg-white shadow-[0_0_0_2px_rgba(61,100,174,0.45),0_6px_14px_-6px_rgba(61,100,174,0.6)]' : 'bg-white border border-white shadow-sm'}`}><ProductMark size={16} /></Btn>
            {RAIL.map((r, i) => {
              const G = Icon[r as 'overview']
              const on = id === r
              return (
                <Btn key={r} {...(live ? { type: 'button' as const, onClick: () => pick(i + 1), 'aria-label': TITLES[r] } : { 'aria-hidden': true })} className={`relative w-7 h-7 rounded-lg flex items-center justify-center transition-colors duration-300 ${on ? 'text-accent bg-accent/[0.08]' : 'text-ink-soft'} ${live ? 'hover:text-accent' : ''}`}>
                  {on && <span className="absolute -left-2 top-1.5 bottom-1.5 w-0.5 rounded-full bg-accent" />}
                  <G className="w-[0.95rem] h-[0.95rem]" />
                </Btn>
              )
            })}
            <span className="mt-auto w-7 h-7 flex items-center justify-center text-ink-soft" aria-hidden="true"><Icon.settings className="w-[0.95rem] h-[0.95rem]" /></span>
          </div>
          <div className="flex-1 min-w-0 flex flex-col">
            <div className="flex-none flex items-center gap-3 px-3.5 h-10 border-b border-ink/[0.07]">
              <p className="font-display font-bold text-[0.98rem] leading-none text-ink truncate">{id === 'chat' ? it.label : TITLES[id]}</p>
              <span className="mx-auto flex items-center gap-1.5 h-6 w-48 px-2.5 rounded-full bg-white/80 border border-white text-ink-soft shadow-sm" aria-hidden="true"><Icon.search className="w-2.5 h-2.5" /><span className="text-[0.58rem] flex-1 truncate">Ask Zoe or search anything…</span></span>
              <Icon.bell className="w-3.5 h-3.5 text-ink-soft" />
            </div>
            <div key={id} className="dev-in flex-1 min-h-0 overflow-hidden"><Screen it={it} id={id} wide canvas={canvas} /></div>
          </div>
        </div>
      </div>
      <div className="dev-base" />
    </div>
  )
}

const TABS: { id: ScreenId; i: number }[] = [{ id: 'overview', i: 1 }, { id: 'planner', i: 2 }, { id: 'chat', i: 0 }, { id: 'tasks', i: 3 }, { id: 'goals', i: 4 }]

export function PhoneScreen({ it, offset = 0, live = false, canvas }: DevProps) {
  const [id, pick] = useFlow(PHONE_FLOW, offset, canvas ? 3 : 1)
  const Btn = live ? 'button' : 'span'
  return (
    <div className="dev dev-phone theme-light text-left">
      <div className="dev-screen relative overflow-hidden bg-[#FBF9F4] flex flex-col">
        <span className="absolute left-1/2 -translate-x-1/2 top-2 w-[4.6rem] h-[1.3rem] rounded-full bg-black z-10" aria-hidden="true" />
        <div className="flex-none px-3.5 pt-10 pb-1.5">
          <p className="font-display font-bold text-[1rem] leading-none text-ink truncate">{id === 'chat' ? it.label : TITLES[id]}</p>
        </div>
        <div key={id} className="dev-in flex-1 min-h-0 overflow-hidden"><Screen it={it} id={id} wide={false} canvas={canvas} /></div>
        {/* The app's tab bar: Centerboard (chat) in the middle. */}
        <div className="flex-none flex items-center justify-around px-3 pt-1.5 pb-3 border-t border-ink/[0.06] bg-white/70">
          {TABS.map((t) => {
            const on = id === t.id
            if (t.id === 'chat') return <Btn key="chat" {...(live ? { type: 'button' as const, onClick: () => pick(0), 'aria-label': 'Chat' } : { 'aria-hidden': true })} className={`w-9 h-9 -mt-4 rounded-full flex items-center justify-center bg-white transition-shadow duration-300 ${on ? 'shadow-[0_0_0_2px_rgba(61,100,174,0.5),0_8px_16px_-6px_rgba(61,100,174,0.7)]' : 'shadow-[0_6px_14px_-6px_rgba(15,41,66,0.5)]'}`}><ProductMark size={18} /></Btn>
            const G = Icon[t.id as 'overview' | 'planner' | 'tasks' | 'goals']
            return <Btn key={t.id} {...(live ? { type: 'button' as const, onClick: () => pick(t.i), 'aria-label': TITLES[t.id] } : { 'aria-hidden': true })} className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-300 ${on ? 'text-accent bg-accent/[0.08]' : 'text-ink-soft'}`}><G className="w-[1.05rem] h-[1.05rem]" /></Btn>
          })}
        </div>
      </div>
    </div>
  )
}

/* The device for the page you are on, shown whole, and yours to click through. `canvas` is the
   page's own picture (the family week, the study load…), shown where the app would put it: pinned
   to the canvas beside the chat. On a small screen a laptop example is shown on the phone. */
export function PageDevice({ className = '', col = false, canvas }: { className?: string; col?: boolean; canvas?: React.ReactNode }) {
  const path = (usePathname() || '').replace(/\/$/, '')
  const it = ITEMS.find((i) => i.href === path)
  if (!it) return null
  return (
    <div className={`page-device ${col ? 'page-device-col' : ''} ${canvas ? 'page-device-big' : ''} flex justify-center ${className}`}>
      {it.device === 'laptop' ? (
        <>
          <div className="hidden sm:block"><LaptopScreen it={it} live canvas={canvas} /></div>
          <div className="sm:hidden"><PhoneScreen it={it} live canvas={canvas} /></div>
        </>
      ) : <PhoneScreen it={it} live canvas={canvas} />}
    </div>
  )
}
