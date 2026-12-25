# PulsePlan

**Joint project by [Beril Akoğuz](https://github.com/berilakoguz) and [Emre Yel](https://github.com/EmreYel141202).**

A Turkish task planner with local prioritization, a suggested first action and an optional server-side AI analysis mode.

## Plan a day locally

Start the localhost server with PowerShell 7.

```powershell
pwsh -File ./server.ps1 -Port 3000
```

Open http://localhost:3000 and select **Demo görevler yükle**. Compare the task order, time slots and suggested first steps for different deadlines and effort estimates.

The [browser client](app.js) uses local rules and stores tasks in localStorage. The [server](server.ps1) exposes a configuration endpoint and an optional analysis endpoint. No key is needed for local mode.

For optional AI analysis, copy .env.example to .env and supply your own OPENAI_API_KEY. Configured analysis sends task details to the provider and may incur charges. Use fictional tasks for demonstrations. Keep .env outside version control.
