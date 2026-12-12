import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {qualifyChatgptCarrierDelivery} from '../src/host/chatgptCarrierDelivery.js';

test('host attachment exact bytes do not supersede a negative qualified Core delivery decision',async()=>{
 const root=await mkdtemp(path.join(tmpdir(),'tiinex-r1-host-boundary-'));
 try {
  const filename='tiinex-044-1.handoff-package.zip';const artifact=path.join(root,filename);await writeFile(artifact,'exact verified ZIP fixture bytes');
  const base={status:'ready',humanOutput:{status:'ready',primary:{filename},normalEmissionBoundary:{canonicalFilePayloadCount:1,allowed:['package-file']}},primaryOutput:{status:'written',path:artifact,projectedFilename:filename,bytes:Buffer.byteLength('exact verified ZIP fixture bytes'),sha256:createHash('sha256').update('exact verified ZIP fixture bytes').digest('hex')},verification:{preflight:'qualified',packageInspection:'valid',roundtrip:'passed'}};
  const blocked={...base,transport:{delivery:{state:'blocked-unqualified-for-host-surface',qualificationState:'blocked',exactPackageBytesQualified:false}}};
  const verified=await qualifyChatgptCarrierDelivery(blocked,artifact);
  assert.equal(verified.status,'blocked');
  assert.equal(verified.reason,'core-delivery-not-qualified');
  const ready={...base,transport:{delivery:{state:'qualified-awaiting-host-surface',qualificationState:'qualified',packagePath:artifact,canonicalFilePayloadCount:1,exactPackageBytesQualified:true,hostSurface:{claimDeliveredAllowed:false}}}};
  const allowed=await qualifyChatgptCarrierDelivery(ready,artifact);
  assert.equal(allowed.status,'ready');
  assert.equal(allowed.sha256.length,64);
 } finally {await rm(root,{recursive:true,force:true});}
});

test('common-default receipt binds canonical filename and exact manufactured bytes, including identical re-emission',async()=>{
 const root=await mkdtemp(path.join(tmpdir(),'tiinex-compact-host-'));
 try {
  const {createHash}=await import('node:crypto');
  const filename='tiinex-044-1.handoff-package.zip';const artifact=path.join(root,filename);const bytes=Buffer.from('original qualified bytes');await writeFile(artifact,bytes);
  const primary={status:'written',path:artifact,projectedFilename:filename,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')};
  const delivery={state:'qualified-awaiting-host-surface',qualificationState:'qualified',packagePath:artifact,canonicalFilePayloadCount:1,exactPackageBytesQualified:true};
  const receipt={projection:'common-default',status:'ready',verification:{preflight:'qualified',packageInspection:'valid',roundtrip:'passed'},transport:{primary,delivery}};
  const verify=(r=receipt)=>qualifyChatgptCarrierDelivery(r,artifact);
  assert.equal((await verify()).byteIdentity,'manufacture-sha256');
  assert.equal((await verify({...receipt,transport:{primary:{...primary,status:'already-present-identical'},delivery}})).status,'ready');
  assert.equal((await verify({...receipt,transport:{primary,delivery:{...delivery,packagePath:'/other'}}})).reason,'core-delivery-not-qualified');
  assert.equal((await verify({...receipt,transport:{primary:{...primary,sha256:undefined},delivery}})).reason,'core-package-byte-identity-unresolved');
  assert.equal((await verify({...receipt,transport:{primary,delivery:{...delivery,exactPackageBytesQualified:false}}})).reason,'core-delivery-not-qualified');
  assert.equal((await verify({...receipt,transport:{primary,delivery:{...delivery,qualificationState:'blocked'}}})).reason,'core-delivery-not-qualified');
  await writeFile(artifact,Buffer.alloc(bytes.length,65));
  assert.equal((await verify()).reason,'attachment-bytes-differ-from-canonical-carrier');
 } finally {await rm(root,{recursive:true,force:true});}
});
