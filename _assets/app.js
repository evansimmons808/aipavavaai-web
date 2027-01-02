const $ = selector => document.querySelector(selector);
const examples = {
  js: [`// Double each number
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(n => n * 2);

console.log(doubled);`, 'Map an array', 'map calls a function once for each item. The result is a new array in the same order. Here n represents the current number.', 'Replace n * 2 with n ** 2 and run the code to square each value.'],
  html: ['<h2>Hello, Aipavava!</h2>', 'Write a headline', 'A heading uses a matching pair of tags. The number sets its level in the document outline. This preview renders markup with scripts disabled.', 'Add a paragraph below the heading using <p> and </p>.'],
  css: ['button {\n  background: #0556ed;\n  color: white;\n  border: none;\n  border-radius: 6px;\n}', 'Style a button', 'The button selector targets the sample button in the preview. Each declaration applies one visual property.', 'Change the radius to 20px and the background to purple.'],
  json: ['{"name":"Ada","skills":["CSS","JavaScript"]}', 'Format nested data', 'JSON objects use quoted keys. Arrays use square brackets. Indentation makes these levels easier to spot. Parsing may round very large numbers.', 'Add "HTML" to the skills array, then remove a quote to see the parser error.', s => JSON.stringify(JSON.parse(s), null, 2)],
  url: ['coffee & tea + toast', 'Encode a query', 'A query value can contain characters that otherwise separate parameters. Encoding the value keeps an ampersand inside it.', 'Add a question mark and find %3F in the output.', encodeURIComponent],
  base64: ['Hello, world!', 'Encode UTF-8 text', 'Base64 represents groups of bytes with printable characters. Anyone can reverse the conversion, so it offers no secrecy.', 'Add a character and watch the padding change.', s => btoa(Array.from(new TextEncoder().encode(s), b => String.fromCharCode(b)).join(''))],
  color: ['#0556ed', 'Read a hex color', 'Each pair of hexadecimal digits sets one channel in red, green, blue order. A pair ranges from 00 to ff.', 'Enter #ff8800 and check which channel is strongest.', s => {
    if (!/^#?[\da-f]{6}$/i.test(s.trim())) throw Error('Enter six hex digits, for example #0556ed.');
    return 'rgb(' + s.trim().match(/[\da-f]{2}/gi).map(pair => parseInt(pair,16)).join(', ') + ')';
  }],
  time: ['1735689600', 'Convert Unix seconds', 'A Unix timestamp counts seconds from the beginning of 1970 in UTC. The output uses a UTC date and time.', 'Increase the input by 3600 to move forward one hour.', s => {
    if (!/^-?\d+$/.test(s.trim())) throw Error('Enter a whole number of seconds.');
    return new Date(Number(s)*1000).toISOString();
  }],
  words: ['Make every word count.', 'Measure text', 'This counter treats whitespace as a boundary. Character totals include spaces and count Unicode code points.', 'Insert a line break between two words.', s => (s.match(/\S+/gu)||[]).length+' words · '+Array.from(s).length+' characters'],
  slug: ['A guide to CSS grids!', 'Generate a slug', 'A slug gives a page a readable path. This tool lowercases letters and replaces runs of punctuation or spaces with one dash.', 'Add several spaces between words.', s => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'')],
  tsv: ['city\tvisits\nOslo\t42\nLima\t53', 'Turn rows into objects', 'The first line supplies field names. Each following line becomes an object with string values. Use plain tab-separated cells without embedded tabs or line breaks.', 'Rename visits in the first row and inspect both objects.', s => {
    const [header,...rows] = s.trimEnd().split(/\r?\n/);
    const keys = header.split('\t');
    if (!rows.length || keys.includes('') || new Set(keys).size !== keys.length) throw Error('Include unique headings and a data row.');
    return JSON.stringify(rows.map(row => {
      const fields = row.split('\t');
      if (fields.length !== keys.length) throw Error('Check the number of columns in each row.');
      return Object.fromEntries(keys.map((key,j) => [key,fields[j]]));
    }), null, 2);
  }],
  binary: ['ABC', 'Inspect UTF-8 bytes', 'Each block of eight bits represents one byte of encoded text. A single character can take several bytes.', 'Compare A with an emoji.', s => Array.from(new TextEncoder().encode(s), n => n.toString(2).padStart(8,'0')).join(' ')]
};
const menu = $('#menu');
menu.onclick = () => menu.setAttribute('aria-expanded',$('nav').classList.toggle('open'));
$('nav').onclick = () => { if ($('nav').classList.contains('open')) menu.click(); };
const modal = $('dialog');
const search = $('dialog input');
const cards = [...document.querySelectorAll('[data-key]')];
const links = cards.length ? cards : Object.entries(examples).map(([key,item],j) => {
  const a = document.createElement('a');
  a.className = 'card';
  a.href = 'explore.html#'+key;
  a.dataset.key = key;
  a.textContent = ['JavaScript Editor','HTML Editor','CSS Editor','JSON Formatter','URL Encoder','Base64 Converter','Color Converter','Unix Timestamp','Word Counter','Slug Generator','TSV to JSON','Text to Binary'][j];
  return a;
});
function matches(link, query) {
  return [link.dataset.key,link.textContent,examples[link.dataset.key][1]].join(' ').toLowerCase().includes(query.trim().toLowerCase());
}
search.oninput = () => {
  const hits = links.filter(a => matches(a,search.value)).map(a => {
    const copy = a.cloneNode(true);
    copy.hidden = false;
    return copy;
  });
  $('.results').replaceChildren(...(hits.length ? hits : ['No tools found. Try JSON.']));
};
$('#search').onclick = () => {
  search.value = '';
  search.oninput();
  modal.showModal();
  search.focus();
};
$('#close').onclick = () => modal.close();
$('.results').onclick = () => modal.close();
document.addEventListener('keydown', e => {
  if (e.key === '/' && !e.target.matches('input,textarea,select') && !modal.open) {
    e.preventDefault();
    $('#search').click();
  }
  if (e.key === 'Escape' && $('nav').classList.contains('open')) menu.click();
});
if ($('#tools')) {
  $('.directory input').oninput = e => {
    cards.forEach(a => a.hidden = !matches(a,e.target.value));
    $('#empty').hidden = cards.some(a => !a.hidden);
  };
  $('#pace').oninput = e => {
    const minutes = Number($('#pace').value);
    $('#minutes').textContent = minutes+' min';
    $('#total').textContent = '6 tutorials · '+minutes*6+' minutes in total';
  };
  $('#pace').oninput();
  document.querySelectorAll('details').forEach(item => item.ontoggle = () => {
    if (item.open) document.querySelectorAll('details[open]').forEach(other => {
      if (other !== item) other.open = false;
    });
  });
}
let current = 'js';
let running;
function execute(code,target) {
  if (running) running.remove();
  target.replaceChildren();
  if (current === 'js') {
    const frame = running = document.createElement('iframe');
    frame.hidden = true;
    frame.setAttribute('sandbox','allow-scripts');
    frame.title = 'JavaScript runner';
    frame.srcdoc = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; worker-src blob:"><script>
      onmessage = e => {
        const run = function() {
          onmessage = event => {
            const lines = [];
            console.log = (...args) => {
              if (lines.length < 200) lines.push(args.map(x => typeof x === 'object' ? JSON.stringify(x) : String(x)).join(' '));
            };
            try {
              new Function(event.data)();
              postMessage(lines.join('\\n') || 'Finished without console output.');
            } catch (error) { postMessage(error.message); }
          };
        };
        const worker = new Worker(URL.createObjectURL(new Blob(['('+run+')()'],{type:'text/javascript'})));
        worker.onmessage = event => parent.postMessage(String(event.data),'*');
        worker.postMessage(e.data);
        setTimeout(() => {worker.terminate();parent.postMessage('Execution limit reached.','*')},2000);
      }
    </script>`;
    frame.onload = () => frame.contentWindow?.postMessage(code,'*');
    document.body.append(frame);
    window.onmessage = event => {
      if (running !== frame || event.source !== frame.contentWindow) return;
      target.textContent = event.data;
      frame.remove();
      window.onmessage = null;
    };
  } else if (['html','css'].includes(current)) {
    const frame = document.createElement('iframe');
    frame.title = 'Rendered example';
    frame.setAttribute('sandbox','');
    frame.srcdoc = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"><style>body,h2{margin:0;color:#25265e;font:16px Arial}button{padding:5px 16px}</style>`+
      (current === 'css' ? '<style>'+code+'</style><button>Click me</button>' : code);
    target.append(frame);
  } else {
    try { target.textContent = examples[current][4](code); }
    catch (error) { target.textContent = error.message; }
  }
}
if ($('#sample')) {
  const tabs = [...document.querySelectorAll('[data-tab]')];
  tabs.forEach(tab => tab.onclick = () => {
    current = tab.dataset.tab;
    tabs.forEach(t => t.setAttribute('aria-pressed', t === tab));
    $('#filename').textContent = {js:'main.js',html:'index.html',css:'style.css'}[current];
    $('#sample').replaceChildren();
    for (const line of examples[current][0].split('\n')) {
      const row = document.createElement('div');
      for (const token of line.split(/(\/\/.*|\bconst\b|\b\d+\b|\b(?:map|log|console|button|h2)\b|=>|#[\da-f]+)/g)) {
        const el = document.createElement(token.startsWith('//')?'span':/^(const|=>)$/.test(token)?'b':/^[#\d]/.test(token)?'i':/^(map|log|console|button|h2)$/.test(token)?'strong':'code');
        el.textContent = token;
        row.append(el);
      }
      $('#sample').append(row);
    }
    execute(examples[current][0],$('#output'));
    $('.console span').lastChild.textContent = ' Ready';
  });
  $('#run').onclick = () => {
    execute(examples[current][0],$('#output'));
    $('.console span').lastChild.textContent = ' Ran';
    $('#output').animate([{opacity:0},{opacity:1}],400);
  };
  tabs[0].click();
}
if ($('#source')) {
  const select = $('select');
  const source = $('#source');
  const result = $('#result');
  $('#execute').onclick = () => execute(source.value,result);
  function loadTool() {
    const id = location.hash.slice(1);
    current = select.value = Object.hasOwn(examples,id) ? id : 'js';
    const [sample,title,intro,task] = examples[current];
    source.value = sample;
    $('.lesson h2').textContent = title;
    $('.lesson p').textContent = intro;
    $('.lesson p:last-child').textContent = task;
    $('#copy').hidden = ['html','css'].includes(current);
    $('#execute').click();
  }
  select.onchange = () => location.hash = select.value;
  window.onhashchange = loadTool;
  $('#reset').onclick = loadTool;
  $('.lab .grid').onclick = () => window.scrollTo(0,0);
  $('#copy').onclick = async () => {
    try { await navigator.clipboard.writeText(result.textContent); $('#copy').textContent = 'Copied'; }
    catch { $('#copy').textContent = 'Select text to copy'; }
    setTimeout(() => $('#copy').textContent = 'Copy output',1800);
  };
  loadTool();
}
