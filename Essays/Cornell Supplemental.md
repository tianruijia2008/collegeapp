---
title: Cornell A&S Supplemental Essay
deadline: 2027-01-02
word_limit: 650
tags:
  - college-app
  - rd-2027
  - cornell
  - essay
---


  

At the College of Arts & Sciences, your education is yours to shape. Describe an intellectual passion, question, or idea that has captured your attention – whether it emerges from your studies or extends beyond your coursework. What specific aspects of our liberal arts curriculum would you draw on to explore and connect your varied interests?

  

As I kept developing the project, the goal shifted with time. While the emergence of agriculture still seems like a moonshot, I have already been captured by the difficulty of reproducing some of the most intuitive human behaviors. It not only reveals the principles underlying common social behavior, but also keeps correcting my partial beliefs.

Since humans are well known as social animals, the first thing I did after giving them the basic ability to survive was build a social network function. Described in code, each human is a node, and the edge between them with a value ranging from zero to one represents their relationship. It could be damaged by someone choosing to steal from another, or improved by working together successfully. This relationship also affects choices when people decide who to gather or hunt with. To make the social relationship network thrive, features like sharing excess food to improve others' attitudes and the natural decay of relationships were also added. I expected to see small groups naturally emerge among them, but it turned out a minority group got excluded from the main one. At first, I was happy about this unexpected result, but soon became confused. After trying to spawn people in different places initially, checking the raw data to see who exactly got excluded, and carefully reviewing the coded rules alongside experiments disabling certain features, I finally realized the problem. "An enemy's enemy is my friend" is a cliché, not a universal truth. With that rule, a third party had no necessity or chance to exist.

This project not only gives me a chance to explore social theories, but also allows me to expand on concepts I have already learned in school. After learning about game theory in my junior year math modeling class, I could hardly stop myself from correlating it with this project. My first attempt was assigning my humans two roles: hawk and dove, to recreate the Hawk–Dove game. However, I soon found that boring since I already knew what would happen once coded. Hence, I came up with a second plan combining linear optimization and game theory, specifically state machines. I assigned each agent a random state machine with four states, where each state represents a way to interact and a condition to transition to another state. Humans learn from people with the highest prestige and energy, with mutation. Interestingly enough, no dominant strategies appeared among the five hundred state machines that emerged naturally out of the billions of possible combinations. However, what made me especially happy was that winter became a robbery season without my prompting, creating a scenario that defied my expectations—after learning about the prisoner's dilemma, I thought the "friendly" strategy (one that never takes hostile action first) would have an advantage over others, but it turned out it did not.

Besides these complicated and fun social behaviors, a small, subtle detail also taught me a lot. In the early stages of the simulation, I struggled to get people to hunt. Because the simulation at the time lacked a mechanism to deal with extra food from hunting, no one chose to hunt due to the risk and low success rate. I spent nearly a week trying to tune the values to encourage hunting. At one point, I exaggerated the payoff so much that they chose to hunt exclusively, which finally gave me a clue that the values might not be the root cause. Eventually, the problem was fixed after I added a feature allowing humans to share excess meat with family and strangers during the winter season when no more fruits were naturally available.


---

## Draft 1 — Cognitive Science & Information Science (629 / 650 words)

When I began coding an agent-based simulation of hunter-gatherer bands, my goal was to see whether agriculture could emerge on its own. Farming still feels like a moonshot. Instead, a closer question captured me: what minimum rules produce everyday human behavior—and why do rules that look obvious in my head keep producing societies I never expected?

Early on, I could not get my simulated humans to hunt. Hunting carried low odds and high risk, and with no use for extra meat, foraging plants always won. I spent nearly a week tuning numbers to encourage hunting; when I pushed the payoff high enough, everyone stopped foraging and hunted exclusively. That clue showed me the food values were not the root cause. Hunting only stabilized after I let hunters share excess meat with family and strangers in winter, when fruit disappeared, trading meat they did not need for prestige—a higher average relationship score. Hunting did not need a bigger calorie reward; it needed a way to turn surplus food into social standing.

To model those relationships, I built a social network: each person was a node, and edges from zero to one rose through shared work or food, fell through theft or time, and shaped whom agents chose to forage or hunt with. Expecting small groups to form, I added a familiar rule: an enemy’s enemy becomes a friend. Instead, one dominant group formed and shut out a small minority. Thinking it was a bug, I varied spawn locations, checked raw logs to see who was excluded, and disabled features one by one until I found the cause. Under that rule, rivals’ enemies kept merging; a third faction had no stable place to exist. A proverb I took for common sense turned out to enforce polarization.

After learning game theory in my junior math modeling class, I tried coding a Hawk–Dove game, then dropped it because I could predict the outcome before running it. Instead, I combined my linear-optimization solver with game theory, giving each person a random four-state machine governing how to interact and when to switch states. Agents copy high-prestige, high-energy neighbors with slight mutations. Out of billions of possible machines, only about five hundred have appeared so far, with no single dominant strategy. Without any prompt from me, winter became a robbery season. Having studied the Prisoner’s Dilemma, I had assumed a "nice" strategy—never striking first—would win out. Under seasonal scarcity, it did not. Every time my code worked, it exposed how partial my intuition about human behavior was.

My simulation is only a small grid of agents, and I may eventually leave hunter-gatherers behind. What stays with me is the larger question underneath it: how simple rules inside individual minds—what we value, whom we trust, how we react to scarcity—scale up into the unwritten order of a society, and why mathematical models go blind whenever they flatten human motives into a single score.

That question sits across disciplines, which is why I want to study Cognitive Science and Information Science in Cornell’s College of Arts & Sciences. Through Cognitive Science—especially its Computational Cognitive Science and Mind and Culture concentrations—and courses like Decision Theory I (ECON 3810), I want to study how bounded minds weigh risk, memory, and social standing. Through Information Science and Networks (INFO 2040), cross-listed across computing, economics, and sociology, I can carry those questions from simulated bands to modern communities and digital platforms, examining how network rules breed cooperation or polarization. A&S also lets me pair quantitative modeling with the humanities—taking courses like Social and Political Philosophy (PHIL 2420) to return to the question that first drew me to philosophy: not only what outcomes a set of rules produces, but what kind of life those rules make for the people living under them.
