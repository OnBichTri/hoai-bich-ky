window.HBKModel=(()=>{
 const KEYS=['hero','portrait','xiao','ancient','diary','paris','aurora','kiss','home','music','collage','world-hero','world-uy-ni-vien','world-cu-duyen-lau','world-moc-lan'];
 const copy=x=>JSON.parse(JSON.stringify(x)), str=x=>typeof x==='string'?x.normalize('NFC'):'';
 const assetPath=x=>typeof x==='string'&&/^assets\/[A-Za-z0-9_-]+\.(?:webp|jpg|jpeg|png)$/i.test(x);
 const image=x=>KEYS.includes(x)||assetPath(x)||/^data:image\/(?:webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(x||'')?x:'hero';
 const url=x=>{try{const u=new URL(x);return u.protocol==='https:'?u.href:''}catch{return ''}};
 const id=()=>globalThis.crypto?.randomUUID?.()||'item-'+Date.now()+'-'+Math.random().toString(36).slice(2);
 const esc=x=>str(x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
 const src=x=>image(x).startsWith('data:')||assetPath(image(x))?image(x):'assets/'+image(x)+'.webp';
 const defaults={coverImage:'world-hero',heroImage:'hero',heroQuote:'“Ở một thế giới khác,\nta vẫn đang yêu chàng…”',heroCaption:'Có những người, dù cách cả một thế giới, vẫn chưa từng rời xa.',era:'Khang Việt 350 · Giữa hai thế giới',xiaoTitle:'Vẫn là chàng.',xiaoText:'Điềm nhiên, có chút nghiêm khắc, thường cầm chiếc quạt ngọc. Và cũng là người có thể khiến Ôn Bích Trì vừa đỏ mặt, vừa tức đến mức muốn làm thơ mắng người.',signalTitle:'Gửi Tiêu Hoài',signalText:'Biết đâu, bằng một vận may điên rồ nào đó, Thông Tâm có thể kết nối được với thế giới này, và chàng sẽ đọc được những dòng ta viết.'};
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

 const categories=['Địa lý & địa danh','Thể chế & luật pháp','Kinh tế & tiền tệ','Đơn vị đo lường','Văn hóa & xã hội','Nghệ thuật','Trang phục & thẩm mỹ','Giáo dục','Khoa học & công nghệ','Nhân vật','Khác'];
 const worldDefaults=[
  {id:'phu-nguyen',title:'Phù Nguyên',category:'Địa lý & địa danh',desc:'Kinh đô Khang Việt.',paragraphs:['Phù Nguyên là kinh đô của Khang Việt.'],published:true},
  {id:'kinh-bang',title:'Kinh Bang',category:'Địa lý & địa danh',desc:'Nơi Tiêu Hoài làm việc.',paragraphs:['Kinh Bang là nơi Tiêu Hoài làm việc.'],published:true},
  {id:'uy-ni-vien',title:'Uy Ni Viện',category:'Giáo dục',desc:'Đại học tại Phù Nguyên.',image:'world-uy-ni-vien',paragraphs:['Uy Ni Viện là trường đại học nơi Bích Trì sẽ theo học.'],published:true},
  {id:'bat-tri-cac',title:'Bất Tri Các',category:'Địa lý & địa danh',desc:'Thư viện thủy lộ tại Phù Nguyên.',paragraphs:['Bất Tri Các là thư viện thủy lộ ở Phù Nguyên.'],published:true},
  {id:'bach-la-dong-tam',title:'Bách La Đồng Tâm',category:'Địa lý & địa danh',desc:'Quảng trường nơi dân chúng tụ họp.',paragraphs:['Bách La Đồng Tâm là quảng trường để dân chúng tụ họp.'],published:true},
  {id:'cu-duyen-lau',title:'Cư Duyên Lâu',category:'Văn hóa & xã hội',desc:'Không gian thưởng nhạc, uống rượu và tâm tình.',image:'world-cu-duyen-lau',paragraphs:['Cư Duyên Lâu là nơi Tiêu Hoài và Bích Trì gặp nhau lần đầu. Nơi đây dành cho những người muốn tâm tình, thưởng nhạc và uống rượu.','Sau cánh cổng bạch đàn trắng, thang máy hình hoa mộc lan đưa khách xuống khu rừng bên hồ nước màu chu sa. Công trình giữa hồ có hình khối như một tảng băng trôi.'],published:true},
  {id:'thang-may-moc-lan',title:'Thang máy hoa mộc lan',category:'Khoa học & công nghệ',desc:'Thang máy tại Cư Duyên Lâu.',paragraphs:['Một bông hoa mộc lan khổng lồ màu hồng phấn đưa khách từ sàn đá cẩm thạch xuống khu rừng và hồ chu sa bên dưới Cư Duyên Lâu.'],published:true},
  {id:'tu-tai-hoa',title:'Tự Tại Hoa',category:'Trang phục & thẩm mỹ',desc:'Mỗi người là một đóa hoa, tự do nở theo cách của mình.',paragraphs:['Tinh thần thẩm mỹ Khang Việt: tự do nở hoa, không ép khuôn, không áp đặt một chuẩn đẹp duy nhất.'],published:true},
  {id:'van-yen-sa',title:'Vân Yên Sa',category:'Trang phục & thẩm mỹ',desc:'Vải vóc.',paragraphs:['Tên gọi gắn với vải vóc trong hệ thống thẩm mỹ Khang Việt.'],published:true},
  {id:'diem-xuan',title:'Điểm Xuân',category:'Trang phục & thẩm mỹ',desc:'Son phấn.',paragraphs:['Tên gọi gắn với son phấn trong hệ thống thẩm mỹ Khang Việt.'],published:true},
  {id:'huong-vo-tich',title:'Hương Vô Tích',category:'Trang phục & thẩm mỹ',desc:'Nước hoa.',paragraphs:['Tên gọi gắn với nước hoa trong hệ thống thẩm mỹ Khang Việt.'],published:true},
  {id:'tran-y',title:'Trân Ý',category:'Trang phục & thẩm mỹ',desc:'Trang sức.',paragraphs:['Tên gọi gắn với trang sức trong hệ thống thẩm mỹ Khang Việt.'],published:true}
 ];

 function normalize(data){
  const x=data||{}, s=x.settings||{},links=x.links||{};
  const common=(v,i,k)=>({id:/^[A-Za-z0-9_-]+$/.test(v.id||'')?v.id:k+'-'+(i+1),title:str(v.title),published:v.published!==false});
  const map=(a,k,fn)=>list(a).filter(v=>v&&typeof v==='object').map((v,i)=>({...common(v,i,k),...fn(v)}));
  const out={chapters:map(x.chapters,'chapter',v=>({status:str(v.status)||'Chương truyện',excerpt:str(v.excerpt),paragraphs:pars(v.paragraphs),...richFields(v)})),diary:map(x.diary,'diary',v=>({date:str(v.date),image:image(v.image),paragraphs:pars(v.paragraphs),...richFields(v)})),album:map(x.album,'photo',v=>({image:image(v.image),group:['Hiện đại','Khang Việt','Ký ức'].includes(str(v.group))?str(v.group):'Hiện đại',desc:str(v.desc)})),music:map(Array.isArray(x.music)?x.music:[{...musicDefault,url:links.song||''}],'song',v=>({image:image(v.image),desc:str(v.desc),lyrics:str(v.lyrics),url:url(v.url)})),world:map(Array.isArray(x.world)?x.world:worldDefaults,'world',v=>({category:categories.includes(str(v.category))?str(v.category):'Khác',desc:str(v.desc),image:v.image?image(v.image):'',paragraphs:pars(v.paragraphs),...richFields(v)})),settings:Object.fromEntries(Object.entries(defaults).map(([k,v])=>[k,['heroImage','coverImage'].includes(k)?image(s[k]||v):typeof s[k]==='string'?str(s[k]):v])),links:{facebook:url(links.facebook),youtube:url(links.youtube)}};
  for(const key of ['chapters','diary','album','music','world']){const seen=new Set;for(const row of out[key]){if(seen.has(row.id))row.id=id();seen.add(row.id)}}return out;
 }
 const publicData=x=>{const y=normalize(x);for(const k of ['chapters','music','world'])y[k]=y[k].filter(v=>v.published).map(({published,...v})=>v);delete y.diary;delete y.album;y.settings={coverImage:y.settings.coverImage,heroQuote:y.settings.heroQuote};return y};
 const source=x=>'window.HBK = '+JSON.stringify(publicData(x),null,2).replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029')+';\n';
 const parseSource=t=>normalize(JSON.parse(t.trim().replace(/^window\.HBK\s*=\s*/,'').replace(/;\s*$/,'')));
 return {KEYS,copy,id,esc,src,url,normalize,publicData,source,parseSource,defaults,musicDefault,cleanRich,storyHTML,paragraphHTML,categories,worldDefaults,assetPath};
})();
