const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-accelerated-2d-canvas',
            '--no-first-run',
            '--no-zygote',
            '--single-process',
            '--disable-gpu'
        ]
    }
});

client.on('qr', (qr) => {
    console.log('\n--- LÜTFEN BU QR KODU WHATSAPP ILE TARATIN ---\n');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('✅ BABUS DÖNER BOTU AKTİF VE HAZIR!');
});

client.on('message', async (msg) => {
    const text = msg.body.trim().toLowerCase();

    if (text.includes('merhaba') || text.includes('selam') || text === 'menu' || text === '0') {
        const anaMenu = `🌯 *Babus Döner'e Hoş Geldiniz!* 🌯\n\n` +
            `Size nasıl yardımcı olabiliriz? Lütfen bir *numara* yazıp gönderin:\n\n` +
            `*1* - 📜 Güncel Menü & Fiyatlar\n` +
            `*2* - 🛵 Sipariş Nasıl Verilir?\n` +
            `*3* - 📍 Adres & Konum Bilgisi\n` +
            `*4* - 🕒 Çalışma Saatlerimiz\n` +
            `*5* - 👤 Canlı Destek`;
        await msg.reply(anaMenu);
    } 
    else if (text === '1') {
        const menuDetay = `📜 *BABUS DÖNER MENÜSÜ*\n\n` +
            `🥖 *Tombik Döner:* 150 TL\n` +
            `🌯 *Dürüm Döner:* 160 TL\n` +
            `🍽️ *Porsiyon Döner:* 220 TL\n` +
            `🥤 *Ayran / Şalgam:* 30 TL\n` +
            `🥤 *Kutu İçecekler:* 45 TL\n\n` +
            `Ana menü için *0* yazabilirsiniz.`;
        await msg.reply(menuDetay);
    } 
    else if (text === '2') {
        const siparisBilgi = `🛵 *Sipariş Hattı*\n\n` +
            `Lütfen şu detayları *tek mesajda* yazın:\n` +
            `1️⃣ Siparişiniz ve Adetleri\n` +
            `2️⃣ Adresiniz ve Açık Tarif\n` +
            `3️⃣ Ödeme Yöntemi (Nakit / Kredi Kartı)`;
        await msg.reply(siparisBilgi);
    } 
    else if (text === '3') {
        await msg.reply(`📍 *Adresimiz:* Babus Döner Restoranı, Ana Cadde No:12`);
    } 
    else if (text === '4') {
        await msg.reply(`🕒 *Çalışma Saatlerimiz:* Her gün 10:00 - 22:00`);
    } 
    else if (text === '5') {
        await msg.reply(`👤 Mesajınız yetkilimize iletildi, en kısa sürede dönüş yapacağız.`);
    }
});

client.initialize();