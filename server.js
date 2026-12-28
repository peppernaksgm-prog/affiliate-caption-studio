import express from "express";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.static("public"));

app.post("/api/generate", async (req, res) => {
  try {
    const { products, platform = "both", language = "mix", tone = "auto",
      length = "medium", emoji = "some", experience = "", notes = "" } = req.body || {};

    if (!Array.isArray(products) || products.length === 0) {
      return res.status(400).json({ error: "Tambahkan minimal satu produk." });
    }
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: "API belum dikonfigurasi. Isi OPENAI_API_KEY di file .env." });
    }

    const prompt = `Kamu adalah copywriter affiliate yang membuat caption natural dan menarik.
Buat caption berdasarkan data produk berikut. Pengguna menyatakan memiliki semua produk, tetapi JANGAN mengarang pengalaman, hasil, spesifikasi, atau klaim yang tidak tercantum.
Jika pengalaman spesifik tidak diberikan, gunakan ungkapan jujur yang hanya menyatakan produk tersebut ada dalam koleksi/pemilik pengguna, tanpa mengklaim hasil pemakaian.
Jangan mengarang detail dari URL. Jika informasi produk minim, buat caption umum dan minta pembaca bertanya.
Transparansi: sertakan disclosure singkat bahwa tautan adalah affiliate (mis. "link affiliate") secara natural.
Gaya: ${tone}. Bahasa: ${language}. Panjang: ${length}. Emoji: ${emoji}.
Platform: ${platform}. Catatan pengalaman pengguna: ${experience || "Tidak ada catatan khusus"}.
Catatan tambahan: ${notes || "Tidak ada"}.
Produk: ${JSON.stringify(products)}.

Kembalikan JSON valid saja dengan struktur:
{"pinterest":[{"caption":"...","hashtags":["..."]},{"caption":"...","hashtags":["..."]},{"caption":"...","hashtags":["..."]}],
"x":[{"caption":"..."},{"caption":"..."},{"caption":"..."}]}
Isi hanya platform yang diminta (Pinterest, x, atau keduanya). Pinterest: hook, caption conversational, CTA untuk bertanya di komentar, hashtag relevan, dan link produk. X: ringkas, catchy, conversational, CTA, dan link. Jangan mengulang hook.`;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        temperature: 0.9,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: "You create truthful, platform-aware affiliate captions. Return valid JSON only." },
          { role: "user", content: prompt }
        ]
      })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || "AI provider error");
    const content = data.choices?.[0]?.message?.content;
    res.json(JSON.parse(content));
  } catch (err) {
    res.status(500).json({ error: err.message || "Gagal membuat caption." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Affiliate Caption Studio: http://localhost:${port}`));
