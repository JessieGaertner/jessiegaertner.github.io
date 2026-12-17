---
layout: single
title: "Hogwarts House Sorter"
excerpt: "A Python command-line Sorting Ceremony: scenario questions, house points, tie-breakers and automated tests."
date: 2026-07-26
categories: [portfolio, python]
tags: [Projects]
highlight_home: true
read_time: true
author: Jessie Gaertner
author_profile: true
toc: true
toc_label: "BARN"
toc_sticky: true
header:
  overlay_image: https://images.unsplash.com/photo-1583997052103-b4a1cb974ce5?q=80&w=1548&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D
  teaser: https://images.unsplash.com/photo-1583997052103-b4a1cb974ce5?q=80&w=1548&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D
  caption: "Photo credit: [Unsplash: Jules Marvin Eguilos] (https://unsplash.com/@jmeguilos)"
---

**Code:** [github.com/jessiegaertner/hogwarts-house-sorter](https://github.com/jessiegaertner/hogwarts-house-sorter)
**Tools:** Python 3 · pytest · Ruff · GitHub Actions

## Background

This was my final project for my Principles of Programming class at Post University. When it came time to choose a topic, I was in the middle of listening to the new full-cast Harry Potter audiobook. Hearing the Sorting Ceremony performed by a full cast made me want to build my own.

The goal was to rebuild the Sorting Ceremony as a command-line program. A first-year steps up, answers a few questions honestly, and the Sorting Hat decides which house they belong in. Beyond being fun, it was a chance to practice the core building blocks of Python: loops, dictionaries, lists of tuples, functions and input validation.

**Assumptions I started with:**
- Every answer counts equally: one answer gives one point to one house.
- Each question offers exactly one answer per house, so no house gets an unfair advantage.
- Players will type unexpected things (letters, blanks, `2.5`, spaces), and the program has to handle all of it without crashing.
- More than one person will want to be sorted, so the program should loop until told to stop.

## Approach

### Process

<!-- TODO: optionally add a photo of your notes or sketches, or your task board:
![My planning notes](/assets/images/hogwarts-sorter/notes.jpg) -->

I broke the project into small pieces and built them one at a time:

1. **Data first.** Write the questions, house speeches and closing song as plain data.
2. **One wizard, one question.** Show a question, read an answer, award a point.
3. **Full quiz.** Loop through all five questions, then pick the top house.
4. **Edge cases.** Validate input, handle ties, handle blank names.
5. **Ceremony loop.** Sort several wizards in a row, with a sentinel value to quit.
6. **Quality.** Add automated tests, a linter and continuous integration.

### Program flow
![Architecture diagram](/assets/images/hogwarts-house-sorter/programWorkflow.png)

### Key design decision: let the data drive the logic

Each question is a dictionary, and each answer is an `(answer text, house)` tuple:

```python
{
    "question": "You discover a leather-bound grimoire behind the loose brick...",
    "choices": [
        ("Open it, ready to fight its curses if necessary.", "Gryffindor"),
        ("Take it back to your dorm and practice forbidden spells from it.", "Slytherin"),
        ("Take it to the empty classroom to systematically analyze the text...", "Ravenclaw"),
        ("Put it into the iron box and give it to the Caretaker...", "Hufflepuff"),
    ]
}
```

Because each answer carries its own house, scoring takes just two lines, and adding a new question means adding data only:

```python
chosenHouse = q["choices"][chosenIndex][1]
housePoints[chosenHouse] += 1
```

### Challenges

**1. Players don't type what you expect.**
A plain `int(input())` crashes the moment someone types `abc`. I wrote an `askChoice()` function that loops until it gets a valid whole number in range. It strips stray spaces and uses `isdecimal()` instead of `isdigit()`, because `isdigit()` accepts some Unicode characters (like `²`) that `int()` can't convert.

```python
def askChoice(prompt, numOptions):
    while True:
        answer = input(prompt).strip()
        if answer.isdecimal() and 1 <= int(answer) <= numOptions:
            return int(answer)
        print("Muddled thoughts! I see no such path in your mind. "
              f"Speak clearly: a number from one to {numOptions}!")
```

**2. Ties.**
With five questions and four houses, ties happen often, for example 2–2–1–0. Rather than secretly picking one, I followed the books: the Hat lets the wizard choose, just like Harry choosing "not Slytherin." The code finds every house sharing the top score and, if there is more than one, asks the player to decide.

![Tie Breaker](/assets/images/hogwarts-house-sorter/tieBreaker.png)

**3. Where I got stuck: scores leaking between wizards.**
The point where I got stuck was the ceremony loop. Sorting one wizard worked fine, but the next wizard to step up was sorted using the previous wizard's points as well as their own. The house totals kept growing, so later wizards were sorted on everyone's answers, not just theirs.

I got unstuck by realizing that the housePoints scoreboard was created once, before the loop, and never cleared. Each new wizard needed a fresh start, so I reset every house to zero at the start of each sorting:

```python
#Reset every house back to 0 so this new wizard starts fresh
housePoints = dict.fromkeys(HOUSES, 0)
```

**4. Making the code testable.**
At first, all of the code ran as soon as the file was opened, so a test file couldn't import it without starting the whole quiz. I moved the ceremony into a `runCeremony()` function, pulled the scoring into `rankHouses()`, and added an `if __name__ == "__main__":` guard. Now the tests can check each piece on its own.

## Results

### Hufflepuff
![Hufflepuff](/assets/images/hogwarts-house-sorter/winningHouseHufflepuff.png)

### Gryffindor
![Gryffindor](/assets/images/hogwarts-house-sorter/winningHouseGryffindor.png)

### Ravenclaw
![Ravenclaw](/assets/images/hogwarts-house-sorter/winningHouseRavenclaw.png)

### Slytherin
![Slytherin](/assets/images/hogwarts-house-sorter/winningHouseSlytherin.png)

The finished program:

- Runs a complete, themed Sorting Ceremony for any number of players
- Shuffles the questions for each wizard, so the order changes every time
- Handles bad input, blank names and ties without crashing
- Shows a centered result, the house speech and a point breakdown for every house


**Quality:**
- **9 automated tests** (pytest) cover input validation, single winners, two-way and four-way ties, quiz data integrity and a full end-to-end ceremony.
- **Ruff** keeps the formatting consistent.
- **GitHub Actions** runs the linter and the tests on every push.

**What I learned:**
- How to model data with dictionaries and lists of tuples so the logic stays simple
- Defensive input validation, and why `isdecimal()` is safer than `isdigit()`
- Designing for edge cases (ties, empty input, repeat users) instead of only the "happy path"
- Writing testable code: functions, `__main__` guards, and using pytest's `monkeypatch` to simulate keyboard input

The skills I acquired through this project have seamlessly integrated into my current job as a Voice Systems Engineer. While developing scripts for telecom and networking functions, I verify each input before taking any action and reset the state each time. This approach is just like how the Sorting Hat resets its scoreboard for every new wizard coming along.

## Next Steps

What I'd improve or do differently:

- **Shuffle the answer choices too.** Right now the Gryffindor answer is always option 1, so a player could game the quiz.
- **Weighted answers.** Let an answer give points to more than one house, for more nuanced results.
- **More questions**, loaded from a JSON file instead of written into the code.
- **Save results** to a file so a whole class's sorting can be reviewed after the ceremony.
- **A graphical or web version.** The same data structure could drive a web page.

If I started over, I would have other people try the quiz earlier. Watching someone else play shows problems you miss when you're the only tester, like the Gryffindor answer always being option 1.
