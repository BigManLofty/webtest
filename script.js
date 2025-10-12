// Simple dice roller
// Rolls a die with given number of sides and updates the UI

document.addEventListener('DOMContentLoaded', () => {
  const select = document.getElementById('dice-select');
  const rollBtn = document.getElementById('roll-btn');
  const resultEl = document.getElementById('dice-result');
  const historyEl = document.getElementById('dice-history');

  function rollDice(sides) {
    return Math.floor(Math.random() * sides) + 1;
  }

  function addHistory(sides, value) {
    const li = document.createElement('li');
    li.textContent = `d${sides}: ${value}`;
    historyEl.prepend(li);
    // keep only last 10 entries
    while (historyEl.children.length > 10) historyEl.removeChild(historyEl.lastChild);
  }

  function doRoll() {
    const sides = parseInt(select.value, 10) || 20;
    const value = rollDice(sides);
    resultEl.textContent = value;
    addHistory(sides, value);

    // tiny visual feedback
    resultEl.classList.remove('pulse');
    // force reflow to restart animation
    void resultEl.offsetWidth;
    resultEl.classList.add('pulse');
  }

  rollBtn.addEventListener('click', doRoll);

  // allow Enter key on the select to trigger a roll
  select.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') doRoll();
  });

  // initial d20 roll on load
  doRoll();

  // --- Big Bad: three fixed d20 generators (one button per generator) ---
  const bbGenerators = document.querySelectorAll('.bb-dice');
  bbGenerators.forEach((gen) => {
    const btn = gen.querySelector('.bb-roll-btn');
    const result = gen.querySelector('.bb-result');
    const history = gen.querySelector('.bb-history');

    btn.addEventListener('click', () => {
      const value = rollDice(20);
      result.textContent = value;

      const li = document.createElement('li');
      li.textContent = `d20: ${value}`;
      history.prepend(li);
      while (history.children.length > 10) history.removeChild(history.lastChild);

      // visual feedback
      result.classList.remove('pulse');
      void result.offsetWidth;
      result.classList.add('pulse');
    });
  });

  // Damage roller for Big Bad: roll N dice of selected type (1d12,1d10,1d8,1d6,1d4)
  const dmgSelect = document.getElementById('bb-damage-select');
  const dmgCountInput = document.getElementById('bb-damage-count');
  const dmgBtn = document.getElementById('bb-damage-roll');
  const dmgResult = document.getElementById('bb-damage-result');
  const dmgDetails = document.getElementById('bb-damage-details');
  const dmgHistory = document.getElementById('bb-damage-history');

  if (dmgBtn) {
    // will be handled by rollDamage
    dmgBtn.addEventListener('click', () => rollDamage(1));
  }

  // Initialize additional damage boxes (2 and 3)
  const dmgSelect2 = document.getElementById('bb-damage-select-2');
  const dmgCountInput2 = document.getElementById('bb-damage-count-2');
  const dmgBtn2 = document.getElementById('bb-damage-roll-2');
  const dmgResult2 = document.getElementById('bb-damage-result-2');
  const dmgDetails2 = document.getElementById('bb-damage-details-2');
  const dmgHistory2 = document.getElementById('bb-damage-history-2');

  if (dmgBtn2) {
    dmgBtn2.addEventListener('click', () => rollDamage(2));
  }

  const dmgSelect3 = document.getElementById('bb-damage-select-3');
  const dmgCountInput3 = document.getElementById('bb-damage-count-3');
  const dmgBtn3 = document.getElementById('bb-damage-roll-3');
  const dmgResult3 = document.getElementById('bb-damage-result-3');
  const dmgDetails3 = document.getElementById('bb-damage-details-3');
  const dmgHistory3 = document.getElementById('bb-damage-history-3');

  // Extra damage box (4)
  const dmgSelect4 = document.getElementById('bb-damage-select-4');
  const dmgCountInput4 = document.getElementById('bb-damage-count-4');
  const dmgBtn4 = document.getElementById('bb-damage-roll-4');
  const dmgResult4 = document.getElementById('bb-damage-result-4');
  const dmgDetails4 = document.getElementById('bb-damage-details-4');
  const dmgHistory4 = document.getElementById('bb-damage-history-4');

  if (dmgBtn3) {
    dmgBtn3.addEventListener('click', () => rollDamage(3));
  }

  if (dmgBtn4) {
    dmgBtn4.addEventListener('click', () => rollDamage(4));
  }

  // Generic damage roll for boxIndex 1..3. label is optional (e.g., 'Attack 1')
  function rollDamage(boxIndex, label) {
    let selectEl, countEl, resultElLocal, detailsEl, historyElLocal;
    if (boxIndex === 1) {
      selectEl = document.getElementById('bb-damage-select');
      countEl = document.getElementById('bb-damage-count');
      resultElLocal = document.getElementById('bb-damage-result');
      detailsEl = document.getElementById('bb-damage-details');
      historyElLocal = document.getElementById('bb-damage-history');
      bonusEl = document.getElementById('bb-damage-bonus-1');
    } else if (boxIndex === 2) {
      selectEl = document.getElementById('bb-damage-select-2');
      countEl = document.getElementById('bb-damage-count-2');
      resultElLocal = document.getElementById('bb-damage-result-2');
      detailsEl = document.getElementById('bb-damage-details-2');
      historyElLocal = document.getElementById('bb-damage-history-2');
      bonusEl = document.getElementById('bb-damage-bonus-2');
    } else if (boxIndex === 3) {
      selectEl = document.getElementById('bb-damage-select-3');
      countEl = document.getElementById('bb-damage-count-3');
      resultElLocal = document.getElementById('bb-damage-result-3');
      detailsEl = document.getElementById('bb-damage-details-3');
      historyElLocal = document.getElementById('bb-damage-history-3');
      bonusEl = document.getElementById('bb-damage-bonus-3');
    } else if (boxIndex === 4) {
      selectEl = document.getElementById('bb-damage-select-4');
      countEl = document.getElementById('bb-damage-count-4');
      resultElLocal = document.getElementById('bb-damage-result-4');
      detailsEl = document.getElementById('bb-damage-details-4');
      historyElLocal = document.getElementById('bb-damage-history-4');
      bonusEl = document.getElementById('bb-damage-bonus-4');
    } else return;

    const sides = parseInt(selectEl.value, 10) || 6;
    let count = parseInt(countEl.value, 10) || 1;
    if (count < 1) count = 1;
    if (count > 100) count = 100;
    const rolls = [];
    for (let i = 0; i < count; i++) rolls.push(rollDice(sides));
    const sum = rolls.reduce((a, b) => a + b, 0);
    // read bonus (can be empty or invalid => treat as 0)
    let bonus = 0;
    if (typeof bonusEl !== 'undefined' && bonusEl && bonusEl.value !== undefined) {
      const bv = parseInt(bonusEl.value, 10);
      if (!isNaN(bv)) bonus = bv;
    }

    const totalWithBonus = sum + bonus;

    // display total (including bonus)
    resultElLocal.textContent = totalWithBonus;
    if (detailsEl) {
      detailsEl.textContent = `(${rolls.join(' + ')}${bonus ? ` + ${bonus}` : ''})`;
    }

    const li = document.createElement('li');
    const prefix = label ? `${label} - ` : '';
    if (bonus) {
      li.textContent = `${prefix}${count}d${sides} ⇒ ${sum} + ${bonus} ⇒ ${totalWithBonus} ${count > 1 ? ` [${rolls.join(', ')}]` : ''}`;
    } else {
      li.textContent = `${prefix}${count}d${sides} ⇒ ${sum} ${count > 1 ? ` [${rolls.join(', ')}]` : ''}`;
    }
  historyElLocal.prepend(li);
    while (historyElLocal.children.length > 20) historyElLocal.removeChild(historyElLocal.lastChild);

    resultElLocal.classList.remove('pulse');
    void resultElLocal.offsetWidth;
    resultElLocal.classList.add('pulse');

    // If label supplied (attack-triggered) or this is the Extra Damage box (4), add to turn total using totalWithBonus
    if (label || boxIndex === 4) {
      addToTurn(totalWithBonus);
    }
  }

  // Helper to apply extra damage parsed from text: look for the words 'plus' or 'if' then the next parenthesized dice like (2d6+3)
  function applyExtraDamageFromText(text) {
    if (!text) return false;
    const lower = text.toLowerCase();
    // find the index of 'plus' or 'if' after Multiattack (we already trim earlier)
    const keywords = ['plus', 'if'];
    let kwIdx = -1;
    for (const kw of keywords) {
      const i = lower.indexOf(kw);
      if (i !== -1 && (kwIdx === -1 || i < kwIdx)) kwIdx = i;
    }
    // If not found, fallback to searching for any parenthesized dice in the text
    const searchFrom = kwIdx !== -1 ? kwIdx : 0;
    const sub = text.substring(searchFrom);
    const parenDice = /\((\s*\d+\s*[dD]\s*\d+(?:\s*[+-]\s*\d+)?\s*)\)/.exec(sub);
    if (!parenDice) return false;
    const inside = parenDice[1];
    // parse count, sides, bonus
    const dm = /(\d+)\s*[dD]\s*(\d+)(?:\s*([+-])\s*(\d+))?/.exec(inside);
    if (!dm) return false;
    const count = parseInt(dm[1],10);
    const sides = parseInt(dm[2],10);
    let bonus = 0;
    if (dm[3] && dm[4]) bonus = (dm[3] === '-') ? -parseInt(dm[4],10) : parseInt(dm[4],10);

    // apply to box 4 controls
    const sel = document.getElementById('bb-damage-select-4');
    const cnt = document.getElementById('bb-damage-count-4');
    const bonusEl = document.getElementById('bb-damage-bonus-4');
    if (sel) {
      // pick nearest supported sides (12/10/8/6/4)
      const options = [12,10,8,6,4];
      let pick = options.reduce((a,b)=> Math.abs(b-sides) < Math.abs(a-sides) ? b : a);
      sel.value = String(pick);
      sel.dispatchEvent(new Event('change',{bubbles:true}));
    }
    if (cnt) { cnt.value = String(count); cnt.dispatchEvent(new Event('input',{bubbles:true})); }
    if (bonusEl) { bonusEl.value = String(bonus || 0); bonusEl.dispatchEvent(new Event('input',{bubbles:true})); bonusEl.dispatchEvent(new Event('change',{bubbles:true})); }
    return true;
  }

  // Turn damage tracking
  const turnValueEl = document.getElementById('bb-damage-turn-value');
  const resetTurnBtn = document.getElementById('bb-reset-turn');
  let turnTotal = 0;
  // Encounter damage tracking
  const encounterValueEl = document.getElementById('bb-damage-encounter-value');
  const resetEncounterBtn = document.getElementById('bb-reset-encounter');
  let encounterTotal = 0;

  function addToTurn(value) {
    turnTotal += value;
    if (turnValueEl) turnValueEl.textContent = String(turnTotal);
    // also accumulate into encounter total so it grows with every damage roll
    encounterTotal += value;
    if (encounterValueEl) encounterValueEl.textContent = String(encounterTotal);
  }

  // Add to namespaced turn/encounter totals if prefix provided ('' for big bad)
  function addToTurnPrefix(prefix, value) {
    const p = prefix || '';
    if (!p) { addToTurn(value); return; }
    const turnEl = document.getElementById(`${p}bb-damage-turn-value`);
    const encEl = document.getElementById(`${p}bb-damage-encounter-value`);
    if (turnEl) {
      const cur = parseInt(turnEl.textContent,10) || 0;
      turnEl.textContent = String(cur + value);
    }
    if (encEl) {
      const cur2 = parseInt(encEl.textContent,10) || 0;
      encEl.textContent = String(cur2 + value);
    }
  }

  // Roll an extra damage block directly (doesn't touch extra box inputs) and update histories and totals
  function rollExtraDirect(prefix, extra, label) {
    if (!extra || !extra.count || !extra.sides) return null;
    const p = prefix || '';
    const rolls = [];
    for (let i=0;i<extra.count;i++) rolls.push(rollDice(extra.sides));
    const sum = rolls.reduce((a,b)=>a+b,0);
    const total = sum + (extra.bonus || 0);
    // prepend to an appropriate history element: prefer per-generator history if available
    let historyEl = null;
    if (!p) {
      // Big Bad: append to extra history list if exists, otherwise to first gen history
      historyEl = document.getElementById('bb-damage-history-4') || document.querySelector('#big-bad .bb-history');
    } else {
      historyEl = document.getElementById(`${p}bb-damage-history-4`) || document.querySelector(`#${p.replace(/_$/,'') || ''} .bb-history`);
    }
    if (historyEl) {
      const li = document.createElement('li');
      const typeText = extra.type ? ` ${extra.type}` : '';
      li.textContent = `${label || 'Extra'}: ${extra.count}d${extra.sides}${extra.bonus?` + ${extra.bonus}`:''} ⇒ ${total} [${rolls.join(', ')}]${typeText}`;
      historyEl.prepend(li);
      while (historyEl.children.length > 20) historyEl.removeChild(historyEl.lastChild);
    }
    // Also update the visible Extra Damage box for this prefix so the UI shows the contribution
    try {
      const resultId = `${p}bb-damage-result-4`;
      const detailsId = `${p}bb-damage-details-4`;
      const resultEl = document.getElementById(resultId);
      const detailsEl = document.getElementById(detailsId);
      if (resultEl) {
        resultEl.textContent = String(total);
        resultEl.classList.remove('pulse'); void resultEl.offsetWidth; resultEl.classList.add('pulse');
      }
      if (detailsEl) {
        detailsEl.textContent = `(${rolls.join(' + ')}${extra.bonus?` + ${extra.bonus}`:''})`;
      }
    } catch (e) { /* ignore UI update errors */ }
    // update totals
    addToTurnPrefix(prefix, total);
    return total;
  }

  // Given an attack index (0-based) and optional prefix, roll any extra damage associated with the mapped weapon
  function rollExtraForAttack(prefix, idx) {
    try {
      if (!lastMultiattackSlots || !lastWeaponHits) return null;
      const weapon = lastMultiattackSlots[idx];
      if (!weapon) return null;
      const key = weapon.toLowerCase().trim().replace(/[\.\,;:]$/,'');
      let info = lastWeaponHits[key];
      if (!info) {
        if (key.endsWith('s')) info = lastWeaponHits[key.slice(0,-1)]; else info = lastWeaponHits[key + 's'];
      }
      if (!info || !info.extra) return null;
      // Only roll the extra if the slot was marked pending by OCR ('plus') or if a generic pending flag was set
      if (!pendingExtrasPerSlot[idx] && !extraDamagePendingGeneric) return null;
      // Roll the extra directly (includes bonus) and update totals/history
      const label = `Extra (${info.name})`;
      const total = rollExtraDirect(prefix, info.extra, label);
      // If we used the generic pending flag, clear it so Attack All doesn't duplicate
      if (extraDamagePendingGeneric) extraDamagePendingGeneric = false;
      return total;
    } catch (e) { console.warn('rollExtraForAttack error', e); return null; }
  }

  function resetTurn() {
    turnTotal = 0;
    if (turnValueEl) turnValueEl.textContent = '0';
  }

  if (resetTurnBtn) resetTurnBtn.addEventListener('click', resetTurn);
  if (resetEncounterBtn) resetEncounterBtn.addEventListener('click', () => {
    encounterTotal = 0;
    if (encounterValueEl) encounterValueEl.textContent = '0';
  });

  // Plus to Hit inputs validation (two boxes) — allow typing values and clamp to 1..14
  const toHit1 = document.getElementById('bb-to-hit-1');
  const toHit2 = document.getElementById('bb-to-hit-2');
  const toHit3 = document.getElementById('bb-to-hit-3');

  // Allow empty inputs. If a user provides a value, clamp it to 1..14. Empty means "no value".
  function clampToHitInputAllowEmpty(el) {
    if (!el) return;
    const clamp = () => {
      const raw = el.value.trim();
      if (raw === '') return; // allow empty
      let v = parseInt(raw, 10);
      if (isNaN(v) || v < 1) v = 1;
      if (v > 14) v = 14;
      el.value = v;
    };
    el.addEventListener('change', clamp);
    el.addEventListener('blur', clamp);
  }

  clampToHitInputAllowEmpty(toHit1);
  clampToHitInputAllowEmpty(toHit2);
  clampToHitInputAllowEmpty(toHit3);

  // AC to beat input: allow empty, otherwise clamp to 8..26
  const acInput = document.getElementById('bb-ac');
  function clampAcAllowEmpty(el) {
    if (!el) return;
    const clamp = () => {
      const raw = el.value.trim();
      if (raw === '') return; // allow empty
      let v = parseInt(raw, 10);
      if (isNaN(v) || v < 8) v = 8;
      if (v > 26) v = 26;
      el.value = v;
    };
    el.addEventListener('change', clamp);
    el.addEventListener('blur', clamp);
  }
  clampAcAllowEmpty(acInput);

  // Helper to read modifier values. Returns null if empty, otherwise integer.
  function readModifier(el) {
    if (!el) return null;
    const raw = el.value.trim();
    if (raw === '') return null;
    const v = parseInt(raw, 10);
    return isNaN(v) ? null : v;
  }

  // Update the existing Big Bad generators so their roll includes the appropriate plus-to-hit.
  // We need to replace the previous handler on bbGenerators; to keep code simple, re-query and attach new handlers.
  const bbGens = document.querySelectorAll('.bb-dice');
  bbGens.forEach((gen) => {
    const btn = gen.querySelector('.bb-roll-btn');
    const result = gen.querySelector('.bb-result');
    const history = gen.querySelector('.bb-history');
    const idx = parseInt(gen.dataset.index, 10) - 1; // 0-based index

    // remove any existing listeners by cloning the node (safe, since handler was simple)
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);

    newBtn.addEventListener('click', () => {
      const base = rollDice(20);

      // read modifiers
      const mods = [readModifier(toHit1), readModifier(toHit2), readModifier(toHit3)];
      const filled = mods.filter(m => m !== null);

      let appliedMods;
      if (filled.length === 1) {
        // apply the single filled modifier to all three
        const v = filled[0];
        appliedMods = [v, v, v];
      } else {
        // use per-attack values; empty -> 0
        appliedMods = mods.map(m => (m === null ? 0 : m));
      }

      const mod = appliedMods[idx] || 0;
      const total = base + mod;

      // update UI
      result.textContent = total;

      // evaluate hit/miss against AC if provided
      const acRaw = acInput && acInput.value ? parseInt(acInput.value, 10) : null;
      if (acRaw !== null && !isNaN(acRaw)) {
        if (total >= acRaw) {
          result.classList.add('hit');
          result.classList.remove('miss');
        } else {
          result.classList.add('miss');
          result.classList.remove('hit');
        }
      } else {
        result.classList.remove('hit');
        result.classList.remove('miss');
      }

      // Only record the roll in history if no AC is set (user wants raw rolls)
      // or if the roll is a hit. If AC is provided and the attack misses, suppress the history entry.
      const isHit = (acRaw !== null && !isNaN(acRaw)) ? (total >= acRaw) : null;
      if (isHit === null || isHit === true) {
        const li = document.createElement('li');
        const hitText = (isHit === null) ? '' : (isHit ? 'HIT' : 'MISS');
        li.textContent = `d20: ${base} ${mod !== 0 ? `+ ${mod} ⇒ ${total}` : `⇒ ${total}`} ${hitText}`.trim();
        history.prepend(li);
        while (history.children.length > 10) history.removeChild(history.lastChild);
      }

      // visual feedback
      result.classList.remove('pulse');
      void result.offsetWidth;
      result.classList.add('pulse');

      // If this attack hits (and AC provided), roll the corresponding damage box
      if (isHit === true) {
        // Only roll damage for allowed attacks (parsedAllowedAttacks)
        if ((idx + 1) <= parsedAllowedAttacks) {
          // rollDamage(boxIndex = idx+1) and label it Attack N
          rollDamage(idx + 1, `Attack ${idx + 1}`);
          try {
            const extraTotal = rollExtraForAttack('', idx);
            if (!extraTotal) {
              // fallback: add current Extra Damage box (box 4) value to totals automatically
              const resEl = document.getElementById('bb-damage-result-4');
              const v = resEl ? parseInt(resEl.textContent, 10) : NaN;
              if (!isNaN(v)) addToTurnPrefix('', v);
            }
          } catch (e) { console.warn('Big Bad: rollExtraForAttack failed', e); }
        } else {
          // not allowed: set damage result to 0 and clear details
          let dmgResEl = null; let dmgDetEl = null;
          if (idx === 0) { dmgResEl = document.getElementById('bb-damage-result'); dmgDetEl = document.getElementById('bb-damage-details'); }
          else { dmgResEl = document.getElementById(`bb-damage-result-${idx+1}`); dmgDetEl = document.getElementById(`bb-damage-details-${idx+1}`); }
          if (dmgResEl) { dmgResEl.textContent = '0'; dmgResEl.classList.remove('pulse'); }
          if (dmgDetEl) dmgDetEl.textContent = '';
        }
      } else if (isHit === false) {
        // attack missed: set the corresponding damage box to 0 and clear details
        let dmgResEl = null;
        let dmgDetEl = null;
        if (idx === 0) {
          dmgResEl = document.getElementById('bb-damage-result');
          dmgDetEl = document.getElementById('bb-damage-details');
        } else {
          dmgResEl = document.getElementById(`bb-damage-result-${idx+1}`);
          dmgDetEl = document.getElementById(`bb-damage-details-${idx+1}`);
        }
        if (dmgResEl) {
          dmgResEl.textContent = '0';
          dmgResEl.classList.remove('pulse');
        }
        if (dmgDetEl) dmgDetEl.textContent = '';
      }
    });
  });

  // Attack All button - rolls all three boss attacks (applies modifiers) and then triggers damage roll
  const attackAllBtn = document.getElementById('bb-attack-all');
  if (attackAllBtn) {
    attackAllBtn.addEventListener('click', () => {
      // start a new turn: reset turn damage
      resetTurn();
      attackAllInProgress = true;
      lastAttackAllId += 1;
      const currentAttackAllId = lastAttackAllId;

      // trigger each boss' roll by dispatching click on their button
      bbGens.forEach((gen) => {
        const btn = gen.querySelector('.bb-roll-btn');
        if (btn) btn.click();
      });
      // after a short delay allow the individual handlers to complete and then post-process extras for hits
      setTimeout(() => {
        try {
          bbGens.forEach((gen, idx) => {
            // check result element for hit
            const result = gen.querySelector('.bb-result');
            if (result && result.classList.contains('hit')) {
              try {
                // ensure we don't double-roll the same slot in this Attack All run
                if (lastExtraRolledBySlot[idx] !== currentAttackAllId) {
                  rollExtraForAttack('', idx);
                  lastExtraRolledBySlot[idx] = currentAttackAllId;
                }
              } catch (e) { console.warn('AttackAll post-process extra roll failed', e); }
            }
          });
        } finally { attackAllInProgress = false; }
      }, 80);
      // damage will only be rolled by each attack handler when that attack hits
      // If a generic extra damage was detected earlier with 'plus', roll it now once and clear the generic flag
      try {
        if (extraDamagePendingGeneric) {
          rollDamage(4, 'Extra');
          extraDamagePendingGeneric = false;
          if (tessOutput) tessOutput.textContent += '\n\n(Extra Damage rolled on Attack All)';
        }
      } catch (e) { console.warn('Attack All: extra damage roll failed', e); }
    });
  }

  // Medium Attack All: only roll the dice inside the #medium section
  const mediumAttackAllBtn = document.getElementById('medium_bb-attack-all');
  if (mediumAttackAllBtn) {
    mediumAttackAllBtn.addEventListener('click', () => {
      const mediumSection = document.getElementById('medium');
      if (!mediumSection) return;
      attackAllInProgress = true;
      lastAttackAllId += 1;
      const currentAttackAllId = lastAttackAllId;
      // find .bb-dice elements within the medium section and click their roll buttons
      const mediumDice = mediumSection.querySelectorAll('.bb-dice');
      mediumDice.forEach((gen) => {
        const btn = gen.querySelector('.bb-roll-btn');
        if (btn) btn.click();
      });
      setTimeout(() => {
        try {
          const mediumDice2 = mediumSection.querySelectorAll('.bb-dice');
          mediumDice2.forEach((gen, idx) => {
            const result = gen.querySelector('.bb-result');
            if (result && result.classList.contains('hit')) {
              try {
                if (lastExtraRolledBySlot[idx] !== currentAttackAllId) {
                  rollExtraForAttack('medium_', idx);
                  lastExtraRolledBySlot[idx] = currentAttackAllId;
                }
              } catch (e) { console.warn('Medium AttackAll extra post-process failed', e); }
            }
          });
        } finally { attackAllInProgress = false; }
      }, 80);
    });
  }

  // --- Medium section: attach namespaced handlers so medium uses its own inputs and damage boxes ---
  (function initMediumHandlers(){
    const mediumSection = document.getElementById('medium');
    if (!mediumSection) return;
    const gens = mediumSection.querySelectorAll('.bb-dice');
    gens.forEach((gen) => {
      const btn = gen.querySelector('.bb-roll-btn');
      const result = gen.querySelector('.bb-result');
      const history = gen.querySelector('.bb-history');
      const idx = parseInt(gen.dataset.index, 10) - 1;

      // replace button to remove previous listeners
      const newBtn = btn.cloneNode(true);
      btn.parentNode.replaceChild(newBtn, btn);

      newBtn.addEventListener('click', () => {
        const base = rollDice(20);

        // medium-specific modifiers
        const m_toHit1 = document.getElementById('medium_bb-to-hit-1');
        const m_toHit2 = document.getElementById('medium_bb-to-hit-2');
        const m_toHit3 = document.getElementById('medium_bb-to-hit-3');
        function readMod(el) {
          if (!el) return null;
          const raw = el.value.trim();
          if (raw === '') return null;
          const v = parseInt(raw, 10);
          return isNaN(v) ? null : v;
        }
        const mods = [readMod(m_toHit1), readMod(m_toHit2), readMod(m_toHit3)];
        const filled = mods.filter(m => m !== null);
        let appliedMods;
        if (filled.length === 1) {
          const v = filled[0]; appliedMods = [v,v,v];
        } else {
          appliedMods = mods.map(m => (m===null?0:m));
        }
        const mod = appliedMods[idx] || 0;
        const total = base + mod;

        // update UI
        result.textContent = total;

        // medium AC
        const mac = document.getElementById('medium_bb-ac');
        const acRaw = mac && mac.value ? parseInt(mac.value, 10) : null;
        if (acRaw !== null && !isNaN(acRaw)) {
          if (total >= acRaw) { result.classList.add('hit'); result.classList.remove('miss'); }
          else { result.classList.add('miss'); result.classList.remove('hit'); }
        } else { result.classList.remove('hit'); result.classList.remove('miss'); }

        const isHit = (acRaw !== null && !isNaN(acRaw)) ? (total >= acRaw) : null;
        if (isHit === null || isHit === true) {
          const li = document.createElement('li');
          const hitText = (isHit === null) ? '' : (isHit ? 'HIT' : 'MISS');
          li.textContent = `d20: ${base} ${mod !== 0 ? `+ ${mod} ⇒ ${total}` : `⇒ ${total}`} ${hitText}`.trim();
          history.prepend(li);
          while (history.children.length > 10) history.removeChild(history.lastChild);
        }

        // visual feedback
        result.classList.remove('pulse'); void result.offsetWidth; result.classList.add('pulse');

        // on hit, roll medium-namespaced damage box (respect allowed attacks)
        if (isHit === true) {
          if ((idx + 1) <= parsedAllowedAttacks) {
            rollDamagePrefix('medium_', idx+1, `Attack ${idx+1}`);
            try {
              const extraTotal = rollExtraForAttack('medium_', idx);
              if (!extraTotal) {
                const resEl = document.getElementById('medium_bb-damage-result-4');
                const v = resEl ? parseInt(resEl.textContent, 10) : NaN;
                if (!isNaN(v)) addToTurnPrefix('medium_', v);
              }
            } catch (e) { console.warn('Medium: rollExtraForAttack failed', e); }
          } else {
            // set corresponding medium damage box to 0
            const idRes = (idx===0)? 'medium_bb-damage-result' : `medium_bb-damage-result-${idx+1}`;
            const idDet = (idx===0)? 'medium_bb-damage-details' : `medium_bb-damage-details-${idx+1}`;
            const dmgResEl = document.getElementById(idRes);
            const dmgDetEl = document.getElementById(idDet);
            if (dmgResEl) { dmgResEl.textContent = '0'; dmgResEl.classList.remove('pulse'); }
            if (dmgDetEl) dmgDetEl.textContent = '';
          }
        } else if (isHit === false) {
          // set corresponding medium damage box to 0
          const idRes = (idx===0)? 'medium_bb-damage-result' : `medium_bb-damage-result-${idx+1}`;
          const idDet = (idx===0)? 'medium_bb-damage-details' : `medium_bb-damage-details-${idx+1}`;
          const dmgResEl = document.getElementById(idRes);
          const dmgDetEl = document.getElementById(idDet);
          if (dmgResEl) { dmgResEl.textContent = '0'; dmgResEl.classList.remove('pulse'); }
          if (dmgDetEl) dmgDetEl.textContent = '';
        }
      });
    });
  })();

  // wire medium damage buttons so manual clicks work too
  const mDmgBtn = document.getElementById('medium_bb-damage-roll');
  if (mDmgBtn) mDmgBtn.addEventListener('click', () => rollDamagePrefix('medium_', 1));
  const mDmgBtn2 = document.getElementById('medium_bb-damage-roll-2');
  if (mDmgBtn2) mDmgBtn2.addEventListener('click', () => rollDamagePrefix('medium_', 2));
  const mDmgBtn3 = document.getElementById('medium_bb-damage-roll-3');
  if (mDmgBtn3) mDmgBtn3.addEventListener('click', () => rollDamagePrefix('medium_', 3));

  // wire medium reset buttons (turn & encounter)
  const mResetTurn = document.getElementById('medium_bb-reset-turn');
  if (mResetTurn) mResetTurn.addEventListener('click', () => {
    const el = document.getElementById('medium_bb-damage-turn-value'); if (el) el.textContent = '0';
  });
  const mResetEnc = document.getElementById('medium_bb-reset-encounter');
  if (mResetEnc) mResetEnc.addEventListener('click', () => {
    const el = document.getElementById('medium_bb-damage-encounter-value'); if (el) el.textContent = '0';
  });

  // Helper: roll damage for a given prefix ('' for big-bad, 'medium_' or 'little_') and boxIndex 1..3
  function rollDamagePrefix(prefix, boxIndex, label) {
    const p = prefix || '';
    const selId = `${p}bb-damage-select${boxIndex===1?'':`-${boxIndex}`}`;
    const cntId = `${p}bb-damage-count${boxIndex===1?'':`-${boxIndex}`}`;
    const resId = `${p}bb-damage-result${boxIndex===1?'':`-${boxIndex}`}`;
    const detId = `${p}bb-damage-details${boxIndex===1?'':`-${boxIndex}`}`;
    const histId = `${p}bb-damage-history${boxIndex===1?'':`-${boxIndex}`}`;
    const bonusId = `${p}bb-damage-bonus-${boxIndex}`;

    const selectEl = document.getElementById(selId);
    const countEl = document.getElementById(cntId);
    const resultEl = document.getElementById(resId);
    const detailsEl = document.getElementById(detId);
    const historyEl = document.getElementById(histId);
    const bonusEl = document.getElementById(bonusId);

    if (!selectEl || !countEl || !resultEl || !historyEl) return;

    const sides = parseInt(selectEl.value, 10) || 6;
    let count = parseInt(countEl.value, 10) || 1;
    if (count < 1) count = 1; if (count > 100) count = 100;
    const rolls = [];
    for (let i=0;i<count;i++) rolls.push(rollDice(sides));
    const sum = rolls.reduce((a,b)=>a+b,0);
    let bonus = 0;
    if (bonusEl && bonusEl.value !== undefined) { const bv = parseInt(bonusEl.value,10); if (!isNaN(bv)) bonus = bv; }
    const totalWithBonus = sum + bonus;

    resultEl.textContent = totalWithBonus;
    if (detailsEl) detailsEl.textContent = `(${rolls.join(' + ')}${bonus?` + ${bonus}`:''})`;

    const li = document.createElement('li');
    const prefixLabel = label ? `${label} - ` : '';
    if (bonus) li.textContent = `${prefixLabel}${count}d${sides} ⇒ ${sum} + ${bonus} ⇒ ${totalWithBonus} ${count>1?` [${rolls.join(', ')}]`:''}`;
    else li.textContent = `${prefixLabel}${count}d${sides} ⇒ ${sum} ${count>1?` [${rolls.join(', ')}]`:''}`;
    historyEl.prepend(li);
    while (historyEl.children.length > 20) historyEl.removeChild(historyEl.lastChild);

    resultEl.classList.remove('pulse'); void resultEl.offsetWidth; resultEl.classList.add('pulse');

    // update medium turn/encounter totals if they exist
    if (label) {
      const turnEl = document.getElementById(`${p}bb-damage-turn-value`);
      const encEl = document.getElementById(`${p}bb-damage-encounter-value`);
      if (turnEl) {
        const cur = parseInt(turnEl.textContent,10) || 0;
        turnEl.textContent = String(cur + totalWithBonus);
      }
      if (encEl) {
        const cur2 = parseInt(encEl.textContent,10) || 0;
        encEl.textContent = String(cur2 + totalWithBonus);
      }

      // Extras for hits are handled by per-attack logic (rollExtraForAttack) to avoid double-rolls
    }
  }

  // --- Little Guys: attach namespaced handlers mirroring Medium ---
  (function initLittleHandlers(){
    const littleSection = document.getElementById('little-guys');
    if (!littleSection) return;
    const gens = littleSection.querySelectorAll('.bb-dice');
    gens.forEach((gen) => {
      const btn = gen.querySelector('.bb-roll-btn');
      const result = gen.querySelector('.bb-result');
      const history = gen.querySelector('.bb-history');
      const idx = parseInt(gen.dataset.index, 10) - 1;

      const newBtn = btn.cloneNode(true);
      btn.parentNode.replaceChild(newBtn, btn);

      newBtn.addEventListener('click', () => {
        const base = rollDice(20);

        // little-specific modifiers
        const l_toHit1 = document.getElementById('little_bb-to-hit-1');
        const l_toHit2 = document.getElementById('little_bb-to-hit-2');
        const l_toHit3 = document.getElementById('little_bb-to-hit-3');
        function readMod(el) {
          if (!el) return null;
          const raw = el.value.trim(); if (raw === '') return null;
          const v = parseInt(raw, 10); return isNaN(v) ? null : v;
        }
        const mods = [readMod(l_toHit1), readMod(l_toHit2), readMod(l_toHit3)];
        const filled = mods.filter(m => m !== null);
        let appliedMods;
        if (filled.length === 1) { const v = filled[0]; appliedMods = [v,v,v]; }
        else { appliedMods = mods.map(m => (m===null?0:m)); }
        const mod = appliedMods[idx] || 0;
        const total = base + mod;

        result.textContent = total;

        // little AC
        const lac = document.getElementById('little_bb-ac');
        const acRaw = lac && lac.value ? parseInt(lac.value, 10) : null;
        if (acRaw !== null && !isNaN(acRaw)) {
          if (total >= acRaw) { result.classList.add('hit'); result.classList.remove('miss'); }
          else { result.classList.add('miss'); result.classList.remove('hit'); }
        } else { result.classList.remove('hit'); result.classList.remove('miss'); }

        const isHit = (acRaw !== null && !isNaN(acRaw)) ? (total >= acRaw) : null;
        if (isHit === null || isHit === true) {
          const li = document.createElement('li');
          const hitText = (isHit === null) ? '' : (isHit ? 'HIT' : 'MISS');
          li.textContent = `d20: ${base} ${mod !== 0 ? `+ ${mod} ⇒ ${total}` : `⇒ ${total}`} ${hitText}`.trim();
          history.prepend(li);
          while (history.children.length > 10) history.removeChild(history.lastChild);
        }

        result.classList.remove('pulse'); void result.offsetWidth; result.classList.add('pulse');

        if (isHit === true) {
          if ((idx + 1) <= parsedAllowedAttacks) {
            rollDamagePrefix('little_', idx+1, `Attack ${idx+1}`);
            try {
              const extraTotal = rollExtraForAttack('little_', idx);
              if (!extraTotal) {
                const resEl = document.getElementById('little_bb-damage-result-4');
                const v = resEl ? parseInt(resEl.textContent, 10) : NaN;
                if (!isNaN(v)) addToTurnPrefix('little_', v);
              }
            } catch (e) { console.warn('Little: rollExtraForAttack failed', e); }
          } else {
            const idRes = (idx===0)? 'little_bb-damage-result' : `little_bb-damage-result-${idx+1}`;
            const idDet = (idx===0)? 'little_bb-damage-details' : `little_bb-damage-details-${idx+1}`;
            const dmgResEl = document.getElementById(idRes);
            const dmgDetEl = document.getElementById(idDet);
            if (dmgResEl) { dmgResEl.textContent = '0'; dmgResEl.classList.remove('pulse'); }
            if (dmgDetEl) dmgDetEl.textContent = '';
          }
        } else if (isHit === false) {
          const idRes = (idx===0)? 'little_bb-damage-result' : `little_bb-damage-result-${idx+1}`;
          const idDet = (idx===0)? 'little_bb-damage-details' : `little_bb-damage-details-${idx+1}`;
          const dmgResEl = document.getElementById(idRes);
          const dmgDetEl = document.getElementById(idDet);
          if (dmgResEl) { dmgResEl.textContent = '0'; dmgResEl.classList.remove('pulse'); }
          if (dmgDetEl) dmgDetEl.textContent = '';
        }
      });
    });

    // wire little damage buttons for manual use
    const lDmgBtn = document.getElementById('little_bb-damage-roll');
    if (lDmgBtn) lDmgBtn.addEventListener('click', () => rollDamagePrefix('little_', 1));
    const lDmgBtn2 = document.getElementById('little_bb-damage-roll-2');
    if (lDmgBtn2) lDmgBtn2.addEventListener('click', () => rollDamagePrefix('little_', 2));
    const lDmgBtn3 = document.getElementById('little_bb-damage-roll-3');
    if (lDmgBtn3) lDmgBtn3.addEventListener('click', () => rollDamagePrefix('little_', 3));

    // wire little reset buttons
    const lResetTurn = document.getElementById('little_bb-reset-turn');
    if (lResetTurn) lResetTurn.addEventListener('click', () => {
      const el = document.getElementById('little_bb-damage-turn-value'); if (el) el.textContent = '0';
    });
    const lResetEnc = document.getElementById('little_bb-reset-encounter');
    if (lResetEnc) lResetEnc.addEventListener('click', () => {
      const el = document.getElementById('little_bb-damage-encounter-value'); if (el) el.textContent = '0';
    });
  })();

  // Little Attack All: only roll dice inside the #little-guys section
  const littleAttackAllBtn = document.getElementById('little_bb-attack-all');
  if (littleAttackAllBtn) {
    littleAttackAllBtn.addEventListener('click', () => {
      const littleSection = document.getElementById('little-guys');
      if (!littleSection) return;
      attackAllInProgress = true;
      lastAttackAllId += 1;
      const currentAttackAllId = lastAttackAllId;
      const littleDice = littleSection.querySelectorAll('.bb-dice');
      littleDice.forEach((gen) => {
        const btn = gen.querySelector('.bb-roll-btn');
        if (btn) btn.click();
      });
      setTimeout(() => {
        try {
          const littleDice2 = littleSection.querySelectorAll('.bb-dice');
          littleDice2.forEach((gen, idx) => {
            const result = gen.querySelector('.bb-result');
            if (result && result.classList.contains('hit')) {
              try {
                if (lastExtraRolledBySlot[idx] !== currentAttackAllId) {
                  rollExtraForAttack('little_', idx);
                  lastExtraRolledBySlot[idx] = currentAttackAllId;
                }
              } catch (e) { console.warn('Little AttackAll extra post-process failed', e); }
            }
          });
        } finally { attackAllInProgress = false; }
      }, 80);
    });
  }

  // --- Minimal Tesseract spot (uses CDN, no build) ---
  const tessUrlInput = document.getElementById('tess-url');
  const tessRunBtn = document.getElementById('tess-run');
  const tessFileInput = document.getElementById('tess-file');
  const tessFileRunBtn = document.getElementById('tess-file-run');
  const tessSampleBtn = document.getElementById('tess-sample');
  const tessOutput = document.getElementById('tess-output');
  const mrApplyMeleeBtn = document.getElementById('mr-apply-melee');
  const mrApplyRangedBtn = document.getElementById('mr-apply-ranged');
  const allowedAttacksDisplay = document.getElementById('allowed-attacks-display');

  // parsed from OCR: how many attacks to allow for multiattack (default 1 unless Multiattack found)
  let parsedAllowedAttacks = 1;
  // last parsed multiattack slot assignments (array of weapon names for each attack slot)
  let lastMultiattackSlots = null;
  // last parsed weapon hit blocks: { nameLower: { name, toHit, count, sides, bonus, extra } }
  let lastWeaponHits = {};
  // pending flags for extras: per-slot (apply extra when that slot hits) and generic (roll box 4 once on Attack All)
  let pendingExtrasPerSlot = [false, false, false];
  let extraDamagePendingGeneric = false;
  // Track last extra roll source per slot to avoid duplicate rolls during Attack All
  let lastExtraRolledBySlot = [0,0,0];
  let lastAttackAllId = 0;
  let attackAllInProgress = false;

  // Parse weapon hit blocks like "Bite. Melee Weapon Attack: +10 ... Hit: (2d6+3)" and return a map
  function parseWeaponHits(text) {
    const out = {};
    if (!text) return out;
    // Look for lines that start with a capitalized name followed by a dot, then contain 'Hit'
    // We'll scan the text for occurrences of 'Hit' and look backwards for a name header
    const lines = text.split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (/\bHit\b[:\-]/i.test(line)) {
        // search upward for a name line within previous 2 lines
        let name = null;
        for (let j = i; j >= Math.max(0, i-3); j--) {
          const ln = lines[j].trim();
          const m = /^([A-Z][A-Za-z0-9'\- ]{1,40})\./.exec(ln);
          if (m) { name = m[1].trim(); break; }
        }
        // find to-hit nearby (Weapon Attack: +N)
        const context = lines.slice(Math.max(0,i-3), Math.min(lines.length, i+2)).join(' ');
        const th = /weapon\s*attack[\s\S]{0,40}?\+\s*(\d{1,2})/i.exec(context);
        const toHit = th ? parseInt(th[1],10) : null;
        // find primary parenthesized dice in the Hit line or context
        const parenPrimary = /\((\s*\d+\s*[dD]\s*\d+(?:\s*[+-]\s*\d+)?\s*)\)/.exec(line) || /\((\s*\d+\s*[dD]\s*\d+(?:\s*[+-]\s*\d+)?\s*)\)/.exec(context);
        let primary = null;
        if (parenPrimary) {
          const inside = parenPrimary[1];
          const dm = /(\d+)\s*[dD]\s*(\d+)(?:\s*([+-])\s*(\d+))?/.exec(inside);
          if (dm) {
            const count = parseInt(dm[1],10);
            const sides = parseInt(dm[2],10);
            let bonus = 0;
            if (dm[3] && dm[4]) bonus = (dm[3] === '-') ? -parseInt(dm[4],10) : parseInt(dm[4],10);
            primary = { count, sides, bonus };
          }
        }
        // look for an extra parenthesized dice after the word 'plus' within the same Hit context
        let extra = null;
        const plusMatch = /plus\s*\(?([^\)]*\(\s*\d+\s*[dD]\s*\d+(?:\s*[+-]\s*\d+)?\s*\)[^\)]*)\)?/i.exec(line + ' ' + context);
        if (plusMatch) {
          const pm = /\((\s*\d+\s*[dD]\s*\d+(?:\s*[+-]\s*\d+)?\s*)\)/.exec(plusMatch[1]);
          if (pm) {
            const inside2 = pm[1];
            const dm2 = /(\d+)\s*[dD]\s*(\d+)(?:\s*([+-])\s*(\d+))?/.exec(inside2);
            if (dm2) {
              const count2 = parseInt(dm2[1],10);
              const sides2 = parseInt(dm2[2],10);
              let bonus2 = 0;
              if (dm2[3] && dm2[4]) bonus2 = (dm2[3] === '-') ? -parseInt(dm2[4],10) : parseInt(dm2[4],10);
              // try to capture the damage type (word before 'damage')
              let extraType = null;
              const typeMatch = /\)\s*([A-Za-z]+)\s+damage/i.exec(plusMatch[1]);
              if (typeMatch) extraType = typeMatch[1].toLowerCase();
              extra = { count: count2, sides: sides2, bonus: bonus2, type: extraType };
            }
          }
        }
        // look for nearby save text (e.g., 'The target must succeed on a dc 20 strength saving throw or be pulled...')
        let saveNote = null;
        const saveRegex = /(the target must succeed on a dc\s*\d+[^\.\n]*[\.\n]?)/i;
        const saveCtx = (lines.slice(i, Math.min(lines.length, i+4)).join(' '));
        const sMatch = saveRegex.exec(saveCtx);
        if (sMatch) saveNote = sMatch[1].trim();
        // assemble output
        if (name && primary) {
          out[name.toLowerCase()] = { name, toHit, count: primary.count, sides: primary.sides, bonus: primary.bonus, extra, saveNote };
        }
      }
    }
    return out;
  }

  // Parse a Multiattack sentence and return total attacks and slot assignments.
  // Example target text (already trimmed to start at 'Multiattack'):
  // "Multiattack. The Blank1 makes three melee attacks: two with its Blank2 and one with its Blank3."
  function parseMultiattackFromText(text) {
    if (!text) return null;
    const lower = text.toLowerCase();
    const maIdx = lower.indexOf('multiattack');
    if (maIdx === -1) return null;
    // take a reasonable window after 'Multiattack'
    const windowText = text.substring(maIdx, Math.min(text.length, maIdx + 300));

    // Find total number of attacks (digit or word)
    const numMatch = /(?:makes|makes?\s+the|can\s+make|makes?\s+another)?\s*(?:[A-Za-z0-9'"\- ]{0,40})?(?:one|two|three|four|five|six|seven|eight|nine|ten|\d+)/i.exec(windowText);
    let total = null;
    if (numMatch) {
      const nm = numMatch[0].match(/(\d+)|(one|two|three|four|five|six|seven|eight|nine|ten)/i);
      if (nm) {
        if (nm[1]) total = parseInt(nm[1],10);
        else if (nm[2]) {
          const words = {one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};
          total = words[nm[2].toLowerCase()] || null;
        }
      }
    }

    // Find assignments like 'two with its Bite' and 'one with its Claws'
    const assigns = [];
    const assignRegex = /(\b(?:one|two|three|four|five|six|seven|eight|nine|ten|\d+)\b)\s+with\s+(?:its\s+)?([A-Za-z0-9'\- ]+?)(?=\s+and\b|,|\.|;|$)/ig;
    let am;
    while ((am = assignRegex.exec(windowText)) !== null) {
      const cntWord = am[1];
      let cnt = parseInt(cntWord,10);
      if (isNaN(cnt)) {
        const words = {one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};
        cnt = words[cntWord.toLowerCase()] || 0;
      }
      let weapon = am[2].trim();
      // Trim trailing words like 'attacks' if OCR included them
      weapon = weapon.replace(/\b(attacks?|attack|weapon)\b/i, '').trim();
      if (weapon) assigns.push({count: cnt, weapon});
    }

    // Build slot array
    if (total === null && assigns.length > 0) {
      // sum counts
      const s = assigns.reduce((acc,a)=>acc + (a.count||0),0);
      total = s || null;
    }
    if (!total) return null;
    const slots = [];
    for (const a of assigns) {
      for (let i=0;i<(a.count||0);i++) slots.push(a.weapon);
    }
    // if slots fewer than total, fill remaining with first weapon if present, else null
    while (slots.length < total) {
      if (slots.length > 0) slots.push(slots[0]); else slots.push(null);
    }
    // if more slots than total, truncate
    if (slots.length > total) slots.length = total;

    return { total, slots };
  }

  async function runTesseractOnUrl(url) {
    if (!url) { tessOutput.textContent = 'Please provide an image URL.'; return; }
    tessOutput.textContent = 'Loading tesseract.js...';
    // load tesseract if not present
    if (typeof Tesseract === 'undefined') {
      await new Promise((res, rej) => {
        const s = document.createElement('script');
        s.src = 'https://unpkg.com/tesseract.js@v2.1.5/dist/tesseract.min.js';
        s.onload = res; s.onerror = rej; document.head.appendChild(s);
      });
    }
    tessOutput.textContent = 'Creating worker...';
    const worker = Tesseract.createWorker({ logger: m => { tessOutput.textContent = `${m.status} ${m.progress?Math.round(m.progress*100)+'%':''}`; } });
    try {
      await worker.load();
      await worker.loadLanguage('eng');
      await worker.initialize('eng');
      tessOutput.textContent = 'Recognizing...';
      const { data } = await worker.recognize(url);
      const ocrText = data && data.text ? data.text : '';
      // Trim everything above the first 'Multiattack' occurrence if present
      let processedText = ocrText || '';
      try {
        const lower = processedText.toLowerCase();
        const idx = lower.indexOf('multiattack');
        if (idx !== -1) {
          processedText = processedText.substring(idx);
          tessOutput.textContent = processedText || '(no text)';
          tessOutput.textContent += '\n\n(Trimmed text to start at Multiattack)';
        } else {
          tessOutput.textContent = processedText || '(no text)';
        }
      } catch (e) {
        tessOutput.textContent = processedText || '(no text)';
      }
      // use processedText for downstream parsing and auto-fill
      const ocrForParsing = processedText;

      // detect whether both (Melee) and (Ranged) appear in the OCR text
      const hasMelee = /\(\s*melee\s*\)/i.test(ocrForParsing);
      const hasRanged = /\(\s*ranged\s*\)/i.test(ocrForParsing);

      // Parse Multiattack lines like 'Multiattack. The Blank makes two touch attacks.'
      // Default to 1 attack unless Multiattack is found and parsed.
      parsedAllowedAttacks = 1; // reset default to single attack
      try {
        // Prefer a more structured parse of the Multiattack sentence
        const maParsed = parseMultiattackFromText(ocrForParsing);
        if (maParsed) {
          parsedAllowedAttacks = Math.min(3, Math.max(1, parseInt(maParsed.total,10) || 1));
          lastMultiattackSlots = maParsed.slots.slice(0, parsedAllowedAttacks);
        } else {
          const maMatch = /multiattacks?|multiattack[\s\S]{0,120}/i.exec(ocrForParsing);
          if (maMatch) {
            // fallback: find the first digit or word-number after the match
            const windowText = ocrForParsing.substring(maMatch.index, Math.min(ocrForParsing.length, maMatch.index + 200));
            // match digit or word-number (one, two, three)
            const numMatch = /(?:(\d+)|(?:(one|two|three|four|five|six|seven|eight|nine|ten)))/i.exec(windowText);
            if (numMatch) {
              let n = 3;
              if (numMatch[1]) n = parseInt(numMatch[1],10);
              else if (numMatch[2]) {
                const words = {one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};
                n = words[numMatch[2].toLowerCase()] || 3;
              }
              if (!isNaN(n) && n >= 1 && n <= 3) parsedAllowedAttacks = n; // clamp to 1..3 for our UI
            }
          }
        }
      } catch (e) { console.warn('multiattack parse error', e); }

      if (allowedAttacksDisplay) allowedAttacksDisplay.textContent = `Allowed attacks: ${parsedAllowedAttacks}`;
      // Immediately enforce the parsed allowed attacks so the UI/roll buttons reflect it
      try { enforceAllowedAttacks(parsedAllowedAttacks); } catch (e) { console.warn('enforceAllowedAttacks error', e); }

      // helper to run the auto-fill operations for a chosen attack type (null = no filter)
      const runAutoFillFor = (attackType)=>{
        // parse named weapon blocks so we can map assignments
        try {
          lastWeaponHits = parseWeaponHits(ocrForParsing);
        } catch (e) { lastWeaponHits = {}; }
        try {
          const applied = applyWeaponAttackToBigBad(ocrForParsing, attackType);
          if (applied) tessOutput.textContent += '\n\n(Auto-filled Big Bad to-hit from detected Weapon Attack)';
        } catch (e) { console.warn('applyWeaponAttackToBigBad error', e); }

        try {
          const appliedDice = applyHitParenDiceToBigBad(ocrForParsing, attackType);
          if (appliedDice) tessOutput.textContent += '\n\n(Auto-filled Big Bad damage from detected Hit parentheses)';
        } catch (e) { console.warn('applyHitParenDiceToBigBad error', e); }

        try {
          const extraApplied = applyExtraDamageFromText(ocrForParsing);
          if (extraApplied) {
            tessOutput.textContent += '\n\n(Auto-filled Extra Damage box from detected parenthesized dice)';
            try {
              if (/\bplus\b/i.test(ocrForParsing)) {
                // mark generic extra to roll once on Attack All
                extraDamagePendingGeneric = true;
                tessOutput.textContent += '\n\n(Extra Damage pending; will roll when Attack All is pressed)';
              }
            } catch (e) { console.warn('auto-roll extra damage error', e); }
          }
        } catch (e) { console.warn('applyExtraDamageFromText error', e); }

        // If we have multiattack slot info and weapon hits, apply each weapon's hit dice to the corresponding boxes
        try {
          if (lastMultiattackSlots && Object.keys(lastWeaponHits || {}).length > 0) {
            const plusDetected = /\bplus\b/i.test(ocrForParsing);
            applyWeaponHitsToSlots(lastMultiattackSlots, lastWeaponHits, plusDetected);
            tessOutput.textContent += '\n\n(Auto-filled damage boxes based on Multiattack assignments)';
          }
        } catch (e) { console.warn('applyWeaponHitsToSlots error', e); }
      };

      if (hasMelee && hasRanged) {
        // show modal asking user which to use
        showMeleeRangedModal().then(choice => {
          if (!choice) {
            tessOutput.textContent += '\n\n(Auto-fill canceled by user)';
            return;
          }
          runAutoFillFor(choice); // choice is 'melee' or 'ranged'
          try { enforceAllowedAttacks(parsedAllowedAttacks); } catch (e) { console.warn(e); }
        }).catch(err => {
          console.warn('MR modal error', err);
          // fallback: do nothing
        });
      } else if (hasMelee) {
        runAutoFillFor('melee');
        try { enforceAllowedAttacks(parsedAllowedAttacks); } catch (e) { console.warn(e); }
      } else if (hasRanged) {
        runAutoFillFor('ranged');
        try { enforceAllowedAttacks(parsedAllowedAttacks); } catch (e) { console.warn(e); }
      } else {
        // no explicit subtype markers, run without filter
        runAutoFillFor(null);
        try { enforceAllowedAttacks(parsedAllowedAttacks); } catch (e) { console.warn(e); }
      }
    } catch (e) {
      tessOutput.textContent = `Error: ${e && e.message ? e.message : e}`;
      console.error(e);
    } finally {
      try { await worker.terminate(); } catch (e) { /* ignore */ }
    }
  }

  tessRunBtn && tessRunBtn.addEventListener('click', () => runTesseractOnUrl(tessUrlInput && tessUrlInput.value ? tessUrlInput.value.trim() : ''));
  tessSampleBtn && tessSampleBtn.addEventListener('click', () => {
    const sample = 'https://tesseract.projectnaptha.com/img/eng_bw.png';
    if (tessUrlInput) tessUrlInput.value = sample;
    runTesseractOnUrl(sample);
  });

  // handle file upload -> read as data URL and OCR
  if (tessFileRunBtn && tessFileInput) {
    tessFileRunBtn.addEventListener('click', () => {
      const f = tessFileInput.files && tessFileInput.files[0];
      if (!f) { tessOutput.textContent = 'Please choose a file first.'; return; }
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target.result;
        runTesseractOnUrl(dataUrl);
      };
      reader.readAsDataURL(f);
    });
  }

  // Apply buttons: allow user to manually trigger apply of melee or ranged auto-fill
  if (mrApplyMeleeBtn) mrApplyMeleeBtn.addEventListener('click', () => {
    // apply melee auto-fill and enforce allowed attacks
    // Only use the portion starting at 'Multiattack' if present
    const full = tessOutput.textContent || '';
    const lower = full.toLowerCase();
    const idx = lower.indexOf('multiattack');
    const slice = idx !== -1 ? full.substring(idx) : full;
    applyWeaponAttackToBigBad(slice, 'melee');
    applyHitParenDiceToBigBad(slice, 'melee');
    try {
      const extraApplied = applyExtraDamageFromText(slice);
      if (extraApplied) {
        tessOutput.textContent += '\n\n(Manual apply: Extra Damage populated)';
        if (/\bplus\b/i.test(slice)) { extraDamagePendingGeneric = true; tessOutput.textContent += '\n\n(Manual apply: Extra Damage pending; will roll when Attack All is pressed)'; }
      }
    } catch (e) { console.warn('applyExtraDamageFromText error', e); }

    // Also parse named weapon hits and Multiattack so per-slot extras can be set
    try {
      lastWeaponHits = parseWeaponHits(slice);
      const maParsed = parseMultiattackFromText(slice);
      if (maParsed) {
        parsedAllowedAttacks = Math.min(3, Math.max(1, parseInt(maParsed.total,10) || 1));
        lastMultiattackSlots = maParsed.slots.slice(0, parsedAllowedAttacks);
      }
      const plusDetected = /\bplus\b/i.test(slice);
      if (lastMultiattackSlots && Object.keys(lastWeaponHits || {}).length > 0) {
        // reset per-slot pending array
        pendingExtrasPerSlot = [false, false, false];
        applyWeaponHitsToSlots(lastMultiattackSlots, lastWeaponHits, plusDetected);
        tessOutput.textContent += '\n\n(Manual apply: Auto-filled damage boxes based on Multiattack assignments)';
      }
    } catch (e) { console.warn('manual apply weaponHits/multiattack error', e); }
    enforceAllowedAttacks(parsedAllowedAttacks);
  });
  if (mrApplyRangedBtn) mrApplyRangedBtn.addEventListener('click', () => {
    const full = tessOutput.textContent || '';
    const lower = full.toLowerCase();
    const idx = lower.indexOf('multiattack');
    const slice = idx !== -1 ? full.substring(idx) : full;
    applyWeaponAttackToBigBad(slice, 'ranged');
    applyHitParenDiceToBigBad(slice, 'ranged');
    try {
      const extraApplied = applyExtraDamageFromText(slice);
      if (extraApplied) {
        tessOutput.textContent += '\n\n(Manual apply: Extra Damage populated)';
        if (/\bplus\b/i.test(slice)) { extraDamagePendingGeneric = true; tessOutput.textContent += '\n\n(Manual apply: Extra Damage pending; will roll when Attack All is pressed)'; }
      }
    } catch (e) { console.warn('applyExtraDamageFromText error', e); }

    // Also parse and apply multiattack/weapon hits for ranged manual apply
    try {
      lastWeaponHits = parseWeaponHits(slice);
      const maParsed = parseMultiattackFromText(slice);
      if (maParsed) {
        parsedAllowedAttacks = Math.min(3, Math.max(1, parseInt(maParsed.total,10) || 1));
        lastMultiattackSlots = maParsed.slots.slice(0, parsedAllowedAttacks);
      }
      const plusDetected = /\bplus\b/i.test(slice);
      if (lastMultiattackSlots && Object.keys(lastWeaponHits || {}).length > 0) {
        pendingExtrasPerSlot = [false, false, false];
        applyWeaponHitsToSlots(lastMultiattackSlots, lastWeaponHits, plusDetected);
        tessOutput.textContent += '\n\n(Manual apply: Auto-filled damage boxes based on Multiattack assignments)';
      }
    } catch (e) { console.warn('manual apply weaponHits/multiattack error', e); }
    enforceAllowedAttacks(parsedAllowedAttacks);
  });

  // Enforce allowed attacks by disabling or preventing damage rolls for attacks beyond the parsedAllowedAttacks
  function enforceAllowedAttacks(allowed) {
    // clamp 1..3
    const a = Math.min(3, Math.max(1, parseInt(allowed,10) || 3));
    // for Big Bad: there are three attack buttons inside .bb-dice elements
    const gens = document.querySelectorAll('#big-bad .bb-dice');
    gens.forEach((gen, index) => {
      const btn = gen.querySelector('.bb-roll-btn');
      const result = gen.querySelector('.bb-result');
      if (!btn) return;
      if (index + 1 > a) {
        // disable the button visually and prevent its click handler from triggering damage
        btn.disabled = true;
        // also mark result as disabled
        if (result) result.classList.add('disabled');
      } else {
        btn.disabled = false;
        if (result) result.classList.remove('disabled');
      }
    });
  }

  // Helper: find 'Actions' section, then look for 'Weapon attack' and extract +N modifier
  // Accepts optional attackType ('melee'|'ranged'|null) as second argument to prefer subtype lines
  function applyWeaponAttackToBigBad(text) {
    const attackType = arguments.length > 1 ? arguments[1] : null;
    if (!text) return false;
    const lower = text.toLowerCase();
    const actionsIdx = lower.indexOf('actions');
    let search = text;
    if (actionsIdx !== -1) {
      // search within a window after 'Actions'
      const end = Math.min(text.length, actionsIdx + 2000);
      search = text.substring(actionsIdx, end);
    }

    // Build a basic regex to capture a numeric modifier after 'Weapon Attack'
    const baseRegex = /weapon\s*attack\s*[:\-]?\s*\+?\s*(\d{1,2})/i;

    let m = null;
    if (attackType) {
      // Try to find lines that mention the subtype near the weapon attack
      const typeRegex = new RegExp(`(?:${attackType})[\s\S]{0,40}?(?:weapon\\s*attack)[\\s\\S]{0,20}?[:\\-]?\\s*\\+?\\s*(\\d{1,2})`, 'i');
      const mm = typeRegex.exec(search);
      if (mm) m = mm;
    }

    if (!m) m = baseRegex.exec(search);
    if (!m) return false;

    let v = parseInt(m[1], 10);
    if (isNaN(v)) return false;
    if (v < 1) v = 1; if (v > 14) v = 14; // clamp

    // apply to bb-to-hit-1..3
    const bb1 = document.getElementById('bb-to-hit-1');
    const bb2 = document.getElementById('bb-to-hit-2');
    const bb3 = document.getElementById('bb-to-hit-3');
    if (bb1) { bb1.value = String(v); bb1.dispatchEvent(new Event('input',{bubbles:true})); bb1.dispatchEvent(new Event('change',{bubbles:true})); }
    if (bb2) { bb2.value = String(v); bb2.dispatchEvent(new Event('input',{bubbles:true})); bb2.dispatchEvent(new Event('change',{bubbles:true})); }
    if (bb3) { bb3.value = String(v); bb3.dispatchEvent(new Event('input',{bubbles:true})); bb3.dispatchEvent(new Event('change',{bubbles:true})); }
    return true;
  }

  // Apply weapon hit info to damage boxes according to slots array (e.g., ['bite','bite','claws'])
  function applyWeaponHitsToSlots(slots, weaponHits, plusDetected) {
    if (!slots || !Array.isArray(slots)) return false;
    // weaponHits keyed by lowercase name
    function pickSelectValueForSides(sides) {
      const options = [12,10,8,6,4];
      if (options.includes(sides)) return String(sides);
      return String(options.reduce((a,b)=> Math.abs(b-sides) < Math.abs(a-sides) ? b : a));
    }
    for (let i=0;i<Math.min(3, slots.length); i++) {
      const weapon = slots[i];
      if (!weapon) continue;
      // normalize weapon name: lowercase, trim, remove trailing punctuation
      let key = weapon.toLowerCase().trim().replace(/[\.\,;:]$/,'');
      let info = weaponHits[key];
      // try some tolerant variants: singular/plural
      if (!info) {
        if (key.endsWith('s')) {
          const alt = key.slice(0, -1);
          info = weaponHits[alt];
        } else {
          const alt = key + 's';
          info = weaponHits[alt];
        }
      }
      if (!info) continue;
      const selId = (i===0)? 'bb-damage-select' : `bb-damage-select-${i+1}`;
      const cntId = (i===0)? 'bb-damage-count' : `bb-damage-count-${i+1}`;
      const bonusId = `bb-damage-bonus-${i+1}`;
      const sel = document.getElementById(selId);
      const cnt = document.getElementById(cntId);
      const bonusEl = document.getElementById(bonusId);
      if (sel) { sel.value = pickSelectValueForSides(info.sides); sel.dispatchEvent(new Event('change',{bubbles:true})); }
      if (cnt) { cnt.value = String(info.count || 1); cnt.dispatchEvent(new Event('input',{bubbles:true})); }
      if (bonusEl) { bonusEl.value = String(info.bonus || 0); bonusEl.dispatchEvent(new Event('input',{bubbles:true})); bonusEl.dispatchEvent(new Event('change',{bubbles:true})); }

      // write a human-friendly damage description into the details area for this attack slot
      const detailsId = (i===0)? 'bb-damage-details' : `bb-damage-details-${i+1}`;
      const detailsEl = document.getElementById(detailsId);
      if (detailsEl) {
        let text = `${info.count}d${info.sides}${info.bonus? ` + ${info.bonus}` : ''}`;
        if (info.extra && info.extra.type) text += ` plus ${info.extra.count}d${info.extra.sides}${info.extra.bonus?` + ${info.extra.bonus}`:''} ${info.extra.type}`;
        if (info.saveNote) text += ` — ${info.saveNote}`;
        detailsEl.textContent = text;
      }

      // If this weapon includes an 'extra' damage block, populate the global extra damage box (first extra wins)
      if (info.extra && document.getElementById('bb-damage-count-4')) {
        const sel4 = document.getElementById('bb-damage-select-4');
        const cnt4 = document.getElementById('bb-damage-count-4');
        const bonus4 = document.getElementById('bb-damage-bonus-4');
        if (sel4) { const pick = pickSelectValueForSides(info.extra.sides); sel4.value = pick; sel4.dispatchEvent(new Event('change',{bubbles:true})); }
        if (cnt4) { cnt4.value = String(info.extra.count || 1); cnt4.dispatchEvent(new Event('input',{bubbles:true})); }
        if (bonus4) { bonus4.value = String(info.extra.bonus || 0); bonus4.dispatchEvent(new Event('input',{bubbles:true})); bonus4.dispatchEvent(new Event('change',{bubbles:true})); }
        // mark per-slot pending so that when this slot hits we will roll its extra box
        try { pendingExtrasPerSlot[i] = !!(info.extra && plusDetected); } catch (e) { /* ignore */ }
      }
    }
    return true;
  }

  // Helper: find parenthesized dice immediately after 'Hit:' tokens and apply to Big Bad damage boxes
  // Matches examples like: "Hit: (1d4 + 2)" or "Hit: (2d6+3)"
  function applyHitParenDiceToBigBad(text) {
    const attackType = arguments.length > 1 ? arguments[1] : null;
    if (!text) return false;

    // Narrow to Actions when possible
    const lower = text.toLowerCase();
    const actionsIdx = lower.indexOf('actions');
    let search = text;
    if (actionsIdx !== -1) {
      const end = Math.min(text.length, actionsIdx + 3000);
      search = text.substring(actionsIdx, end);
    }

    // find 'Hit' contexts (grab up to ~200 chars after Hit)
    const hitRegex = /hit\s*[:\-]?\s*([^\n]{0,200})/ig;
    const diceFinder = /(\d*)\s*[dD]\s*(\d+)(?:\s*([+-])\s*(\d+))?/; // find dice expression
    const matches = [];
    let hm;
    while ((hm = hitRegex.exec(search)) !== null) {
      const hitContext = hm[1].trim();

      // If attackType specified, ensure this 'Hit' occurrence is associated with that subtype
      if (attackType) {
        const lookBackStart = Math.max(0, hm.index - 200);
        const context = search.substring(lookBackStart, Math.min(search.length, hm.index + hm[0].length + 200));
        const hasTypeNearby = new RegExp(`\\(${attackType}\\)|\\b${attackType}\\b`, 'i').test(context);
        if (!hasTypeNearby) continue;
      }

      // prefer parenthesized dice inside hitContext
      let diceText = null;
      const pm = /\(([^)]+)\)/.exec(hitContext);
      if (pm) diceText = pm[1]; else diceText = hitContext;

      const dm = diceFinder.exec(diceText);
      if (dm) {
        const count = dm[1] ? parseInt(dm[1],10) : 1;
        const sides = parseInt(dm[2],10);
        let bonus = 0;
        if (dm[3] && dm[4]) bonus = (dm[3] === '-') ? -parseInt(dm[4],10) : parseInt(dm[4],10);
        if (!isNaN(count) && !isNaN(sides)) matches.push({count, sides, bonus});
      }
    }

    // fallback: scan for parenthesized dice anywhere in Actions
    if (matches.length === 0) {
      const parenGlobal = /\(([^)]+)\)/g;
      let pm;
      while ((pm = parenGlobal.exec(search)) !== null) {
        const inside = pm[1];
        const dm = diceFinder.exec(inside);
        if (dm) {
          const count = dm[1] ? parseInt(dm[1],10) : 1;
          const sides = parseInt(dm[2],10);
          let bonus = 0;
          if (dm[3] && dm[4]) bonus = (dm[3] === '-') ? -parseInt(dm[4],10) : parseInt(dm[4],10);
          if (!isNaN(count) && !isNaN(sides)) matches.push({count, sides, bonus});
        }
        if (matches.length >= 3) break;
      }
    }

    // If Multiattack indicates multiple attacks but only one Hit dice was found,
    // duplicate the first match so it applies to attack 2 (and 3) as well.
    if (matches.length === 0) return false;
    if (matches.length === 1 && typeof parsedAllowedAttacks !== 'undefined' && parsedAllowedAttacks > 1) {
      // duplicate into slots up to parsedAllowedAttacks (max 3)
      const toFill = Math.min(3, parsedAllowedAttacks);
      while (matches.length < toFill) matches.push(Object.assign({}, matches[0]));
    }

    // helper: pick a select value among available options (4/6/8/10/12)
    function pickSelectValueForSides(sides) {
      const options = [12,10,8,6,4];
      if (options.includes(sides)) return String(sides);
      // pick nearest
      let nearest = options.reduce((a,b)=> Math.abs(b-sides) < Math.abs(a-sides) ? b : a);
      return String(nearest);
    }

    // Apply up to 3 matches to boxes 1..3 (so match[1] -> box2 etc)
    for (let i = 0; i < Math.min(3, matches.length); i++) {
      const ex = matches[i];
      const selId = (i===0)? 'bb-damage-select' : `bb-damage-select-${i+1}`;
      const cntId = (i===0)? 'bb-damage-count' : `bb-damage-count-${i+1}`;
      const bonusId = `bb-damage-bonus-${i+1}`;
      const sel = document.getElementById(selId);
      const cnt = document.getElementById(cntId);
      const bonusEl = document.getElementById(bonusId);
      const selVal = pickSelectValueForSides(ex.sides);
      if (sel) sel.value = selVal;
      if (cnt) cnt.value = String(ex.count);
      if (bonusEl) bonusEl.value = String(ex.bonus || 0);
      if (sel) sel.dispatchEvent(new Event('change',{bubbles:true}));
      if (cnt) cnt.dispatchEvent(new Event('input',{bubbles:true}));
      if (bonusEl) { bonusEl.dispatchEvent(new Event('input',{bubbles:true})); bonusEl.dispatchEvent(new Event('change',{bubbles:true})); }
    }
    return true;
  }

  // Show a simple modal asking the user to choose Melee or Ranged. Returns a Promise<string|null>
  function showMeleeRangedModal() {
    return new Promise((resolve) => {
      const modal = document.getElementById('mr-choice-modal');
      if (!modal) { resolve(null); return; }
      modal.style.display = 'block';
      const meleeBtn = document.getElementById('mr-choose-melee');
      const rangedBtn = document.getElementById('mr-choose-ranged');
      const cancelBtn = document.getElementById('mr-choose-cancel');

      function clean() {
        modal.style.display = 'none';
        meleeBtn.removeEventListener('click', onMelee);
        rangedBtn.removeEventListener('click', onRanged);
        cancelBtn.removeEventListener('click', onCancel);
      }
      function onMelee() { clean(); resolve('melee'); }
      function onRanged() { clean(); resolve('ranged'); }
      function onCancel() { clean(); resolve(null); }

      meleeBtn.addEventListener('click', onMelee);
      rangedBtn.addEventListener('click', onRanged);
      cancelBtn.addEventListener('click', onCancel);
    });
  }
});
