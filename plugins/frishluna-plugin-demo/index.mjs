const stats = { seen: 0, last: '', startedAt: Date.now() }

export async function plugin_init (ctx) {
  ctx.config.setSchema([
    { key: 'prefix', label: '触发前缀', type: 'text', default: '/fl-demo', description: '消息以该前缀开头时按回复内容回复；留空关闭回复' },
    { key: 'reply', label: '回复内容', type: 'text', default: '示例插件运行中' }
  ])
  ctx.router.get('/stats', () => ({ ok: true, seen: stats.seen, last: stats.last, startedAt: stats.startedAt }))
  ctx.router.page({ path: 'demo', title: '示例插件', icon: '🧩', description: '示例插件状态页', htmlFile: 'webui/demo.html' })
  ctx.logger.info('示例插件已加载')
}

export async function plugin_onmessage (ctx, ev) {
  stats.seen += 1
  stats.last = String(ev.raw_message || '').slice(0, 80)
  const cfg = ctx.config.get()
  const prefix = String(cfg.prefix || '').trim()
  const text = String(ev.raw_message || '')
  if (!prefix || !text.startsWith(prefix)) return
  const reply = String(cfg.reply || '').trim()
  if (!reply) return
  if (ev.message_type === 'group' && ev.group_id) {
    await ctx.actions.call('send_group_msg', { group_id: ev.group_id, message: reply })
  } else if (ev.message_type === 'private' && ev.user_id) {
    await ctx.actions.call('send_private_msg', { user_id: ev.user_id, message: reply })
  }
}

export async function plugin_cleanup (ctx) {
  ctx.logger.info('示例插件已卸载')
}
