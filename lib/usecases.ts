/* The "Centerboard for …" use cases shown as pills under the audience cards. One entry is one page
   at /use-cases/<slug>. Every step and every forward-looking item carries a stage, so nothing that
   is not shipped reads as shipped: 'now' = Today, 'soon' = Soon (text only), 'next' = On the
   roadmap, 'later' = Later. Keep the examples personal: this is not a tool for your job. */

export type Stage = 'now' | 'soon' | 'next' | 'later'
export type Who = 'zoe' | 'compass' | 'bob'

export type Board =
  | { kind: 'weeks'; title: string; rows: { when: string; what: string; note?: string }[] }
  | { kind: 'days'; title: string; days: { d: string; what: string; note?: string }[] }
  | { kind: 'lists'; title: string; groups: { name: string; items: string[] }[] }

export type UseCase = {
  slug: string
  pill: string
  title: [string, string]
  lead: string
  description: string
  ask: string
  replies: { who: Who; k: Stage; text: string }[]
  board: Board
  keeps: { title: string; line: string }[]
  next: { glyph: string; name: string; k: Stage; line: string }[]
  close: string
}

export const USE_CASES: UseCase[] = [
  {
    slug: 'training-for-a-race',
    pill: 'Training for a race',
    title: ['Sign up for the race.', 'The plan is already on your calendar.'],
    lead: 'Say the distance and the date. Your crew builds the weeks backwards from race day and fits them around your life.',
    description: 'Training for a race with Centerboard: say the distance and the date, and your crew builds the plan and puts it on your calendar.',
    ask: 'I want to run a half marathon on April 18.',
    replies: [
      { who: 'compass', k: 'now', text: 'Sixteen weeks. Three runs a week, long run on Sundays, peaking at 11 miles on March 28.' },
      { who: 'bob', k: 'now', text: 'Runs are on your calendar before work. Thursday moved to Friday this week: you have an early flight.' },
      { who: 'zoe', k: 'next', text: 'You slept five hours. Today’s tempo run is now an easy three miles.' },
    ],
    board: {
      kind: 'weeks',
      title: 'Sixteen weeks to April 18',
      rows: [
        { when: 'Weeks 1–4', what: 'Build the habit', note: '3 runs · long run 4 → 6 mi' },
        { when: 'Weeks 5–10', what: 'Add distance', note: 'long run 7 → 10 mi · one tempo run' },
        { when: 'Weeks 11–14', what: 'Peak', note: 'long run 11 mi on Mar 28' },
        { when: 'Weeks 15–16', what: 'Taper, then race', note: 'short and easy · Apr 18' },
      ],
    },
    keeps: [
      { title: 'It moves with you', line: 'Miss a run and the week is rebuilt around it, not abandoned.' },
      { title: 'It keeps the goal in view', line: 'A busy month does not quietly turn sixteen weeks into ten.' },
      { title: 'It asks before it changes', line: 'Anything bigger than a swapped day comes to you first.' },
    ],
    next: [
      { glyph: 'watch', name: 'Your watch', k: 'next', line: 'A finished run ticks itself off.' },
      { glyph: 'text', name: 'Text', k: 'soon', line: '“Legs are dead.” Tomorrow gets easier.' },
      { glyph: 'earbuds', name: 'In your ear', k: 'later', line: 'Pace and the next turn, mid-run.' },
    ],
    close: 'Race day is the easy part.',
  },
  {
    slug: 'planning-a-trip',
    pill: 'Planning a trip',
    title: ['Five days in Lisbon.', 'Nothing left to the last night.'],
    lead: 'Give it the place, the dates and the budget. Your crew turns a trip into steps with dates on them.',
    description: 'Planning a trip with Centerboard: the place, the dates and the budget become a plan with every step dated.',
    ask: 'Lisbon with Sam, five days in May, under $2,500.',
    replies: [
      { who: 'compass', k: 'now', text: 'May 7 to 12. Three things to lock: flights by February 1, a place to stay by February 15, and two days you care about.' },
      { who: 'bob', k: 'now', text: 'Each step has a date. The packing list lands the evening before you fly.' },
      { who: 'zoe', k: 'next', text: 'Your passport expires in August. Portugal is fine with that; I checked.' },
    ],
    board: {
      kind: 'weeks',
      title: 'Lisbon · May 7–12',
      rows: [
        { when: 'By Feb 1', what: 'Flights', note: 'budget $900 for two' },
        { when: 'By Feb 15', what: 'Somewhere to stay', note: 'Alfama or Príncipe Real' },
        { when: 'April', what: 'Two anchor days', note: 'Sintra · a long dinner' },
        { when: 'May 6', what: 'Pack', note: 'list ready the night before' },
      ],
    },
    keeps: [
      { title: 'It holds the budget', line: 'Every choice is checked against the $2,500 you set.' },
      { title: 'It remembers how you travel', line: 'Aisle seat, no red-eyes, a slow first morning.' },
      { title: 'It chases the loose ends', line: 'The step you skipped comes back before it costs you.' },
    ],
    next: [
      { glyph: 'crews', name: 'Sam’s crew', k: 'next', line: 'Two calendars agree on dates without a thread.' },
      { glyph: 'invoice', name: 'Booking', k: 'later', line: 'It books what you approved.' },
      { glyph: 'glasses', name: 'On the street', k: 'later', line: 'The way to dinner, in view.' },
    ],
    close: 'Go. It has the rest.',
  },
  {
    slug: 'moving-home',
    pill: 'Moving home',
    title: ['Moving day is June 27.', 'Everything else works backwards.'],
    lead: 'A move is a hundred small jobs with a hard deadline. Your crew lines them up so none of them lands in the last week.',
    description: 'Moving home with Centerboard: one date in, and every job from movers to mail is lined up behind it.',
    ask: 'We move on June 27.',
    replies: [
      { who: 'compass', k: 'now', text: 'Eight weeks. I have split it into four stretches so the last week is only boxes.' },
      { who: 'bob', k: 'now', text: 'Mover quotes are on this Saturday. Utilities and the address changes are spread over the next month.' },
      { who: 'zoe', k: 'now', text: 'You said notice is due by May 28. That one is pinned.' },
    ],
    board: {
      kind: 'lists',
      title: 'Eight weeks, in four stretches',
      groups: [
        { name: '8 weeks out', items: ['Give notice by May 28', 'Three mover quotes', 'Measure the new rooms'] },
        { name: '6 weeks out', items: ['Book the movers', 'Start the donate pile', 'Order boxes'] },
        { name: '3 weeks out', items: ['Power, water, internet', 'Change your address', 'Pack what you do not use'] },
        { name: 'Final week', items: ['Pack the kitchen last', 'Keys and walkthrough', 'One bag for the first night'] },
      ],
    },
    keeps: [
      { title: 'Deadlines that cannot slip', line: 'Notice dates and bookings are pinned and chased.' },
      { title: 'One list', line: 'What is done and what is left, in one place.' },
      { title: 'Nothing new in the last week', line: 'Late jobs get pulled forward while there is still time.' },
    ],
    next: [
      { glyph: 'crews', name: 'A shared crew', k: 'next', line: 'Your partner’s tasks and yours, one plan.' },
      { glyph: 'plug', name: 'Utilities', k: 'later', line: 'Transfers started for you, with your OK.' },
      { glyph: 'robot', name: 'At the new place', k: 'later', line: 'The home learns where things go.' },
    ],
    close: 'One date. Then it is handled.',
  },
  {
    slug: 'meals-and-groceries',
    pill: 'Meals and groceries',
    title: ['Dinner is decided.', 'The list is written.'],
    lead: 'Say what the week looks like. Your crew plans the dinners around it and writes one shopping list.',
    description: 'Meals and groceries with Centerboard: a week of dinners planned around your calendar, and one shopping list.',
    ask: 'Plan dinners this week. Two vegetarian, and nothing slow on Wednesday.',
    replies: [
      { who: 'bob', k: 'now', text: 'Seven dinners. Wednesday is a twenty-minute one: you are home at 7.' },
      { who: 'bob', k: 'now', text: 'One list, sorted by aisle, with nothing doubled up.' },
      { who: 'zoe', k: 'now', text: 'Friday is open. I left it as leftovers or going out.' },
    ],
    board: {
      kind: 'days',
      title: 'This week’s dinners',
      days: [
        { d: 'Mon', what: 'Lentil soup', note: 'vegetarian' },
        { d: 'Tue', what: 'Roast chicken' },
        { d: 'Wed', what: 'Pesto pasta', note: '20 min' },
        { d: 'Thu', what: 'Chickpea curry', note: 'vegetarian' },
        { d: 'Fri', what: 'Leftovers or out' },
        { d: 'Sat', what: 'Tacos' },
        { d: 'Sun', what: 'Slow ragù' },
      ],
    },
    keeps: [
      { title: 'It knows the week', line: 'Late nights get quick dinners without you saying so twice.' },
      { title: 'It remembers the house rules', line: 'Who does not eat mushrooms. What you cooked last week.' },
      { title: 'It stops the 5pm question', line: 'The answer is there before anyone asks.' },
    ],
    next: [
      { glyph: 'invoice', name: 'Grocery order', k: 'later', line: 'The list becomes a basket you approve.' },
      { glyph: 'speaker', name: 'In the kitchen', k: 'later', line: '“What is next?” while your hands are full.' },
      { glyph: 'text', name: 'Text', k: 'soon', line: '“We are out of eggs.” It is on the list.' },
    ],
    close: 'One less thing to decide tonight.',
  },
  {
    slug: 'learning-something-new',
    pill: 'Learning something new',
    title: ['Spanish by May.', 'Twenty minutes at a time.'],
    lead: 'Pick the thing and the date. Your crew finds the twenty minutes in each day and keeps you on it.',
    description: 'Learning something new with Centerboard: a goal and a date become short daily sessions that fit your day.',
    ask: 'I want conversational Spanish before our trip in May.',
    replies: [
      { who: 'compass', k: 'now', text: 'Twenty-two weeks. Twenty minutes a day, one longer session at the weekend, a real conversation by March.' },
      { who: 'bob', k: 'now', text: 'Weekdays it sits right after your coffee. Saturdays it is forty minutes at 10.' },
      { who: 'zoe', k: 'now', text: 'You have kept nine days in a row. Tomorrow is packed, so I moved it to lunch.' },
    ],
    board: {
      kind: 'weeks',
      title: 'Twenty-two weeks to May',
      rows: [
        { when: 'Dec – Jan', what: 'Sounds and the basics', note: '20 min a day' },
        { when: 'Feb', what: 'Sentences you will use', note: 'ordering, directions, small talk' },
        { when: 'Mar', what: 'First real conversation', note: 'thirty minutes with a tutor' },
        { when: 'Apr – May', what: 'Trip practice', note: 'the menus, the taxi, the market' },
      ],
    },
    keeps: [
      { title: 'It finds the time', line: 'The session moves when the day does. It does not vanish.' },
      { title: 'It notices the drift', line: 'Three missed days and Compass asks if the plan still fits.' },
      { title: 'It works for anything', line: 'Guitar, pottery, a license. Same idea.' },
    ],
    next: [
      { glyph: 'earbuds', name: 'In your ear', k: 'later', line: 'Practice on the walk to work.' },
      { glyph: 'notebook', name: 'Notebook', k: 'next', line: 'Words you wrote down become tomorrow’s review.' },
      { glyph: 'text', name: 'Text', k: 'soon', line: 'A phrase a day, where you already look.' },
    ],
    close: 'Pick the thing. Start tomorrow.',
  },
  {
    slug: 'hosting-an-event',
    pill: 'Hosting an event',
    title: ['Thirty people, March 14.', 'You get to enjoy it.'],
    lead: 'A party is a project nobody calls a project. Your crew keeps the guest list, the dates and the hundred small jobs.',
    description: 'Hosting an event with Centerboard: the guest list, the dates and the small jobs kept in one place and kept moving.',
    ask: 'Mom’s 60th is March 14. About thirty people.',
    replies: [
      { who: 'compass', k: 'now', text: 'Ten weeks. The venue and the date come first; everything else hangs off those two.' },
      { who: 'bob', k: 'now', text: 'Invites go out February 1. Catering is confirmed two weeks before. Each has a day on your calendar.' },
      { who: 'zoe', k: 'now', text: 'Eleven people have not answered. Here is the list.' },
    ],
    board: {
      kind: 'lists',
      title: 'Ten weeks to March 14',
      groups: [
        { name: 'January', items: ['Book the venue', 'Guest list', 'Ask her sister for photos'] },
        { name: 'February', items: ['Invites out on the 1st', 'Choose the menu', 'Order the cake'] },
        { name: 'Final two weeks', items: ['Chase the last replies', 'Confirm catering numbers', 'Playlist and a toast'] },
        { name: 'The day', items: ['Collect the cake at 2', 'Set up at 4', 'Doors at 6'] },
      ],
    },
    keeps: [
      { title: 'Who said yes', line: 'The count is always current, so catering is never a guess.' },
      { title: 'What you promised', line: '“I will sort the photos” does not get lost.' },
      { title: 'The surprise', line: 'It stays off the shared calendar.' },
    ],
    next: [
      { glyph: 'crews', name: 'Guests’ crews', k: 'next', line: 'Replies come back without a chase.' },
      { glyph: 'share', name: 'Invites', k: 'later', line: 'Sent for you, in your words.' },
      { glyph: 'text', name: 'Text', k: 'soon', line: '“Aunt Rosa is in.” The count moves.' },
    ],
    close: 'Be a guest at your own party.',
  },
  {
    slug: 'life-admin',
    pill: 'Life admin',
    title: ['Renewals, bills, forms.', 'Before they are urgent.'],
    lead: 'The dull dates that cost you when you miss them. Your crew keeps them and brings each one up while it is still easy.',
    description: 'Life admin with Centerboard: renewals, bills and forms kept in one place and raised before they are urgent.',
    ask: 'Keep track of the boring stuff so I stop paying late fees.',
    replies: [
      { who: 'compass', k: 'now', text: 'Tell me the dates you know. I will hold the year and bring each one up three weeks ahead.' },
      { who: 'bob', k: 'now', text: 'Car registration is on April 2 with thirty minutes set aside. The passport form is a Saturday job.' },
      { who: 'zoe', k: 'next', text: 'Your insurer emailed a renewal date. I added it.' },
    ],
    board: {
      kind: 'lists',
      title: 'The year, kept',
      groups: [
        { name: 'This month', items: ['Car registration · Apr 2', 'Dentist check-up'] },
        { name: 'Next three months', items: ['Passport renewal', 'Home insurance · Jun 14', 'Tax documents'] },
        { name: 'Every year', items: ['Heating and air service', 'Subscriptions review', 'Smoke alarm batteries'] },
        { name: 'Done', items: ['Property tax set up', 'Vet vaccinations'] },
      ],
    },
    keeps: [
      { title: 'The dates', line: 'Once it knows a renewal, you never track it again.' },
      { title: 'The paperwork', line: 'Where the form is and what it needed last time.' },
      { title: 'Your privacy', line: 'These are yours. Never sold, never used for training.' },
    ],
    next: [
      { glyph: 'invoice', name: 'Your mail', k: 'next', line: 'A renewal notice becomes a dated task.' },
      { glyph: 'notebook', name: 'Notebook', k: 'next', line: 'A date you scribbled down becomes a reminder.' },
      { glyph: 'plug', name: 'Paying it', k: 'later', line: 'It files and pays what you approved.' },
    ],
    close: 'No more late fees.',
  },
  {
    slug: 'health-habits',
    pill: 'Health habits',
    title: ['In bed by eleven.', 'Three workouts a week.'],
    lead: 'Habits fail on busy days. Your crew builds them into the day you actually have and tells you the truth each week.',
    description: 'Health habits with Centerboard: sleep, workouts and routines built into your real week, with an honest weekly look.',
    ask: 'In bed by 11 and three workouts a week.',
    replies: [
      { who: 'compass', k: 'now', text: 'Two habits, eight weeks. We will look at how it went every Sunday.' },
      { who: 'bob', k: 'now', text: 'Workouts are Monday, Wednesday and Saturday. Wind-down starts at 10:15 on your calendar.' },
      { who: 'zoe', k: 'next', text: 'Four nights under seven hours this week. Want Wednesday’s workout to be a walk?' },
    ],
    board: {
      kind: 'days',
      title: 'A week that fits',
      days: [
        { d: 'Mon', what: 'Strength', note: '6:30 pm' },
        { d: 'Tue', what: 'Rest' },
        { d: 'Wed', what: 'Strength', note: '6:30 pm' },
        { d: 'Thu', what: 'Rest' },
        { d: 'Fri', what: 'Walk', note: 'lunch' },
        { d: 'Sat', what: 'Long session', note: '9 am' },
        { d: 'Sun', what: 'Review', note: 'with Compass' },
      ],
    },
    keeps: [
      { title: 'Your real schedule', line: 'A workout never lands on the night you are out.' },
      { title: 'An honest count', line: 'Seven of nine is seven of nine. No streak theatre.' },
      { title: 'Your health data', line: 'Connected only if you turn it on. Off by default.' },
    ],
    next: [
      { glyph: 'watch', name: 'Your watch', k: 'next', line: 'Sleep and workouts feed the plan.' },
      { glyph: 'bulb', name: 'Your home', k: 'later', line: 'Lights dim at 10:15.' },
      { glyph: 'text', name: 'Text', k: 'soon', line: '“Skipped today.” The week adjusts.' },
    ],
    close: 'Small, kept, every week.',
  },
  {
    slug: 'a-side-project',
    pill: 'A side project',
    title: ['The novel, by September.', 'An hour at a time.'],
    lead: 'The thing you keep meaning to do. Your crew protects the hours and tells you where you really are.',
    description: 'A side project with Centerboard: the book, the album or the build broken into protected hours and honest progress.',
    ask: 'First draft of the novel by September 1.',
    replies: [
      { who: 'compass', k: 'now', text: 'Eighty thousand words in thirty-nine weeks is about two thousand a week. Four sessions of five hundred.' },
      { who: 'bob', k: 'now', text: 'Tuesday and Thursday at 6 am, Saturday and Sunday at 9. They are blocked as busy.' },
      { who: 'zoe', k: 'now', text: 'You are 1,400 words ahead. Take Thursday off if you like.' },
    ],
    board: {
      kind: 'weeks',
      title: 'Eighty thousand words',
      rows: [
        { when: 'Dec – Feb', what: 'Part one', note: '26,000 words' },
        { when: 'Mar – May', what: 'Part two', note: '52,000 words' },
        { when: 'Jun – Aug', what: 'Part three', note: '80,000 words' },
        { when: 'Sep 1', what: 'Draft done', note: 'then a month away from it' },
      ],
    },
    keeps: [
      { title: 'The hours', line: 'Writing time is defended like a meeting with someone else.' },
      { title: 'The number', line: 'Where you are against where you said you would be.' },
      { title: 'The reason', line: 'Compass keeps why you started, for the weeks it is hard.' },
    ],
    next: [
      { glyph: 'notebook', name: 'Notebook', k: 'next', line: 'A scene idea on paper lands in the right chapter.' },
      { glyph: 'mic', name: 'Voice', k: 'later', line: 'Talk through a chapter on a walk.' },
      { glyph: 'text', name: 'Text', k: 'soon', line: '“620 today.” Logged.' },
    ],
    close: 'Finish the thing.',
  },
  {
    slug: 'home-projects',
    pill: 'Home projects',
    title: ['The garden, before summer.', 'One weekend at a time.'],
    lead: 'Big jobs at home stall between weekends. Your crew splits them up, orders the steps and keeps the shopping list.',
    description: 'Home projects with Centerboard: a big job split into weekends, in the right order, with the shopping list kept.',
    ask: 'Redo the back garden before June. Budget is $1,800.',
    replies: [
      { who: 'compass', k: 'now', text: 'Six weekends. Clear first, then the beds, then planting once the frost is past.' },
      { who: 'bob', k: 'now', text: 'The dumpster arrives this Saturday. Timber and soil are on the list for the weekend after.' },
      { who: 'zoe', k: 'now', text: 'You are at $1,240 with the paving still to buy. It fits, just.' },
    ],
    board: {
      kind: 'weeks',
      title: 'Six weekends',
      rows: [
        { when: 'Weekend 1', what: 'Clear out', note: 'dumpster booked Sat' },
        { when: 'Weekends 2–3', what: 'Raised beds', note: 'timber · soil · $420' },
        { when: 'Weekend 4', what: 'Paving', note: 'needs two people' },
        { when: 'Weekends 5–6', what: 'Planting', note: 'after the last frost' },
      ],
    },
    keeps: [
      { title: 'The order', line: 'You do not plant before you pave.' },
      { title: 'The budget', line: 'Every receipt against the $1,800.' },
      { title: 'The measurements', line: 'Bed sizes and the paint colour, when you are in the shop.' },
    ],
    next: [
      { glyph: 'camera', name: 'A photo', k: 'later', line: 'Show it the wall. Get the amount of paint.' },
      { glyph: 'invoice', name: 'Ordering', k: 'later', line: 'Materials ordered for the right weekend.' },
      { glyph: 'thermostat', name: 'Your home', k: 'later', line: 'The house tells it what needs doing.' },
    ],
    close: 'Done by June.',
  },
  {
    slug: 'caring-for-family',
    pill: 'Caring for family',
    title: ['Dad’s appointments.', 'Not all in your head.'],
    lead: 'Looking after someone means holding their calendar as well as yours. Your crew holds it with you.',
    description: 'Caring for family with Centerboard: appointments, refills and visits kept in one place, alongside your own week.',
    ask: 'Help me keep on top of Dad’s appointments and prescriptions.',
    replies: [
      { who: 'compass', k: 'now', text: 'I will keep his dates beside yours, so you can see a clash a week ahead.' },
      { who: 'bob', k: 'now', text: 'Cardiology is Tuesday at 2. I have blocked travel time and moved your 3 pm.' },
      { who: 'zoe', k: 'now', text: 'His refill is due Friday. Reminder set for Wednesday.' },
    ],
    board: {
      kind: 'days',
      title: 'This week, his and yours',
      days: [
        { d: 'Mon', what: 'Call the pharmacy' },
        { d: 'Tue', what: 'Cardiology', note: '2 pm · you drive' },
        { d: 'Wed', what: 'Refill reminder' },
        { d: 'Thu', what: 'Your day', note: 'nothing booked' },
        { d: 'Fri', what: 'Collect refill' },
        { d: 'Sat', what: 'Visit', note: 'lunch' },
        { d: 'Sun', what: 'Week ahead', note: '10 minutes' },
      ],
    },
    keeps: [
      { title: 'Both calendars', line: 'His week and yours, checked against each other.' },
      { title: 'The questions', line: 'What you meant to ask the doctor, ready on the day.' },
      { title: 'It stays private', line: 'Never sold, never used for training. Confidential work can stay on your own computer with Apps.' },
    ],
    next: [
      { glyph: 'crews', name: 'Your sister’s crew', k: 'next', line: 'Who is taking him on Tuesday, settled.' },
      { glyph: 'speaker', name: 'At his place', k: 'later', line: 'A spoken reminder at the right time.' },
      { glyph: 'text', name: 'Text', k: 'soon', line: '“Appointment moved to 3.” Everything shifts.' },
    ],
    close: 'You do the caring. It holds the dates.',
  },
]

/* The pill row, in order. Daily planning has its own older page; the rest come from USE_CASES. */
export const PILLS: { label: string; href: string }[] = [
  { label: 'Daily planning', href: '/use-cases/daily-planning' },
  ...USE_CASES.map((u) => ({ label: u.pill, href: `/use-cases/${u.slug}` })),
]
