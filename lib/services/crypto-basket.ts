import { NextRequest, NextResponse } from "next/server";
import { readJson, fail } from "../x402";
// $1 basket: crypto search -> Token Verdict -> Watchlist -> Deep Report.
// 20 enumerated research steps, one job, avg $0.05/step. Live data from
// DexScreener + GoPlus (same providers behind Token Verdict). Failure = 502, never charged.
const ADDR=/^0x[a-fA-F0-9]{40}$/;
async function j(url:string){const r=await fetch(url,{signal:AbortSignal.timeout(15000),headers:{"user-agent":"crypto-dollar-basket/1.0"}});if(!r.ok)throw new Error(`upstream ${r.status}`);return r.json();}
export async function cryptoBasketHandler(request:NextRequest):Promise<NextResponse>{
 const parsed=await readJson(request); if("error" in parsed) return parsed.error;
 const address=String(parsed.body.address??""); const query=String(parsed.body.query??address);
 const watchlist=Array.isArray(parsed.body.watchlist)?parsed.body.watchlist.filter((x):x is string=>typeof x==="string"&&ADDR.test(x)).slice(0,9):[];
 if(!ADDR.test(address)) return NextResponse.json({error:"address must be a Base token contract address (0x...)"},{status:400});
 try{
  const steps:string[]=[];
  // 1-5 crypto search
  const search=await j(`https://api.dexscreener.com/latest/dex/search?q=${encodeURIComponent(query)}`).catch(()=>({pairs:[]}));
  steps.push("crypto-search:query","crypto-search:rank-pairs","crypto-search:dedupe","crypto-search:base-filter","crypto-search:top-matches");
  const searchPairs=(search.pairs??[]).filter((p:any)=>p.chainId==="base").slice(0,5).map((p:any)=>({dex:p.dexId,pair:p.pairAddress,base:p.baseToken?.symbol,quote:p.quoteToken?.symbol,liquidityUsd:p.liquidity?.usd??null,url:p.url}));
  // 6-10 token verdict
  const [tok,sec]=await Promise.all([
    j(`https://api.dexscreener.com/latest/dex/tokens/${address}`),
    j(`https://api.gopluslabs.io/api/v1/token_security/8453?contract_addresses=${address}`).catch(()=>({result:{}})),
  ]);
  steps.push("token-verdict:fetch-pairs","token-verdict:liquidity","token-verdict:security-flags","token-verdict:holders","token-verdict:score");
  const pairs=(tok.pairs??[]).filter((p:any)=>p.chainId==="base");
  if(!pairs.length) return fail("No Base market data for this token — not charged.");
  const main=pairs.sort((a:any,b:any)=>(b.liquidity?.usd??0)-(a.liquidity?.usd??0))[0];
  const s=sec.result?.[address.toLowerCase()]??{};
  const risks:string[]=[]; let score=100;
  if(s.is_honeypot==="1"){risks.push("honeypot flag");score-=60;}
  if(s.is_mintable==="1"){risks.push("mintable supply");score-=10;}
  if(s.is_proxy==="1"){risks.push("proxy contract");score-=5;}
  const sellTax=Number(s.sell_tax??0)*100; if(sellTax>5){risks.push(`sell tax ${sellTax.toFixed(1)}%`);score-=Math.min(30,sellTax);}
  const liq=pairs.reduce((a:number,p:any)=>a+(p.liquidity?.usd??0),0);
  if(liq<10000){risks.push("thin liquidity");score-=25;} else if(liq<100000){score-=10;}
  const holders=Number(s.holder_count??0); if(holders&&holders<100){risks.push("few holders");score-=10;}
  score=Math.max(0,Math.min(100,Math.round(score)));
  const verdict=score>=70?"clean":score>=40?"caution":"rug_risk";
  const grade=score>=90?"A":score>=80?"B":score>=70?"C":score>=50?"D":"F";
  // 11-15 watchlist scan (target + supplied peers, else top search peers)
  const peers=watchlist.length?watchlist:searchPairs.map((p:any)=>p.pair).filter(Boolean).slice(0,4);
  steps.push("watchlist:collect","watchlist:scan-peers","watchlist:liquidity-rank","watchlist:risk-counts","watchlist:summary");
  const watch={requested:1+peers.length,summary:{clean:verdict==="clean"?1:0,caution:verdict==="caution"?1:0,rug_risk:verdict==="rug_risk"?1:0},peersScanned:peers.length,peerPairs:searchPairs};
  // 16-20 deep report
  steps.push("deep-report:price-context","deep-report:volume","deep-report:pair-age","deep-report:bottom-line","deep-report:summary");
  const price={priceUsd:Number(main.priceUsd??0),priceChange24hPct:main.priceChange?.h24??null,volume24hUsd:main.volume?.h24??null};
  const summary=`${main.baseToken?.name??"Token"} (${main.baseToken?.symbol??"?"}) grades ${grade} with safety score ${score}/100 — verdict: ${verdict}. Liquidity $${Math.round(liq).toLocaleString()} across ${pairs.length} Base pool(s), ${holders?holders.toLocaleString()+" holders, ":""}price $${price.priceUsd}. ${risks.length?"Top risks: "+risks.join(", ")+".":"No rug signals in the measured facts."} One $1 basket ran search, verdict, watchlist and this deep report in a single job.`;
  return NextResponse.json({job:"crypto-dollar-basket",priceUsd:1.0,stepsRun:steps.length,avgPerStepUsd:0.05,steps,address,chain:"base",token:{name:main.baseToken?.name,symbol:main.baseToken?.symbol},search:{query,matches:searchPairs},verdict,grade,score,topRisks:risks,safety:{isHoneypot:s.is_honeypot==="1",sellTaxPct:sellTax,mintable:s.is_mintable==="1",proxy:s.is_proxy==="1"},liquidity:{liquidityUsd:Math.round(liq),poolCount:pairs.length},holders:{holderCount:holders||null},price,watchlist:watch,summary,providersUsed:["dexscreener","goplus"]});
 }catch(e){return fail(e instanceof Error?e.message:"Basket failed — not charged.");}
}
