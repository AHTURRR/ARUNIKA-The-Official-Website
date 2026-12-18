import React, { useState } from 'react';

function formatRupiah(num) {
  return 'Rp' + num.toLocaleString('id-ID');
}

export default function RakaPhone({ clock, contacts, bagItems, controls }) {
  const [activeTab, setActiveTab] = useState('chat');
  const [activeContactId, setActiveContactId] = useState(contacts[0].id);
  const [sentReplies, setSentReplies] = useState({});
  const [activeBagId, setActiveBagId] = useState(bagItems[0].id);
  const [wallet, setWallet] = useState(500000);
  const [inventoryCounts, setInventoryCounts] = useState({ roti: 0, megono: 0 });
  const [catPets, setCatPets] = useState(0);

  const activeContact = contacts.find((c) => c.id === activeContactId) || contacts[0];
  const activeBag = bagItems.find((b) => b.id === activeBagId) || bagItems[0];

  function handleSendQuickReply() {
    if (sentReplies[activeContact.id]) return;
    setSentReplies((prev) => ({ ...prev, [activeContact.id]: true }));
  }

  function handleBuyItem(item) {
    if (!item.price || wallet < item.price) return;
    setWallet((w) => w - item.price);
    setInventoryCounts((prev) => ({ ...prev, [item.id]: (prev[item.id] || 0) + 1 }));
  }

  return (
    <div className="phone-column">
      <div className="phone-caption-row">
        <span className="status-pill status-exp">Experimental Website Feature</span>
        <span className="tiny-note">Simulasi interaktif web • bukan build game</span>
      </div>

      <div className="phone-frame" aria-label="Simulasi HP Raka">
        <div className="phone-speaker" />
        <div className="phone-screen">
          <div className="phone-statusbar">
            <span>{clock}</span>
            <span>ARUNIKA-NET • 4G</span>
          </div>

          <div className="phone-tabs" role="tablist">
            {[
              { id: 'chat', label: 'Chat' },
              { id: 'tas', label: 'Tas & Jajan' },
              { id: 'kontrol', label: 'Kontrol' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`phone-tab ${activeTab === tab.id ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'chat' && (
            <div className="phone-panel is-active">
              <div className="chat-contacts">
                {contacts.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`contact-btn ${activeContactId === c.id ? 'is-active' : ''}`}
                    onClick={() => setActiveContactId(c.id)}
                  >
                    <span className="contact-avatar">{c.avatar}</span>
                    <span className="contact-info">
                      <strong>{c.name}</strong>
                      <small>{c.preview}</small>
                    </span>
                  </button>
                ))}
              </div>

              <div className="chat-thread" aria-live="polite">
                {activeContact.messages.map((msg, i) => (
                  <div key={i} className={`bubble ${msg.from === 'out' ? 'bubble-out' : 'bubble-in'}`}>
                    {msg.text}
                  </div>
                ))}
                {sentReplies[activeContact.id] && (
                  <div className="bubble bubble-out">{activeContact.quickReply}</div>
                )}
              </div>

              <button
                type="button"
                className="phone-action-btn"
                disabled={!!sentReplies[activeContact.id]}
                onClick={handleSendQuickReply}
              >
                {sentReplies[activeContact.id] ? 'Balasan terkirim ✓' : `Balas: "${activeContact.quickReply}"`}
              </button>
            </div>
          )}

          {activeTab === 'tas' && (
            <div className="phone-panel is-active">
              <div className="bag-wallet">
                <span>Dompet Raka</span>
                <strong>{formatRupiah(wallet)}</strong>
              </div>

              <div className="bag-grid">
                {bagItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`bag-item ${activeBagId === item.id ? 'is-active' : ''}`}
                    onClick={() => setActiveBagId(item.id)}
                  >
                    {item.label}
                    {inventoryCounts[item.id] > 0 && ` (x${inventoryCounts[item.id]})`}
                  </button>
                ))}
              </div>

              <div className="bag-commentary">
                <strong>{activeBag.title}</strong>
                <br />
                {activeBag.text}
              </div>

              {activeBag.price > 0 && (
                <button
                  type="button"
                  className="phone-action-btn"
                  disabled={wallet < activeBag.price}
                  onClick={() => handleBuyItem(activeBag)}
                >
                  Beli {activeBag.title}
                </button>
              )}

              {activeBag.id === 'kucing' && (
                <button
                  type="button"
                  className="phone-action-btn"
                  onClick={() => setCatPets((n) => n + 1)}
                >
                  Elus Kucing Stasiun {catPets > 0 ? `(${catPets}x dielus 🐾)` : '🐾'}
                </button>
              )}
            </div>
          )}

          {activeTab === 'kontrol' && (
            <div className="phone-panel is-active">
              <ul className="controls-list">
                {controls.slice(0, 7).map((c) => (
                  <li key={c.action}>
                    <span>{c.action}</span>
                    <span className="key-group">
                      {c.keys.map((k, idx) => (
                        <React.Fragment key={k}>
                          {idx > 0 && ' / '}
                          <kbd>{k}</kbd>
                        </React.Fragment>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="phone-homebar" />
      </div>
    </div>
  );
}
