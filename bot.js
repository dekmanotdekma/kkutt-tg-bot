require("dotenv").config();

const BOT_TOKEN = process.env.BOT_TOKEN;
if (!BOT_TOKEN || BOT_TOKEN === "YOUR_BOT_TOKEN_HERE") {
  console.log("⚠️ Укажите токен в .env файле!");
  process.exit(1);
}

const API = `https://api.telegram.org/bot${BOT_TOKEN}`;

const data = {
  college: {
    name: "ЧПОУ ККУТТ",
    address: "350075 г. Краснодар, ул. им. Стасова д.183/2",
    phone_director: "+7 (861) 277-47-64",
    phone_admission: "+7 (988) 369-58-29",
    phone_education: "+7 (999) 639-06-93",
    email: "info@kkutt.ru",
    vk: "https://vk.com/public_kkutt",
    website: "https://www.kkutt.ru"
  },
  courses: [
    { id: 1, name: "Сметное дело", hours: "72 часа", form: "очная", price: "15 000 ₽", description: "Освоение основ составления сметной документации" },
    { id: 2, name: "Функции заказчика при обустройстве нефтяных и газовых месторождений", hours: "72 / 144 / 256 часов", form: "очно-заочная", price: "25 000 ₽", description: "Подготовка специалистов по контролю за обустройством" },
    { id: 3, name: "Оценка недвижимости", hours: "72 часа", form: "очная", price: "15 000 ₽", description: "Основы рыночной, оценочной деятельности недвижимости" },
    { id: 4, name: "Оператор технологических установок", hours: "144 часа", form: "очная", price: "20 000 ₽", description: "Подготовка операторов для работы с установками нефтепереработки" },
    { id: 5, name: "Замерщик на топографо-геодезических и маркшейдерских работах", hours: "144 часа", form: "очная", price: "20 000 ₽", description: "Подготовка замерщиков для топографо-геодезических работ" },
    { id: 6, name: "Искусственный интеллект для успешного учебы и работы", hours: "12 часов", form: "очная", price: "5 000 ₽", description: "Применение ИИ-инструментов в учебе и работе" },
    { id: 7, name: "Введение в психологию и нейрографику", hours: "12 часов", form: "очная", price: "5 000 ₽", description: "Основы психологии и методики нейрографики" },
    { id: 8, name: "Подготовка презентаций навыки публичного выступления", hours: "12 часов", form: "очная", price: "5 000 ₽", description: "Создание презентаций и техника выступлений" },
    { id: 9, name: "Основы инженерной графики", hours: "12 часов", form: "очная", price: "5 000 ₽", description: "Основы выполнения инженерных чертежей" },
    { id: 10, name: "Психология продаж", hours: "12 часов", form: "очная", price: "5 000 ₽", description: "Психологические приёмы успешных продаж" },
    { id: 11, name: "Правовое обеспечение землеустроительных работ", hours: "12 часов", form: "очная", price: "5 000 ₽", description: "Нормативно-правовая база землеустройства" },
    { id: 12, name: "Правовое обеспечение организации перевозок и управление на транспорте", hours: "12 часов", form: "очная", price: "5 000 ₽", description: "Правовые аспекты организации перевозок" }
  ],
  payment: {
    bank_name: "КРАСНОДАРСКОЕ ОТДЕЛЕНИЕ N8619 ПАО СБЕРБАНК",
    bank_bik: "040349602",
    account: "40703810230000000109",
    inn: "2308079568",
    kpp: "231201001",
    corr_account: "30101810100000000602",
    note: "При оплате укажите ФИО и название курса в назначении платежа"
  }
};

// апишные рофланы 

async function tgApi(method, body = {}) {
  body.parse_mode = "HTML";
  try {
    const res = await fetch(`${API}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      console.error(`❌ tgApi ${method} HTTP ${res.status}`);
      throw new Error(`HTTP ${res.status}`);
    }
    return await res.json();
  } catch (err) {
    console.error(`❌ tgApi ${method} error:`, err.message);
    return { ok: false };
  }
}

// колбэк

function mainKeyboard() {
  return {
    inline_keyboard: [
      [
        { text: "📚 Курсы ДПО", callback_data: "courses" },
        { text: "💰 Стоимость", callback_data: "prices" }
      ],
      [
        { text: "📞 Контакты", callback_data: "contacts" },
        { text: "💳 Оплата", callback_data: "payment" }
      ],
      [
        { text: "✉️ Обратная связь", callback_data: "feedback" }
      ]
    ]
  };
}

function backKeyboard() {
  return {
    inline_keyboard: [
      [{ text: "⬅️ В главное меню", callback_data: "back" }]
    ]
  };
}

// лонг поллинг 

async function getUpdates(offset) {
  const params = new URLSearchParams({ limit: 10, timeout: 5 });
  params.set("offset", String(offset));
  
  try {
    const res = await fetch(`${API}/getUpdates?${params}`);
    if (!res.ok) {
      console.error(`❌ getUpdates HTTP ${res.status}`);
      return { ok: false, status: res.status };
    }
    return await res.json();
  } catch (err) {
    console.error("❌ getUpdates error:", err.message);
    return { ok: false, status: 0 };
  }
}

async function sendText(chatId, text, replyMarkup = null) {
  const body = { chat_id: chatId, text, parse_mode: "HTML" };
  if (replyMarkup) body.reply_markup = replyMarkup;
  return tgApi("sendMessage", body);
}

async function editMessage(chatId, messageId, text, replyMarkup = null) {
  const body = { chat_id: chatId, message_id: messageId, text, parse_mode: "HTML" };
  if (replyMarkup) body.reply_markup = replyMarkup;
  
  try {
    const res = await fetch(`${API}/editMessageText`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      console.error(`❌ editMessageText HTTP ${res.status}`);
      // фолбэк на sendMessage если отредачить не получилось
      return await sendText(chatId, text, replyMarkup);
    }
    return await res.json();
  } catch (err) {
    console.error("❌ editMessageText error:", err.message);
    return await sendText(chatId, text, replyMarkup);
  }
}

// хэндлеры

const lastSent = {}; // защита от дублирования соо

function handleStart(chatId) {
  // проверка на соо в течение 3 сек
  const now = Date.now();
  if (lastSent[chatId] && now - lastSent[chatId] < 3000) return;
  lastSent[chatId] = now;
  
  sendText(chatId,
    "🎓ДПО ККУТТ\n\nДобро пожаловать!\n\nВыберите раздел:",
    mainKeyboard()
  );
}

async function handleCallback(query) {
  const { id, data: cbData, message } = query;
  const chatId = message.chat.id;
  const messageId = message.message_id;
  
  try {
    await tgApi("answerCallbackQuery", { callback_query_id: id });
    
    // если это /start через колбэк тут обработка
    if (cbData === "/start" || cbData === "start") {
      handleStart(chatId);
      return;
    }
    
    switch (cbData) {
      case "back":
        await editMessage(chatId, messageId,
          "🎓 <b>ДПО ККУТТ</b>\n\nВыберите раздел:",
          mainKeyboard()
        );
        break;
        
      case "courses":
        let text = "<b>📚 Курсы ДПО</b>\n\n";
        data.courses.forEach((c) => {
          text += `<b>${c.name}</b>\n`;
          text += `⏱ ${c.hours} | ${c.form}\n`;
          text += `💰 ${c.price}\n\n`;
        });
        text += "📞 Для записи: " + data.college.phone_admission;
        await editMessage(chatId, messageId, text, backKeyboard());
        break;
        
      case "prices":
        let text2 = "<b>💰 Стоимость</b>\n\n";
        data.courses.forEach((c) => {
          text2 += `📘 ${c.name}\n   ${c.hours} — <b>${c.price}</b>\n\n`;
        });
        await editMessage(chatId, messageId, text2, backKeyboard());
        break;
        
      case "contacts":
        const c = data.college;
        await editMessage(chatId, messageId,
          "<b>📞 Контакты</b>\n\n" +
          `📍 ${c.address}\n\n` +
          `📞 Директор: ${c.phone_director}\n` +
          `📞 Приёмная: ${c.phone_admission}\n` +
          `📞 Учебная часть: ${c.phone_education}\n\n` +
          `📧 ${c.email}\n` +
          `🌐 ${c.website}`,
          backKeyboard()
        );
        break;
        
      case "payment":
        const p = data.payment;
        await editMessage(chatId, messageId,
          "<b>💳 Реквизиты</b>\n\n" +
          `🏦 ${p.bank_name}\n` +
          `🔢 БИК: ${p.bank_bik}\n` +
          `📋 Счёт: ${p.account}\n` +
          `🏢 ИНН: ${p.inn}\n` +
          `📌 КПП: ${p.kpp}\n` +
          `📋 Кор. счёт: ${p.corr_account}\n\n` +
          `⚠️ ${p.note}`,
          backKeyboard()
        );
        break;
        
      case "feedback":
        await editMessage(chatId, messageId,
          "<b>✉️ Обратная связь</b>\n\n" +
          "По всем вопросам/жалобам с ботом:\n" +
          "<a href=\"https://t.me/desolatorarms\">@desolatorarms</a>",
          backKeyboard()
        );
        break;
        
      default:
        // неизвестный колбэк в игнор
        break;
    }
  } catch (err) {
    console.error("❌ handleCallback error:", err.message);
  }
}

async function handleText(chatId, text) {
  // защита от дублей /start
  if (text === "/start") {
    handleStart(chatId);
    return;
  }
  
  switch (text) {
    case "/courses":
      let text2 = "<b>📚 Курсы ДПО</b>\n\n";
      data.courses.forEach((c) => {
        text2 += `<b>${c.name}</b>\n`;
        text2 += `⏱ ${c.hours} | ${c.form}\n`;
        text2 += `💰 ${c.price}\n\n`;
      });
      text2 += "📞 Для записи: " + data.college.phone_admission;
      await sendText(chatId, text2);
      break;
    case "/prices":
      text2 = "<b>💰 Стоимость</b>\n\n";
      data.courses.forEach((c) => {
        text2 += `📘 ${c.name}\n   ${c.hours} — <b>${c.price}</b>\n\n`;
      });
      await sendText(chatId, text2);
      break;
    case "/contacts":
      const cl = data.college;
      await sendText(chatId,
        "<b>📞 Контакты</b>\n\n" +
        `📍 ${cl.address}\n\n` +
        `📞 Директор: ${cl.phone_director}\n` +
        `📞 Приёмная: ${cl.phone_admission}\n` +
        `📞 Учебная часть: ${cl.phone_education}\n\n` +
        `📧 ${cl.email}\n` +
        `🌐 ${cl.website}`
      );
      break;
    case "/feedback":
      await sendText(chatId,
        "<b>✉️ Обратная связь</b>\n\n" +
        "По всем вопросам с ботом:\n" +
        "<a href=\"https://t.me/desolatorarms\">@desolatorarms</a>",
        mainKeyboard()
      );
      break;
    default:
      await sendText(chatId,
        "🤖 Я бот ДПО ККУТТ!\n\n" +
        "Используйте /start для меню или кнопки ниже 👇",
        mainKeyboard()
      );
  }
}

// мейн луп

async function main() {
  console.log("🤖 Запуск бота...");
  
  try {
    const me = await tgApi("getMe");
    if (!me.ok) throw new Error("Неверный токен");
    console.log("✅ Бот:", me.result.first_name, "@" + me.result.username);
  } catch (err) {
    console.error("❌ Ошибка:", err.message);
    process.exit(1);
  }
  
  await tgApi("setMyCommands", {
    commands: [
      { command: "start", description: "Начать работу" },
      { command: "courses", description: "Список курсов" },
      { command: "prices", description: "Стоимость" },
      { command: "contacts", description: "Контакты" },
      { command: "feedback", description: "Обратная связь" }
    ]
  });
  console.log("✅ Команды установлены");
  
  // del вебхука напрямую потому что тупой тг апи ломает deleteWebhooк из за парсинга
  try {
    const webhookRes = await fetch(`${API}/deleteWebhook`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ drop_pending_updates: true })
    });
    const webhookData = await webhookRes.json();
    if (webhookData.ok) {
      console.log("✅ Webhook удалён (drop_pending_updates)");
    } else {
      console.log("⚠️ Webhook:", webhookData.description);
    }
  } catch (e) {
    console.log("⚠️ Не удалось удалить webhook:", e.message);
  }
  
  let offset = 0;
  console.log("🚀 Запуск long polling...\n");
  
  let consecutiveErrors = 0;
  
  while (true) {
    try {
      const result = await getUpdates(offset);
      
      if (result && result.ok && result.result && result.result.length > 0) {
        consecutiveErrors = 0;
        for (const update of result.result) {
          offset = update.update_id + 1;
        
          if (update.message) {
            const msg = update.message;
            const chatId = msg.chat.id;
            const text = msg.text;
            
            console.log(`📨 ${msg.from.first_name || "User"} (${chatId}): ${text}`);
            try { await handleText(chatId, text); } catch (e) { console.error("handleText error:", e.message); }
          }
          
          // очередь колбэка
          if (update.callback_query) {
            const cb = update.callback_query;
            console.log(`🔘 ${cb.from.first_name || "User"}: ${cb.data}`);
            try { await handleCallback(cb); } catch (e) { console.error("handleCallback error:", e.message); }
          }
        }
      } else if (result && result.ok) {
        consecutiveErrors = 0;
      } else if (result && !result.ok) {
        consecutiveErrors++;
        console.error(`❌ getUpdates error: ${result.status || result.description}`);
        const waitTime = Math.min(2000 * consecutiveErrors, 10000);
        await new Promise(r => setTimeout(r, waitTime));
      }
    } catch (err) {
      console.error("❌ Ошибка polling:", err.message);
      consecutiveErrors++;
      const waitTime = Math.min(3000 * consecutiveErrors, 10000);
      await new Promise(r => setTimeout(r, waitTime));
    }
  }
}

main();

// Graceful stop
process.once("SIGINT", () => {
  console.log("\n🛑 Остановка...");
  process.exit(0);
});
process.once("SIGTERM", () => {
  console.log("\n🛑 Остановка...");
  process.exit(0);
});
