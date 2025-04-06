 { parse } = require('rss-to-json');

parse('https://blog.ethereum.org/feed.xml').then(rss => {
  console.log(JSON.stringify(rss, null, 3));
});