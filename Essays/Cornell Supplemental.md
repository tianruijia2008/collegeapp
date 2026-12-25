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
When I began coding an agent-based simulation of hunter-gatherer bands, my goal was to see whether agriculture could emerge on its own. Farming still feels like a moonshot. Instead, a closer question captured me: what minimum rules produce everyday human behavior—and why do rules that look obvious in my head keep producing societies I never expected?

Early on, I could not get my simulated humans to hunt. Hunting carried low odds and high energy cost, and without a way to use surplus meat, foraging plants always won. I spent nearly a week tuning numbers to force hunting; when I pushed the reward high enough, everyone stopped foraging and hunted exclusively. That failure showed me the payoff values were not the problem. Hunting only stabilized after I added seasons and let hunters share excess meat with family and strangers in winter, when fruit disappeared. Cooperation was not a number to tune; it needed a social reason to exist.

Once bands could survive, I built a social network: each person was a node, and edges from zero to one tracked relationships—rising through shared work or food, falling through theft or time, and shaping whom agents chose to forage or hunt with. Expecting small groups to form, I added a familiar rule: an enemy’s enemy becomes a friend. Instead, one dominant group formed and shut out a small minority. Thinking it was a bug, I varied spawn locations, checked raw logs to see who was excluded, and disabled features one by one until I found the cause. Under that rule, rivals’ enemies kept merging; a third faction had no stable place to exist. A proverb I took for common sense turned out to enforce polarization.

After learning game theory in my junior math modeling class, I tried coding a Hawk–Dove game, then dropped it because I could predict the outcome before running it. Instead, I combined my linear-optimization solver with game theory, giving each person a random four-state machine governing how to interact and when to switch states. Agents copied high-prestige, high-energy neighbors with slight mutations. Out of billions of possible machines, about five hundred survived, with no single dominant strategy. Then winter arrived and became a robbery season without any prompt from me. Having studied the Prisoner’s Dilemma, I had assumed a "nice" strategy—never striking first—would win out. Under seasonal scarcity, it did not. Every time my code worked, it exposed how partial my intuition about human behavior was.

Hitting those walls taught me that simulating society takes more than cleaner Java or faster solvers; every surprise in my logs pointed into a discipline I have not formally studied. That is why I want to study Information Science in Cornell’s College of Arts & Sciences, where computing sits in the same college as economics, sociology, and anthropology.

In Networks (INFO 2040)—cross-listed across Information Science, Computer Science, Economics, and Sociology—and the Networks, Crowds, and Markets concentration, I want to study the graph theory and structural balance behind why my triangle rule polarized an entire band. In Decision Theory I (ECON 3810), which bridges economics, computer science, and psychology, I can move past trial-and-error state machines to formal models of how bounded agents adapt under scarcity. And instead of guessing foraging rules from one popular book, I want to take Anthropology courses like Early Agriculture (ANTHR 2201) to study the archaeological and social conditions under which real hunter-gatherers shifted toward food production. At Cornell, I want to pair computational modeling with the social sciences that study how people live, so my models test real human societies rather than my own assumptions.