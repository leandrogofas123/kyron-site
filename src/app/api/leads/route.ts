import { deliverLead } from "@/lib/kyron/lead";
import {NextResponse} from "next/server";
const rotas:string[]=["","sistemas","crm","inteligencia-artificial","sites-e-landing-pages","presenca-digital","advocacia","consultoria-comercial","servico-em-campo","solucoes","metodo","planos","por-que-a-kyron","projetos","diagnostico","contato","duvidas","kyron-academy","primeira-resposta","retorno-de-propostas","auditoria-digital","reuniao-de-vendas","ia-no-atendimento"];
export const runtime="nodejs";
const recent=new Map<string,number[]>();
const response=(status:number)=>NextResponse.json({ok:status===201},{status,headers:{"Cache-Control":"no-store"}})
function validPhone(raw:string){
 if(!/^[+()\d .-]+$/.test(raw))return false
 const n=raw.replace(/\D/g,"").replace(/^55(?=\d{10,11}$)/,""),line=n.slice(2)
 return /^(1[1-9]|2[12478]|3[1-578]|4[1-9]|5[1345]|6[1-9]|7[134579]|8[1-9]|9[1-9])$/.test(n.slice(0,2))&&/^(9\d{8}|[2-5]\d{7})$/.test(line)&&!/^(\d{1,4})\1+$/.test(line.slice(-8))&&!/^(01234567|12345678|23456789|98765432|87654321|76543210)$/.test(line.slice(-8))
}
function validName(v:string){
 return /^[\p{L}][\p{L}'’-]*([ ]\p{L}[\p{L}'’-]*)+$/u.test(v)&&v.split(" ").filter(w=>w.length>=2).length>=2&&!/^([\p{L}])\1+$/iu.test(v.replace(/ /g,""))
}
function validEmail(v:string){
 return /^[^\s@.][^\s@]*@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(v)&&!v.includes("..")&&!/\.@|@example\.(com|org|net)$/i.test(v)
}
const courses = {
"primeira-resposta":[
["O que a pessoa perguntou?","Preço|Olá! Sobre {x}, você já tem uma referência do que precisa ou prefere que eu mostre duas opções?","Disponibilidade|Olá! Para conferir a disponibilidade de {x}, para quando você precisa?","Como funciona|Olá! Posso explicar como funciona {x}. O que você gostaria de resolver primeiro?"],
["O que falta para orientar o cliente?","Escopo|Peça apenas um dado que mude o orçamento. Se faltar uma medida, ensine como obtê-la antes de pedir mais informações.","Urgência|Confirme o prazo desejado e verifique a agenda antes de prometer uma data.","Faixa de preço|Se o preço for fixo, informe o valor e a entrega. Se variar, explique o fator de custo e ofereça uma comparação."],
["Quando a equipe pode responder?","Agora|Vou conferir as opções de {x} agora. Posso enviar a comparação por aqui?","No próximo expediente|Vou deixar seu pedido sobre {x} registrado. Em qual horário do próximo expediente posso falar com você?","Depois de uma análise|Para preparar a proposta de {x}, preciso consultar a equipe. Posso combinar com você um horário para o retorno?"]],
"retorno-de-propostas":[
["Em que ponto a proposta parou?","Sem confirmação|A proposta de {x} chegou completa? Posso destacar as duas decisões que ainda faltam?","Em comparação|Para comparar {x} com as alternativas, o que pesa mais na escolha de vocês?","Em aprovação|Quem mais precisa avaliar {x}? Posso enviar um resumo para essa conversa?"],
["O que pode destravar a decisão?","Investimento|Monte duas colunas com escopo, custo total e exclusões. Explique qual entrega muda se o orçamento diminuir.","Prazo|Separe execução e aprovação. Indique a data em que o cliente precisa decidir para manter o prazo desejado.","Confiança|Mostre um exemplo autorizado e uma etapa de validação. Combine o que será conferido antes de avançar."],
["Existe uma data de retorno?","Já foi combinada|Respeite a data. Na conversa, pergunte se falta algum detalhe de {x}. Registre a decisão ou o próximo compromisso.","Ainda não|Quando faria sentido retomar a proposta de {x}? Se preferir, deixo a conversa em aberto até você me chamar.","O cliente pediu uma pausa|Vou pausar os retornos sobre {x}. Quando quiser retomar, posso atualizar as condições. Interrompa os lembretes."]],
"auditoria-digital":[
["Onde o cliente encontra sua oferta?","Google|Abra o Perfil da Empresa pelo celular. Procure {x} nos serviços e confira categoria, área atendida, horário e telefone.","Instagram|Leia a bio sem abrir publicações. O visitante identifica {x}, o público atendido e como pedir um orçamento? Fixe uma demonstração.","LinkedIn ou Facebook|Alinhe a capa, a descrição e a publicação em destaque com a oferta de {x}. Verifique o botão de contato."],
["Que ação você quer receber?","Orçamento|Experimente o botão “Pedir orçamento”. Sugestão de mensagem inicial: Gostaria de avaliar {x}. Quais dados devo enviar?","Agendamento|Use “Agendar uma conversa” e confira se o calendário confirma data, fuso e duração da conversa sobre {x}.","Visita|Mostre endereço, horários e uma referência de chegada. Teste a rota em um aparelho sem a conta da empresa."],
["Qual falha você percebeu?","Links quebrados|Teste todos os caminhos em uma janela privada. Corrija primeiro o destino que interrompe a ação principal.","Mensagens divergentes|Registre uma versão aprovada de público, oferta e condições de {x}. Atualize os perfis a partir desse texto.","Poucos contatos|Durante uma semana, anote visitas, cliques e conversas por canal. Mude uma chamada por vez e repita a medição."]],
"reuniao-de-vendas":[
["Qual etapa precisa de atenção?","Entrada|Para {x}, compare contatos recebidos e respondidos na semana. Divida respostas por entradas e examine a primeira conversa sem retorno.","Propostas|Compare oportunidades qualificadas com propostas enviadas para {x}. Revise um caso que parou antes do orçamento.","Fechamento|Separe propostas de {x} ganhas, perdidas e abertas. Calcule vendas divididas pelas propostas já decididas."],
["Que obstáculo apareceu?","Demora|Escolha as três conversas com maior espera. Verifique em qual turno se concentram e atribua um responsável de cobertura.","Preço|Revise as últimas objeções. Identifique se o cliente comparou o mesmo escopo antes de discutir descontos.","Falta de retorno|Filtre propostas abertas sem próxima ação e combine com o vendedor uma data para cada retorno autorizado."],
["Quem acompanhará a mudança?","Vendedor|Na sexta, traga uma conversa de {x} em que a nova abordagem mudou o próximo passo. Compare o indicador com a semana anterior.","Gestor|Acompanhe o indicador por vendedor e volume. Na próxima reunião, decida qual ajuste manter e qual precisa de apoio.","Equipe|Façam uma revisão de dez minutos no fim da semana. Escolham um exemplo útil e atualizem o roteiro comum de {x}."]],
"ia-no-atendimento":[
["Que pergunta a IA recebe?","Preço|Para {x}, só informe preços de uma tabela vigente e aprovada. Sem correspondência exata, registre o pedido para revisão.","Disponibilidade|Consulte uma agenda ou estoque atualizado para {x}. Diferencie disponibilidade de reserva confirmada.","Condições especiais|Registre a solicitação de {x} sem aprovar exceções. Descontos e mudanças de contrato seguem para uma pessoa."],
["Como está a fonte de informação?","Revisada|Anote responsável e data da última revisão. Teste um pedido coberto pela fonte e outro fora do escopo.","Desatualizada|Retire as condições antigas das respostas automáticas. Peça ao responsável que valide a próxima versão.","Ainda não existe|Limite a IA à triagem. Crie uma lista com cinco perguntas reais, uma resposta aprovada e um responsável por pergunta."],
["Quando transferir a conversa?","Ao faltar informação|Ainda preciso confirmar um detalhe de {x}. Vou encaminhar sua pergunta à equipe. Qual é o melhor horário para retornar?","Ao pedir uma pessoa|Vou passar a conversa sobre {x} para uma pessoa da equipe com o resumo do que você já informou.","Ao pedir uma exceção|Essa condição de {x} precisa ser avaliada. Vou registrar seu pedido para que a equipe confirme a possibilidade."]]
}
const titles={"primeira-resposta":"Roteiro de primeira resposta","retorno-de-propostas":"Cadência de quatro retornos","auditoria-digital":"Checklist de presença digital","reuniao-de-vendas":"Pauta da reunião comercial","ia-no-atendimento":"Matriz de autonomia da IA"}
function trainingPDF(nome:string, title:string, topic:string, answers:string[][]){
 const cmds:string[]=[]
 const txt=(x:number,y:number,size:number,t:string,bold=false,color="0.07 0.09 0.2")=>{
 let hex=""
 for(const c of t.replace(/[“”]/g,'"').replace(/[’]/g,"'").replace(/[–—]/g,"-"))hex+=(c.charCodeAt(0)<256?c.charCodeAt(0):63).toString(16).padStart(2,"0")
 cmds.push("BT "+color+" rg /"+(bold?"B":"R")+" "+size+" Tf "+x+" "+y+" Td <"+hex+"> Tj ET")
 }
 function lines(x:number,y:number,t:string,size:number,width:number,bold=false){
 let line=""
 for(const word of t.match(new RegExp("[^ ]{1,"+width+"}","g"))||[]){
 if(line.length+word.length+1>width){txt(x,y,size,line,bold);y-=size+5;line=""}
 line+=(line?" ":"")+word
 }
 if(line)txt(x,y,size,line,bold)
 }
 cmds.push("0.065 0.085 0.19 rg 0 695 595 147 re f","0.97 0.9 0.25 rg 40 806 24 3 re f")
 txt(76,804,11,"KYRON_   /   ACADEMY",true,"1 0.93 0.26")
 txt(40,760,21,title,true,"1 1 1")
 txt(40,726,11,"Plano de ação  /  "+new Date().toLocaleDateString("pt-BR",{timeZone:"America/Sao_Paulo"}),false,"0.86 0.88 1")
 lines(40,670,nome,11,46,true)
 txt(40,613,12,"Oferta: "+topic,true,"0.12 0.19 0.68")
 answers.forEach(([question,choice,action],i)=>{
 const y=576-i*157
 cmds.push("0.946 0.956 0.99 rg 36 "+(y-133)+" 523 145 re f")
 txt(52,y-11,10,"0"+(i+1)+"   /   "+question,true,"0.12 0.19 0.68")
 txt(52,y-35,13,choice,true)
 lines(52,y-57,action,11,70)
 })
 txt(40,82,11,"Próxima revisão",true)
 txt(40,62,10,"Aplique uma ação, anote a resposta do cliente e revise o resultado com a equipe.")
 txt(40,27,9,"www.kyroncompany.com/kyron-academy",true,"0.12 0.19 0.68")
 const stream=cmds.join("\n")
 const objects=["/Type /Catalog /Pages 2 0 R","/Type /Pages /Kids [3 0 R] /Count 1","/Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /R 4 0 R /B 5 0 R >> >> /Contents 6 0 R","/Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding","/Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding"]
 let pdf="%PDF-1.4\n",xref="xref\n0 7\n0000000000 65535 f \n"
 for(let n=1;n<=6;n++){
 xref+=String(pdf.length).padStart(10,"0")+" 00000 n \n"
 pdf+=n+" 0 obj\n"+(n===6?"<< /Length "+stream.length+" >>\nstream\n"+stream+"\nendstream":"<< "+objects[n-1]+" >>")+"\nendobj\n"
 }
 return pdf+xref+"trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n"+pdf.length+"\n%%EOF"
}
export async function POST(req:Request){
 const host=process.env.NEXT_PUBLIC_SITE_URL||new URL(req.url).origin;
 if(req.headers.get("origin")&&![new URL(host).origin,"https://www.kyroncompany.com","https://kyroncompany.com"].includes(req.headers.get("origin")||""))return response(403);
 if(!req.headers.get("content-type")?.includes("application/json"))return response(415)
 const ip=req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()||"local",now=Date.now()
 if(recent.size>5000){for(const [key,ts] of recent)if(ts[ts.length-1]<now-60000)recent.delete(key)}
 const attempts=(recent.get(ip)||[]).filter(t=>t>now-60000)
 if(attempts.length>=12)return response(429)
 recent.set(ip,[...attempts,now])
 if(Number(req.headers.get("content-length"))>4096)return response(413)
 let d;try{const raw=await req.text();if(raw.length>4096)return response(413);d=JSON.parse(raw)}catch{return response(400)}
 if(!d||typeof d!=="object")return response(400)
 const clean=(v:unknown,max:number)=>typeof v==="string"&&v.length<=max?v.trim().replace(/\s+/g," "):""
 const nome=clean(d.nome,120),telefone=clean(d.telefone,24).replace(/\D/g,""),email=clean(d.email,160).toLowerCase(),origem=clean(d.origem,80),interesse=clean(d.interesse,150)
 if(!validName(nome)||!validPhone(clean(d.telefone,24))||!validEmail(email)||!interesse||!origem||!(origem==="inicio"||rotas.includes(origem))||d.consentimento!==true||typeof d.comercial!=="boolean"||!["academy","comercial"].includes(d.tipo))return response(422)

 if(d.website || (d.tipo==="comercial"&&!d.comercial))return response(422)
 let pdf=""
 if(d.tipo==="academy"){
   const key=clean(d.lesson,50) as keyof typeof courses,topic=clean(d.topic,40)
   if(!Object.hasOwn(courses,key)||titles[key]!==interesse||!/^[\p{L}\d][\p{L}\d .,'&+/-]{1,39}$/u.test(topic)||!Array.isArray(d.choices)||d.choices.length!==3||!d.choices.every((v:unknown)=>typeof v==="number"&&Number.isInteger(v)&&v>=0&&v<3))return response(422)
   const rows=courses[key].map((q,i)=>[q[0],...q[d.choices[i]+1].replaceAll("{x}",topic).split("|")])
   pdf=trainingPDF(nome,titles[key],topic,rows)
 }
 const result=await deliverLead({nome,email,telefone,interesse:"nao-definido",resumo:[d.comercial?"Contato comercial autorizado":"SOMENTE MATERIAL - SEM CONTATO COMERCIAL",interesse,"Página "+origem,"Consentimento para cadastro Solstice v1"].join(" | ")},{origem:d.tipo==="academy"?"academy":"geral",pagina:"/"+(origem==="inicio"?"":origem)})
 if(result.ok&&pdf)return new Response(pdf,{status:201,headers:{"Content-Type":"application/pdf","Content-Disposition":"attachment; filename=Kyron-Academy.pdf","Cache-Control":"no-store"}})
 return response(result.ok?201:503)
}