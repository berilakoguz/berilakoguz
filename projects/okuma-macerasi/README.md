# Okuma Macerası

**Joint project by [Beril Akoğuz](https://github.com/berilakoguz) and [Emre Yel](https://github.com/EmreYel141202).**

A Turkish learning app for grades 1 and 2 that combines reading practice, short stories, arithmetic and progress tracking.

## Try a lesson

Choose a grade, start a reading activity, then revisit the home screen to review progress. The browser keeps progress separately for each grade. Speech-based activities depend on available Turkish voices.

```sh
npm ci
npm run dev
```

For a type check and a production bundle, run **npm run build** with Node.js 24.

- [Daily content](src/daily-content.ts) supplies word cards, sentences and stories.
- [Curriculum](src/curriculum.ts) builds topic and grade-specific quizzes.
- [Lesson interface](src/page.tsx) coordinates activities, breaks and rewards.

This standalone Vite edition uses local browser storage. It has no classroom login or remote student database.
