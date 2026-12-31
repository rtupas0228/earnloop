from pathlib import Path
import sys, zipfile, re, xml.etree.ElementTree as E
root=Path(sys.argv[1])
ns={'x':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
for i in range(8):
 with zipfile.ZipFile(root/f'{i}-original.xlsx') as src,zipfile.ZipFile(root/f'{i}-licensed.xlsx') as dst:
  assert dst.testzip() is None
  assert set(src.namelist())==set(dst.namelist())
  styles=E.fromstring(dst.read('xl/styles.xml'))
  stylecount=len(styles.find('x:cellXfs',ns))
  for name in src.namelist():
   old=src.read(name);new=dst.read(name)
   if not re.fullmatch(r'xl/worksheets/sheet\d+\.xml',name):
    assert old==new,(i,name)
    continue
   a,b=E.fromstring(old),E.fromstring(new)
   cell=b.find('x:sheetData/x:row[@r="2"]/x:c[@r="A2"]',ns)
   assert cell is not None
   assert int(cell.get('s'))<stylecount
   assert 'EL-0123456789ABCDEF' in ''.join(cell.itertext())
   assert 'b***@example.test' in ''.join(cell.itertext())
   assert 'buyer@example.test' not in ''.join(cell.itertext())
   assert b.find('x:mergeCells/x:mergeCell[@ref="A2:'+a.find('x:mergeCells/x:mergeCell',ns).get('ref').split(':')[1][:-1]+'2"]',ns) is not None
   guide='GUIDE  /  EARNLOOP' in old.decode()
   assert (b.find('x:sheetProtection',ns) is not None)==guide
   assert [E.tostring(x) for x in a.findall('.//x:f',ns)]==[E.tostring(x) for x in b.findall('.//x:f',ns)]
   for row in a.findall('x:sheetData/x:row',ns):
    assert E.tostring(row)==E.tostring(b.find('x:sheetData/x:row[@r="'+row.get('r')+'"]',ns))
   assert b.find('x:sheetData',ns) is not None
print('PASS: all 8 XLSX ZIPs/CRC, every sheet license and merged row, guide protection only, all existing cells/formulas and unrelated package parts preserved')
