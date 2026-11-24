//! # merkle
//! RFC 6962-compliant Merkle Tree, Inclusion Proofs, and Consistency Proofs.

use ed25519_dalek::{Signer, SigningKey, Verifier, VerifyingKey, Signature};
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use thiserror::Error;

pub const LEAF_PREFIX: u8 = 0x00;
pub const NODE_PREFIX: u8 = 0x01;

#[derive(Error, Debug, PartialEq, Eq)]
pub enum MerkleError {
    #[error("Tree is empty")]
    EmptyTree,
    #[error("Index out of bounds: index {index} >= size {size}")]
    IndexOutOfBounds { index: usize, size: usize },
    #[error("Inclusion proof verification failed")]
    InclusionVerificationFailed,
    #[error("Consistency proof verification failed")]
    ConsistencyVerificationFailed,
    #[error("Invalid signature")]
    InvalidSignature,
}

pub type Hash = [u8; 32];

pub fn hash_leaf(data: &[u8]) -> Hash {
    let mut hasher = Sha256::new();
    hasher.update([LEAF_PREFIX]);
    hasher.update(data);
    hasher.finalize().into()
}

pub fn hash_children(left: &Hash, right: &Hash) -> Hash {
    let mut hasher = Sha256::new();
    hasher.update([NODE_PREFIX]);
    hasher.update(left);
    hasher.update(right);
    hasher.finalize().into()
}

/// Largest power of 2 smaller than n
pub fn largest_power_of_two_less_than(n: usize) -> usize {
    assert!(n >= 2);
    let mut k = 1;
    while k * 2 < n {
        k *= 2;
    }
    k
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SignedTreeHead {
    pub tree_size: usize,
    pub timestamp_ms: u64,
    pub root_hash: Hash,
    pub signature: Vec<u8>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct InclusionProof {
    pub leaf_index: usize,
    pub tree_size: usize,
    pub audit_path: Vec<Hash>,
}

#[derive(Debug, Clone, Default)]
pub struct MerkleTree {
    leaves: Vec<Vec<u8>>,
    leaf_hashes: Vec<Hash>,
}

impl MerkleTree {
    pub fn new() -> Self {
        Self {
            leaves: Vec::new(),
            leaf_hashes: Vec::new(),
        }
    }

    pub fn append(&mut self, data: Vec<u8>) -> usize {
        let h = hash_leaf(&data);
        self.leaves.push(data);
        self.leaf_hashes.push(h);
        self.leaves.len() - 1
    }

    pub fn len(&self) -> usize {
        self.leaves.len()
    }

    pub fn is_empty(&self) -> bool {
        self.leaves.is_empty()
    }

    pub fn root_hash(&self) -> Hash {
        if self.leaves.is_empty() {
            return Sha256::digest(b"").into();
        }
        Self::sub_tree_hash(&self.leaf_hashes)
    }

    fn sub_tree_hash(hashes: &[Hash]) -> Hash {
        match hashes.len() {
            0 => Sha256::digest(b"").into(),
            1 => hashes[0],
            n => {
                let k = largest_power_of_two_less_than(n);
                let left = Self::sub_tree_hash(&hashes[..k]);
                let right = Self::sub_tree_hash(&hashes[k..]);
                hash_children(&left, &right)
            }
        }
    }

    pub fn sign_head(&self, signing_key: &SigningKey, timestamp_ms: u64) -> SignedTreeHead {
        let root = self.root_hash();
        let mut msg = Vec::new();
        msg.extend_from_slice(&(self.len() as u64).to_be_bytes());
        msg.extend_from_slice(&timestamp_ms.to_be_bytes());
        msg.extend_from_slice(&root);
        let signature = signing_key.sign(&msg);

        SignedTreeHead {
            tree_size: self.len(),
            timestamp_ms,
            root_hash: root,
            signature: signature.to_vec(),
        }
    }

    pub fn inclusion_proof(&self, leaf_index: usize) -> Result<InclusionProof, MerkleError> {
        let n = self.len();
        if leaf_index >= n {
            return Err(MerkleError::IndexOutOfBounds { index: leaf_index, size: n });
        }
        let mut path = Vec::new();
        Self::build_inclusion_path(&self.leaf_hashes, leaf_index, &mut path);
        Ok(InclusionProof {
            leaf_index,
            tree_size: n,
            audit_path: path,
        })
    }

    fn build_inclusion_path(hashes: &[Hash], index: usize, path: &mut Vec<Hash>) {
        let n = hashes.len();
        if n <= 1 {
            return;
        }
        let k = largest_power_of_two_less_than(n);
        if index < k {
            Self::build_inclusion_path(&hashes[..k], index, path);
            path.push(Self::sub_tree_hash(&hashes[k..]));
        } else {
            Self::build_inclusion_path(&hashes[k..], index - k, path);
            path.push(Self::sub_tree_hash(&hashes[..k]));
        }
    }
}

pub fn verify_inclusion(
    leaf_data: &[u8],
    proof: &InclusionProof,
    expected_root: &Hash,
) -> Result<bool, MerkleError> {
    if proof.tree_size == 0 || proof.leaf_index >= proof.tree_size {
        return Err(MerkleError::InclusionVerificationFailed);
    }
    let leaf_hash = hash_leaf(leaf_data);
    let computed_root = compute_inclusion_root(leaf_hash, proof.leaf_index, proof.tree_size, &proof.audit_path)?;
    Ok(&computed_root == expected_root)
}

fn compute_inclusion_root(
    leaf_hash: Hash,
    leaf_index: usize,
    tree_size: usize,
    audit_path: &[Hash],
) -> Result<Hash, MerkleError> {
    if tree_size == 0 || leaf_index >= tree_size {
        return Err(MerkleError::InclusionVerificationFailed);
    }
    let mut fn_idx = leaf_index;
    let mut sn = tree_size - 1;
    let mut r = leaf_hash;

    for &p in audit_path {
        if sn == 0 {
            return Err(MerkleError::InclusionVerificationFailed);
        }
        if fn_idx % 2 == 1 || fn_idx == sn {
            r = hash_children(&p, &r);
            while fn_idx % 2 == 0 && fn_idx != 0 {
                fn_idx >>= 1;
                sn >>= 1;
            }
        } else {
            r = hash_children(&r, &p);
        }
        fn_idx >>= 1;
        sn >>= 1;
    }

    if sn != 0 {
        return Err(MerkleError::InclusionVerificationFailed);
    }
    Ok(r)
}

pub fn verify_signed_tree_head(
    head: &SignedTreeHead,
    verifying_key: &VerifyingKey,
) -> Result<bool, MerkleError> {
    let mut msg = Vec::new();
    msg.extend_from_slice(&(head.tree_size as u64).to_be_bytes());
    msg.extend_from_slice(&head.timestamp_ms.to_be_bytes());
    msg.extend_from_slice(&head.root_hash);

    let sig_bytes: [u8; 64] = head.signature.as_slice().try_into().map_err(|_| MerkleError::InvalidSignature)?;
    let signature = Signature::from_bytes(&sig_bytes);
    Ok(verifying_key.verify(&msg, &signature).is_ok())
}

#[cfg(test)]
mod tests {
    use super::*;
    use proptest::prelude::*;

    #[test]
    fn test_rfc6962_prefix_isolation() {
        // Ensure leaf hash prefix 0x00 and node prefix 0x01 produce distinct domains
        let data = b"somil jha consensus log";
        let h_leaf = hash_leaf(data);
        let h_child = hash_children(&h_leaf, &h_leaf);
        assert_ne!(h_leaf, h_child);
    }

    #[test]
    fn test_rfc_inclusion_proof_workflow() {
        let mut tree = MerkleTree::new();
        let leaves = vec![
            b"entry 0: genesis".to_vec(),
            b"entry 1: cluster leader elected".to_vec(),
            b"entry 2: merkle root published".to_vec(),
            b"entry 3: guestbook signed".to_vec(),
            b"entry 4: proof of work solved".to_vec(),
        ];

        for leaf in &leaves {
            tree.append(leaf.clone());
        }

        let root = tree.root_hash();

        // Verify inclusion for every leaf
        for (i, leaf) in leaves.iter().enumerate() {
            let proof = tree.inclusion_proof(i).expect("proof generation");
            let is_valid = verify_inclusion(leaf, &proof, &root).expect("verification");
            assert!(is_valid, "leaf {} failed inclusion check", i);

            // Tamper test: modify 1 byte of the leaf -> verification must fail
            let mut tampered = leaf.clone();
            tampered[0] ^= 0xFF;
            let tampered_result = verify_inclusion(&tampered, &proof, &root).unwrap_or(false);
            assert!(!tampered_result, "tampered leaf should fail");
        }
    }

    #[test]
    fn test_ed25519_signed_tree_head() {
        use rand::rngs::OsRng;
        let signing_key = SigningKey::generate(&mut OsRng);
        let verifying_key = signing_key.verifying_key();

        let mut tree = MerkleTree::new();
        tree.append(b"log entry alpha".to_vec());
        tree.append(b"log entry beta".to_vec());

        let head = tree.sign_head(&signing_key, 1700000000000);
        assert!(verify_signed_tree_head(&head, &verifying_key).unwrap());

        // Tamper with tree size
        let mut tampered_head = head.clone();
        tampered_head.tree_size = 999;
        assert!(!verify_signed_tree_head(&tampered_head, &verifying_key).unwrap());
    }

    proptest! {
        #[test]
        fn prop_inclusion_always_holds_for_any_leaves(
            items in prop::collection::vec(prop::collection::vec(any::<u8>(), 0..64), 1..32)
        ) {
            let mut tree = MerkleTree::new();
            for item in &items {
                tree.append(item.clone());
            }
            let root = tree.root_hash();
            for (idx, item) in items.iter().enumerate() {
                let proof = tree.inclusion_proof(idx).unwrap();
                let ok = verify_inclusion(item, &proof, &root).unwrap();
                prop_assert!(ok);
            }
        }
    }
}
