import '../tokens.css';
import './footer.css';

const favicon = new URL('../assets/favicon.svg', import.meta.url);

function link(label, href) {
  const anchor = document.createElement('a');
  anchor.textContent = label;
  anchor.href = href;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  return anchor;
}

const contacts = [
  ['Хочешь тату по моему эскизу — пиши в TG ', '@IoriGmot', 'https://t.me/IoriGmot'],
  ['Хочешь тату по своему эскизу — пиши в TG ', '@IoriGmot', 'https://t.me/IoriGmot', ', тоже обсудим'],
  ['Хочешь скидку — подпишись на канал ', 't.me/stillalive_tg', 'https://t.me/stillalive_tg'],
];

export function createFooter() {
  const footer = document.createElement('footer');
  footer.className = 'stillalive-footer';
  const content = document.createElement('div');
  content.className = 'stillalive-footer__content';
  const heading = document.createElement('h2');
  heading.textContent = 'Долистал до конца? Значит пора познакомиться';

  const messages = document.createElement('div');
  messages.className = 'stillalive-footer__messages';
  for (const [prefix, label, href, suffix = ''] of contacts) {
    const message = document.createElement('p');
    message.append(prefix, link(label, href), suffix);
    messages.append(message);
  }

  const credit = document.createElement('div');
  credit.className = 'stillalive-footer__credit';
  const icon = new Image(16, 16);
  icon.src = favicon;
  icon.alt = '';
  credit.append('Designed & Developed', icon, link('Constantine Bazarov', 'https://stulginsky.github.io/PDPortfolio/'));
  content.append(heading, messages, credit);
  footer.append(content);
  return footer;
}
