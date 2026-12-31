import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import workbooks from './workbooks.js';
import {personalizeWorkbook} from './license-workbook.js';
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'earnloop-test-'));
try{for(let i=0;i<workbooks.length;i++){
 const f=workbooks[i],original=Buffer.from(f.base64,'base64');
 fs.writeFileSync(path.join(dir,i+'-original.xlsx'),original);
 fs.writeFileSync(path.join(dir,i+'-licensed.xlsx'),personalizeWorkbook(f.base64,'EL-0123456789ABCDEF','buyer@example.test'));
}
const check=spawnSync('python3',[new URL('./verify-licensed-workbooks.py',import.meta.url).pathname,dir],{stdio:'inherit'});
if(check.status!==0)process.exitCode=1;
if(process.env.LICENSE_TEST_SAMPLE)fs.copyFileSync(path.join(dir,'0-licensed.xlsx'),process.env.LICENSE_TEST_SAMPLE);
}finally{fs.rmSync(dir,{recursive:true,force:true})}
