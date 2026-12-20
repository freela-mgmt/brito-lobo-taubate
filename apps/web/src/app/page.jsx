'use client'
import {useState,useEffect} from 'react'
import {Request,useMotion,path,tel} from './contact'
import i from './info.json'
const frames=['9200530.webp','detail.webp','4571346.webp'],titles=['Localize a origem','Registre o detalhe','Combine a visita'],steps=['A água aparece na parede, no piso ou na conexão? Conte onde percebeu o vazamento.','Se for seguro, fotografe a área inteira e depois o ponto onde a água aparece. Anexe as fotos no WhatsApp.','Informe o bairro e pergunte sobre o horário e os custos de deslocamento antes de confirmar.']
export default function Home(){
 const [motion,control]=useMotion(),[slide,show]=useState(0),[topic,pick]=useState(0)
 useEffect(()=>{if(motion!=='play')return;const id=setTimeout(()=>show((slide+1)%3),6200);return()=>clearTimeout(id)},[motion,slide])
 return <main className={motion}>{control}
 <header><a href="#inicio" className="brand"><b>◒</b> Brito Lobo</a><nav><a href="#assuntos">Serviços</a><a href="#atendimento">Como pedir</a><a href="#regiao">Localização</a></nav><a className="phone" href={tel}>Ligar <em>↗</em></a></header>
 <section id="inicio"><div className="window"><video muted loop playsInline poster={path+'cover.webp'} src={path+'scene.mp4'}/></div>
 <h1><span>Encanador</span><span>em Taubaté</span></h1><div className="caption">01 / 03 &nbsp; Manutenção predial</div>
 <a className="action" href="#pedido">Pedir orçamento <em>↗</em></a></section>
 <section id="assuntos"><small>01 &nbsp; / &nbsp; Serviços hidráulicos</small><h2>Onde está o problema?</h2>
 <div className="columns">{i.topics.slice(0,3).map((t,j)=><a key={t} className="row" href="#pedido" onClick={()=>pick(j)}>{j===1?<video muted playsInline loop poster={path+'10811027.webp'} src={path+'story.mp4'}/>:<img alt="" src={path+(j?'detail.webp':'9200530.webp')}/>}<strong>{t} ↗</strong><span>{i.tip[j]}</span></a>)}</div>
 <a className="other" href="#pedido" onClick={()=>pick(3)}>Consultar outro reparo ↗</a></section>
 <section id="atendimento"><small>02 &nbsp; / &nbsp; Antes da visita</small><h2>Da primeira foto à visita.</h2>
 <figure>{frames.map((f,j)=><img key={f} alt="" aria-hidden src={path+f} className={slide===j?'chosen':''}/>)}<figcaption><h3>{titles[slide]}</h3><p>{steps[slide]}</p><div>{frames.map((f,j)=><button key={j} aria-label={titles[j]} aria-pressed={slide===j} onClick={()=>show(j)}>0{j+1}</button>)}</div></figcaption></figure></section>
 <section id="regiao"><small>03 &nbsp; / &nbsp; Endereço de referência</small><div><h2>Centro, Taubaté</h2><p>{i.address}</p><a href={i.maps}>Abrir no Google Maps ↗</a></div><p>Informe seu bairro para confirmar a área de atendimento. Combine o horário antes de sair de casa.</p></section>
 <section id="duvidas"><h2>Dúvidas</h2><div><details><summary>Como consultar o valor?</summary><p>Descreva o problema e pergunte sobre visita, materiais e mão de obra.</p></details><details><summary>Posso agendar por aqui?</summary><p>O pedido abre o WhatsApp. A visita só fica marcada após a confirmação da equipe.</p></details></div></section>
 <section id="pedido"><div><small>Orçamento pelo WhatsApp</small><h2>Conte o que aconteceu.</h2><a href={tel}>Ou ligue para {i.phone} ↗</a></div><Request choice={topic} select={pick}/></section>
 <section id="contato"><div><a href={tel}>{i.phone}</a><a href="#inicio">Voltar ao início ↑</a></div><strong>Brito Lobo</strong><small>Manutenção predial • Taubaté, SP • Prévia independente com imagens ilustrativas</small></section></main>}
