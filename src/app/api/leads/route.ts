import { deliverLead } from "@/lib/kyron/lead";
import {NextResponse} from "next/server";
const rotas:string[]=["","sistemas","crm","inteligencia-artificial","sites-e-landing-pages","presenca-digital","advocacia","consultoria-comercial","servico-em-campo","solucoes","metodo","planos","por-que-a-kyron","projetos","diagnostico","contato","duvidas","kyron-academy","primeira-resposta","retorno-de-propostas","auditoria-digital","reuniao-de-vendas","ia-no-atendimento"];
export const runtime="nodejs";
const recent=new Map<string,number[]>();
const response=(status:number)=>NextResponse.json({ok:status===201},{status,headers:{"Cache-Control":"no-store"}})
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
 if(!/^\p{L}.*\s+\p{L}.*$/u.test(nome)||! /^(?:55)?[1-9]\d{9,10}$/.test(telefone)||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!interesse||!origem||!(origem==="inicio"||rotas.includes(origem))||d.consentimento!==true||typeof d.comercial!=="boolean"||!["academy","comercial"].includes(d.tipo))return response(422)

 const result=await deliverLead({nome,email,telefone,interesse:"nao-definido",resumo:[d.comercial?"Contato comercial autorizado":"SOMENTE MATERIAL - SEM CONTATO COMERCIAL",interesse,"Página "+origem,"Consentimento para cadastro Solstice v1"].join(" | ")},{origem:d.tipo==="academy"?"academy":"geral",pagina:"/"+(origem==="inicio"?"":origem)})
 return response(result.ok?201:503)
}