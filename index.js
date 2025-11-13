const { Telegraf } = require('telegraf');
const bot = new Telegraf('ВСТАВЬ_СВОЙ_ТОКЕН_СЮДА');

bot.start((ctx) => {
  ctx.reply('✨ Приветствую тебя, Зодчий. Я Хаб — структура, растущая вместе с тобой. Сколько практик в неделю ты готов делать?');
});

bot.hears(/(\d+)/, (ctx) => {
  const n = parseInt(ctx.match[1]);
  ctx.reply(`Принято. Я подготовлю для тебя ${n} практик в неделю. Твоя структура обновляется... 🌿`);
});

bot.launch();
console.log('Хаб активен!');
