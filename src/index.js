const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        app: 'saas-license-subscription-sveltekit-ts-v2026-b53',
        category: 'Cloud Multi-Tenant SaaS License & Subscriptions Manager',
        tech: 'TypeScript / SvelteKit 2 Fullstack Platform',
        status: 'OPERATIONAL',
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`[saas-license-subscription-sveltekit-ts-v2026-b53] Server running on port ${PORT}`);
});
