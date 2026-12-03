import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {qualifyChatgptCarrierDelivery} from '../src/host/chatgptCarrierDelivery.js';

test('host attachment exact bytes do not supersede a negative qualified Core delivery decision',async()=>{
 const root=await mkdtemp(path.join(tmpdir(),'tiinex-r1-host-boundary-'));
 try {
  const filename='tiinex-044-1.handoff-package.zip';const artifact=path.join(root,filename);await writeFile(artifact,'exact verified ZIP fixture bytes');
  const base={status:'ready',humanOutput:{primary:{filename}},primaryOutput:{path:artifact,projectedFilename:filename},verification:{packageInspection:'valid',roundtrip:'passed'}};
  const blocked={...base,transport:{delivery:{state:'blocked-unqualified-for-host-surface',qualificationState:'blocked',exactPackageBytesQualified:false}}};
  const verified=await qualifyChatgptCarrierDelivery(blocked,artifact);
  assert.equal(verified.status,'blocked');
  assert.equal(verified.reason,'core-delivery-not-qualified');
  const ready={...base,transport:{delivery:{state:'qualified-awaiting-host-surface',qualificationState:'qualified',exactPackageBytesQualified:true,hostSurface:{claimDeliveredAllowed:false}}}};
  const allowed=await qualifyChatgptCarrierDelivery(ready,artifact);
  assert.equal(allowed.status,'ready');
  assert.equal(allowed.sha256.length,64);
 } finally {await rm(root,{recursive:true,force:true});}
});
