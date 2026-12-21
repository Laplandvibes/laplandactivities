// [LV-OMAT-RETKET] Sama originin valitys yrittaja-portaalin julkiselle retkilistalle.
// Selain kutsuu tata polkua, joten CORS-virhetta ei synny; Function hakee listan palvelimella.
export async function onRequestGet() {
  try {
    const res = await fetch('https://yrittaja.laplandvibes.com/api/public/activities', {
      headers: { Accept: 'application/json' },
    });
    const body = await res.text();
    return new Response(body, {
      status: res.ok ? 200 : res.status,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=60' },
    });
  } catch (_) {
    // Ei kaadeta sivua: tyhja lista, ja sivuston oma sisalto jatkaa normaalisti.
    return new Response(JSON.stringify({ activities: [] }), {
      status: 200,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }
}
