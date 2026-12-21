import { NextRequest, NextResponse } from "next/server";
const ORIGIN="https://cryptodollarbasket.vercel.app";
const TOOLS=[{name:"basket_info",description:"What Crypto Dollar Basket is: one $1 token research job (search, verdict, watchlist, deep report), how to pay via x402.",inputSchema:{type:"object",properties:{},additionalProperties:false}},{name:"crypto_basket_plan",description:"Plan a $1 basket job for a Base token address; returns the 20-step chain and the paid x402 endpoint. MCP cannot collect payment.",inputSchema:{type:"object",properties:{address:{type:"string"},query:{type:"string"}},required:["address"],additionalProperties:false}}];
function rpc(id:unknown,result:unknown){return NextResponse.json({jsonrpc:"2.0",id:id??null,result});}
function err(id:unknown,code:number,message:string){return NextResponse.json({jsonrpc:"2.0",id:id??null,error:{code,message}});}
function text(p:unknown){return{content:[{type:"text",text:JSON.stringify(p,null,2)}]};}
export async function POST(req:NextRequest){let m:any;try{m=await req.json();}catch{return err(null,-32700,"Parse error");}
 const{id,method,params}=m;
 if(method==="initialize")return rpc(id,{protocolVersion:params?.protocolVersion??"2025-03-26",capabilities:{tools:{}},serverInfo:{name:"crypto-dollar-basket",version:"1.0.0"},instructions:"One $1 crypto research job via x402 at POST /api/crypto-basket. MCP tools explain/plan; payment runs on the x402 door."});
 if(method?.startsWith("notifications/"))return new NextResponse(null,{status:202});
 if(method==="ping")return rpc(id,{});
 if(method==="tools/list")return rpc(id,{tools:TOOLS});
 if(method==="tools/call"){const n=params?.name,a=params?.arguments??{};
  if(n==="basket_info")return rpc(id,text({service:"Crypto Dollar Basket",price:"$1.00/job",chain:"crypto search -> Token Verdict -> watchlist scan -> deep report, 20 steps",agentDoor:`POST ${ORIGIN}/api/crypto-basket — x402 $1.00 USDC on Base, no API key`,skill:`${ORIGIN}/skill.md`}));
  if(n==="crypto_basket_plan")return rpc(id,text({address:a.address,steps:20,priceUsd:1.0,avgPerStepUsd:0.05,runIt:`POST ${ORIGIN}/api/crypto-basket with {"address":"${a.address}"} and x402 payment`}));
  return err(id,-32602,`Unknown tool: ${String(n)}`);}
 return err(id,-32601,`Method not found: ${String(method)}`);}
export async function GET(){return NextResponse.json({name:"crypto-dollar-basket",transport:"streamable-http (stateless JSON-RPC)",mcp:`${ORIGIN}/api/mcp`,tools:TOOLS.map(t=>t.name),skill:`${ORIGIN}/skill.md`,pricing:"$1.00/job"});}
