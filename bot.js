const mineflayer = require('mineflayer');
const config = require('./config.json');

// إنشاء البوت
const bot = mineflayer.createBot({
  host: config.host,
  username: config.username,
  version: config.version
});

// حدث الاتصال بالسيرفر
bot.on('login', () => {
  console.log(`✅ تم الاتصال بالسيرفر: ${config.host}`);
  console.log(`👤 اسم البوت: ${bot.username}`);
});

// حدث عند دخول العالم
bot.on('spawn', () => {
  console.log('🌍 دخل البوت إلى العالم بنجاح!');
  console.log(`📍 الموقع الحالي: X=${bot.entity.position.x.toFixed(2)}, Y=${bot.entity.position.y.toFixed(2)}, Z=${bot.entity.position.z.toFixed(2)}`);
});

// حدث عند قطع الاتصال
bot.on('end', (reason) => {
  console.log(`❌ تم قطع الاتصال: ${reason}`);
  console.log('🔄 إعادة المحاولة خلال 5 ثوان...');
  setTimeout(() => {
    console.log('🔄 محاولة إعادة الاتصال...');
    // إعادة إنشاء البوت
    const newBot = mineflayer.createBot({
      host: config.host,
      username: config.username,
      version: config.version
    });
    // نسخ الأحداث
    setupBotEvents(newBot);
  }, 5000);
});

// حدث عند حدوث خطأ
bot.on('error', (err) => {
  console.error('❌ حدث خطأ:', err.message);
});

// حدث عند استلام رسالة في الشات
bot.on('message', (message) => {
  const msg = message.toString();
  console.log(`💬 رسالة: ${msg}`);
});

// حدث عند دخول لاعب آخر
bot.on('playerJoined', (player) => {
  console.log(`👋 دخل لاعب: ${player.username}`);
});

// حدث عند خروج لاعب
bot.on('playerLeft', (player) => {
  console.log(`👋 خرج لاعب: ${player.username}`);
});

// حدث عند الموت
bot.on('death', () => {
  console.log('💀 مات البوت!');
});

// حدث عند إصابة البوت
bot.on('health', () => {
  if (bot.health < 20) {
    console.log(`❤️ الصحة: ${bot.health.toFixed(1)}/20`);
  }
});

// دالة لإعداد الأحداث (للاستخدام عند إعادة الاتصال)
function setupBotEvents(botInstance) {
  botInstance.on('login', () => {
    console.log(`✅ تم الاتصال بالسيرفر: ${config.host}`);
  });
  
  botInstance.on('spawn', () => {
    console.log('🌍 دخل البوت إلى العالم بنجاح!');
  });
  
  botInstance.on('end', (reason) => {
    console.log(`❌ تم قطع الاتصال: ${reason}`);
    setTimeout(() => {
      const newBot = mineflayer.createBot({
        host: config.host,
        username: config.username,
        version: config.version
      });
      setupBotEvents(newBot);
    }, 5000);
  });
  
  botInstance.on('error', (err) => {
    console.error('❌ حدث خطأ:', err.message);
  });
  
  botInstance.on('message', (message) => {
    console.log(`💬 رسالة: ${message.toString()}`);
  });
}

console.log('🚀 بدء تشغيل البوت...');
console.log(`📡 الاتصال بـ: ${config.host}`);
console.log(`🎮 الإصدار: ${config.version}`);
