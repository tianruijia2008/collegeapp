# Olin essays — review (CriticMarkup)

Word counts (as pasted): Essay 1 = 475 / 500. Essay 2 = 202 / 250.
Suggestions use CriticMarkup so you can accept/reject in Obsidian. Example wording is reference only.

Verified on olin.edu / Olin catalog (Dec 2026):
- Mission: "Olin College prepares students to become exemplary engineering innovators who recognize needs, design solutions, and engage in creative enterprises for the good of the world." (olin.edu/about)
- ENGR2250 is now titled **Collaborative Design** in the 2025-26 catalog and on olin.edu/about. "User-Oriented Collaborative Design" is the old title.
- SCOPE = year-long capstone, **sponsored by companies/institutions that bring their own problems** (olin.edu/academics/capstone-programs). Students do not pick the project topic freely.
- Students start project-based engineering in their first semester (olin.edu/about).

---

## Essay 1 — Mission (500)

Quizlet couldn’t handle the equations, graphs, and passages in the problems I got wrong, so I wrote a Python desktop tool to render the math and schedule reviews with the SM-2 algorithm. When bugs came faster than I could fix them, I let an AI take over. It made the tool work by replacing my code with syntax and functions I had never learned. I open it every day, but I can no longer explain how it works. If it breaks, only the AI can fix it. I tried to read the code, but the jump from what I knew was too large, the style was foreign, and simply reading finished code was tedious. I built the tool to understand my mistakes, yet I cannot understand the tool.

My tool is small, but the problem is not. Machines now produce work faster than people can follow, from code engineers cannot maintain to AI-written math proofs experts struggle to verify. What no one can follow, no one can learn from, fix, or build on.

I saw the opposite while reading Zhuangzi, a 2,300-year-old philosophical text. In middle school, I read it on paper with no notes, understanding only a few lines at a time. It was half torture, half pleasure. Years later, I found a platform where strangers left notes under classical Chinese passages. Because I already had my own reading, their notes gave me something to measure it against, not a replacement. A better machine should work like those notes: give its result, but also show a person how to reach it, step by step, from what they already know, so they can question it, change it, and carry it further.

I don’t yet know how to build that. Writing the algorithms is only half the problem; another half is learning to see where another person gets lost. Most engineering training judges a tool by its output: whether the code runs, how fast it finishes, whether the answer is right. Olin’s mission starts from a different measure: how a design affects the people using it, and how engineers learn to recognize those needs firsthand. In Collaborative Design, students do not start from a spec sheet; they sit with users, watch where they stumble, and test prototypes alongside them until the tool fits how those people think.

Today, when a student asks for help or a programmer asks for code, the machine works out of sight, making us judges of results we cannot follow. With what I learn at Olin, I want to build software that opens that black box: tools that link unfamiliar code back to functions the programmer already wrote, or lay out a proof’s steps so a reader can test where an assumption breaks. If machines worked this way, engineers could maintain code they did not write, and students could use AI the way I read Zhuangzi alongside strangers’ notes—with help, and with their own judgment intact.

---

## Essay 2 — Anything missing (250)

In math modeling contests, I used Newton’s law of cooling as a tool without questioning how it worked. When my physics class let us propose projects, I chose to test that equation on a real object.

I designed and 3D-printed a plastic box with a 10-ohm heating resistor at the bottom and three stacked temperature sensors inside. In each two-hour run, I heated the box, cut the power, and logged its cooling. My data fit the law in the middle, but lagged over 2°C in the first four minutes—even rising 0.5°C after power-off in shorter runs—and bent away again in the final 1°C of cooling.

Newton’s law treats an object as one piece at one temperature, while my box had a hot resistor, plastic walls, and air 10°C warmer at the top than the bottom. My teacher suggested modeling it as a thermal circuit. Separating the resistor’s 4-minute release of leftover heat from the box’s 14-minute cooling to the room explained the early lag and overshoot, cutting error from 0.9°C to 0.02°C. The tail bend had a separate cause: near equilibrium, convection slowed and 0.2°C room shifts warped the log plot.

After five manual runs, I am building an Arduino circuit to automate cycles around the clock—first adding a fan to test how mixing the air changes both time constants. That gap between theory and reality draws me to engineering: seeing where a prediction fails, then correcting it with real-world feedback.