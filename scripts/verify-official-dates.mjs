import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const STATES_DIR = path.join(process.cwd(), 'src/data/states');
const HASH_FILE = path.join(process.cwd(), 'src/data/.source-hashes.json');

const halfArg = process.argv.find((a) => a.startsWith('--half='))?.split('=')[1] || 'first';
const today = new Date().toISOString().slice(0, 10);

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const MISTRAL_API_KEY = process.env.MISTRAL_API_KEY || '';
const GROQ_API_KEY = process.env.GROQ_API_KEY || '';
const NTFY_TOPIC = (process.env.NTFY_TOPIC || '').trim();

function loadHashes() {
  if (!fs.existsSync(HASH_FILE)) return {};
  return JSON.parse(fs.readFileSync(HASH_FILE, 'utf8'));
}

function saveHashes(hashes) {
  fs.writeFileSync(HASH_FILE, JSON.stringify(hashes, null, 2) + '\n');
}

function stripHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function hashText(text) {
  return crypto.createHash('sha256').update(text).digest('hex');
}

async function sendNtfy(title, message, priority = 'default', tags = 'warning') {
  if (!NTFY_TOPIC) return;
  try {
    const endpoint = NTFY_TOPIC.startsWith('http')
      ? NTFY_TOPIC
      : `https://ntfy.sh/${NTFY_TOPIC}`;
    await fetch(endpoint, {
      method: 'POST',
      headers: {
        Title: title,
        Priority: priority,
        Tags: tags
      },
      body: message
    });
  } catch (err) {
    console.warn(`Failed to send ntfy notification: ${err.message}`);
  }
}

async function fetchPageText(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/pdf,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Upgrade-Insecure-Requests': '1'
      }
    });
    if (!res.ok) return { ok: false, status: res.status, text: '' };
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/pdf') || url.toLowerCase().endsWith('.pdf')) {
      const buf = Buffer.from(await res.arrayBuffer());
      return { ok: true, status: res.status, isPdf: true, text: buf.toString('base64') };
    }
    const html = await res.text();
    return { ok: true, status: res.status, isPdf: false, text: stripHtml(html) };
  } catch (err) {
    return { ok: false, status: 0, error: err.message, text: '' };
  } finally {
    clearTimeout(timeout);
  }
}

async function callLLM(prompt) {
  if (GEMINI_API_KEY) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.1 }
        })
      }
    );
    if (res.ok) {
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (text) return text;
    }
  }

  if (MISTRAL_API_KEY) {
    const res = await fetch('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${MISTRAL_API_KEY}`
      },
      body: JSON.stringify({
        model: 'mistral-small-latest',
        temperature: 0.1,
        messages: [{ role: 'user', content: prompt }]
      })
    });
    if (res.ok) {
      const data = await res.json();
      const text = data?.choices?.[0]?.message?.content?.trim();
      if (text) return text;
    }
  }

  if (GROQ_API_KEY) {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        temperature: 0.1,
        messages: [{ role: 'user', content: prompt }]
      })
    });
    if (res.ok) {
      const data = await res.json();
      const text = data?.choices?.[0]?.message?.content?.trim();
      if (text) return text;
    }
  }

  return null;
}

async function run() {
  const allFiles = fs
    .readdirSync(STATES_DIR)
    .filter((f) => f.endsWith('.json'))
    .sort();

  const mid = Math.ceil(allFiles.length / 2);
  const batch = halfArg === 'second' ? allFiles.slice(mid) : allFiles.slice(0, mid);

  console.log(`Checking ${batch.length} states (${halfArg} half of ${allFiles.length}) on ${today}...`);

  const hashes = loadHashes();
  const report = [];
  const issues = [];
  let updatedStates = 0;

  for (const file of batch) {
    const fullPath = path.join(STATES_DIR, file);
    const state = JSON.parse(fs.readFileSync(fullPath, 'utf8'));

    const urls = [
      ...new Set(
        [
          state.agency?.url,
          ...(state.seasonFacts || []).map((f) => f.sourceUrl),
          ...(state.deadlines || []).map((f) => f.sourceUrl)
        ].filter(Boolean)
      )
    ];

    let changedUrls = [];
    let failedUrls = [];

    for (const url of urls) {
      const result = await fetchPageText(url);
      if (!result.ok) {
        failedUrls.push(`${url} (HTTP ${result.status || 'ERR'})`);
        continue;
      }

      const newHash = hashText(result.text);
      const oldHash = hashes[url];
      hashes[url] = newHash;

      if (oldHash && oldHash !== newHash) {
        changedUrls.push({
          url,
          isPdf: result.isPdf,
          snippet: result.isPdf ? 'PDF file bytes changed.' : result.text.slice(0, 6000)
        });
      }
    }

    if (changedUrls.length === 0 && failedUrls.length === 0) {
      state.verifiedOn = today;
      fs.writeFileSync(fullPath, JSON.stringify(state, null, 2) + '\n');
      updatedStates++;
      report.push(`✅ ${state.name}: unchanged — updated verifiedOn to ${today}`);
    } else if (changedUrls.length > 0) {
      let llmNote = 'No LLM key configured; manual check recommended.';
      if (changedUrls.some((c) => c.isPdf)) {
        llmNote = 'Official PDF changed — spot-check dates manually.';
      } else if (GEMINI_API_KEY || MISTRAL_API_KEY || GROQ_API_KEY) {
        const prompt = `Compare whether these hunting season facts for ${state.name} appear to have materially changed based on the updated official webpage snippet below. Reply in 1–2 short sentences (either "NO_CHANGE" or a brief summary of what changed).

Current dates:
${(state.seasonFacts || []).slice(0, 10).map((f) => `- ${f.species}: ${f.dates || f.season || ''}`).join('\n')}

Updated page text snippet:
${changedUrls[0].snippet}`;
        const reply = await callLLM(prompt);
        if (reply) llmNote = reply;
      }

      if (llmNote.toUpperCase().includes('NO_CHANGE')) {
        state.verifiedOn = today;
        fs.writeFileSync(fullPath, JSON.stringify(state, null, 2) + '\n');
        updatedStates++;
        report.push(`✅ ${state.name}: page layout changed, dates unchanged — updated verifiedOn to ${today}`);
      } else {
        const msg = `⚠️ ${state.name}: ${changedUrls.length} source(s) changed — ${llmNote}`;
        report.push(msg);
        issues.push(`${state.name}: ${changedUrls.length} changed`);
      }
    } else {
      const msg = `⚠️ ${state.name}: could not fetch ${failedUrls.join(', ')}`;
      report.push(msg);
      issues.push(`${state.name}: fetch error (${failedUrls.length} URL(s))`);
    }

    await new Promise((r) => setTimeout(r, 1500));
  }

  saveHashes(hashes);

  console.log('\n--- Verification Summary ---');
  console.log(report.join('\n'));
  console.log(`\nUpdated verifiedOn on ${updatedStates}/${batch.length} states.`);

  if (issues.length > 0) {
    await sendNtfy(
      `Field Season HQ: ${issues.length} issue(s) (${halfArg} half)`,
      `Run on ${today} updated ${updatedStates}/${batch.length} states.\n\nNeeds review:\n- ${issues.join('\n- ')}`,
      'high',
      'warning,deer'
    );
  }
}

run().catch(async (err) => {
  console.error(err);
  await sendNtfy(
    'Field Season HQ: Verify Script Crashed',
    `Error on ${today} (${halfArg} half): ${err.message}`,
    'urgent',
    'rotating_light'
  );
  process.exit(1);
});
