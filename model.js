window.HBKModel=(()=>{
 const KEYS=['hero','portrait','xiao','ancient','diary','paris','aurora','kiss','home','music','collage'];
 const copy=x=>JSON.parse(JSON.stringify(x)), str=x=>typeof x==='string'?x.normalize('NFC'):'';
 const image=x=>KEYS.includes(x)||/^data:image\/(?:webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(x||'')?x:'hero';
 const url=x=>{try{const u=new URL(x);return u.protocol==='https:'?u.href:''}catch{return ''}};
 const id=()=>globalThis.crypto?.randomUUID?.()||'item-'+Date.now()+'-'+Math.random().toString(36).slice(2);
 const esc=x=>str(x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
 const src=x=>image(x).startsWith('data:')?image(x):'assets/'+image(x)+'.webp';
 const defaults={heroImage:'hero',heroQuote:'“Ở một thế giới khác,\nta vẫn đang yêu chàng…”',heroCaption:'Có những người, dù cách cả một thế giới, vẫn chưa từng rời xa.',era:'Khang Việt 350 · Giữa hai thế giới',xiaoTitle:'Vẫn là chàng.',xiaoText:'Điềm nhiên, có chút nghiêm khắc, thường cầm chiếc quạt ngọc. Và cũng là người có thể khiến Ôn Bích Trì vừa đỏ mặt, vừa tức đến mức muốn làm thơ mắng người.',signalTitle:'Gửi Tiêu Hoài',signalText:'Biết đâu, bằng một vận may điên rồ nào đó, Thông Tâm có thể kết nối được với thế giới này, và chàng sẽ đọc được những dòng ta viết.'};
 const musicDefault={id:'song-1',title:'Phía cuối sợi dây',desc:'Một cánh diều từng nghĩ tự do là cả bầu trời.',image:'music',lyrics:'Tôi đã bay qua biển xa\nQua mưa giông, qua những phong ba\nTrời xanh rộng bao la\nMà không có em, đâu là nhà?\n\nTôi ngỡ trời xanh ở nơi xa\nNào ngờ trong đôi mắt em mà\nGiờ sao trên cao nhạt nhòa\nTôi biết bay về đâu… hỡi người?',url:'',published:true};
 const list=x=>Array.isArray(x)?x:[], pars=x=>list(x).filter(v=>typeof v==='string').map(str);
 // Rich text is stored only after editing. Legacy paragraphs remain valid.
 const paragraphHTML=ps=>pars(ps).map(p=>'<p>'+esc(p).replace(/\n/g,'<br>')+'</p>').join('');
 const allowedTags=new Set(['p','div','span','strong','b','em','i','u','s','strike','br','hr','h2','h3','h4','blockquote','ul','ol','li','img','font','center']);
 const blockedTags=new Set(['script','style','iframe','object','embed','svg','math','link','meta','base','input','button','textarea','select','video','audio','source','form','template','noscript']);
 const validStoryImage=x=>/^data:image\/(?:webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(x)||/^assets\/[A-Za-z0-9_-]+\.(?:webp|jpg|jpeg|png)$/i.test(x);
 const validColor=x=>/^(?:#[0-9a-f]{3}(?:[0-9a-f]{3})?|rgba?\(\s*[\d.,%\s]+\)|[a-z]{3,20})$/i.test(x);
 function cleanRich(input){
  if(typeof input!=='string'||!input)return '';
  const source=document.createElement('template'), out=document.createElement('template');source.innerHTML=input;
  function visit(n,parent){
   if(n.nodeType===3){parent.append(document.createTextNode(str(n.nodeValue||'')));return}
   if(n.nodeType!==1)return;
   let tag=n.localName.toLowerCase();if(blockedTags.has(tag))return;
   if(!allowedTags.has(tag)){for(const child of n.childNodes)visit(child,parent);return}
   if(tag==='img'){const src=n.getAttribute('src')||'';if(!validStoryImage(src))return;const e=document.createElement('img');e.setAttribute('src',src);e.setAttribute('alt',str(n.getAttribute('alt')||'Ảnh minh họa'));e.setAttribute('loading','lazy');parent.append(e);return}
   const orig=tag;tag=({b:'strong',i:'em',strike:'s',font:'span',center:'div'})[tag]||tag;
   const e=document.createElement(tag), style=n.style;
   if(orig==='center')e.style.textAlign='center';
   const align=style.textAlign||n.getAttribute('align')||'';if(['left','center','right','justify'].includes(align))e.style.textAlign=align;
   const fontColor=style.color||(orig==='font'?n.getAttribute('color'):'')||'';if(validColor(fontColor))e.style.color=fontColor;
   let size=style.fontSize||'';
   if(orig==='font'&&!size){const sizes={'1':'.75em','2':'.85em','3':'1em','4':'1.15em','5':'1.35em','6':'1.65em','7':'2em'};size=sizes[n.getAttribute('size')]||''}
   if(/^\d*\.?\d+em$/.test(size)&&parseFloat(size)>=.7&&parseFloat(size)<=2.2)e.style.fontSize=size;
   else if(/^\d+(?:\.\d+)?(?:px|pt)$/.test(size)){const px=parseFloat(size)*(size.endsWith('pt')?4/3:1);if(px>=9&&px<=44)e.style.fontSize=Math.max(.7,Math.min(2.2,px/20))+'em'}
   if(['bold','700','800','900'].includes(style.fontWeight))e.style.fontWeight='bold';else if(['normal','400'].includes(style.fontWeight))e.style.fontWeight='normal';
   if(['italic','normal'].includes(style.fontStyle))e.style.fontStyle=style.fontStyle;
   const deco=style.textDecorationLine||style.textDecoration||'';if(/^(underline|line-through)( (underline|line-through))?$/.test(deco))e.style.textDecorationLine=deco;
   if(n.classList.contains('poem')&&['p','div','blockquote'].includes(tag))e.className='poem';
   parent.append(e);for(const child of n.childNodes)visit(child,e);
  }
  for(const child of source.content.childNodes)visit(child,out.content);
  return out.innerHTML;
 }
 function richFields(v){return typeof v.bodyHtml==='string'?{bodyHtml:cleanRich(v.bodyHtml)}:{}}
 const storyHTML=v=>typeof v.bodyHtml==='string'?cleanRich(v.bodyHtml):paragraphHTML(v.paragraphs);

 function normalize(data){
  const x=data||{}, s=x.settings||{},links=x.links||{};
  const common=(v,i,k)=>({id:/^[A-Za-z0-9_-]+$/.test(v.id||'')?v.id:k+'-'+(i+1),title:str(v.title),published:v.published!==false});
  const map=(a,k,fn)=>list(a).filter(v=>v&&typeof v==='object').map((v,i)=>({...common(v,i,k),...fn(v)}));
  const out={chapters:map(x.chapters,'chapter',v=>({status:str(v.status)||'Chương truyện',excerpt:str(v.excerpt),paragraphs:pars(v.paragraphs),...richFields(v)})),diary:map(x.diary,'diary',v=>({date:str(v.date),image:image(v.image),paragraphs:pars(v.paragraphs),...richFields(v)})),album:map(x.album,'photo',v=>({image:image(v.image),group:['Hiện đại','Khang Việt','Ký ức'].includes(str(v.group))?str(v.group):'Hiện đại',desc:str(v.desc)})),music:map(Array.isArray(x.music)?x.music:[{...musicDefault,url:links.song||''}],'song',v=>({image:image(v.image),desc:str(v.desc),lyrics:str(v.lyrics),url:url(v.url)})),settings:Object.fromEntries(Object.entries(defaults).map(([k,v])=>[k,k==='heroImage'?image(s[k]||v):typeof s[k]==='string'?str(s[k]):v])),links:{facebook:url(links.facebook),youtube:url(links.youtube)}};
  for(const key of ['chapters','diary','album','music']){const seen=new Set;for(const row of out[key]){if(seen.has(row.id))row.id=id();seen.add(row.id)}}return out;
 }
 const publicData=x=>{const y=normalize(x);for(const k of ['chapters','diary','album','music'])y[k]=y[k].filter(v=>v.published).map(({published,...v})=>v);return y};
 const source=x=>'window.HBK = '+JSON.stringify(publicData(x),null,2).replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029')+';\n';
 const parseSource=t=>normalize(JSON.parse(t.trim().replace(/^window\.HBK\s*=\s*/,'').replace(/;\s*$/,'')));
 return {KEYS,copy,id,esc,src,url,normalize,publicData,source,parseSource,defaults,musicDefault,cleanRich,storyHTML,paragraphHTML};
})();
