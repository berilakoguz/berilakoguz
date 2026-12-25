# Alanya Petshop · Catalog and chat

**Joint project by [Beril Akoğuz](https://github.com/berilakoguz) and [Emre Yel](https://github.com/EmreYel141202).**

A Turkish product catalog with a conversational recommendation engine, product filters and a shopping cart.

## Follow a recommendation

Try a Turkish query such as *Kısırlaştırılmış yetişkin kedim için kuru mama arıyorum*. Compare the result with a search for puppy food. The [chat endpoint](app/api/ai-support/route.ts) passes the conversation to the [recommendation engine](lib/chatbot/AIEngine.ts), which uses the local [catalog](data/site.ts).

```sh
npm ci
npm run type-check
npm run dev
```

Open http://localhost:3000. The [scenario audit](scripts/chatbot-scenario-audit.ts) contains additional Turkish test conversations.

**Project context** · This is a portfolio edition of the shared [Alanya Petshop project](https://github.com/berilakoguz/alanya-petshop-modern). The catalog uses representative illustrations. Store contacts, reviews and outbound ordering links have been replaced with demo content. The admin page demonstrates the interface.
