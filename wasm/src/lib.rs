//! # workbench-wasm
//! WebAssembly bindings for running deterministic Raft simulations and Merkle verifications in-browser.

use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn wasm_status() -> String {
    "Crucible WASM simulation & Merkle verifier online".into()
}
