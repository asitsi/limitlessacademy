export const branches = [
  { name: "Rahatani", students: "250 players", note: "Our flagship ground - biggest squad, longest running.", soon: false, hours: "6am-9pm", nets: "6 nets", mapQuery: "Rahatani Pune Maharashtra" },
  { name: "Hinjawadi Phase 1", students: "150 players", note: "Purpose-built for the IT-corridor corporate crowd and juniors.", soon: false, hours: "6am-9pm", nets: "4 nets", mapQuery: "Hinjawadi Phase 1 Pune Maharashtra" },
  { name: "Wakad", students: "100 players", note: "Fast-growing branch with a strong youth batch.", soon: false, hours: "6am-8pm", nets: "3 nets", mapQuery: "Wakad Pune Maharashtra" },
  { name: "Baner", students: "Now enrolling", note: "New ground - early batches filling up.", soon: true, hours: "6am-8pm", nets: "3 nets", mapQuery: "Baner Pune Maharashtra" },
  { name: "Aundh", students: "Now enrolling", note: "New ground - early batches filling up.", soon: true, hours: "6am-8pm", nets: "3 nets", mapQuery: "Aundh Pune Maharashtra" },
  { name: "Ravet", students: "Now enrolling", note: "New ground - early batches filling up.", soon: true, hours: "6am-8pm", nets: "2 nets", mapQuery: "Ravet Pune Maharashtra" },
  { name: "Punawale", students: "Now enrolling", note: "New ground - early batches filling up.", soon: true, hours: "6am-8pm", nets: "2 nets", mapQuery: "Punawale Pune Maharashtra" },
  { name: "Tathawade", students: "Now enrolling", note: "New ground - early batches filling up.", soon: true, hours: "6am-8pm", nets: "2 nets", mapQuery: "Tathawade Pune Maharashtra" },
  { name: "Kharadi", students: "Now enrolling", note: "New ground - early batches filling up.", soon: true, hours: "6am-8pm", nets: "2 nets", mapQuery: "Kharadi Pune Maharashtra" },
];

export const quotes = [
  { text: "My son went from bench-warmer to opening the batting for his school team in one season. Shaan sir just gets kids.", name: "Priya Deshpande", role: "Parent - Rahatani" },
  { text: "The 1-on-1 sessions fixed a bowling action problem three other coaches missed. Worth every rupee.", name: "Rohit Menon", role: "Parent - Wakad" },
  { text: "Corporate league batch is brilliant. I had not held a bat in 10 years - now I am top scorer at my office.", name: "Aditya Rane", role: "Corporate player - Hinjawadi" },
  { text: "Coaches actually care about temperament, not just technique. My daughter's confidence has completely changed.", name: "Sneha Kulkarni", role: "Parent - Rahatani" },
  { text: "Booked a free trial expecting a sales pitch. Got an honest, detailed read on my game instead. Signed up that day.", name: "Karan Joshi", role: "Youth player - Wakad" },
  { text: "Akash sir's fielding drills are next level. My catching went from a weakness to the best part of my game.", name: "Ishaan Patil", role: "Youth player - Hinjawadi" },
];

export const programs = [
  "Junior Academy (5-13)",
  "Youth Elite (14-19)",
  "Adult / Corporate",
  "Personal 1-on-1",
];

export type Branch = (typeof branches)[number];
