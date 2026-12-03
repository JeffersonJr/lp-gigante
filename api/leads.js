const json = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  body: JSON.stringify(body),
})

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método não permitido.' })
  const token = process.env.CLICKUP_API_TOKEN
  const listId = process.env.CLICKUP_LIST_ID
  const missing = [!token && 'CLICKUP_API_TOKEN', !listId && 'CLICKUP_LIST_ID'].filter(Boolean)
  if (missing.length) {
    return res.status(503).json({
      error: `Configure ${missing.join(' e ')} nas Environment Variables da Vercel e publique um novo deploy.`,
    })
  }

  let lead = req.body
  if (typeof lead === 'string') {
    try { lead = JSON.parse(lead) } catch { return res.status(400).json({ error: 'Dados inválidos.' }) }
  }
  if (!lead || typeof lead !== 'object' || Array.isArray(lead)) return res.status(400).json({ error: 'Dados inválidos.' })
  if (lead.website) return res.status(200).json({ ok: true })

  const name = clean(lead.name, 120)
  const email = clean(lead.email, 180)
  const phone = clean(lead.phone, 40)
  if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || phone.replace(/\D/g, '').length < 10) {
    return res.status(400).json({ error: 'Confira seu nome, e-mail e WhatsApp com DDD.' })
  }
  const users = Number(lead.users)
  if (!Number.isInteger(users) || users < 1 || users > 40) return res.status(400).json({ error: 'Quantidade de usuários inválida.' })

  const leadType = lead.type === 'recusa' ? 'recusa' : 'upgrade'
  const plan = clean(lead.plan, 60) || 'Não informado'
  const company = clean(lead.company, 120) || 'Não informada'
  const client = clean(lead.client, 160) || 'Não informado'
  const reason = clean(lead.reason, 300) || 'Não informado'
  const observations = clean(lead.more || lead.observations, 2000) || 'Nenhuma observação informada'
  const currentPlan = clean(lead.currentPlan, 80) || 'Não informado'
  const monthlyPrice = Number(lead.monthlyPrice)
  const fieldIds = readCustomFieldIds(process.env.CLICKUP_CUSTOM_FIELD_IDS)
  if (fieldIds === null) {
    return res.status(503).json({ error: 'CLICKUP_CUSTOM_FIELD_IDS precisa conter um JSON válido com os IDs dos campos personalizados.' })
  }
  const description = [
    'Lead recebido pela landing page Microsistec — O Gigante Acordou 2027.',
    '', `Interesse: ${leadType === 'recusa' ? 'Preferiu continuar no plano atual' : 'Aceitou conversar sobre upgrade'}`,
    `Cliente/conta: ${client}`, `Nome: ${name}`, `E-mail: ${email}`, `WhatsApp: ${phone}`, `Imobiliária: ${company}`,
    '', `Plano atual: ${currentPlan}`, `Plano recomendado: ${plan}`, `Usuários: ${users}`, `Albert IA: ${lead.albert ? 'Sim' : 'Não'}`,
    `Valor mensal simulado: ${Number.isFinite(monthlyPrice) ? `R$ ${monthlyPrice.toFixed(2)}` : 'Não informado'}`,
    `Motivo informado: ${reason}`, `Observações: ${observations}`,
    `Origem: ${clean(lead.source, 500) || 'Landing page Microsistec'}`,
  ].join('\n')
  const fieldValues = {
    name,
    email,
    phone: phoneForClickUp(phone),
    company,
    lead_type: leadType === 'recusa' ? 'Preferiu continuar no plano atual' : 'Aceitou conversar sobre upgrade',
    current_plan: currentPlan,
    plan,
    users,
    albert: Boolean(lead.albert),
    reason,
    observations,
  }
  const custom_fields = Object.entries(fieldValues)
    .filter(([key, value]) => fieldIds[key] && value !== '' && value !== null && value !== undefined)
    .map(([key, value]) => ({ id: fieldIds[key], value }))

  try {
    const response = await fetch(`https://api.clickup.com/api/v2/list/${encodeURIComponent(listId)}/task`, {
      method: 'POST',
      headers: { Authorization: token, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: `Lead Microsistec — ${leadType === 'recusa' ? 'Continuar no plano atual' : 'Aceitou upgrade'} — ${name}`,
        description,
        ...(custom_fields.length ? { custom_fields } : {}),
      }),
    })
    if (!response.ok) {
      const detail = await response.text()
      console.error('ClickUp lead creation failed:', response.status, detail.slice(0, 500))
      return res.status(502).json({ error: 'Não conseguimos registrar seus dados agora. Tente novamente em instantes.' })
    }
    const task = await response.json()
    return res.status(201).json({ ok: true, id: task.id })
  } catch (error) {
    console.error('ClickUp request failed:', error)
    return res.status(502).json({ error: 'Não conseguimos registrar seus dados agora. Tente novamente em instantes.' })
  }
}

function clean(value, limit) {
  return typeof value === 'string' ? value.trim().replace(/[\u0000-\u001f\u007f]/g, ' ').slice(0, limit) : ''
}

function readCustomFieldIds(raw) {
  if (!raw?.trim()) return {}
  try {
    const ids = JSON.parse(raw)
    if (!ids || typeof ids !== 'object' || Array.isArray(ids)) return null
    return Object.fromEntries(Object.entries(ids).map(([key, value]) => [key, clean(value, 100)]))
  } catch {
    return null
  }
}

function phoneForClickUp(phone) {
  const digits = phone.replace(/\D/g, '')
  if (!digits) return ''
  return digits.startsWith('55') ? `+${digits}` : `+55${digits}`
}
