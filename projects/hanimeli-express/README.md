# Hanımeli Express · Courier dashboard

**Joint project by [Beril Akoğuz](https://github.com/berilakoguz) and [Emre Yel](https://github.com/EmreYel141202).**

A Next.js interface prototype for courier applications, delivery requests and commission tracking.

## Explore three roles

| Route | What to inspect |
| --- | --- |
| [/courier/apply](app/courier/apply/page.tsx) | Courier and vehicle details |
| [/business/new-order](app/business/new-order/page.tsx) | Delivery request form |
| [/admin/dashboard](app/admin/dashboard/page.tsx) | Sample order status, delivery fees, courier earnings and platform share |

```sh
npm ci
npm run dev
```

Visit http://localhost:3000. The dashboard computes totals from local fixtures. Forms and actions demonstrate the intended workflow without dispatching a courier or storing applications.
