import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowRight, Check, ChevronDown, CircleCheck, Cpu, Globe2, Headset, House, Layers3, LoaderCircle, Menu, MessageCircle, Search, Sparkles, X } from 'lucide-react'
import './styles.css'

const logo = 'https://t9013450864.p.clickup-attachments.com/t9013450864/156a8824-9cb0-5f40-89e8-89fe35ead795/asset-a05f50ffa2ff17c1.svg?view=open'
const plans = [
  { name: 'Essencial', limit: 3, price: 349, note: 'Para começar a crescer', features: ['IA para anúncios', 'Evolução do CRM', 'Banco de leads'] },
  { name: 'Profissional', limit: 8, price: 649, note: 'Mais recursos para sua equipe', features: ['Tudo do Essencial', 'Match inteligente', 'Relatórios de qualidade', 'Qualificação de leads'] },
  { name: 'Premium', limit: 15, price: 1090, note: 'Performance em outro nível', features: ['Tudo do Profissional', 'Gestor Copiloto', 'Novo Site Premium', 'Mais inteligência para decidir'] },
  { name: 'Gigante', limit: Infinity, price: 1690, note: 'A experiência completa', features: ['Tudo do Premium', 'Albert IA no WhatsApp', 'Automação de atendimento', 'Créditos de IA de boas-vindas'] },
]
const fmt = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

function App() {
  const [users, setUsers] = useState(5)
  const [albert, setAlbert] = useState(true)
  const [form, setForm] = useState({ name: '', phone: '', email: '', company: '', website: '' })
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState('')
  const plan = plans.find((item) => users <= item.limit) || plans.at(-1)
  const total = plan.price + (albert ? 390 : 0)
  const scrollToForm = () => document.querySelector('#simulacao')?.scrollIntoView({ behavior: 'smooth' })

  async function submitLead(event) {
    event.preventDefault()
    setResult('')
    if (form.website) { setResult('Não foi possível enviar. Tente novamente.'); return }
    setSending(true)
    try {
      const response = await fetch('/api/leads', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, users, albert, plan: plan.name, monthlyPrice: total, source: window.location.href }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Não foi possível enviar seus dados agora.')
      setResult('Pronto! Recebemos seu interesse. Nosso time Microsistec vai falar com você em breve.')
      setForm({ name: '', phone: '', email: '', company: '', website: '' })
    } catch (error) { setResult(error.message) }
    finally { setSending(false) }
  }

  return <>
    <header className="topbar"><a href="#inicio" aria-label="Microsistec início"><img src={logo} alt="Microsistec" /></a><a className="top-pill" href="#novidades"><span className="live-dot" /> AI FIRST <i>·</i> 2027</a><button className="mobile-menu" aria-label="Ir para simulação" onClick={scrollToForm}><Menu size={21}/></button></header>
    <main>
      <section className="hero" id="inicio"><div className="hero-glow"/><div className="container hero-inner">
        <div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> O GIGANTE ACORDOU</div><h1>O gigante acordou.<br/><span>O futuro também.</span></h1><p className="hero-lead">E 2027 promete ser um ano gigantesco.</p><p className="hero-body">A Microsistec está se tornando uma empresa <strong>AI First</strong>: inteligência artificial no centro de tudo, para sua imobiliária atender melhor, trabalhar com mais eficiência e decidir com mais inteligência.</p><div className="hero-actions"><button className="button button-yellow" onClick={scrollToForm}>Quero voar com a Microsistec <ArrowRight size={18}/></button><a href="#novidades" className="text-link">Conheça as novidades <ArrowDown size={15}/></a></div><div className="hero-proof"><span><CircleCheck size={16}/> Tecnologia feita para imobiliárias</span><span><CircleCheck size={16}/> Uma nova fase começa em 2027</span></div></div>
        <div className="hero-visual"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="planet"><span>MICRO<br/><b>AI</b></span></div><div className="float-card ai-card"><span className="ai-icon"><Sparkles size={17}/></span><div><b>AI First</b><small>Inteligência em cada etapa</small></div><span className="status-dot"/></div><div className="float-card lead-card"><span className="lead-icon"><MessageCircle size={17}/></span><div><b>Novo lead qualificado</b><small>Atendimento 24 horas</small></div></div><div className="visual-caption"><span className="live-dot"/> A próxima geração começa agora</div></div>
      </div><div className="hero-bottom"><span>01 / UMA NOVA ERA PARA O MERCADO IMOBILIÁRIO</span><span>ROLE PARA DESCOBRIR <ArrowDown size={13}/></span></div></section>

      <section className="intro section-pad" id="novidades"><div className="container"><div className="section-kicker">MAIS INTELIGÊNCIA. MAIS POSSIBILIDADES.</div><div className="intro-grid"><h2>O próximo capítulo da sua imobiliária começa <em>agora.</em></h2><div><p>A gente acredita que tecnologia boa é aquela que abre caminhos. Por isso, estamos preparando uma nova geração de soluções para simplificar sua rotina e levar seus resultados mais longe.</p><a className="text-link dark-link" href="#recursos">Explore as novidades <ArrowRight size={16}/></a></div></div><div className="stats-row"><div><b>24<span>h</span></b><small>de atendimento inteligente</small></div><div><b>AI<span>+</span></b><small>em cada etapa da jornada</small></div><div><b>1</b><small>parceira para crescer junto</small></div></div></div></section>

      <section className="features section-pad" id="recursos"><div className="container"><div className="section-heading"><div><div className="section-kicker">RECURSOS PARA IR MAIS LONGE</div><h2>Tecnologia que trabalha<br/>junto com você.</h2></div><p>Ferramentas inteligentes, conectadas em uma única experiência, para sua equipe focar no que realmente importa.</p></div><div className="feature-grid">
        <article className="feature-card feature-dark"><div className="feature-icon"><Headset size={21}/></div><div className="feature-number">01 / ATENDIMENTO</div><h3>Albert IA</h3><p>Seu agente inteligente atende pelo WhatsApp, responde dúvidas, qualifica oportunidades e ajuda a agendar visitas, a qualquer hora.</p><div className="feature-bottom"><span>Atendimento 24/7</span><MessageCircle size={16}/></div></article>
        <article className="feature-card feature-cream"><div className="feature-icon"><Search size={21}/></div><div className="feature-number">02 / INTELIGÊNCIA</div><h3>Match Inteligente</h3><p>Conecte as pessoas certas aos imóveis que fazem sentido para elas. Menos busca manual, mais oportunidades de negócio.</p><div className="feature-bottom"><span>Encontros mais certeiros</span><ArrowRight size={16}/></div></article>
        <article className="feature-card feature-cream"><div className="feature-icon"><Cpu size={21}/></div><div className="feature-number">03 / DECISÕES</div><h3>Gestor Copiloto</h3><p>Transforme dados da operação em insights práticos para acompanhar resultados e escolher os próximos passos com clareza.</p><div className="feature-bottom"><span>Dados que orientam</span><ArrowRight size={16}/></div></article>
        <article className="feature-card feature-outline"><div className="feature-icon"><Globe2 size={21}/></div><div className="feature-number">04 / PRESENÇA DIGITAL</div><h3>Site Premium</h3><p>Um site bonito, rápido e conectado ao seu CRM para apresentar seus imóveis e fortalecer sua presença digital.</p><div className="feature-bottom"><span>Sua marca em destaque</span><ArrowRight size={16}/></div></article>
      </div></div></section>

      <section className="simulation section-pad" id="simulacao"><div className="container sim-container"><div className="section-kicker">UM PLANO DO TAMANHO DO SEU PRÓXIMO PASSO</div><div className="sim-heading"><h2>Vamos decolar<br/><em>juntos?</em></h2><p>Conte um pouco sobre o tamanho da sua operação e veja uma simulação da nova fase da sua imobiliária.</p></div><div className="sim-grid"><div className="sim-controls"><div className="control-title"><span className="control-index">01</span><div><b>Quantos usuários sua imobiliária tem?</b><small>Escolha o tamanho atual da equipe.</small></div></div><div className="user-options">{[2,5,10,20].map((n)=><button key={n} className={users===n?'user-option selected':'user-option'} onClick={()=>setUsers(n)}>{n===20?'16+':n}<small>{n===1?'usuário':'usuários'}</small></button>)}</div><label className="range-label" htmlFor="users-range"><span>ou ajuste com precisão</span><b>{users} {users===1?'usuário':'usuários'}</b></label><input id="users-range" type="range" min="1" max="30" value={users} onChange={(e)=>setUsers(Number(e.target.value))}/><div className="control-divider"/><div className="control-title"><span className="control-index">02</span><div><b>Quer um agente de IA no WhatsApp?</b><small>Atendimento inteligente para seus leads.</small></div></div><div className="choice-row"><button className={albert?'choice selected':'choice'} onClick={()=>setAlbert(true)}><span className="choice-check">{albert&&<Check size={12}/>}</span><span><b>Sim, quero conhecer</b><small>Albert IA no WhatsApp</small></span><Sparkles size={17}/></button><button className={!albert?'choice selected':'choice'} onClick={()=>setAlbert(false)}><span className="choice-check">{!albert&&<Check size={12}/>}</span><span><b>Agora não</b><small>Sem agente de IA por enquanto</small></span></button></div><div className="plan-hint"><Layers3 size={16}/><span>Plano sugerido</span><b>{plan.name}</b></div></div>
        <aside className="price-card"><div className="price-top"><div><span className="price-kicker">SUA PRÓXIMA FASE</span><h3>Uma operação<br/>pronta para crescer.</h3></div><span className="price-star"><Sparkles size={21}/></span></div><div className="price-features">{plan.features.slice(0,4).map((f)=><span key={f}><Check size={14}/>{f}</span>)}</div><div className="price-total"><small>NOVO VALOR MENSAL SIMULADO</small><strong>{fmt(total)}<i>/mês</i></strong><span>Plano {plan.name}{albert?' + Albert IA':''}</span></div><p className="price-note">Simulação para referência. Nosso time confirma as condições antes de qualquer alteração no plano.</p><button className="button button-yellow full-button" onClick={()=>document.querySelector('#lead-form')?.scrollIntoView({behavior:'smooth',block:'center'})}>Quero conversar com um especialista <ArrowRight size={17}/></button></aside></div>
        <form id="lead-form" className="lead-form" onSubmit={submitLead}><div className="form-heading"><div><div className="section-kicker">QUASE LÁ</div><h3>Vamos conversar?</h3><p>Preencha seus dados e nosso time entra em contato com você.</p></div><span className="form-step">ÚLTIMO PASSO <ArrowDown size={14}/></span></div><div className="form-grid"><label>Nome completo<input required autoComplete="name" minLength="2" placeholder="Como podemos chamar você?" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})}/></label><label>Telefone / WhatsApp<input required autoComplete="tel" inputMode="tel" minLength="10" placeholder="(11) 99999-0000" value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})}/></label><label>E-mail profissional<input required type="email" autoComplete="email" placeholder="voce@suaimobiliaria.com.br" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})}/></label><label>Nome da imobiliária <span className="optional">opcional</span><input autoComplete="organization" placeholder="Sua imobiliária" value={form.company} onChange={(e)=>setForm({...form,company:e.target.value})}/></label><label className="honeypot" aria-hidden="true">Website<input tabIndex="-1" autoComplete="off" value={form.website} onChange={(e)=>setForm({...form,website:e.target.value})}/></label></div><div className="form-footer"><p>Ao enviar, você concorda que a Microsistec entre em contato sobre as soluções apresentadas.</p><button className="button button-dark" type="submit" disabled={sending}>{sending?<><LoaderCircle size={17} className="spin"/> Enviando...</>:<>Confirmar meu interesse <ArrowRight size={17}/></>}</button></div>{result&&<p className={result.startsWith('Pronto')?'form-result success':'form-result error'} role="status">{result}</p>}</form>
      </div></section>

      <section className="closing"><div className="container closing-inner"><div className="section-kicker">MICROSISTEC · 2027</div><h2>O gigante não está mais adormecido.<br/>E o próximo gigante pode ser <em>você.</em></h2><p>Uma nova fase para sua imobiliária começa com uma boa conversa.</p><button className="button button-yellow" onClick={scrollToForm}>Vamos nessa <ArrowRight size={18}/></button></div><div className="closing-orb"/></section>
    </main>
    <footer className="footer"><div className="container footer-inner"><img src={logo} alt="Microsistec"/><span>© 2027 Microsistec. Tecnologia para o mercado imobiliário.</span><a href="#inicio">Voltar ao topo <ChevronDown size={14}/></a></div></footer>
  </>
}

createRoot(document.getElementById('root')).render(<App />)
