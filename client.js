window.__ModuleLoader__.load({
  id: '@local/multi-msg-action',
  factory(require) {
    const React = require('react')
    const ReactDOM = require('react-dom')
    const { memo, useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } = React
    const h = React.createElement

    const NS = 'multiMsgAction'
    const PKG = '@local/multi-msg-action'
    const CSS_ID = PKG + '/MultiMsgAction.module.css'

    const css = `
.mma-userRow{display:flex;flex-direction:column;align-items:flex-end;gap:6px}
.mma-actions{display:flex;align-items:center;gap:8px;height:calc(28px + var(--dsh-content-font-delta, 0px))}
.mma-timeStart{padding-right:12px;font-size:var(--dsh-content-font-size-secondary, 13px);line-height:calc(24px + var(--dsh-content-font-delta, 0px));color:var(--dsw-alias-label-tertiary);white-space:nowrap}
.mma-action{display:inline-flex;align-items:center;justify-content:center;width:calc(28px + var(--dsh-content-font-delta, 0px));height:calc(28px + var(--dsh-content-font-delta, 0px));padding:6px;border:none;border-radius:var(--dsw-radius-sm);background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer}
.mma-action svg{width:calc(15px + var(--dsh-content-font-delta, 0px));height:calc(15px + var(--dsh-content-font-delta, 0px))}
@media (hover:hover){.mma-action:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-secondary)}}
.mma-action:focus-visible{outline:2px solid var(--dsw-alias-border-accent, var(--dsw-alias-label-secondary));outline-offset:1px}
.mma-action:disabled{cursor:default;opacity:.4}
.mma-action.mma-on{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-accent, var(--dsw-alias-label-primary))}
.mma-sep{width:1px;height:calc(18px + var(--dsh-content-font-delta, 0px));margin:0 2px;background:var(--dsw-alias-border-default, var(--dsw-alias-label-tertiary));opacity:.5}
.mma-tipWrap{position:relative;display:inline-flex}
.mma-tipBubble{position:absolute;top:calc(100% + 6px);left:50%;transform:translateX(-50%);padding:4px 8px;border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-bg-elevated, transparent);color:var(--dsw-alias-label-primary, inherit);font-size:12px;line-height:16px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity 80ms ease;z-index:20}
@media (hover:hover){.mma-tipWrap:hover>.mma-tipBubble{opacity:1}}
.mma-tipWrap:focus-within>.mma-tipBubble{opacity:1}
.mma-bar{position:fixed;top:52px;left:50%;transform:translateX(-50%);z-index:9000;display:flex;align-items:center;gap:8px;max-width:calc(100vw - 32px);padding:6px 10px;border:1px solid var(--dsw-alias-border-default, var(--dsw-alias-label-tertiary));border-radius:var(--dsw-radius-md, 10px);background:var(--dsw-alias-bg-elevated, var(--dsw-alias-bg-primary, #fff));box-shadow:0 8px 24px rgba(0,0,0,.18);color:var(--dsw-alias-label-primary, inherit)}
.mma-bar[hidden]{display:none}
.mma-count{font-size:12px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
.mma-btn{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border:1px solid var(--dsw-alias-border-default, transparent);border-radius:var(--dsw-radius-sm);background:transparent;color:var(--dsw-alias-label-primary, inherit);font-size:13px;line-height:18px;cursor:pointer;white-space:nowrap}
@media (hover:hover){.mma-btn:hover{background:var(--dsw-alias-interactive-bg-hover)}}
.mma-btn:disabled{opacity:.45;cursor:default}
.mma-btn.mma-primary{background:var(--dsw-alias-accent, #247bbf);border-color:transparent;color:#fff}
.mma-btn svg{width:15px;height:15px}
.mma-select{padding:5px 8px;border:1px solid var(--dsw-alias-border-default);border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-bg-primary, transparent);color:var(--dsw-alias-label-primary, inherit);font-size:13px;max-width:160px}
`

    const zh = {
      'copy': '复制', 'copied': '已复制',
      'clock.md': '{m}月{d}日', 'clock.ymd': '{y}年{m}月{d}日',
      'action.reask': '重新提问', 'action.reedit': '重新编辑',
      'select': '选择', 'select.on': '取消选择',
      'bar.count': '已选 {n} 条',
      'bar.quote': '当前会话引用', 'bar.share': '分享到其他会话',
      'bar.export': '导出为 Markdown', 'bar.clear': '取消选择',
      'bar.target': '目标会话', 'bar.placeholder': '选择会话…',
      'bar.done': '已分享', 'bar.fail': '操作失败', 'bar.none': '请先选择消息',
    }
    const en = {
      'copy': 'Copy', 'copied': 'Copied',
      'clock.md': '{m}/{d}', 'clock.ymd': '{y}-{m}-{d}',
      'action.reask': 'Re-ask', 'action.reedit': 'Re-edit',
      'select': 'Select', 'select.on': 'Deselect',
      'bar.count': '{n} selected',
      'bar.quote': 'Quote here', 'bar.share': 'Share to session',
      'bar.export': 'Export Markdown', 'bar.clear': 'Clear',
      'bar.target': 'Target', 'bar.placeholder': 'Choose session…',
      'bar.done': 'Shared', 'bar.fail': 'Failed', 'bar.none': 'Select messages first',
    }
    const ja = {
      'copy': 'コピー', 'copied': 'コピー済み',
      'clock.md': '{m}/{d}', 'clock.ymd': '{y}/{m}/{d}',
      'action.reask': '再質問', 'action.reedit': '再編集',
      'select': '選択', 'select.on': '選択解除',
      'bar.count': '{n} 件選択', 'bar.quote': 'この会話で引用', 'bar.share': '別の会話へ共有',
      'bar.export': 'Markdown を出力', 'bar.clear': '選択解除',
      'bar.target': '対象', 'bar.placeholder': '会話を選択…',
      'bar.done': '共有しました', 'bar.fail': '失敗', 'bar.none': '先にメッセージを選択',
    }
    const es = {
      'copy': 'Copiar', 'copied': 'Copiado',
      'clock.md': '{m}/{d}', 'clock.ymd': '{d}/{m}/{y}',
      'action.reask': 'Volver a preguntar', 'action.reedit': 'Editar de nuevo',
      'select': 'Seleccionar', 'select.on': 'Deseleccionar',
      'bar.count': '{n} seleccionados', 'bar.quote': 'Citar aquí', 'bar.share': 'Compartir con sesión',
      'bar.export': 'Exportar Markdown', 'bar.clear': 'Limpiar',
      'bar.target': 'Destino', 'bar.placeholder': 'Elegir sesión…',
      'bar.done': 'Compartido', 'bar.fail': 'Error', 'bar.none': 'Selecciona mensajes primero',
    }
    const fr = {
      'copy': 'Copier', 'copied': 'Copié',
      'clock.md': '{m}/{d}', 'clock.ymd': '{d}/{m}/{y}',
      'action.reask': 'Reposer la question', 'action.reedit': 'Rééditer',
      'select': 'Sélectionner', 'select.on': 'Désélectionner',
      'bar.count': '{n} sélectionnés', 'bar.quote': 'Citer ici', 'bar.share': 'Partager vers une session',
      'bar.export': 'Exporter Markdown', 'bar.clear': 'Effacer',
      'bar.target': 'Cible', 'bar.placeholder': 'Choisir une session…',
      'bar.done': 'Partagé', 'bar.fail': 'Échec', 'bar.none': 'Sélectionnez d’abord des messages',
    }
    const de = {
      'copy': 'Kopieren', 'copied': 'Kopiert',
      'clock.md': '{d}.{m}.', 'clock.ymd': '{d}.{m}.{y}',
      'action.reask': 'Erneut fragen', 'action.reedit': 'Bearbeiten',
      'select': 'Auswählen', 'select.on': 'Abwählen',
      'bar.count': '{n} ausgewählt', 'bar.quote': 'Hier zitieren', 'bar.share': 'An Sitzung teilen',
      'bar.export': 'Markdown exportieren', 'bar.clear': 'Leeren',
      'bar.target': 'Ziel', 'bar.placeholder': 'Sitzung wählen…',
      'bar.done': 'Geteilt', 'bar.fail': 'Fehler', 'bar.none': 'Zuerst Nachrichten auswählen',
    }
    const ru = {
      'copy': 'Копировать', 'copied': 'Скопировано',
      'clock.md': '{d}.{m}', 'clock.ymd': '{d}.{m}.{y}',
      'action.reask': 'Переспросить', 'action.reedit': 'Изменить',
      'select': 'Выбрать', 'select.on': 'Снять выбор',
      'bar.count': 'Выбрано: {n}', 'bar.quote': 'Цитировать здесь', 'bar.share': 'Поделиться с сессией',
      'bar.export': 'Экспорт Markdown', 'bar.clear': 'Очистить',
      'bar.target': 'Цель', 'bar.placeholder': 'Выберите сессию…',
      'bar.done': 'Отправлено', 'bar.fail': 'Ошибка', 'bar.none': 'Сначала выберите сообщения',
    }
    const pt = {
      'copy': 'Copiar', 'copied': 'Copiado',
      'clock.md': '{m}/{d}', 'clock.ymd': '{d}/{m}/{y}',
      'action.reask': 'Perguntar novamente', 'action.reedit': 'Editar novamente',
      'select': 'Selecionar', 'select.on': 'Desselecionar',
      'bar.count': '{n} selecionados', 'bar.quote': 'Citar aqui', 'bar.share': 'Compartilhar com sessão',
      'bar.export': 'Exportar Markdown', 'bar.clear': 'Limpar',
      'bar.target': 'Destino', 'bar.placeholder': 'Escolher sessão…',
      'bar.done': 'Compartilhado', 'bar.fail': 'Falha', 'bar.none': 'Selecione mensagens primeiro',
    }
    const dictionaries = { zh, en, ja, es, fr, de, ru, pt }
    const tr = (t, key, params) => (typeof t === 'function' ? t(key, params) : (zh[key] || key))

    function mountCss() {
      if (typeof document === 'undefined') return () => {}
      if (document.querySelector('style[data-plugin-css=' + JSON.stringify(CSS_ID) + ']') !== null) return () => {}
      const tag = document.createElement('style')
      tag.dataset.plugin = PKG
      tag.dataset.pluginCss = CSS_ID
      tag.textContent = css
      document.head.appendChild(tag)
      return () => { if (tag.parentNode) tag.parentNode.removeChild(tag) }
    }

    function pad2(n) { return String(n).padStart(2, '0') }
    function formatClock(time, t) {
      if (time === undefined || time === null) return ''
      const d = new Date(time)
      const n = new Date()
      const clock = pad2(d.getHours()) + ':' + pad2(d.getMinutes())
      if (d.getFullYear() === n.getFullYear() && d.getMonth() === n.getMonth() && d.getDate() === n.getDate()) return clock
      const params = { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() }
      const md = d.getFullYear() === n.getFullYear() ? tr(t, 'clock.md', params) : tr(t, 'clock.ymd', params)
      return md + ' ' + clock
    }

    function useClipboardCopy(text) {
      const [copied, setCopied] = useState(false)
      const timer = useRef(null)
      useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current) }, [])
      const onCopy = useCallback(() => {
        if (!navigator.clipboard || !navigator.clipboard.writeText) return
        navigator.clipboard.writeText(text).then(() => {
          setCopied(true)
          if (timer.current) window.clearTimeout(timer.current)
          timer.current = window.setTimeout(() => setCopied(false), 1500)
        }).catch(() => {})
      }, [text])
      return { copied, onCopy }
    }

    function Tooltip(props) {
      const id = useId()
      return h('span', { className: 'mma-tipWrap' },
        props.children,
        h('span', { className: 'mma-tipBubble', role: 'tooltip', id }, props.label)
      )
    }

    function iconCopy() {
      return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        h('rect', { x: 9, y: 9, width: 11, height: 11, rx: 2 }),
        h('path', { d: 'M5 15V5a2 2 0 0 1 2-2h10' })
      )
    }
    function iconCheck() {
      return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        h('path', { d: 'M20 6 9 17l-5-5' })
      )
    }
    function iconReask() {
      return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        h('path', { d: 'M20.5 11a8.5 8.5 0 1 0-2.4 6' }),
        h('path', { d: 'M20.5 4v7h-7' })
      )
    }
    function iconReedit() {
      return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        h('path', { d: 'M12 20h9' }),
        h('path', { d: 'M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z' })
      )
    }
    function iconSelect(on) {
      return h('svg', { viewBox: '0 0 24 24', fill: on ? 'currentColor' : 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        h('rect', { x: 4, y: 4, width: 16, height: 16, rx: 3 }),
        on ? h('path', { d: 'M8 12l3 3 5-6', stroke: 'var(--dsw-alias-bg-primary, #fff)', strokeWidth: 2.2 }) : null
      )
    }
    function iconQuote() {
      return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        h('path', { d: 'M7 7h10M7 12h10M7 17h6' })
      )
    }
    function iconShare() {
      return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        h('circle', { cx: 18, cy: 5, r: 2.5 }), h('circle', { cx: 6, cy: 12, r: 2.5 }), h('circle', { cx: 18, cy: 19, r: 2.5 }),
        h('path', { d: 'M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4' })
      )
    }
    function iconExport() {
      return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        h('path', { d: 'M12 3v12m0 0l-4-4m4 4l4-4' }), h('path', { d: 'M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2' })
      )
    }
    function iconClose() {
      return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', 'aria-hidden': 'true' },
        h('path', { d: 'M6 6l12 12M18 6L6 18' })
      )
    }

    function contentParts(content) {
      const texts = []
      const attachments = []
      const rest = []
      for (const block of (content || [])) {
        const b = block || {}
        if (b.type === 'text' && typeof b.text === 'string') texts.push(b.text)
        else if (b.type === 'image' && b.attachment !== undefined) attachments.push({ type: 'image', image: { attachment: b.attachment } })
        else if (b.type === 'file' && b.attachment !== undefined) attachments.push({ type: 'file', file: b.attachment })
        else rest.push(block)
      }
      return { text: texts.join(''), attachments, rest }
    }
    function assistantText(data) {
      const blocks = (data && data.blocks) || []
      return blocks.filter(b => b && b.kind === 'text' && typeof b.text === 'string').map(b => b.text).join('')
    }
    function turnOf(node) {
      const loc = node && node.location
      if (loc && loc.kind === 'turn') return loc.turn.turn
      if (loc && loc.kind === 'step') return loc.turn.turn
      return undefined
    }

    /* ---------- selection store ---------- */
    let selection = new Map()
    const selectionListeners = new Set()
    function emitSelection() { for (const l of selectionListeners) l() }
    function subscribeSelection(listener) { selectionListeners.add(listener); return () => selectionListeners.delete(listener) }
    function getSelection() { return selection }
    function toggleQuestion(id, text, aid, atext) {
      const next = new Map(selection)
      const cur = next.get(id)
      if (cur) {
        next.delete(id)
        if (cur.linkedAid && next.get(cur.linkedAid) && next.get(cur.linkedAid).auto) next.delete(cur.linkedAid)
      } else {
        next.set(id, { id, kind: 'question', text, linkedAid: aid || undefined })
        if (aid) next.set(aid, { id: aid, kind: 'answer', text: atext || '', linkedQid: id, auto: true })
      }
      selection = next
      emitSelection()
    }
    function toggleAnswer(id, text, linkedQid) {
      const next = new Map(selection)
      if (next.has(id)) next.delete(id)
      else next.set(id, { id, kind: 'answer', text, linkedQid: linkedQid || undefined, auto: false })
      selection = next
      emitSelection()
    }
    function clearSelection() { selection = new Map(); emitSelection() }
    function useSelections() {
      return useSyncExternalStore(subscribeSelection, getSelection, getSelection)
    }
    function selectedEntries() { return Array.from(selection.values()) }
    function joinedText() {
      return selectedEntries().map(e => e.text).filter(Boolean).join('\n\n---\n\n')
    }
    function toMarkdown(t) {
      const lines = ['# 选中的消息', '']
      for (const e of selectedEntries()) {
        lines.push(e.kind === 'question' ? '## 提问' : '### 回答', '', e.text || '(空)', '')
      }
      return lines.join('\n')
    }

    /* ---------- user row (fork of requery-actions, plus selection icon) ---------- */
    function UserActionRow({ text, time, t, onReask, onReedit, actionsDisabled, selected, onSelect }) {
      const { copied, onCopy } = useClipboardCopy(text)
      const copyLabel = copied ? tr(t, 'copied') : tr(t, 'copy')
      const reaskLabel = tr(t, 'action.reask')
      const reeditLabel = tr(t, 'action.reedit')
      const selectLabel = selected ? tr(t, 'select.on') : tr(t, 'select')
      const copyDisabled = !navigator.clipboard || !navigator.clipboard.writeText
      return h('div', { className: 'mma-actions', 'data-clock': 'start' },
        h('span', { className: 'mma-timeStart' }, formatClock(time, t)),
        h(Tooltip, { label: copyLabel },
          h('button', { type: 'button', className: 'mma-action', 'aria-label': copyLabel, onClick: onCopy, disabled: copyDisabled },
            copied ? iconCheck() : iconCopy())
        ),
        h(Tooltip, { label: reaskLabel },
          h('button', { type: 'button', className: 'mma-action', 'aria-label': reaskLabel, onClick: onReask, disabled: actionsDisabled }, iconReask())
        ),
        h(Tooltip, { label: reeditLabel },
          h('button', { type: 'button', className: 'mma-action', 'aria-label': reeditLabel, onClick: onReedit, disabled: actionsDisabled }, iconReedit())
        ),
        h('span', { className: 'mma-sep', 'aria-hidden': 'true' }),
        h(Tooltip, { label: selectLabel },
          h('button', {
            type: 'button', className: 'mma-action' + (selected ? ' mma-on' : ''),
            'aria-label': selectLabel, 'aria-pressed': selected, onClick: onSelect,
          }, iconSelect(selected))
        )
      )
    }

    const UserMultiActionNodeView = memo(function UserMultiActionNodeView(props) {
      const { node, renderFactorySlot, renderSlotChain, t, inputActions, useInput, useChat } = props
      const data = node.data
      const phase = useInput(s => s.phase)
      const parts = useMemo(() => contentParts(data.content), [data.content])
      const prepared = useMemo(() => ({
        text: parts.text,
        attachments: parts.attachments,
        extraBlocks: parts.rest,
        ...(data.referenceLabels === undefined ? {} : { referenceLabels: data.referenceLabels }),
      }), [parts, data.referenceLabels])
      const facts = useMemo(() => ({
        ...(data.referenceLabels === undefined ? {} : { sessionLabels: data.referenceLabels }),
        ...(data.skillNames === undefined ? {} : { skillNames: data.skillNames }),
      }), [data.referenceLabels, data.skillNames])

      const actionsDisabled = !inputActions || phase !== 'plain' || parts.text.length === 0

      // Find the assistant answer in the same turn for linked selection.
      // useChat is a hook: it must be called unconditionally at component top
      // level. Calling it inside useMemo breaks React's hook ordering.
      const nodes = useChat(s => s.nodes)
      const link = useMemo(() => {
        const id = data.messageId
        if (id === undefined) return { aid: undefined, atext: '' }
        const turn = turnOf(node)
        if (turn === undefined) return { aid: undefined, atext: '' }
        let aid, atext = ''
        // Prefer the turn-tail closing node: it holds the durable messageId.
        for (const n of nodes.values()) {
          const kind = n && n.kind
          if (kind !== 'turn-tail' || !n.data || n.data.turn !== turn) continue
          const closing = n.data.closing
          if (closing && closing.finalNode && closing.finalNode.messageId !== undefined) {
            aid = closing.finalNode.messageId
            atext = assistantText(closing)
            break
          }
        }
        if (aid === undefined) {
          for (const n of nodes.values()) {
            const kind = n && n.kind
            if (kind !== 'assistant-step' || !n.data || n.data.turn !== turn) continue
            const finalNode = n.data.finalNode
            if (finalNode && finalNode.messageId !== undefined) {
              aid = finalNode.messageId
              atext = assistantText(n.data)
              break
            }
          }
        }
        return { aid, atext }
      }, [data.messageId, node, nodes])

      const selected = useSelections().has(data.messageId)
      const onSelect = useCallback(() => {
        if (data.messageId === undefined) return
        toggleQuestion(data.messageId, parts.text, link.aid, link.atext)
      }, [data.messageId, parts.text, link.aid, link.atext])

      const doReask = useCallback(() => {
        if (actionsDisabled) return
        inputActions.setDraft(parts.text)
        inputActions.submit()
      }, [actionsDisabled, inputActions, parts.text])
      const doReedit = useCallback(() => {
        if (actionsDisabled) return
        inputActions.setDraft(parts.text)
      }, [actionsDisabled, inputActions, parts.text])

      const batchStart = node.kind === 'steering' && data.batchStart === true
      return h('div', {
        className: 'mma-userRow',
        'data-pending-steering': data.pending || undefined,
        'data-submission-echo': data.echo || undefined,
        'data-chat-steering-batch': batchStart ? 'start' : undefined,
      },
        renderSlotChain('conversation.chat.user.before', { source: data.source, kind: node.kind }, { fallback: null }),
        renderFactorySlot('conversation.chat.user.content', { content: prepared, loadImage: props.loadImage, facts, interactive: true }),
        h(UserActionRow, { text: prepared.text, time: data.time, t, onReask: doReask, onReedit: doReedit, actionsDisabled, selected, onSelect })
      )
    })

    /* ---------- assistant answer selection icon ---------- */
    const AnswerSelectAction = memo(function AnswerSelectAction({ messageId, useChat, t }) {
      const selected = useSelections().has(messageId)
      // useChat is a hook: call it unconditionally at component top level,
      // never inside useMemo (that breaks React's hook ordering).
      const nodes = useChat(s => s.nodes)
      const info = useMemo(() => {
        if (!nodes) return { text: '', qid: undefined }
        let turn
        for (const n of nodes.values()) {
          if (!n || n.kind !== 'turn-tail' || !n.data) continue
          const closing = n.data.closing
          if (closing && closing.finalNode && closing.finalNode.messageId === messageId) {
            turn = n.data.turn
            break
          }
        }
        if (turn === undefined) {
          for (const n of nodes.values()) {
            if (!n || n.kind !== 'assistant-step' || !n.data || !n.data.finalNode || n.data.finalNode.messageId !== messageId) continue
            turn = n.data.turn
            break
          }
        }
        if (turn === undefined) return { text: '', qid: undefined }
        let qid
        for (const u of nodes.values()) {
          if (u && u.kind === 'user' && u.data && u.data.messageId !== undefined && turnOf(u) === turn) { qid = u.data.messageId; break }
        }
        const first = Array.from(nodes.values()).find(n => n && n.kind === 'turn-tail' && n.data && n.data.turn === turn && n.data.closing && n.data.closing.finalNode && n.data.closing.finalNode.messageId === messageId)
        const text = first ? assistantText(first.data.closing) : ''
        return { text, qid }
      }, [messageId, nodes])
      const onClick = useCallback(() => toggleAnswer(messageId, info.text, info.qid), [messageId, info.text, info.qid])
      const label = selected ? tr(t, 'select.on') : tr(t, 'select')
      return h(Tooltip, { label },
        h('button', {
          type: 'button', className: 'mma-action' + (selected ? ' mma-on' : ''),
          'aria-label': label, 'aria-pressed': selected, onClick,
        }, iconSelect(selected))
      )
    })

    /* ---------- top selection bar ---------- */
    const SelectionBar = memo(function SelectionBar({ sessionId, useSessions, sessionsApi, inputActions, fileActionsApi, t }) {
      const map = useSelections()
      const count = map.size
      const [target, setTarget] = useState('')
      const [busy, setBusy] = useState(false)
      const [hint, setHint] = useState('')
      const sessions = useSessions ? useSessions(s => s) : null
      const targets = useMemo(() => {
        if (!sessions || !sessions.ids) return []
        return sessions.ids.filter(id => id !== sessionId && !sessions.byId[id]?.blank).slice(0, 30)
      }, [sessions, sessionId])
      useEffect(() => { if (!target && targets.length) setTarget(targets[0]) }, [targets, target])

      const flash = useCallback((msg) => {
        setHint(msg)
        window.setTimeout(() => setHint(''), 1800)
      }, [])

      const doQuote = useCallback(() => {
        const text = joinedText()
        if (!text || !inputActions) { flash(tr(t, 'bar.none')); return }
        if (inputActions.insertQuote(text)) clearSelection()
        else flash(tr(t, 'bar.fail'))
      }, [inputActions, t, flash])

      const doShare = useCallback(async () => {
        const text = joinedText()
        if (!text || !target || !sessionsApi) { flash(tr(t, 'bar.none')); return }
        setBusy(true)
        try {
          await sessionsApi.using(target, { source: 'multiMsgAction' }, async (ref) => {
            await ref.ready
            await ref.binding.session.prompt([{ type: 'text', text }], 'queue')
          })
          clearSelection()
          flash(tr(t, 'bar.done'))
        } catch (e) {
          flash(tr(t, 'bar.fail'))
        } finally { setBusy(false) }
      }, [target, sessionsApi, t, flash])

      const doExport = useCallback(async () => {
        const md = toMarkdown(t)
        const name = 'selected-messages.md'
        try {
          if (fileActionsApi && typeof fileActionsApi.save === 'function') {
            await fileActionsApi.save({ url: '', name, mediaType: 'text/markdown', read: async () => new Blob([md], { type: 'text/markdown' }) }, 'download')
          } else {
            const url = URL.createObjectURL(new Blob([md], { type: 'text/markdown' }))
            const a = document.createElement('a')
            a.href = url; a.download = name; document.body.appendChild(a); a.click()
            a.remove(); window.setTimeout(() => URL.revokeObjectURL(url), 1000)
          }
        } catch (e) { flash(tr(t, 'bar.fail')) }
      }, [fileActionsApi, t, flash])

      const bar = h('div', { className: 'mma-bar', hidden: count === 0, role: 'toolbar', 'aria-label': 'multi-msg-action' },
        h('span', { className: 'mma-count' }, tr(t, 'bar.count', { n: count })),
        h('button', { type: 'button', className: 'mma-btn mma-primary', onClick: doQuote, title: tr(t, 'bar.quote') }, iconQuote(), tr(t, 'bar.quote')),
        h('select', { className: 'mma-select', value: target, onChange: (e) => setTarget(e.target.value), 'aria-label': tr(t, 'bar.target') },
          h('option', { value: '' }, tr(t, 'bar.placeholder')),
          targets.map(id => h('option', { key: id, value: id }, (sessions && sessions.byId[id]?.title) || String(id)))
        ),
        h('button', { type: 'button', className: 'mma-btn', onClick: doShare, disabled: busy || !target, title: tr(t, 'bar.share') }, iconShare(), tr(t, 'bar.share')),
        h('button', { type: 'button', className: 'mma-btn', onClick: doExport, title: tr(t, 'bar.export') }, iconExport(), tr(t, 'bar.export')),
        h('button', { type: 'button', className: 'mma-btn', onClick: clearSelection, title: tr(t, 'bar.clear') }, iconClose(), tr(t, 'bar.clear')),
        hint ? h('span', { className: 'mma-count' }, hint) : null
      )
      if (typeof document === 'undefined') return bar
      return ReactDOM.createPortal(bar, document.body)
    })

    return {
      inject: ['slots', 'locale', 'sessions', 'uiConversation'],
      apply(ctx) {
        ctx.effect(() => mountCss(), 'multi-msg-action: css')
        ctx.effect(() => ctx.locale.register(NS, dictionaries), 'multi-msg-action: dictionaries')
        const fileActionsApi = (ctx.get && ctx.get('fileActions')) || ctx.fileActions || null
        ctx.slots.inject('conversation.chat.node', () => ctx.slots.register({
          name: 'conversation.chat.node',
          key: 'user',
          locale: NS,
          children: { 'conversation.chat.user.before': { kind: 'chain', scope: 'session' } },
        }, UserMultiActionNodeView))
        ctx.slots.inject('conversation.chat.assistant-actions', () => ctx.slots.register({
          name: 'conversation.chat.assistant-actions',
          id: 'multi-msg-select',
          order: 8,
          locale: NS,
        }, ({ messageId, useChat, t }) => h(AnswerSelectAction, { messageId, useChat, t })))
        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock',
          id: 'multi-msg-selection-bar',
          order: 1,
          locale: NS,
        }, ({ sessionId, useSessions, inputActions, t }) => h(SelectionBar, {
          sessionId, useSessions, inputActions, t,
          sessionsApi: ctx.sessions,
          fileActionsApi,
        })))
      },
    }
  },
})
