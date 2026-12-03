const json = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  body: JSON.stringify(body),
})

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método não permitido.' })
  const token = process.env.CLICKUP_API_TOKEN
  const listId = process.env.CLICKUP_LIST_ID
  if (!token || !listId) return res.status(503).json({ error: 'O formulário ainda não está configurado. Tente novamente mais tarde.' })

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
  if (!Number.isInteger(users) || users < 1 || users > 30) return res.status(400).json({ error: 'Quantidade de usuários inválida.' })

  const plan = clean(lead.plan, 60) || 'Não informado'
  const company = clean(lead.company, 120) || 'Não informada'
  const monthlyPrice = Number(lead.monthlyPrice)
  const description = [
    'Lead recebido pela landing page Microsistec — O Gigante Acordou 2027.',
    '', `Nome: ${name}`, `E-mail: ${email}`, `WhatsApp: ${phone}`, `Imobiliária: ${company}`,
    '', `Plano simulado: ${plan}`, `Usuários: ${users}`, `Albert IA: ${lead.albert ? 'Sim' : 'Não'}`,
    `Valor mensal simulado: ${Number.isFinite(monthlyPrice) ? `R$ ${monthlyPrice.toFixed(2)}` : 'Não informado'}`,
    `Origem: ${clean(lead.source, 500) || 'Landing page Microsistec'}`,
  ].join('\n')

  try {
    const response = await fetch(`https://api.clickup.com/api/v2/list/${encodeURIComponent(listId)}/task`, {
      method: 'POST',
      headers: { Authorization: token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: `Lead LP Microsistec — ${name}`, description }),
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
