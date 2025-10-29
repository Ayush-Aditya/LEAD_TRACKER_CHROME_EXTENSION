

document.addEventListener('DOMContentLoaded', () => {
    (async function () {
        const but = document.getElementById('save-btn');
        const tabBut = document.getElementById('tab-btn');
        const inp = document.getElementById('input');
        const ul = document.getElementById('un-l');
        const clearBtn = document.getElementById('clear-btn');
        const msgEl = document.getElementById('msg');

        if (!but || !inp || !ul) {
            console.warn('Required elements missing from DOM (save-btn, input, un-l).');
            return;
        }

        // storage abstraction: prefer chrome.storage.local when available
        const hasChromeStorage = typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local;

        function setMessage(text, timeout = 2500) {
            if (!msgEl) return;
            msgEl.textContent = text;
            if (timeout > 0) setTimeout(() => { msgEl.textContent = ''; }, timeout);
        }

        function loadFromLocalStorage() {
            try {
                const raw = localStorage.getItem('myleads');
                const parsed = JSON.parse(raw);
                return Array.isArray(parsed) ? parsed : [];
            } catch (e) {
                return [];
            }
        }

        function saveToLocalStorage(arr) {
            try { localStorage.setItem('myleads', JSON.stringify(arr)); } catch (e) { console.warn(e); }
        }

        function storageGet() {
            if (hasChromeStorage) {
                return new Promise((resolve) => {
                    chrome.storage.local.get(['myleads'], (res) => {
                        resolve(Array.isArray(res.myleads) ? res.myleads : []);
                    });
                });
            }
            return Promise.resolve(loadFromLocalStorage());
        }

        function storageSet(arr) {
            if (hasChromeStorage) {
                return new Promise((resolve) => {
                    chrome.storage.local.set({ myleads: arr }, () => resolve());
                });
            }
            saveToLocalStorage(arr);
            return Promise.resolve();
        }

        
        function normalizeUrl(value) {
            if (!value) return null;
            const trimmed = value.trim();
            if (!trimmed) return null;
            try {
                // ADD INBUILT CHECKER HERE new URL(trimmed)
                
                return trimmed;
            } catch (e) {
                
                try {
                    const withProto =  + trimmed;
                    new (withProto);
                    return withProto;
                } catch (e2) {
                    return null;
                }
            }
        }

        const myleads = await storageGet();

        async function saveAndRender() {
            await storageSet(myleads);
            renderList();
        }

        function renderList() {
            ul.textContent = '';
            if (myleads.length === 0) {
                const li = document.createElement('li');
                li.textContent = 'No leads saved.';
                li.className = 'empty';
                ul.appendChild(li);
                return;
            }

            const frag = document.createDocumentFragment();
            myleads.forEach((lead, i) => {
                const li = document.createElement('li');

                const a = document.createElement('a');
                a.href = lead;
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
                a.textContent = lead;

                const del = document.createElement('button');
                del.type = 'button';
                del.textContent = 'Delete';
                del.className = 'delete-btn';
                del.dataset.index = String(i);

                li.appendChild(a);
                li.appendChild(document.createTextNode(' '));
                li.appendChild(del);
                frag.appendChild(li);
            });

            ul.appendChild(frag);
        }

        but.addEventListener('click', async () => {
            const raw = inp.value;
            const normalized = normalizeUrl(raw);
            if (!normalized) {
                setMessage('Please enter a valid URL (e.g. example.com or https://example.com)');
                return;
            }
            myleads.push(normalized);
            inp.value = '';
            await saveAndRender();
            setMessage('Saved');
        });
        tabBut.addEventListener('click', async () => {
            try {
                    let queryOptions = { active: true, currentWindow: true };
                    let [tab] = await chrome.tabs.query(queryOptions);
                    if(tab.url != null && tab.url != undefined ){
                        myleads.push(tab.url);
                    await saveAndRender();
                    setMessage('Saved');
                    }

                    else{
                        setMessage('No URL found for the current tab');
                    }
            } catch (e) {
                setMessage('Failed to get tab URL');
            }

        });

        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') but.click(); });

        ul.addEventListener('click', async (e) => {
            if (e.target && e.target.matches('.delete-btn')) {
                const idx = Number(e.target.dataset.index);
                if (!Number.isNaN(idx)) {
                    myleads.splice(idx, 1);
                    await saveAndRender();
                    setMessage('Deleted');
                }
            }
        });

        if (clearBtn) {
            clearBtn.addEventListener('click', async () => {
                if (!confirm('Clear all saved leads?')) return;
                myleads.length = 0;
                await saveAndRender();
                setMessage('All cleared');
            });
        }

        renderList();
    })();
});