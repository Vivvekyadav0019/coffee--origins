const fs = require('fs');
const path = require('path');

module.exports = (req, res) => {
  try {
    const jsonPath = path.join(process.cwd(), 'assets', 'coffeebeansindia-products.json');
    if (!fs.existsSync(jsonPath)) {
      return res.status(404).json({ error: 'Catalog file not found' });
    }
    const rawData = fs.readFileSync(jsonPath, 'utf8');
    const catalog = JSON.parse(rawData);

    if (req.query && req.query.all !== undefined) {
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      return res.status(200).send(rawData);
    }

    const count = parseInt(req.query?.count || '4', 10);
    const shuffled = [...catalog];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const selected = shuffled.slice(0, Math.min(count, shuffled.length));

    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    return res.status(200).json(selected);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
