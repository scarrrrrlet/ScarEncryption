import React, { useState } from 'react';
import { Copy, Check, Eye, EyeOff, ArrowLeftRight } from 'lucide-react';
import CryptoJS from 'crypto-js';

// Base64 of "Salted__": every ciphertext CryptoJS produces with a passphrase starts with this.
const SALTED_PREFIX = 'U2FsdGVkX1';
const BASE64 = /^[A-Za-z0-9+/]+={0,2}$/;
const REPO_URL = 'https://github.com/scarrrrrlet/ScarEncryption';

const MODES = {
  encrypt: { input: 'Plaintext', output: 'Ciphertext', action: 'Encrypt', placeholder: 'Type or paste the message to encrypt.' },
  decrypt: { input: 'Ciphertext', output: 'Plaintext', action: 'Decrypt', placeholder: 'Paste ciphertext beginning with U2FsdGVkX1…' },
};

function encrypt(text, key) {
  return CryptoJS.AES.encrypt(text, key).toString();
}

function decrypt(cipher, key) {
  const compact = cipher.replace(/\s+/g, '');
  if (!BASE64.test(compact)) {
    throw new Error('This isn’t valid ciphertext. It should be a single block of Base64 starting with U2FsdGVkX1.');
  }
  let text = '';
  try {
    text = CryptoJS.AES.decrypt(compact, key).toString(CryptoJS.enc.Utf8);
  } catch {
    text = '';
  }
  if (!text) throw new Error('Couldn’t decrypt. The passphrase is wrong or the ciphertext was altered.');
  return text;
}

export default function App() {
  const [mode, setMode] = useState('encrypt');
  const [input, setInput] = useState('');
  const [key, setKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [missing, setMissing] = useState({ input: false, key: false });
  const [copied, setCopied] = useState(false);

  const labels = MODES[mode];
  const looksLikeCiphertext = mode === 'encrypt' && input.trim().startsWith(SALTED_PREFIX);
  const shortKey = mode === 'encrypt' && key.length > 0 && key.length < 12;

  const switchMode = (next, nextInput = input) => {
    setMode(next);
    setInput(nextInput);
    setOutput('');
    setError('');
    setMissing({ input: false, key: false });
  };

  const run = (e) => {
    e?.preventDefault();
    const nextMissing = { input: !input.trim(), key: !key };
    setMissing(nextMissing);
    setError('');
    setOutput('');
    if (nextMissing.input || nextMissing.key) return;

    try {
      setOutput(mode === 'encrypt' ? encrypt(input, key) : decrypt(input, key));
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setError('Clipboard access was blocked. Select the text and copy it manually.');
    }
  };

  const onTextareaKeyDown = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) run(e);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <header className="border-b border-line">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 h-14 flex items-center justify-between">
          <a href="./" className="flex items-center gap-2.5">
            <img src={`${process.env.PUBLIC_URL}/favicon.png`} alt="" className="w-7 h-7 rounded-full" />
            <span className="font-mono text-[15px] font-semibold tracking-tight">ScarEncryption</span>
          </a>
          <nav className="flex items-center gap-5 text-sm text-muted">
            <a href="#how" className="hover:text-ink">How it works</a>
            <a href={REPO_URL} className="hover:text-ink">Source</a>
          </nav>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-5xl px-5 sm:px-8">
        <section className="pt-10 sm:pt-14 pb-7">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Encrypt a message with a passphrase.</h1>
          <p className="mt-2 max-w-2xl text-muted leading-relaxed">
            Encryption happens in this browser tab. Nothing you type is uploaded or saved. Send the ciphertext
            and the passphrase through different channels.
          </p>
        </section>

        <form onSubmit={run} className="rounded-lg border border-line bg-surface shadow-[0_1px_0_rgba(0,0,0,0.03)]">
          {/* Mode */}
          <div className="flex items-center justify-between gap-4 border-b border-line px-3 sm:px-4 py-2.5">
            <div role="tablist" aria-label="Mode" className="inline-flex rounded-md bg-sunken p-0.5 border border-line">
              {Object.keys(MODES).map((m) => (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={mode === m}
                  onClick={() => mode !== m && switchMode(m)}
                  className={`px-3.5 py-1.5 text-sm rounded-[5px] transition-colors ${
                    mode === m ? 'bg-surface text-ink font-medium shadow-sm' : 'text-muted hover:text-ink'
                  }`}
                >
                  {MODES[m].action}
                </button>
              ))}
            </div>
            <span className="hidden sm:block font-mono text-xs text-muted">AES-256-CBC · runs locally</span>
          </div>

          {/* Panes */}
          <div className="grid md:grid-cols-2 md:divide-x divide-line">
            <div className="flex flex-col border-b md:border-b-0 border-line">
              <div className="flex items-center justify-between px-4 pt-3 pb-1">
                <label htmlFor="input" className="text-xs font-medium text-muted">{labels.input}</label>
                <span className="font-mono text-xs text-muted tabular-nums">{input.length.toLocaleString()} chars</span>
              </div>
              <textarea
                id="input"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (missing.input) setMissing((p) => ({ ...p, input: false }));
                }}
                onKeyDown={onTextareaKeyDown}
                placeholder={labels.placeholder}
                spellCheck={mode === 'encrypt'}
                aria-invalid={missing.input}
                className={`min-h-[14rem] md:min-h-[18rem] flex-1 resize-y bg-transparent px-4 pb-4 pt-1 leading-relaxed placeholder:text-muted/70 focus:outline-none ${
                  mode === 'decrypt' ? 'font-mono text-sm break-all' : 'text-[15px]'
                }`}
              />
              {missing.input && <p className="px-4 pb-3 text-xs text-accent">Enter some {labels.input.toLowerCase()} first.</p>}
              {looksLikeCiphertext && (
                <p className="px-4 pb-3 text-xs text-muted">
                  This looks like ciphertext.{' '}
                  <button type="button" onClick={() => switchMode('decrypt')} className="text-accent underline underline-offset-2">
                    Switch to Decrypt
                  </button>
                </p>
              )}
            </div>

            <div className="flex flex-col bg-sunken">
              <div className="flex items-center justify-between px-4 pt-3 pb-1 min-h-[2.25rem]">
                <span className="text-xs font-medium text-muted">{labels.output}</span>
                {output && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => switchMode(mode === 'encrypt' ? 'decrypt' : 'encrypt', output)}
                      className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs text-muted hover:text-ink hover:bg-surface"
                      title={`Move to input and switch to ${mode === 'encrypt' ? 'Decrypt' : 'Encrypt'}`}
                    >
                      <ArrowLeftRight className="w-3.5 h-3.5" />
                      Use as input
                    </button>
                    <button
                      type="button"
                      onClick={copy}
                      className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs hover:bg-surface ${copied ? 'text-ok' : 'text-muted hover:text-ink'}`}
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                )}
              </div>
              <output
                htmlFor="input key"
                role="status"
                aria-live="polite"
                className={`block flex-1 min-h-[10rem] px-4 pb-4 pt-1 leading-relaxed ${
                  mode === 'encrypt' ? 'font-mono text-sm break-all select-all' : 'text-[15px] whitespace-pre-wrap break-words'
                }`}
              >
                {output || <span className="text-muted/70 select-none">{labels.output} will appear here.</span>}
              </output>
            </div>
          </div>

          {/* Passphrase + action */}
          <div className="border-t border-line px-4 py-3.5">
            <label htmlFor="key" className="block text-xs font-medium text-muted mb-1.5">Passphrase</label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div
                className={`flex flex-1 items-center rounded-md border bg-surface focus-within:border-ink ${
                  missing.key ? 'border-accent' : 'border-line'
                }`}
              >
                <input
                  id="key"
                  type={showKey ? 'text' : 'password'}
                  value={key}
                  onChange={(e) => {
                    setKey(e.target.value);
                    if (missing.key) setMissing((p) => ({ ...p, key: false }));
                  }}
                  autoComplete="off"
                  spellCheck={false}
                  aria-invalid={missing.key}
                  placeholder={mode === 'encrypt' ? 'Choose a passphrase' : 'Passphrase used to encrypt'}
                  className="min-w-0 flex-1 bg-transparent px-3 py-2.5 font-mono text-sm placeholder:font-sans placeholder:text-muted/70 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowKey((s) => !s)}
                  className="px-3 text-muted hover:text-ink"
                  aria-label={showKey ? 'Hide passphrase' : 'Show passphrase'}
                >
                  {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <button
                type="submit"
                className="rounded-md bg-accent px-6 py-2.5 text-sm font-medium text-on-accent hover:bg-accent-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                {labels.action}
              </button>
            </div>
            <div className="mt-2 min-h-[1rem] text-xs">
              {missing.key ? (
                <p className="text-accent">A passphrase is required.</p>
              ) : error ? (
                <p className="text-accent" role="alert">{error}</p>
              ) : shortKey ? (
                <p className="text-muted">Short passphrases can be guessed. Four or more random words is much safer.</p>
              ) : (
                <p className="text-muted hidden sm:block">
                  <kbd className="font-mono">Ctrl</kbd> + <kbd className="font-mono">Enter</kbd> to {labels.action.toLowerCase()} from the text box.
                </p>
              )}
            </div>
          </div>
        </form>

        <section id="how" className="py-14 sm:py-20 scroll-mt-6">
          <h2 className="text-lg font-semibold tracking-tight">How it works</h2>
          <dl className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2 text-sm leading-relaxed">
            <div>
              <dt className="font-medium">Cipher</dt>
              <dd className="mt-1 text-muted">
                AES with a 256-bit key in CBC mode, using the <a className="underline underline-offset-2 hover:text-ink" href="https://github.com/brix/crypto-js">CryptoJS</a> library.
              </dd>
            </div>
            <div>
              <dt className="font-medium">Key</dt>
              <dd className="mt-1 text-muted">
                Derived from your passphrase and a random 8-byte salt with OpenSSL’s EVP_BytesToKey (MD5). This is fast to
                compute, so a long passphrase matters more than anything else.
              </dd>
            </div>
            <div>
              <dt className="font-medium">Output</dt>
              <dd className="mt-1 text-muted">
                Base64 in OpenSSL’s <span className="font-mono text-ink">Salted__</span> format. Because the salt is random, the
                same message encrypts differently every time. You can decrypt it without this site:
                <code className="mt-2 block overflow-x-auto rounded border border-line bg-sunken px-3 py-2 font-mono text-xs text-ink whitespace-nowrap">
                  echo '&lt;ciphertext&gt;' | openssl enc -d -aes-256-cbc -md md5 -a -A -pass pass:'&lt;passphrase&gt;'
                </code>
              </dd>
            </div>
            <div>
              <dt className="font-medium">Privacy and limits</dt>
              <dd className="mt-1 text-muted">
                No server, no storage, no analytics. Close the tab and it’s gone. The ciphertext has no authentication tag, so it
                hides the content but can’t prove the message wasn’t altered.
              </dd>
            </div>
          </dl>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <span>ScarEncryption. Open source, client-side only.</span>
          <a href={REPO_URL} className="hover:text-ink">github.com/scarrrrrlet/ScarEncryption</a>
        </div>
      </footer>
    </div>
  );
}
