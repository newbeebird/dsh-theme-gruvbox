/**
 * Gruvbox theme — browser half.
 *
 * Registers three dark Gruvbox variants (hard / medium / soft) as third-party
 * themes through `ctx.theme`, and contributes a Settings section that switches
 * between them. The choice is kept in localStorage because third-party theme
 * ids are an in-process extension and do not enter the built-in settings
 * schema.
 *
 * Design rules:
 *   - only alias tokens are overridden; the built-in dark palette supplies the
 *     rest;
 *   - decoration is static CSS (selection color, color-scheme); no animation,
 *     no backdrop-filter, no DOM observers;
 *   - `html[data-dsh-gruvbox]` marks the active Gruvbox theme so decoration can
 *     be scoped without touching built-in light/dark themes.
 */

window.__ModuleLoader__.load({
  id: 'dsh-theme-gruvbox',
  factory: (load) => {
    const React = load('react')
    const h = React.createElement

    const NS = 'gruvbox-theme'
    const STORAGE_KEY = 'dsh-theme-gruvbox:active'
    const SYNTAX_KEY = 'dsh-theme-gruvbox:syntax'
    const FG = '#ebdbb2'
    const FG2 = '#a89984'

    /* Gruvbox palette (2012, Vim community). */
    const THEMES = [
      {
        id: 'gruvbox-dark-hard',
        name: 'Gruvbox Dark Hard',
        variant: 'hard',
        bg: '#1d2021',
        panel: '#282828',
        nested: '#32302f',
        border: '#504945',
        border2: '#665c54',
        sidebar: '#282828',
        brand: '#fe8019',
      },
      {
        id: 'gruvbox-dark',
        name: 'Gruvbox Dark Medium',
        variant: 'medium',
        bg: '#282828',
        panel: '#32302f',
        nested: '#3c3836',
        border: '#504945',
        border2: '#665c54',
        sidebar: '#32302f',
        brand: '#fe8019',
      },
      {
        id: 'gruvbox-dark-soft',
        name: 'Gruvbox Dark Soft',
        variant: 'soft',
        bg: '#32302f',
        panel: '#32302f',
        nested: '#3c3836',
        border: '#504945',
        border2: '#665c54',
        sidebar: '#3c3836',
        brand: '#fe8019',
      },
      {
        id: 'gruvbox-material-dark-soft',
        name: 'Gruvbox Material Dark Soft',
        variant: 'material-soft',
        bg: '#32302f',
        panel: '#32302f',
        nested: '#3c3836',
        border: '#5a524c',
        border2: '#7c6f64',
        sidebar: '#3c3836',
        brand: '#e78a4e',
        fg: '#ddc7a1',
        fg2: '#bdae93',
        error: '#ea6962',
        success: '#a9b665',
        warn: '#d8a657',
        idle: '#928374',
      },
    ]

    const ZH = {
      title: 'Gruvbox 主题',
      desc: 'Vim 社区 2012 年的暖色复古配色，先提供三档暗色。切换后写入本地。',
      current: '当前',
      builtin: '跟随内置主题',
      note: '内置「外观」里切回浅色/深色会覆盖 Gruvbox；想回来再点上面的色卡。',
      'syntax.title': '语法高亮',
      'syntax.auto': '跟随主题',
      'syntax.default': 'DSH 默认',
      'syntax.classic': 'Gruvbox 经典',
      'syntax.material': 'Gruvbox Material',
      'syntax.note': '只影响代码块配色；“跟随主题”会按当前色档自动选经典或 Material。',
      'variant.hard': 'Hard',
      'variant.medium': 'Medium',
      'variant.soft': 'Soft',
      'variant.material-soft': 'Material Soft',

      unavailable: '主题服务尚未就绪，稍后再试。',
    }

    const EN = {
      title: 'Gruvbox themes',
      desc: 'The 2012 Vim-community warm retro palette, starting with three dark variants. The choice is stored locally.',
      current: 'Current',
      builtin: 'Use built-in theme',
      note: 'Switching Appearance back to light/dark overrides Gruvbox; pick a card above to return.',
      'syntax.title': 'Syntax highlighting',
      'syntax.auto': 'Follow theme',
      'syntax.default': 'DSH default',
      'syntax.classic': 'Gruvbox Classic',
      'syntax.material': 'Gruvbox Material',
      'syntax.note': 'Code-block colors only; Follow theme picks Classic or Material from the active variant.',
      'variant.hard': 'Hard',
      'variant.medium': 'Medium',
      'variant.soft': 'Soft',
      'variant.material-soft': 'Material Soft',

      unavailable: 'The theme service is not ready yet; try again shortly.',
    }

    function syntaxFor(theme, preference) {
      if (preference === 'default') return 'default'
      if (preference === 'classic' || preference === 'material') return preference
      return theme !== undefined && theme.variant === 'material-soft' ? 'material' : 'classic'
    }

    function applySyntax(theme, preference) {
      if (preference === 'default') {
        document.documentElement.removeAttribute('data-dsh-gruvbox-syntax')
        return
      }
      document.documentElement.setAttribute('data-dsh-gruvbox-syntax', syntaxFor(theme, preference))
    }

    function tokensFor(theme) {
      return {
        '--dsw-alias-bg-base': theme.bg,
        '--dsw-alias-bg-layer-1': theme.panel,
        '--dsw-alias-bg-layer-2': theme.nested,
        '--dsw-alias-bg-overlay': theme.nested,
        '--dsw-alias-border-l1': theme.border,
        '--dsw-alias-border-l2': theme.border2,
        '--dsw-alias-brand-primary': theme.brand,
        '--dsw-alias-label-primary': theme.fg ?? FG,
        '--dsw-alias-label-secondary': theme.fg2 ?? FG2,
        '--dsw-alias-state-error-primary': theme.error ?? '#fb4934',
        '--dsw-alias-state-idle-primary': theme.idle ?? '#928374',
        '--dsw-alias-state-success-primary': theme.success ?? '#b8bb26',
        '--dsw-alias-state-warn-primary': theme.warn ?? '#fabd2f',
        '--dsw-specific-sidebar-fill': theme.sidebar,
      }
    }

    const CSS = `
html[data-dsh-gruvbox]{color-scheme:dark}
html[data-dsh-gruvbox] ::selection{background:rgba(189,111,62,.55);color:#fbf1c7}
html[data-dsh-gruvbox] strong,
html[data-dsh-gruvbox] b{font-weight:700!important}
html[data-dsh-gruvbox] body{
  --dsw-alias-markdown-code-block:color-mix(in srgb,var(--dsw-alias-bg-base) 84%,#000);
  --dsw-alias-markdown-inline-code:color-mix(in srgb,var(--dsw-alias-bg-base) 92%,#000);
  --dsw-alias-markdown-code-block-banner:color-mix(in srgb,var(--dsw-alias-bg-base) 86%,#000);
  --dsw-alias-card-fill:color-mix(in srgb,var(--dsw-alias-bg-base) 84%,#000);
  --dsw-alias-card-fill-hover:color-mix(in srgb,var(--dsw-alias-bg-base) 80%,#000);
  --dsw-alias-card-tile-fill:color-mix(in srgb,var(--dsw-alias-bg-base) 84%,#000);
  --dsw-alias-markdown-citation:color-mix(in srgb,var(--dsw-alias-bg-base) 84%,#000);
  --dsw-alias-label-deep-diving:var(--dsw-alias-brand-primary);
  --dsw-alias-label-deep-diving-shimmer:color-mix(in srgb,var(--dsw-alias-brand-primary) 60%,#fff);
  --dsw-alias-trajectory-accent:var(--dsw-alias-brand-primary);
  --dsw-alias-state-business-primary:var(--dsw-alias-brand-primary);
}
html[data-dsh-gruvbox] .cm-peak-progress:not(.peak){--peak-color:#a3d194}
html[data-dsh-gruvbox][data-dsh-gruvbox-variant="material-soft"] .cm-peak-progress:not(.peak){--peak-color:#9fc98f}
html[data-dsh-gruvbox] [class*="logo" i],
html[data-dsh-gruvbox] [class*="wordmark" i],
html[data-dsh-gruvbox] [class*="brand" i]{color:#fe8019!important}
html[data-dsh-gruvbox][data-dsh-gruvbox-variant="material-soft"] [class*="logo" i],
html[data-dsh-gruvbox][data-dsh-gruvbox-variant="material-soft"] [class*="wordmark" i],
html[data-dsh-gruvbox][data-dsh-gruvbox-variant="material-soft"] [class*="brand" i]{color:#fe8019!important}
html[data-dsh-gruvbox] [data-composer-seat] button[class*="primary" i],
html[data-dsh-gruvbox] [data-composer-seat] button[class*="send" i],
html[data-dsh-gruvbox] [data-composer-seat] button[class*="stop" i]{background:#fe8019!important}
html[data-dsh-gruvbox][data-dsh-gruvbox-variant="material-soft"] [data-composer-seat] button[class*="primary" i],
html[data-dsh-gruvbox][data-dsh-gruvbox-variant="material-soft"] [data-composer-seat] button[class*="send" i],
html[data-dsh-gruvbox][data-dsh-gruvbox-variant="material-soft"] [data-composer-seat] button[class*="stop" i]{background:#fe8019!important}
html[data-dsh-gruvbox] [data-composer-seat] button:disabled{background:#d65d0e!important;color:#f0c088!important}
html[data-dsh-gruvbox][data-dsh-gruvbox-variant="material-soft"] [data-composer-seat] button:disabled{background:#d65d0e!important;color:#f0c088!important}
html[data-dsh-gruvbox] :is(.cm-peak-strip,.cm-peak-classic):not(.peak) .cm-peak-low{background:#a3d194!important}
html[data-dsh-gruvbox] :is(.cm-peak-strip,.cm-peak-classic):not(.peak) .cm-peak-track{background:color-mix(in srgb,#a3d194 18%,transparent)!important}
html[data-dsh-gruvbox] :is(.cm-peak-strip,.cm-peak-classic):not(.peak) .cm-peak-chip,
html[data-dsh-gruvbox] :is(.cm-peak-strip,.cm-peak-classic):not(.peak) .cm-peak-classic-chip{color:#a3d194!important}
html[data-dsh-gruvbox][data-dsh-gruvbox-variant="material-soft"] :is(.cm-peak-strip,.cm-peak-classic):not(.peak) .cm-peak-low{background:#9fc98f!important}
html[data-dsh-gruvbox][data-dsh-gruvbox-variant="material-soft"] :is(.cm-peak-strip,.cm-peak-classic):not(.peak) .cm-peak-track{background:color-mix(in srgb,#9fc98f 18%,transparent)!important}
html[data-dsh-gruvbox][data-dsh-gruvbox-variant="material-soft"] :is(.cm-peak-strip,.cm-peak-classic):not(.peak) .cm-peak-chip,
html[data-dsh-gruvbox][data-dsh-gruvbox-variant="material-soft"] :is(.cm-peak-strip,.cm-peak-classic):not(.peak) .cm-peak-classic-chip{color:#9fc98f!important}
html[data-dsh-gruvbox][data-dsh-gruvbox-syntax="classic"] body[data-ds-dark-theme]{
  --shiki-token-keyword:#fb4934;
  --shiki-token-string:#b8bb26;
  --shiki-token-string-expression:#b8bb26;
  --shiki-token-constant:#d3869b;
  --shiki-token-parameter:#fe8019;
  --shiki-token-function:#fabd2f;
  --shiki-token-punctuation:#ebdbb2;
  --shiki-token-comment:#928374;
  --shiki-token-link:#83a598;
}
html[data-dsh-gruvbox][data-dsh-gruvbox-syntax="material"] body[data-ds-dark-theme]{
  --shiki-token-keyword:#ea6962;
  --shiki-token-string:#a9b665;
  --shiki-token-string-expression:#a9b665;
  --shiki-token-constant:#d3869b;
  --shiki-token-parameter:#e78a4e;
  --shiki-token-function:#d8a657;
  --shiki-token-punctuation:#ddc7a1;
  --shiki-token-comment:#7c6f64;
  --shiki-token-link:#7daea3;
}
/* 会话列表里等待审批的状态点：StateDot[data-state="warning"] 的黄点改为品牌橙，仅限侧栏 */
html[data-dsh-gruvbox] [data-sidebar-scrollport] [data-state="warning"]{color:#fe8019!important}
html[data-dsh-gruvbox][data-dsh-gruvbox-variant="material-soft"] [data-sidebar-scrollport] [data-state="warning"]{color:#fe8019!important}
/* dsh-deepseek-chat 顶部 CHAT / HARNESS 切换：插件把选中态写死成 #fff 白底，这里改成内嵌的橙色凹槽 */
html[data-dsh-gruvbox] .dsh-chat-modes button[aria-pressed="true"]{
  background:linear-gradient(180deg,#b9500a 0%,#a84508 58%,#963c07 100%)!important;
  color:#ffc27a!important;
  text-shadow:0 -1px 0 rgba(0,0,0,.55)!important;
  box-shadow:inset 0 0 0 1px rgba(0,0,0,.42),inset 0 2px 6px rgba(0,0,0,.68),inset 0 -1px 0 rgba(255,255,255,.07),0 0 0 1px rgba(255,255,255,.04)!important;
}
html[data-dsh-gruvbox] .dsh-chat-modes button[aria-pressed="true"]:active{
  box-shadow:inset 0 0 0 1px rgba(0,0,0,.5),inset 0 3px 9px rgba(0,0,0,.75),inset 0 -1px 0 rgba(255,255,255,.05),0 0 0 1px rgba(255,255,255,.03)!important;
}
html[data-dsh-gruvbox][data-dsh-gruvbox-variant="material-soft"] .dsh-chat-modes button[aria-pressed="true"]{
  background:linear-gradient(180deg,#c9540f 0%,#b34d0d 58%,#a1440b 100%)!important;
  color:#ffd0a0!important;
  text-shadow:0 -1px 0 rgba(0,0,0,.5)!important;
  box-shadow:inset 0 0 0 1px rgba(0,0,0,.4),inset 0 2px 6px rgba(0,0,0,.62),inset 0 -1px 0 rgba(255,255,255,.08),0 0 0 1px rgba(255,255,255,.05)!important;
}
html[data-dsh-gruvbox][data-dsh-gruvbox-variant="material-soft"] .dsh-chat-modes button[aria-pressed="true"]:active{
  box-shadow:inset 0 0 0 1px rgba(0,0,0,.48),inset 0 3px 9px rgba(0,0,0,.7),inset 0 -1px 0 rgba(255,255,255,.06),0 0 0 1px rgba(255,255,255,.04)!important;
}
.gv-wrap{display:flex;flex-direction:column;gap:12px;max-width:720px;padding:4px 0 24px}
.gv-title{margin:0;font-size:1.2em;font-weight:600}
.gv-desc{margin:0;color:var(--dsw-alias-label-secondary);font-size:0.96em;line-height:1.5}
.gv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.gv-card{display:flex;flex-direction:column;gap:6px;padding:10px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);cursor:pointer;text-align:left;font:inherit}
.gv-card.is-active{border-color:var(--dsw-alias-brand-primary);box-shadow:inset 0 0 0 1px var(--dsw-alias-brand-primary)}
.gv-preview{position:relative;display:block;height:44px;border-radius:5px;border:1px solid rgba(255,255,255,.08)}
.gv-preview-panel{position:absolute;left:8px;top:8px;width:52%;height:12px;border-radius:3px}
.gv-preview-dot{position:absolute;right:8px;bottom:8px;width:12px;height:12px;border-radius:50%}
.gv-name{font-weight:600;font-size:1em}
.gv-sub{font-size:0.84em;color:var(--dsw-alias-label-secondary);font-family:ui-monospace,SFMono-Regular,Consolas,monospace}
.gv-badge{align-self:flex-start;font-size:0.8em;font-weight:600;padding:1px 6px;border-radius:999px;background:var(--dsw-alias-brand-primary);color:#1d2021}
.gv-reset{align-self:flex-start;height:26px;padding:0 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;background:transparent;color:var(--dsw-alias-label-primary);font-size:0.96em;cursor:pointer}
.gv-note{margin:0;color:var(--dsw-alias-label-secondary);font-size:0.88em;line-height:1.5}
.gv-syntax{display:flex;flex-direction:column;gap:6px;margin-top:2px}
.gv-label{font-weight:600;font-size:0.96em}
.gv-options{display:flex;flex-wrap:wrap;gap:6px}
.gv-opt{height:26px;padding:0 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;background:transparent;color:var(--dsw-alias-label-primary);font-size:0.92em;cursor:pointer}
.gv-opt.is-active{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary)}
`

    function GruvboxSettings(props) {
      const { t, getService } = props
      const [activeId, setActiveId] = React.useState(() => {
        try { return getService()?.getTheme()?.active?.id ?? '' } catch { return '' }
      })
      const [syntaxPref, setSyntaxPref] = React.useState(() => {
        try {
          const stored = localStorage.getItem(SYNTAX_KEY)
          return stored === 'default' || stored === 'classic' || stored === 'material' ? stored : 'auto'
        } catch {
          return 'auto'
        }
      })

      const choose = (id) => {
        const service = getService()
        if (service === undefined) return
        try {
          service.setTheme(id)
        } catch (error) {
          console.error('[gruvbox] setTheme failed:', error)
          return
        }
        try { localStorage.setItem(STORAGE_KEY, id) } catch { /* storage unavailable */ }
        document.documentElement.setAttribute('data-dsh-gruvbox', '')
        const theme = THEMES.find((entry) => entry.id === id)
        if (theme !== undefined) {
          document.documentElement.setAttribute('data-dsh-gruvbox-variant', theme.variant)
          applySyntax(theme, syntaxPref)
        }
        setActiveId(id)
      }

      const chooseSyntax = (value) => {
        try { localStorage.setItem(SYNTAX_KEY, value) } catch { /* storage unavailable */ }
        setSyntaxPref(value)
        const active = getService()?.getTheme()?.active
        applySyntax(active, value)
      }

      const reset = () => {
        const service = getService()
        if (service === undefined) return
        try {
          service.setTheme('system')
        } catch (error) {
          console.error('[gruvbox] restore built-in failed:', error)
          return
        }
        try { localStorage.removeItem(STORAGE_KEY) } catch { /* storage unavailable */ }
        document.documentElement.removeAttribute('data-dsh-gruvbox')
        document.documentElement.removeAttribute('data-dsh-gruvbox-variant')
        document.documentElement.removeAttribute('data-dsh-gruvbox-syntax')
        setActiveId('system')
      }

      if (getService() === undefined) {
        return h('div', { className: 'gv-wrap' },
          h('h2', { className: 'gv-title' }, t('title')),
          h('p', { className: 'gv-desc' }, t('unavailable')))
      }

      return h('div', { className: 'gv-wrap' },
        h('h2', { className: 'gv-title' }, t('title')),
        h('p', { className: 'gv-desc' }, t('desc')),
        h('div', { className: 'gv-grid' }, THEMES.map((theme) => {
          const active = activeId === theme.id
          return h('button', {
            key: theme.id,
            type: 'button',
            className: `gv-card${active ? ' is-active' : ''}`,
            'aria-pressed': active,
            onClick: () => choose(theme.id),
          },
            h('span', { className: 'gv-preview', style: { background: theme.bg } },
              h('span', { className: 'gv-preview-panel', style: { background: theme.panel } }),
              h('span', { className: 'gv-preview-dot', style: { background: theme.brand } })),
            h('span', { className: 'gv-name' }, t(`variant.${theme.variant}`)),
            h('span', { className: 'gv-sub' }, theme.name),
            active ? h('span', { className: 'gv-badge' }, t('current')) : null)
        })),
        h('div', { className: 'gv-syntax' },
          h('span', { className: 'gv-label' }, t('syntax.title')),
          h('div', { className: 'gv-options' },
            [
              ['auto', 'syntax.auto'],
              ['default', 'syntax.default'],
              ['classic', 'syntax.classic'],
              ['material', 'syntax.material'],
            ].map(([value, key]) => h('button', {
              key: value,
              type: 'button',
              className: `gv-opt${syntaxPref === value ? ' is-active' : ''}`,
              'aria-pressed': syntaxPref === value,
              onClick: () => chooseSyntax(value),
            }, t(key))))),
        h('p', { className: 'gv-note' }, t('syntax.note')),
        h('button', { type: 'button', className: 'gv-reset', onClick: reset }, t('builtin')),
        h('p', { className: 'gv-note' }, t('note')))
    }

    function apply(ctx) {
      ctx.effect(() => {
        const style = document.createElement('style')
        style.setAttribute('data-dsh-theme-gruvbox', '')
        style.textContent = CSS
        document.head.appendChild(style)
        return () => { style.remove() }
      }, 'gruvbox: styles')

      ctx.effect(() => ctx.locale.register(NS, { zh: ZH, en: EN }), 'gruvbox: dictionaries')
      const t = ctx.locale.bind(NS)

      let themeService

      ctx.inject(['theme'], (sub) => {
        themeService = sub.theme
        sub.effect(() => {
          const disposers = []
          for (const theme of THEMES) {
            try {
              disposers.push(sub.theme.register({
                id: theme.id,
                colorScheme: theme.colorScheme ?? 'dark',
                tokens: tokensFor(theme),
              }))
            } catch (error) {
              console.error('[gruvbox] register failed:', theme.id, error)
            }
          }
          try {
            const stored = localStorage.getItem(STORAGE_KEY)
            const restored = stored === null ? undefined : THEMES.find(theme => theme.id === stored)
            if (restored !== undefined) {
              sub.theme.setTheme(stored)
              document.documentElement.setAttribute('data-dsh-gruvbox', '')
              document.documentElement.setAttribute('data-dsh-gruvbox-variant', restored.variant)
              let syntaxPref = 'auto'
              try { syntaxPref = localStorage.getItem(SYNTAX_KEY) ?? 'auto' } catch { /* storage unavailable */ }
              applySyntax(restored, syntaxPref)
            }
          } catch { /* storage unavailable */ }

          // Ctrl +/- writes font sizes through the built-in settings scope; the
          // third-party theme id is not persisted there, so the active theme can
          // fall back to the built-in one. Track the shortcut and keep restoring
          // for a short window while the settings read-back settles.
          let lastFontSizes = sub.theme.getTheme()?.fontSizes
          let lastFontKeyAt = 0
          let appearanceActionAt = 0
          let guardTimer = null
          let settingGuardTimer = null
          const restoreIfNeeded = () => {
            let stored = null
            try { stored = localStorage.getItem(STORAGE_KEY) } catch { /* storage unavailable */ }
            const theme = THEMES.find(entry => entry.id === stored)
            if (theme === undefined) return
            const snapshot = sub.theme.getTheme()
            if (snapshot?.active?.id === theme.id) return
            try { sub.theme.setTheme(theme.id) } catch { return }
            document.documentElement.setAttribute('data-dsh-gruvbox', '')
            document.documentElement.setAttribute('data-dsh-gruvbox-variant', theme.variant)
            let syntaxPref = 'auto'
            try { syntaxPref = localStorage.getItem(SYNTAX_KEY) ?? 'auto' } catch { /* storage unavailable */ }
            applySyntax(theme, syntaxPref)
          }
          const onThemeChange = () => {
            let stored = null
            try { stored = localStorage.getItem(STORAGE_KEY) } catch { /* storage unavailable */ }
            const theme = THEMES.find(entry => entry.id === stored)
            const activeId = sub.theme.getTheme()?.active?.id
            if (theme !== undefined && activeId !== undefined && activeId !== theme.id) {
              // Only an explicit Appearance click may abandon Gruvbox. Any other
              // fallback (plugin toggle, settings write-back, startup) restores it.
              if (Date.now() - appearanceActionAt < 3000) {
                try { localStorage.removeItem(STORAGE_KEY) } catch { /* storage unavailable */ }
                document.documentElement.removeAttribute('data-dsh-gruvbox')
                document.documentElement.removeAttribute('data-dsh-gruvbox-variant')
                document.documentElement.removeAttribute('data-dsh-gruvbox-syntax')
                return
              }
              restoreIfNeeded()
              return
            }
            if (Date.now() - lastFontKeyAt < 3000) {
              restoreIfNeeded()
              return
            }
            let changed = false
            try {
              const snapshot = sub.theme.getTheme()
              changed = JSON.stringify(snapshot?.fontSizes) !== JSON.stringify(lastFontSizes)
              lastFontSizes = snapshot?.fontSizes
            } catch { return }
            if (!changed) return
            restoreIfNeeded()
          }
          const startSettingGuard = () => {
            restoreIfNeeded()
            if (settingGuardTimer !== null) return
            const started = Date.now()
            settingGuardTimer = setInterval(() => {
              restoreIfNeeded()
              if (Date.now() - started > 3000) {
                clearInterval(settingGuardTimer)
                settingGuardTimer = null
              }
            }, 150)
          }
          const onDocumentClick = (event) => {
            const target = event.target
            if (!(target instanceof Element)) return
            const control = target.closest('button, [role="switch"], [role="checkbox"], input, label')
            if (control === null) return
            const text = (control.textContent ?? '').trim().toLowerCase()
            if (/(浅色|深色|跟随系统|light|dark|system)/.test(text)) {
              appearanceActionAt = Date.now()
              return
            }
            const isSwitch = control.matches('[role="switch"], [role="checkbox"], input[type="checkbox"]')
            if (isSwitch || /(启用|禁用|开启|关闭|enable|disable)/.test(text)) {
              startSettingGuard()
            }
          }
          try { document.addEventListener('click', onDocumentClick, true) } catch { /* document unavailable */ }
          const onKeyDown = (event) => {
            if ((event.ctrlKey || event.metaKey) && (event.key === '+' || event.key === '=' || event.key === '-' || event.key === '_')) {
              lastFontKeyAt = Date.now()
              if (guardTimer !== null) return
              guardTimer = setInterval(() => {
                restoreIfNeeded()
                if (Date.now() - lastFontKeyAt > 3000) {
                  clearInterval(guardTimer)
                  guardTimer = null
                }
              }, 150)
              restoreIfNeeded()
            }
          }
          try { window.addEventListener('keydown', onKeyDown, true) } catch { /* window unavailable */ }
          let offTheme = null
          try { offTheme = sub.on('theme/change', onThemeChange) } catch { /* event unavailable */ }

          return () => {
            try { window.removeEventListener('keydown', onKeyDown, true) } catch { /* window unavailable */ }
            try { document.removeEventListener('click', onDocumentClick, true) } catch { /* document unavailable */ }
            if (guardTimer !== null) { clearInterval(guardTimer); guardTimer = null }
            if (settingGuardTimer !== null) { clearInterval(settingGuardTimer); settingGuardTimer = null }
            if (typeof offTheme === 'function') { try { offTheme() } catch { /* already off */ } }
            for (const dispose of disposers) {
              try { dispose() } catch { /* already disposed */ }
            }
          }
        }, 'gruvbox: themes')
      })

      ctx.slots.inject('settings.section', () => ctx.slots.register({
        name: 'settings.section',
        id: 'gruvbox-theme',
        order: 65,
        label: () => t('title'),
      }, () => h(GruvboxSettings, { t, getService: () => themeService })))
    }

    return {
      name: 'dsh-theme-gruvbox',
      inject: ['slots', 'locale'],
      apply,
    }
  },
})
