const observation = document.querySelector('#observation');
const themeButtons = document.querySelectorAll('[data-theme]');
const pageTitle = document.title;
const timeFormat = new Intl.DateTimeFormat('ru-RU', { timeStyle: 'medium' });
const dateFormat = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long' });

function getSentence() {
  return observation.value.normalize('NFC').trim();
}

function removeLongWords(sentence) {
  return sentence
    .replace(/\p{L}{8,}/gu, '')
    .replace(/[ \t]+([.,!?;:])/g, '$1')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

function mostFrequentLetters(sentence) {
  const counts = new Map();
  const letters = sentence.toLocaleLowerCase('ru-RU').match(/\p{L}/gu) ?? [];
  let maximum = 0;

  for (const letter of letters) {
    const count = (counts.get(letter) ?? 0) + 1;
    counts.set(letter, count);
    maximum = Math.max(maximum, count);
  }

  const leaders = [];
  for (const [letter, count] of counts) {
    if (count === maximum) leaders.push(letter);
  }
  return { leaders, maximum };
}

document.querySelector('#shorten').addEventListener('click', () => {
  const sentence = getSentence();
  if (!sentence) {
    alert('Введите предложение.');
    return;
  }

  const result = removeLongWords(sentence);
  alert(/\p{L}/u.test(result) || /\p{N}/u.test(result) ? result : 'После удаления слов текста не осталось.');
});

document.querySelector('#frequency').addEventListener('click', () => {
  const { leaders, maximum } = mostFrequentLetters(getSentence());
  if (!maximum) {
    alert('В заметке нет букв для подсчёта.');
    return;
  }
  alert('Чаще всего: ' + leaders.join(', ') + '. Число повторений для каждой буквы: ' + maximum + '.');
});

for (const button of themeButtons) {
  button.addEventListener('click', () => {
    document.body.dataset.theme = button.dataset.theme;
    for (const option of themeButtons) {
      option.setAttribute('aria-pressed', String(option === button));
    }
  });
}

document.querySelector('#today').addEventListener('click', () => {
  alert('Сегодня ' + dateFormat.format(new Date()) + '.');
});

function updateClock() {
  document.title = timeFormat.format(new Date()) + ' · ' + pageTitle;
}

updateClock();
setInterval(updateClock, 1000);
