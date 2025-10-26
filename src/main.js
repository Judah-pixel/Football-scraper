import { PlaywrightCrawler, Dataset } from 'crawlee';
import leagueConfigs from '../config/leagues.js';

console.log('🕷️ J Scrapex - Football Stats Scraper 🏆');

const crawler = new PlaywrightCrawler({
  requestHandler: async ({ page, request }) => {
    const config = request.userData;
    const data = await page.$$eval(config.selectors.tableRow, (rows, arg) => {
      const { selectors, league } = arg;
      return rows.map(row => {
        const rank = row.querySelector(selectors.rank)?.textContent?.trim() || '';
        const teamName = row.querySelector(selectors.teamName)?.textContent?.trim() || '';
        const played = row.querySelector(selectors.played)?.textContent?.trim() || '';
        const won = row.querySelector(selectors.won)?.textContent?.trim() || '';
        const drawn = row.querySelector(selectors.drawn)?.textContent?.trim() || '';
        const lost = row.querySelector(selectors.lost)?.textContent?.trim() || '';
        const gf = row.querySelector(selectors.gf)?.textContent?.trim() || '';
        const ga = row.querySelector(selectors.ga)?.textContent?.trim() || '';
        const gd = row.querySelector(selectors.gd)?.textContent?.trim() || '';
        const points = row.querySelector(selectors.points)?.textContent?.trim() || '';
        const formUl = row.querySelector(selectors.form);
        const form = formUl ? Array.from(formUl.querySelectorAll('li div[aria-hidden="true"]')).map(div => div.textContent.trim()).join('') : '';
        return { league, rank, teamName, played, won, drawn, lost, gf, ga, gd, points, form };
      });
    }, { selectors: config.selectors, league: config.league });

    for (const item of data) {
      await Dataset.pushData(item);
    }
  },
});

const requests = leagueConfigs.map(config => ({ url: config.startUrl, userData: config }));
await crawler.addRequests(requests);
await crawler.run();
