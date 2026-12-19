'use client'
import {useEffect,useState} from 'react'
import i from './info.json'
const path='/'+i.slug+'/',phone='tel:+'+i.number,wa='https://wa.me/'+i.number+'?text='
function Logo(){return <a className="logo" href="#inicio"><svg width="37" height="42" aria-hidden viewBox="0 0 40 44"><path fill="currentColor" d="M20 0Q38 19 38 26A18 18 0 0 1 2 26Q2 19 20 0"/><path fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" d="M10 26Q10 34 19 36"/></svg><span>{i.brand}<small>{i.subtitle}</small></span></a>}
export default function Home(){
 const [play,set]=useState(false),[topic,choose]=useState(0),[district,locate]=useState(''),[note,write]=useState('')
 useEffect(()=>{const m=matchMedia('(prefers-reduced-motion: reduce)'),sync=()=>set(!m.matches);sync();m.addEventListener('change',sync);return()=>m.removeEventListener('change',sync)},[])
 useEffect(()=>{const vs=document.querySelectorAll('video');vs.forEach(v=>play?v.play().catch(()=>set(false)):v.pause())
 const item=document.querySelector('.portrait'),move=()=>{item.style.transform=play?'translateY('+Math.max(-30,Math.min(30,(innerHeight/2-item.parentNode.getBoundingClientRect().top)*.065))+'px)':'none'}
 move();if(play)addEventListener('scroll',move,{passive:true});return()=>removeEventListener('scroll',move)},[play])
 const message='Olá, '+i.brand+'! Gostaria de consultar atendimento. Assunto: '+i.topics[topic]+'.'+(district.trim()?' Bairro: '+district.trim()+'.':'')+(note.trim()?' '+note.trim():'')
 return <main className={play?'on':'off'}>
 <header><Logo/><nav><a href="#assuntos">Serviços</a><a href="#regiao">Localização</a><a href="#duvidas">Dúvidas</a></nav><a className="phone" href={phone}>Ligar agora ↗</a></header>
 <button className="pause" onClick={()=>set(!play)}><span aria-hidden>{play?'Ⅱ':'▶'}</span> {play?'Pausar':'Retomar'} movimento</button>
 <section id="inicio"><div className="scene"><video muted loop playsInline preload="metadata" poster={path+'cover.webp'} src={path+'scene.mp4'} aria-hidden/></div>
 <h1>{i.headline}</h1><div className="pitch"><p>{i.lead}</p><a href="#pedido" className="cta">Pedir orçamento <span>↗</span></a></div>
 <div className="place">São Paulo &nbsp; / &nbsp; Taubaté</div></section>
 <section id="atendimento" className="split"><div><small>Primeiro contato</small><h2>{i.story}</h2><p>{i.paragraph}</p><a href="#pedido">Preparar mensagem ↓</a></div><div className="still"><img className="portrait" alt="" src={path+'detail.webp'}/></div></section>
 <section id="assuntos"><small>Serviços</small><h2>Como podemos ajudar?</h2><div className="split"><video src={path+'story.mp4'} poster={path+'cover.webp'} playsInline muted loop aria-hidden/><div>{i.topics.map((t,k)=><a key={t} className="row" href="#pedido" onClick={()=>choose(k)}><small>0{k+1}</small>{t} <span>↘</span></a>)}<p>Escolha o assunto para preencher seu pedido. Confirme o serviço e a disponibilidade na conversa.</p></div></div></section>
 <section id="regiao" className="split"><div><small>Localização</small><h2>Taubaté, SP</h2></div><div><p>{i.address}</p><p>Consulte a equipe antes de se deslocar.</p><a href={i.maps} target="_blank" rel="noreferrer">Ver no Google Maps ↗</a></div></section>
 <section id="pedido" className="split"><div><small>Orçamento</small><h2>Vamos conversar?</h2><p>Prepare o pedido aqui e revise a mensagem no WhatsApp antes de enviar.</p></div>
 <div><label>Assunto<select value={topic} onChange={e=>choose(Number(e.target.value))}>{i.topics.map((t,k)=><option key={t} value={k}>{t}</option>)}</select></label>
 <label>Bairro<input value={district} onChange={e=>locate(e.target.value)} maxLength="70" placeholder="Seu bairro"/></label>
 <label>{i.detail}<textarea value={note} onChange={e=>write(e.target.value)} maxLength="480" placeholder={i.tip[topic]} /></label>
 <a className="cta" target="_blank" rel="noreferrer" href={wa+encodeURIComponent(message)}>Abrir WhatsApp <span>↗</span></a></div></section>
 <section id="duvidas" className="split"><h2>Dúvidas</h2><div>{[['Como saber o valor?','Descreva o pedido e pergunte quais custos estão incluídos na proposta antes de confirmar.'],['Posso enviar fotos?',i.paragraph],['Como confirmar o horário?','Ligue para '+i.phone+' ou aguarde a confirmação pelo WhatsApp. O envio da mensagem não reserva horário.']].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
 <section id="contato"><small>Contato direto</small><h2><a href={phone}>{i.phone} ↗</a></h2><a href={wa+encodeURIComponent('Olá! Gostaria de informações sobre atendimento em Taubaté.')}>Conversar pelo WhatsApp ↗</a><div className="word">{i.brand}</div><p>Prévia independente · Imagens ilustrativas · Taubaté, SP</p></section></main>}
