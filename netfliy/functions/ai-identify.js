export async function handler(event) {
  const { imageBase64, products } = JSON.parse(event.body);
  const prompt = `You are a shop assistant in Eswatini. Look at photo. My product list: ${JSON.stringify(products)}. What product is this? Return ONLY JSON: {"name":"Brown Bread","confidence":0.95,"suggested_price":15.00}. If unknown return {"name":"Unknown","confidence":0}`;
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: 'image/jpeg', data: imageBase64 } }] }] })
  });
  const data = await res.json();
  const text = data.candidates[0].content.parts[0].text.replace(/```json|```/g, '');
  return { statusCode: 200, body: text };
}
