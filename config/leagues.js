const selectors = {
  tableRow: 'tbody tr',
  rank: 'td:first-child span[class*="Rank"]',
  teamName: 'td:first-child a',
  played: 'td:nth-child(2)',
  won: 'td:nth-child(3)',
  drawn: 'td:nth-child(4)',
  lost: 'td:nth-child(5)',
  gf: 'td:nth-child(6)',
  ga: 'td:nth-child(7)',
  gd: 'td:nth-child(8)',
  points: 'td:nth-child(9) span',
  form: 'td:nth-child(10) ul'
};

export default [
  {
    league: 'Premier League',
    startUrl: 'https://www.bbc.com/sport/football/premier-league/table',
    selectors
  },
  {
    league: 'Championship',
    startUrl: 'https://www.bbc.com/sport/football/championship/table',
    selectors
  },
  {
    league: 'Scottish Premiership',
    startUrl: 'https://www.bbc.com/sport/football/scottish-premiership/table',
    selectors
  }
];
