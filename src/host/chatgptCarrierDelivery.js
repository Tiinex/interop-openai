import path from 'node:path';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

/**
 * ChatGPT-specific local attachment check. Accept the Core common-default
 * projection or full receipt; never derive lineage or human delivery from a
 * filename. Optional comparison against a prior exact manufacture-byte receipt,
 * not a second mandatory delivery operation or a recovery prerequisite. The
 * original path need not survive; only the candidate must match its pinned bytes.
 */
export async function qualifyChatgptCarrierDelivery(manufactureReceipt = {}, attachmentPath = '') {
  const compact = manufactureReceipt?.projection === 'common-default';
  const primary = compact ? manufactureReceipt?.transport?.primary : manufactureReceipt?.primaryOutput;
  const expectedFilename = String(compact ? primary?.projectedFilename || '' : manufactureReceipt?.humanOutput?.primary?.filename || '');
  const projected = String(primary?.projectedFilename || '');
  const canonicalPath = String(primary?.path || '');
  const delivered = String(attachmentPath || '');
  const deny = (reason) => Object.freeze({ status: 'blocked', reason, expectedFilename, attachmentFilename: path.basename(delivered) });
  const verification = manufactureReceipt?.verification;
  if (manufactureReceipt?.status !== 'ready' || verification?.packageInspection !== 'valid' || verification?.roundtrip !== 'passed' || verification?.preflight !== 'qualified') return deny('manufacture-not-qualified');
  const delivery = manufactureReceipt?.transport?.delivery;
  if ((compact || manufactureReceipt?.transport) && (delivery?.state !== 'qualified-awaiting-host-surface' || delivery?.qualificationState !== 'qualified' || delivery?.exactPackageBytesQualified !== true || delivery.packagePath !== canonicalPath || delivery.canonicalFilePayloadCount !== 1)) return deny('core-delivery-not-qualified');
  const normalEmission = manufactureReceipt?.humanOutput?.normalEmissionBoundary;
  if (!['written','already-present-identical'].includes(primary?.status) || (!compact && (manufactureReceipt?.humanOutput?.status !== 'ready' || normalEmission?.canonicalFilePayloadCount !== 1 || !normalEmission?.allowed?.includes('package-file')))) return deny('core-delivery-not-qualified');
  if (!expectedFilename || !canonicalPath || expectedFilename !== projected || path.basename(canonicalPath) !== expectedFilename) return deny('core-projected-filename-unresolved');
  if (path.basename(delivered) !== expectedFilename) return deny('attachment-basename-differs-from-core-projection');
  const pinnedHash = primary?.sha256;
  const pinnedLength = primary?.bytes;
  if (!/^[a-f0-9]{64}$/.test(String(pinnedHash || '')) || !Number.isSafeInteger(pinnedLength) || pinnedLength < 1) return deny('core-package-byte-identity-unresolved');
  let candidate;
  try {
    candidate = await readFile(delivered);
  } catch {
    return deny('package-bytes-unavailable');
  }
  const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');
  const candidateHash = sha256(candidate);
  if (pinnedHash !== candidateHash || candidate.byteLength !== pinnedLength) return deny('attachment-bytes-differ-from-canonical-carrier');
  return Object.freeze({ status: 'ready', expectedFilename, attachmentFilename: path.basename(delivered), bytes: candidate.byteLength, sha256: candidateHash, byteIdentity: 'manufacture-sha256', boundary: 'host-delivery-presentation-only; no semantic authority from filename; local comparison is not proof of human delivery' });
}
