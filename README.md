# Poll Pulse

Poll Pulse is a simple AI-assisted polling web application that helps users create polls, collect responses, and view voting results from one clean dashboard.

## What the App Does

Poll Pulse allows users to:

* Create a poll with a question and multiple options
* Vote on available poll options
* View total votes and poll status
* See poll results clearly
* Track active polls from a dashboard

The first version is a runnable scaffold. It does not include full backend logic yet, but it boots successfully and displays the main Poll Pulse dashboard screen.

## Who It Is For

Poll Pulse is designed for:

* Students who want to collect quick opinions from classmates
* Teams who need fast decision-making polls
* Communities that want simple voting and feedback
* Event organizers who want to understand audience preferences

## Core Screens

### 1. Poll Dashboard

The main screen shows active polls, total votes, and quick access to current poll information.

### 2. Create Poll Screen

This screen will allow a user to enter a poll question and add multiple answer options.

### 3. Poll Results Screen

This screen will display poll results using vote counts, percentages, and a clear visual summary.

## Data Shape

```ts
type PollOption = {
  id: string;
  text: string;
  votes: number;
};

type Poll = {
  id: string;
  question: string;
  options: PollOption[];
  totalVotes: number;
  status: "active" | "closed";
  createdAt: string;
};
```

## Initial Scaffold

The current project contains a basic runnable app scaffold. It includes:

* A working home page
* Poll Pulse app title and description
* Sample poll cards
* Basic dashboard layout
* No real database or authentication yet

## Tech Stack

* Next.js
* TypeScript
* Tailwind CSS
* React

## Future Features

* Create new polls
* Vote on poll options
* Show real-time results
* Add AI-generated poll suggestions
* Store polls in a database
* User authentication

## Development Rule

The app should always remain runnable after every change. Features will be added screen by screen using clear data shapes and tested UI before adding complex logic.
