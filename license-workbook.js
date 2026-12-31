// XLSX is a ZIP package. The shipped private templates use stored entries; this
// personalization step preserves original formulas, styles and native features.
// This is a visible license, not DRM or encryption.
const enc = new TextEncoder(), dec = new TextDecoder();
const crcTable = Uint32Array.from({length:256},(_,i)=>{let c=i;for(let n=0;n<8;n++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0});
function crc32(bytes){let c=0xffffffff;for(const b of bytes)c=crcTable[(c^b)&255]^(c>>>8);return (c^0xffffffff)>>>0}
function entries(bytes){
 const d=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);let p=0,out=[];
 while(p+30<=bytes.length&&d.getUint32(p,true)===0x04034b50){
  const flags=d.getUint16(p+6,true),method=d.getUint16(p+8,true),size=d.getUint32(p+18,true),n=d.getUint16(p+26,true),x=d.getUint16(p+28,true);
  if(flags&8||method!==0)throw Error('Invalid private workbook package');
  let start=p+30+n+x,end=start+size;if(end>bytes.length)throw Error('Truncated workbook');
  out.push({name:dec.decode(bytes.subarray(p+30,p+30+n)),data:bytes.subarray(start,end)});p=end;
 }
 if(!out.length)throw Error('Empty workbook');return out;
}
function zip(parts){
 let local=[],central=[],offset=0,csize=0;
 for(const {name,data} of parts){
  const nb=enc.encode(name),crc=crc32(data),h=new Uint8Array(30+nb.length),d=new DataView(h.buffer);
  d.setUint32(0,0x04034b50,true);d.setUint16(4,20,true);d.setUint16(6,0x800,true);d.setUint16(12,33,true);d.setUint32(14,crc,true);d.setUint32(18,data.length,true);d.setUint32(22,data.length,true);d.setUint16(26,nb.length,true);h.set(nb,30);
  const c=new Uint8Array(46+nb.length),v=new DataView(c.buffer);v.setUint32(0,0x02014b50,true);v.setUint16(4,20,true);v.setUint16(6,20,true);v.setUint16(8,0x800,true);v.setUint16(14,33,true);v.setUint32(16,crc,true);v.setUint32(20,data.length,true);v.setUint32(24,data.length,true);v.setUint16(28,nb.length,true);v.setUint32(42,offset,true);c.set(nb,46);
  local.push(h,data);central.push(c);offset+=h.length+data.length;csize+=c.length;
 }
 const end=new Uint8Array(22),e=new DataView(end.buffer);e.setUint32(0,0x06054b50,true);e.setUint16(8,parts.length,true);e.setUint16(10,parts.length,true);e.setUint32(12,csize,true);e.setUint32(16,offset,true);
 const result=new Uint8Array(offset+csize+22);let p=0;for(const b of [...local,...central,end]){result.set(b,p);p+=b.length}return result;
}
const escapeXml=s=>String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
function maskEmail(email){const [local='',domain='']=String(email).split('@');return (local.charAt(0)||'*')+'***@'+(domain.length>20?domain.slice(0,16)+'…':domain)}
export function personalizeWorkbook(base64,license,email){
 if(!/^EL-[0-9A-F]{16}$/.test(license))throw Error('Invalid license ID');
 const parts=entries(Uint8Array.from(atob(base64),c=>c.charCodeAt(0)));
 const styleCount=Number(dec.decode(parts.find(x=>x.name==='xl/styles.xml').data).match(/<x:cellXfs count="(\d+)"/)[1]);
 const wrapStyle=styleCount-1;
 const sheets=parts.filter(x=>/^xl\/worksheets\/sheet\d+\.xml$/.test(x.name));
 for(const part of sheets){
  let xml=dec.decode(part.data);const title=xml.match(/<x:mergeCell ref="A1:([A-Z]+)1"\s*\/>/);
  if(!title||/<x:row r="2"(?:\s|>)/.test(xml))throw Error('Unexpected template layout');
  const isGuide=xml.includes('GUIDE  /  EARNLOOP');
  const label=license+'\n'+maskEmail(email)+'\nPersonal use only. Do not redistribute.';
  const row='<x:row r="2" ht="48" customHeight="1"><x:c r="A2" s="'+wrapStyle+'" t="inlineStr"><x:is><x:t xml:space="preserve">'+escapeXml(label)+'</x:t></x:is></x:c></x:row>';
  xml=xml.replace(/<x:row r="1"[^>]*>[\s\S]*?<\/x:row>/,m=>m+row);
  xml=xml.replace(/<x:mergeCells count="(\d+)">/,(_,n)=>'<x:mergeCells count="'+(Number(n)+1)+'">').replace('</x:mergeCells>','<x:mergeCell ref="A2:'+title[1]+'2" /></x:mergeCells>');
  // Lock the instruction sheet only; data worksheets and financial year controls remain editable.
  if(isGuide){
   const pw=crypto.getRandomValues(new Uint16Array(1))[0].toString(16).padStart(4,'0').toUpperCase();
   xml=xml.replace('</x:sheetData>','</x:sheetData><x:sheetProtection password="'+pw+'" sheet="1" objects="1" scenarios="1" />');
  }
  part.data=enc.encode(xml);
 }
 return zip(parts);
}
