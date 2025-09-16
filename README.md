# Carbon Consumption Simulator

Quick vacation carbon footprint calculator.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000

## What it does

Calculates carbon consumption for trips based on:

- **Travel:** Car (0.2), Train (0.05), Plane (0.25) kg CO₂/km
- **Accommodation:** Hotel (30), Hostel (10), Camping (2) kg CO₂/night  
- **Activities:** Diving (50), Museum (5), Hiking (2) kg CO₂

Shows total consumption and impact level:
- < 100kg: Low impact
- 100-500kg: Moderate impact  
- > 500kg: High impact

## Tech

Next.js + Tailwind. Real-time calculation, no backend needed.