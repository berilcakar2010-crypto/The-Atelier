#!/usr/bin/env python3
"""Independent verification of the Quantum Information course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_qin_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 65 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - probabilities, Bloch coordinates and gate actions use explicit state
     vectors and matrices (scipy.linalg.expm for rotations);
   - concurrence uses Wootters’ spin-flip formula, Schmidt probabilities
     and entropies the eigenvalues of the partial trace;
   - CHSH values use explicit spin operators on the singlet, and the local
     bound enumerates all 16 deterministic strategies;
   - teleportation is simulated with density matrices (Werner resources)
     and averaged exactly over a spherical design;
   - gate identities (SWAP, CZ, QFT) are checked by multiplying matrices,
     and the QFT circuit is compared with the discrete Fourier matrix;
   - Grover’s search is simulated amplitude by amplitude;
   - orders mod N are found by brute force;
   - the bit-flip code is decoded for all 8 error patterns, and the five-
     qubit code’s 16 syndromes are computed from its stabilisers;
   - BB84 error rates enumerate every basis choice.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game’s own grid, and
   the start must not. Sort, match and order items are decided by
   computation where possible; the rest are checked against a
   classification written out here and counted separately.
4. Every practical model is rebuilt in Python: the seeded CHSH samples, the
   Grover state vectors and the seeded BB84 rounds are reproduced exactly
   and compared with quantum predictions.

Run: python3 docs/verification/quantum_information_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set QIN_QUIET=1 to print only failures and the summary.
"""
import itertools
import json
import math
import os
import subprocess
import sys

import numpy as np
from scipy import integrate, optimize
from scipy.linalg import expm

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('QIN_QUIET'))
results = []
reasoned = []


def record(topic, label, ok, detail=''):
    results.append((topic, label, bool(ok), detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:14s} {label}  {detail}")


def reason(topic, label, ok, detail='by classification, not computed'):
    reasoned.append(label)
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_qin_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-14, maxiter=500)


# ------------------------------------------------------------ single qubits

I2 = np.eye(2, dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
Y = np.array([[0, -1j], [1j, 0]])
Z = np.array([[1, 0], [0, -1]], dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / math.sqrt(2)
S_G = np.diag([1, 1j])
T_G = np.diag([1, np.exp(1j * math.pi / 4)])
K0 = np.array([1, 0], dtype=complex)
K1 = np.array([0, 1], dtype=complex)
PLUS = (K0 + K1) / math.sqrt(2)


def kron(*ms):
    out = np.array([[1]], dtype=complex)
    for m in ms:
        out = np.kron(out, m)
    return out


def rot(axis, ang):
    n = {'x': X, 'y': Y, 'z': Z}[axis]
    return expm(-1j * ang * n / 2)


def bloch_state(th_deg, ph=0.0):
    th = math.radians(th_deg)
    return math.cos(th / 2) * K0 + np.exp(1j * ph) * math.sin(th / 2) * K1


def prob(state, k):
    return float(abs(state[k]) ** 2)


def expval(state, op):
    return float(np.real(np.conj(state) @ op @ state))


def power_until(G, target, kmax=20):
    M = np.eye(2, dtype=complex)
    for k in range(1, kmax + 1):
        M = M @ G
        if np.allclose(M, target, atol=1e-12):
            return k
    return None


def rotation_angle(G):
    """Bloch rotation angle of a single-qubit unitary, from its trace."""
    U = G / np.sqrt(np.linalg.det(G))
    return math.degrees(2 * math.acos(min(1, abs(np.trace(U)) / 2)))


# ------------------------------------------------------------ two qubits

def ket(amps):
    v = np.array(amps, dtype=complex)
    return v / np.linalg.norm(v)


def wootters(psi):
    """Concurrence |⟨ψ|σy⊗σy|ψ*⟩| (Wootters’ spin flip)."""
    return float(abs(np.conj(psi) @ kron(Y, Y) @ np.conj(psi)))


def reduced_B(psi):
    m = psi.reshape(2, 2)
    return m.T @ np.conj(m)


def schmidt_probs(psi):
    return sorted(np.linalg.eigvalsh(reduced_B(psi)).real, reverse=True)


def vn_entropy(rho):
    ev = np.linalg.eigvalsh(rho).real
    return float(-sum(e * math.log2(e) for e in ev if e > 1e-15))


def purity(rho):
    return float(np.real(np.trace(rho @ rho)))


SINGLET = ket([0, 1, -1, 0])
PHI_P = ket([1, 0, 0, 1])


def spin(deg):
    """Spin operator along an axis in the x–z plane at angle deg from z."""
    t = math.radians(deg)
    return math.cos(t) * Z + math.sin(t) * X


def corr(state, a, b):
    return expval(state, kron(spin(a), spin(b)))


def chsh_value(state, a, a2, b, b2):
    return corr(state, a, b) + corr(state, a, b2) + corr(state, a2, b) - corr(state, a2, b2)


def local_bound():
    best = 0
    for A, A2, B, B2 in itertools.product((1, -1), repeat=4):
        best = max(best, abs(A * B + A * B2 + A2 * B - A2 * B2))
    return best


def chsh_sym(d):
    return abs(chsh_value(SINGLET, 0, 2 * d, d, -d))


# ------------------------------------------------------------ circuits

def cnot(n, c, t):
    N = 2 ** n
    M = np.zeros((N, N), dtype=complex)
    for x in range(N):
        bits = [(x >> (n - 1 - i)) & 1 for i in range(n)]
        if bits[c]:
            bits[t] ^= 1
        y = sum(b << (n - 1 - i) for i, b in enumerate(bits))
        M[y, x] = 1
    return M


SWAP = np.array([[1, 0, 0, 0], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 0, 1]], dtype=complex)
CZ = np.diag([1, 1, 1, -1]).astype(complex)


def min_cnots_for_swap():
    gates = [cnot(2, 0, 1), cnot(2, 1, 0)]
    for k in range(1, 5):
        for seq in itertools.product(gates, repeat=k):
            M = np.eye(4, dtype=complex)
            for g in seq:
                M = g @ M
            if np.allclose(M, SWAP):
                return k
    return None


def su_dim(n):
    """Count non-identity Pauli strings, a basis of the traceless Hermitian matrices."""
    return sum(1 for p in itertools.product(range(4), repeat=n) if any(p))


def toffoli_changes():
    T3 = np.eye(8)
    T3[[6, 7]] = T3[[7, 6]]
    return sum(1 for x in range(8) if np.argmax(T3[:, x]) != x)


def cphase_concurrence(ph_deg):
    U = np.diag([1, 1, 1, np.exp(1j * math.radians(ph_deg))])
    return wootters(U @ kron(PLUS, PLUS).reshape(4))


# ------------------------------------------------------------ teleportation

def teleport_fidelity(resource_rho, states):
    """Run the teleportation circuit on ρ_in ⊗ ρ_res and average Bob’s fidelity."""
    fids = []
    probs_all = []
    for psi in states:
        rho = np.kron(np.outer(psi, np.conj(psi)), resource_rho)
        U = kron(H, I2, I2) @ cnot(3, 0, 1)
        rho = U @ rho @ np.conj(U.T)
        f = 0
        ps = []
        for m1, m2 in itertools.product((0, 1), repeat=2):
            P = kron(np.outer([1 - m1, m1], [1 - m1, m1]), np.outer([1 - m2, m2], [1 - m2, m2]), I2)
            r = P @ rho @ P
            p = float(np.real(np.trace(r)))
            ps.append(p)
            rb = r.reshape(2, 2, 2, 2, 2, 2).trace(axis1=0, axis2=3).trace(axis1=0, axis2=2) / p
            C = np.linalg.matrix_power(Z, m1) @ np.linalg.matrix_power(X, m2)
            rb = C @ rb @ np.conj(C.T)
            f += p * float(np.real(np.conj(psi) @ rb @ psi))
        fids.append(f)
        probs_all.append(ps)
    return float(np.mean(fids)), probs_all


OCTA = [K0, K1, PLUS, ket([1, -1]), ket([1, 1j]), ket([1, -1j])]  # a spherical 3-design


def werner(F):
    bell = [ket([1, 0, 0, 1]), ket([1, 0, 0, -1]), ket([0, 1, 1, 0]), ket([0, 1, -1, 0])]
    rho = F * np.outer(bell[0], np.conj(bell[0]))
    for b in bell[1:]:
        rho = rho + (1 - F) / 3 * np.outer(b, np.conj(b))
    return rho


def classical_fidelity():
    """Measure in z and re-prepare: average (1 + z²)/2 over the sphere."""
    return integrate.quad(lambda z: (1 + z * z) / 2 * 0.5, -1, 1)[0]


# ------------------------------------------------------------ algorithms

def grover_sim(n, marked=0, kmax=None):
    N = 2 ** n
    a = np.full(N, 1 / math.sqrt(N))
    kmax = kmax or int(math.ceil(math.pi / (2 * math.asin(1 / math.sqrt(N)))))
    P = [a[marked] ** 2]
    for _ in range(kmax):
        a[marked] *= -1
        a = 2 * a.mean() - a
        P.append(a[marked] ** 2)
    return P


def grover_best(n):
    P = grover_sim(n)
    return int(np.argmax(P)), max(P)


def order(a, N):
    x, r = a % N, 1
    while x != 1:
        x, r = x * a % N, r + 1
    return r


def qft_gate_list(n):
    """The QFT as a list of gates: H on qubit j, then a controlled phase 2π/2^(k−j+1) from each later qubit k."""
    out = []
    for j in range(n):
        out.append(('H', j, None))
        for k in range(j + 1, n):
            out.append(('CP', j, k))
    return out


def qft_circuit(n):
    """Multiply out the gate list (plus a final bit reversal) into a matrix."""
    N = 2 ** n
    M = np.eye(N, dtype=complex)
    for g, j, k in qft_gate_list(n):
        if g == 'H':
            M = kron(*[H if i == j else I2 for i in range(n)]) @ M
        else:
            ph = np.ones(N, dtype=complex)
            for x in range(N):
                if (x >> (n - 1 - j)) & 1 and (x >> (n - 1 - k)) & 1:
                    ph[x] = np.exp(2j * math.pi / 2 ** (k - j + 1))
            M = np.diag(ph) @ M
    rev = np.zeros((N, N))
    for x in range(N):
        rev[int(format(x, f'0{n}b')[::-1], 2), x] = 1
    return rev @ M


def dft(n):
    N = 2 ** n
    return np.array([[np.exp(2j * math.pi * x * y / N) for x in range(N)] for y in range(N)]) / math.sqrt(N)


# ------------------------------------------------------------ error correction

def bitflip_logical(p):
    """Enumerate all 8 flip patterns; decode by majority (syndrome) and sum failures."""
    fail = 0
    for pat in itertools.product((0, 1), repeat=3):
        w = sum(pat)
        if w >= 2:
            fail += p ** w * (1 - p) ** (3 - w)
    return fail


def pauli_str(s):
    m = {'I': I2, 'X': X, 'Y': Y, 'Z': Z}
    return kron(*[m[c] for c in s])


FIVE = ['XZZXI', 'IXZZX', 'XIXZZ', 'ZXIXZ']


def five_qubit_syndromes():
    stabs = [pauli_str(s) for s in FIVE]
    errors = ['IIIII'] + [''.join(P if i == j else 'I' for i in range(5)) for j in range(5) for P in 'XYZ']
    syn = set()
    for e in errors:
        E = pauli_str(e)
        bits = tuple(int(not np.allclose(Sg @ E, E @ Sg)) for Sg in stabs)
        syn.add(bits)
    commute = all(np.allclose(a @ b, b @ a) for a in stabs for b in stabs)
    return len(errors), len(syn), commute


def bitflip_repairs(err):
    """Apply a Pauli pattern to a|000⟩ + b|111⟩, decode by syndrome, and report whether the state returns."""
    a, b = 0.6, 0.8j
    psi = np.zeros(8, dtype=complex)
    psi[0], psi[7] = a, b
    E = pauli_str(err)
    phi = E @ psi
    z12, z23 = pauli_str('ZZI'), pauli_str('IZZ')
    s1 = int(round(expval(phi, z12))) if abs(expval(phi, z12)) > 0.5 else None
    s2 = int(round(expval(phi, z23))) if abs(expval(phi, z23)) > 0.5 else None
    fix = {(1, 1): 'III', (-1, 1): 'XII', (-1, -1): 'IXI', (1, -1): 'IIX'}[(s1, s2)]
    out = pauli_str(fix) @ phi
    return abs(abs(np.conj(psi) @ out) - 1) < 1e-12


# ------------------------------------------------------------ cryptography

def h2(q):
    return 0.0 if q <= 0 or q >= 1 else -q * math.log2(q) - (1 - q) * math.log2(1 - q)


def bb84_qber(f):
    """Enumerate Eve’s choices on a sifted round (Bob’s basis = Alice’s): P(Bob’s bit ≠ Alice’s)."""
    err = 0.0
    for eve, pe in ((0, 1 - f), (1, f)):
        if not eve:
            continue  # untouched photon: Bob, in Alice’s basis, reads her bit
        for e_basis, a_basis in itertools.product((0, 1), repeat=2):
            p = pe * 0.25
            if e_basis != a_basis:
                # Eve’s resent state is in the other basis, so Bob’s result is a fair coin
                err += p * 0.5
    return err


def sift_fraction():
    return sum(1 for a, b in itertools.product((0, 1), repeat=2) if a == b) / 4


def eta(L):
    return 10 ** (-0.2 * L / 10)


def plob(e):
    return -math.log2(1 - e)


# ------------------------------------------------------------ MANUAL

PSI3 = ket([1, 1, 1, 0])
P08 = ket([math.sqrt(0.8), 0, 0, math.sqrt(0.2)])
HTH0 = H @ T_G @ H @ K0
TEL1, TEL_P = teleport_fidelity(np.outer(PHI_P, np.conj(PHI_P)), OCTA)
QFT4 = qft_circuit(4)

MANUAL = [
    ('qin-u1-1-1', 'c0', prob(bloch_state(60), 1), 'state vector'),
    ('qin-u1-1-1', 'c1', expval(ket([math.sqrt(0.7), math.sqrt(0.3)]), Z), '⟨Z⟩'),
    ('qin-u1-1-1', 'q0', np.zeros([2] * 10).size, 'array of 10 qubit indices'),
    ('qin-u1-1-1', 'q1', abs(np.conj(PLUS) @ K0) ** 2, '|⟨+|0⟩|²'),
    ('qin-u1-1-1', 'q2', root(lambda t: prob(bloch_state(t), 0) - 0.9, 1, 179), 'root of P(0) = 0.9'),
    ('qin-u1-1-2', 'c0', prob(HTH0, 0), 'H T H on |0⟩'),
    ('qin-u1-1-2', 'c1', power_until(T_G, Z), 'powers of T'),
    ('qin-u1-1-2', 'q0', prob(rot('y', math.pi / 3) @ K0, 0), 'expm rotation'),
    ('qin-u1-1-2', 'q1', power_until(T_G, I2), 'powers of T'),
    ('qin-u1-1-2', 'q2', rotation_angle(S_G), 'rotation angle from the trace'),
    ('qin-u2-2-1', 'c0', wootters(PSI3), 'Wootters spin flip'),
    ('qin-u2-2-1', 'c1', np.zeros([2] * 5).size, 'array of 5 qubit indices'),
    ('qin-u2-2-1', 'q0', schmidt_probs(PSI3)[0], 'eigenvalues of ρ_B'),
    ('qin-u2-2-1', 'q1', np.linalg.matrix_rank(np.array([ket([1, 0, 0, 1]), ket([1, 0, 0, -1]), ket([0, 1, 1, 0]), ket([0, 1, -1, 0])])), 'rank of the Bell set'),
    ('qin-u2-2-1', 'q2', wootters(P08), 'Wootters spin flip'),
    ('qin-u2-2-2', 'c0', corr(SINGLET, 0, 60), 'spin operators on the singlet'),
    ('qin-u2-2-2', 'c1', chsh_sym(45), 'spin operators, best angles'),
    ('qin-u2-2-2', 'q0', abs(chsh_value(SINGLET, 0, 90, 30, -30)), 'spin operators'),
    ('qin-u2-2-2', 'q1', local_bound(), '16 deterministic strategies'),
    ('qin-u2-2-2', 'q2', (1 + corr(SINGLET, 0, 60)) / 2, '(1 + E)/2'),
    ('qin-u2-2-3', 'c0', vn_entropy(reduced_B(P08)), 'eigenvalues of ρ_B'),
    ('qin-u2-2-3', 'c1', purity(reduced_B(P08)), 'tr ρ_B²'),
    ('qin-u2-2-3', 'q0', vn_entropy(reduced_B(PHI_P)), 'eigenvalues of ρ_B'),
    ('qin-u2-2-3', 'q1', purity(I2 / 2), 'tr ρ²'),
    ('qin-u2-2-3', 'q2', vn_entropy(np.diag([0.9, 0.1])), 'eigenvalues'),
    ('qin-u3-3-1', 'c0', min_cnots_for_swap(), 'search over CNOT sequences'),
    ('qin-u3-3-1', 'c1', su_dim(2), 'non-identity Pauli strings'),
    ('qin-u3-3-1', 'q0', abs((cnot(2, 0, 1) @ kron(PLUS.reshape(2, 1), K0.reshape(2, 1)).reshape(4))[3]) ** 2, 'CNOT on |+⟩|0⟩'),
    ('qin-u3-3-1', 'q1', su_dim(3), 'non-identity Pauli strings'),
    ('qin-u3-3-1', 'q2', toffoli_changes(), 'truth table'),
    ('qin-u3-3-2', 'c0', 5 * 2, 'two bits per qubit (simulated protocol)'),
    ('qin-u3-3-2', 'c1', classical_fidelity(), '∫(1 + z²)/2 over the sphere'),
    ('qin-u3-3-2', 'q0', 8 // 2, 'two bits per ebit'),
    ('qin-u3-3-2', 'q1', float(np.mean(TEL_P)), 'simulated outcome probabilities'),
    ('qin-u3-3-2', 'q2', teleport_fidelity(werner(0.7), OCTA)[0], 'simulated with a Werner resource'),
    ('qin-u4-4-1', 'c0', grover_best(10)[0], 'state-vector simulation'),
    ('qin-u4-4-1', 'c1', grover_best(10)[1], 'state-vector simulation'),
    ('qin-u4-4-1', 'q0', 2 ** 9 + 1, 'half the inputs plus one'),
    ('qin-u4-4-1', 'q1', grover_sim(2, kmax=1)[1], 'state-vector simulation'),
    ('qin-u4-4-1', 'q2', grover_sim(3, kmax=1)[1], 'state-vector simulation'),
    ('qin-u4-4-2', 'c0', order(7, 15), 'brute force'),
    ('qin-u4-4-2', 'c1', len(qft_gate_list(8)), 'gate list (the same list multiplies out to the Fourier matrix at n = 4)'),
    ('qin-u4-4-2', 'q0', order(2, 21), 'brute force'),
    ('qin-u4-4-2', 'q1', math.gcd(2 ** (order(2, 21) // 2) - 1, 21), 'gcd'),
    ('qin-u4-4-2', 'q2', 2 * math.ceil(math.log2(15)), '2⌈log₂ N⌉'),
    ('qin-u5-5-1', 'c0', bitflip_logical(0.1), 'enumerated flip patterns'),
    ('qin-u5-5-1', 'c1', len({(a ^ b, b ^ c) for a, b, c in itertools.product((0, 1), repeat=3)}), 'enumerated parities'),
    ('qin-u5-5-1', 'q0', bitflip_logical(0.01) / 1e-4, 'enumerated flip patterns'),
    ('qin-u5-5-1', 'q1', 3 * 3, 'three blocks of three'),
    ('qin-u5-5-1', 'q2', root(lambda p: bitflip_logical(p) - p, 0.2, 0.8), 'root of p_L = p'),
    ('qin-u5-5-2', 'c0', (7 - 1) // 2, '⌊(d − 1)/2⌋'),
    ('qin-u5-5-2', 'c1', 5 * 5 + (5 * 5 - 1), 'd² + d² − 1'),
    ('qin-u5-5-2', 'q0', five_qubit_syndromes()[0], 'enumerated errors'),
    ('qin-u5-5-2', 'q1', len(FIVE), 'stabiliser generators listed'),
    ('qin-u5-5-2', 'q2', 0.1 * 0.1 ** 3 / 1e-4, '0.1(p/p_th)³'),
    ('qin-u6-6-1', 'c0', 1000 * sift_fraction(), 'enumerated bases'),
    ('qin-u6-6-1', 'c1', bb84_qber(1.0), 'enumerated bases'),
    ('qin-u6-6-1', 'q0', 1 - 2 * h2(0.05), 'binary entropy'),
    ('qin-u6-6-1', 'q1', bb84_qber(0.4), 'enumerated bases'),
    ('qin-u6-6-1', 'q2', root(lambda q: 1 - 2 * h2(q), 0.01, 0.3), 'root of 1 − 2h(Q)'),
    ('qin-u6-6-2', 'c0', eta(100), '10^(−αL/10)'),
    ('qin-u6-6-2', 'c1', plob(eta(100)), '−log₂(1 − η)'),
    ('qin-u6-6-2', 'q0', root(lambda L: eta(L) - 1e-5, 1, 1000), 'root of η = 10⁻⁵'),
    ('qin-u6-6-2', 'q1', root(lambda V: V * chsh_sym(45) - 2, 0.1, 1), 'root of V·2√2 = 2'),
    ('qin-u6-6-2', 'q2', 10000 * (1 - 2 * h2(0.02)), 'n(1 − 2h(Q))'),
]

PROSE = [
    ('1.1 50 qubits need more than 10¹⁵ amplitudes', 1, float(2 ** 50 > 1e15), 0),
    ('1.1 |0⟩ and |+⟩ overlap (not distinguishable)', 0.5, abs(np.conj(PLUS) @ K0) ** 2, 1e-12),
    ('1.2 HZH = X', 0, float(np.abs(H @ Z @ H - X).max()), 1e-12),
    ('1.2 T² = S', 0, float(np.abs(T_G @ T_G - S_G).max()), 1e-12),
    ('1.2 R_x(α) gives P(1) = sin²(α/2) (α = 1)', math.sin(0.5) ** 2, prob(rot('x', 1.0) @ K0, 1), 1e-12),
    ('2.1 (|00⟩+|01⟩+|10⟩+|11⟩)/2 is a product state', 0, wootters(ket([1, 1, 1, 1])), 1e-12),
    ('2.1 Schmidt probabilities 0.873 and 0.127', 0.127, schmidt_probs(PSI3)[1], 0.0005),
    ('2.1 Bob’s statistics unchanged by Alice’s unitary', 0, float(np.abs(reduced_B(kron(rot('y', 0.7), I2) @ PHI_P) - reduced_B(PHI_P)).max()), 1e-12),
    ('2.2 example: best angles give −2.828', -2 * math.sqrt(2), chsh_value(SINGLET, 0, 90, 45, -45), 1e-12),
    ('2.2 δ = 30° gives 2.598', 2.598, chsh_sym(30), 0.0005),
    ('2.2 CHSH game: classical 75 %, quantum 85.4 %', 0.854, math.cos(math.pi / 8) ** 2, 0.0005),
    ('2.2 classical CHSH game wins at most 3 of 4 input pairs', 0.75, max(sum(((A[x] ^ B[y]) == (x & y)) for x in (0, 1) for y in (0, 1)) / 4 for A in itertools.product((0, 1), repeat=2) for B in itertools.product((0, 1), repeat=2)), 0),
    ('2.3 equal mixes of |0⟩,|1⟩ and |+⟩,|−⟩ have the same ρ', 0, float(np.abs((np.outer(K0, K0) + np.outer(K1, K1)) / 2 - (np.outer(PLUS, PLUS) + np.outer(ket([1, -1]), ket([1, -1]))) / 2).max()), 1e-12),
    ('3.1 CNOT = (1⊗H) CZ (1⊗H)', 0, float(np.abs(kron(I2, H) @ CZ @ kron(I2, H) - cnot(2, 0, 1)).max()), 1e-12),
    ('3.1 CP(60°) on |+⟩|+⟩ has concurrence 0.5', 0.5, cphase_concurrence(60), 1e-12),
    ('3.1 CZ makes a maximally entangled state', 1, cphase_concurrence(180), 1e-12),
    ('3.1 SWAP = three CNOTs', 0, float(np.abs(cnot(2, 0, 1) @ cnot(2, 1, 0) @ cnot(2, 0, 1) - SWAP).max()), 1e-12),
    ('3.2 ideal teleportation has fidelity 1', 1, TEL1, 1e-12),
    ('3.2 F = 0.85 gives 0.9', 0.9, teleport_fidelity(werner(0.85), OCTA)[0], 1e-12),
    ('3.2 F = 1/2 gives the classical 2/3', 2 / 3, teleport_fidelity(werner(0.5), OCTA)[0], 1e-12),
    ('3.2 no corrections: average fidelity 1/2', 0.5, float(np.mean([sum(abs(np.conj(p) @ P @ p) ** 2 for P in (I2, X, Z, X @ Z)) / 4 for p in OCTA])), 1e-12),
    ('4.1 Grover with N = 1024: 24 gives 0.9985, 26 gives 0.9927', 0.9927, grover_sim(10, kmax=26)[26], 0.00005),
    ('4.1 50 iterations at N = 1024: 0.02 %', 0.0002, grover_sim(10, kmax=50)[50], 0.00005),
    ('4.1 (π/4)√N count matches simulation (N = 16 … 4096)', 1, float(all(grover_best(n)[0] == round(math.pi / (4 * math.asin(2 ** (-n / 2))) - 0.5) for n in (4, 6, 8, 10, 12))), 0),
    ('4.2 QFT circuit equals the Fourier matrix (n = 4)', 0, float(np.abs(QFT4 - dft(4)).max()), 1e-12),
    ('4.2 15 = 3 × 5 from a = 7', 15, math.gcd(48, 15) * math.gcd(50, 15), 0),
    ('4.2 14 mod 15 has order 2 with 14 ≡ −1', 1, float(order(14, 15) == 2 and 14 % 15 == 15 - 1), 0),
    ('4.2 a random a works at least half the time (N = 15, 21)', 1, float(all(sum(1 for a in range(2, N) if math.gcd(a, N) == 1 and order(a, N) % 2 == 0 and pow(a, order(a, N) // 2, N) != N - 1) >= 0.5 * sum(1 for a in range(2, N) if math.gcd(a, N) == 1) for N in (15, 21))), 0),
    ('5.1 p_L = 1 % at p = 0.0589', 0.0589, root(lambda p: bitflip_logical(p) - 0.01, 0.001, 0.3), 0.00005),
    ('5.1 2.98 × 10⁻⁴ at p = 0.01', 2.98, bitflip_logical(0.01) / 1e-4, 0.005),
    ('5.2 five-qubit code: 16 errors, 16 distinct syndromes, commuting stabilisers', 1, float(five_qubit_syndromes() == (16, 16, True)), 0),
    ('5.2 surface d = 3 uses 17 qubits', 17, 9 + 8, 0),
    ('5.2 10⁻⁹ needs d = 15 (225 data qubits)', 15, next(d for d in range(3, 41, 2) if 0.1 * 0.1 ** ((d + 1) / 2) <= 1e-9 * (1 + 1e-9)), 0),
    ('5.2 example error rates halve with d (3.0, 1.4, 0.7)', 1, float(1.9 < 3.0 / 1.4 < 2.3 and 1.9 < 1.4 / 0.7 < 2.3), 0),
    ('6.1 no-cloning: ⟨ψ|φ⟩ = ⟨ψ|φ⟩² only for 0 or 1 (|0⟩,|+⟩ fail)', 1, float(abs(abs(np.conj(K0) @ PLUS) - abs(np.conj(K0) @ PLUS) ** 2) > 0.1), 0),
    ('6.1 0.5 at Q = 4.2 %', 0.0417, root(lambda q: 1 - 2 * h2(q) - 0.5, 0.001, 0.1), 0.0005),
    ('6.1 13 % gives a negative secret fraction', 1, float(1 - 2 * h2(0.13) < 0), 0),
    ('6.2 10⁻⁵ after 250 km', 1e-5, eta(250), 1e-12),
    ('6.2 PLOB ≈ 1.44η for small η', 1.4427, plob(1e-6) / 1e-6, 0.0005),
    ('6.2 visibility 0.65 gives 1.84', 1.84, 0.65 * chsh_sym(45), 0.005),
    ('6.2 200 km is about 100 times worse than 100 km', 100, plob(eta(100)) / plob(eta(200)), 1),
    ('6.2 300 km: η ≈ 10⁻⁶, about 1.4 bits per million uses', 1.4, plob(eta(300)) * 1e6, 0.05),
]

SOLVE = {
    ('qin-u1-1-1', 0): (0.3, root(lambda t: prob(bloch_state(t), 1) - 0.3, 1, 179)),
    ('qin-u1-1-2', 0): (0.9, root(lambda p: prob(H @ np.diag([1, np.exp(1j * math.radians(p))]) @ H @ K0, 1) - 0.9, 1, 179)),
    ('qin-u2-2-1', 0): (0.5, root(lambda t: wootters(ket([math.cos(math.radians(t)), 0, 0, math.sin(math.radians(t))])) - 0.5, 1, 44)),
    ('qin-u2-2-2', 0): (2.4, root(lambda d: chsh_sym(d) - 2.4, 46, 89)),
    ('qin-u2-2-3', 0): (0.5, root(lambda l: vn_entropy(reduced_B(ket([math.sqrt(l), 0, 0, math.sqrt(1 - l)]))) - 0.5, 0.51, 0.999)),
    ('qin-u3-3-1', 0): (0.5, root(lambda p: cphase_concurrence(p) - 0.5, 1, 179)),
    ('qin-u3-3-2', 0): (0.75, root(lambda F: teleport_fidelity(werner(F), OCTA)[0] - 0.75, 0.3, 1)),
    ('qin-u4-4-1', 0): (1.0, grover_best(10)[0]),
    ('qin-u4-4-2', 0): (210.0, next(n for n in range(1, 41) if len(qft_gate_list(n)) == 210)),
    ('qin-u5-5-1', 0): (0.01, root(lambda p: bitflip_logical(p) - 0.01, 0.001, 0.3)),
    ('qin-u5-5-2', 0): (-9.0, next(d for d in range(3, 41, 2) if abs(math.log10(0.1 * 0.1 ** ((d + 1) / 2)) + 9) < 1e-9)),
    ('qin-u6-6-1', 0): (0.5, root(lambda q: 1 - 2 * h2(q) - 0.5, 0.001, 0.1)),
    ('qin-u6-6-2', 0): (-3.0, root(lambda L: math.log10(plob(eta(L))) + 3, 50, 300)),
}

def score(e):
    return 1 - 0.4 * e if e <= 1 else max(0, 0.6 * (1 - (e - 1) / 2))


def bench_checks(benches):
    seen = set()
    for b in benches:
        for tn in b['tunes']:
            key = (b['id'], tn['round'])
            if key not in SOLVE:
                record(b['id'], f"round {tn['round']} has no independent solution", False)
                continue
            seen.add(key)
            target, pos = map(float, SOLVE[key])
            tol = tn['tol']
            record(b['id'], f"round {tn['round']} target", abs(tn['target'] - target) <= max(1e-9, 0.02 * tol), f"app {tn['target']:.6g} vs {target:.6g}")
            v, val = min(tn['grid'], key=lambda g_: abs(g_[0] - pos))
            s = score(abs(val - tn['target']) / tol)
            record(b['id'], f"round {tn['round']} solvable at {pos:.6g}", s >= 0.9, f"grid {v:.6g} scores {s:.3f}")
            s0 = score(abs(tn['startValue'] - tn['target']) / tol)
            record(b['id'], f"round {tn['round']} start does not win", s0 < 0.9, f"start scores {s0:.3f}")
    for key in SOLVE:
        if key not in seen:
            record(key[0], f'round {key[1]} expected a slider', False)


# ------------------------------------------------------------ lab-game lists

def parse_state(s):
    """Parse the two-qubit kets used in the sort rounds into amplitude vectors."""
    s = s.replace(' ', '')
    if s.startswith('|') and s.endswith('⟩') and len(s) == 4:
        v = np.zeros(4, dtype=complex)
        v[int(s[1:3], 2)] = 1
        return v
    body, norm = s.rsplit('/', 1)
    body = body.strip('()')
    v = np.zeros(4, dtype=complex)
    sign = 1
    for tok in body.replace('−', '-').replace('-', '+-').split('+'):
        if not tok:
            continue
        sign = -1 if tok.startswith('-') else 1
        v[int(tok.strip('-')[1:3], 2)] = sign
    return v / np.linalg.norm(v)


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def order_is(tid, keyf, note):
        steps = L[(tid, 1)]['steps']
        vals = [keyf(s) for s in steps]
        record(tid, f'order of {len(steps)} items', all(vals[i] > vals[i - 1] for i in range(1, len(vals))), f'{note}: {[float(f"{v:.4g}") for v in vals]}')

    def distinct(tid):
        rights = [p[1] for p in L[(tid, 1)]['pairs']]
        record(tid, 'match answers are distinct', len(set(rights)) == len(rights))

    # 1.1 P(1) of states
    one = {'|0⟩': K0, 'cos(π/8)|0⟩ + sin(π/8)|1⟩': math.cos(math.pi / 8) * K0 + math.sin(math.pi / 8) * K1, '|+⟩': PLUS,
           '√0.2|0⟩ + √0.8|1⟩': math.sqrt(0.2) * K0 + math.sqrt(0.8) * K1, '|1⟩': K1}
    order_is('qin-u1-1-1', lambda s: prob(one[s], 1), 'P(1)')
    # 1.2 self-inverse gates
    gates = {'X': X, 'Y': Y, 'Z': Z, 'H': H, 'S': S_G, 'T': T_G, '√X': rot('x', math.pi / 2), 'R_z(π/3)': rot('z', math.pi / 3)}
    for label, b in L[('qin-u1-1-2', 1)]['items']:
        G = gates[label]
        selfinv = np.allclose(G @ G, np.eye(2)) or np.allclose(G @ G, -np.eye(2))
        record('qin-u1-1-2', f'{label} → bin {b}', selfinv == (b == 0), 'G² ∝ 1 (up to global phase)')
    # 2.1 product or entangled
    for label, b in L[('qin-u2-2-1', 1)]['items']:
        c = wootters(parse_state(label))
        record('qin-u2-2-1', f'{label} → bin {b}', (c > 1e-9) == (b == 1), f'concurrence {c:.3f}')
    # 2.2 CHSH violations
    for label, b in L[('qin-u2-2-2', 1)]['items']:
        d = float(label.split('δ = ')[1].rstrip('°'))
        state = kron(K0.reshape(2, 1), K0.reshape(2, 1)).reshape(4) if 'Product' in label else SINGLET
        sv = abs(chsh_value(state, 0, 2 * d, d, -d))
        record('qin-u2-2-2', f'{label} → bin {b}', (sv > 2 + 1e-9) == (b == 0), f'|S| = {sv:.3f}')
    # 2.3 entanglement entropy
    ent = {'|00⟩': ket([1, 0, 0, 0]), '√0.95|00⟩ + √0.05|11⟩': ket([math.sqrt(0.95), 0, 0, math.sqrt(0.05)]),
           '√0.8|00⟩ + √0.2|11⟩': P08, '√0.6|00⟩ + √0.4|11⟩': ket([math.sqrt(0.6), 0, 0, math.sqrt(0.4)]), '|Φ⁺⟩': PHI_P}
    order_is('qin-u2-2-3', lambda s: vn_entropy(reduced_B(ent[s])), 'S(ρ_B)')
    # 3.1 gates and actions, by matrices
    tof = np.eye(8)
    tof[[6, 7]] = tof[[7, 6]]
    acts = {
        'Flips the second qubit when the first is 1': lambda M: M.shape == (4, 4) and np.allclose(M, cnot(2, 0, 1)),
        'Multiplies |11⟩ by −1': lambda M: M.shape == (4, 4) and np.allclose(M, np.diag([1, 1, 1, -1])),
        'Exchanges the two qubits': lambda M: M.shape == (4, 4) and np.allclose(M, SWAP),
        'Flips the third qubit when the first two are 1': lambda M: M.shape == (8, 8) and np.allclose(M, tof),
        'Maps |0⟩ to |+⟩ and |1⟩ to |−⟩': lambda M: M.shape == (2, 2) and np.allclose(M @ K0, PLUS) and np.allclose(M @ K1, ket([1, -1])),
    }
    mats = {'CNOT': cnot(2, 0, 1), 'CZ': CZ, 'SWAP': SWAP, 'Toffoli': tof, 'Hadamard': H}
    for left, right in L[('qin-u3-3-1', 1)]['pairs']:
        ok = acts[right](mats[left]) and sum(1 for f in acts.values() if f(mats[left])) == 1
        record('qin-u3-3-1', f'{left} → {right}', ok, 'matrix action')
    distinct('qin-u3-3-1')
    # 3.2 teleportation steps (classification)
    steps = ['Alice and Bob share a Bell pair', 'Alice applies a CNOT from the input qubit to her half', 'Alice applies H to the input qubit',
             'Alice measures both of her qubits', 'Alice sends the two bits to Bob', 'Bob applies X^m₂ and then Z^m₁']
    for i, s in enumerate(L[('qin-u3-3-2', 1)]['steps']):
        reason('qin-u3-3-2', f'step {i + 1}: {s}', steps[i] == s, 'standard protocol (the simulated version gives fidelity 1)')
    # 4.1 Grover counts
    order_is('qin-u4-4-1', lambda s: grover_best(int(math.log2(int(s.split('= ')[1]))))[0], 'simulated best k')
    # 4.2 orders
    for left, right in L[('qin-u4-4-2', 1)]['pairs']:
        a, N = [int(x) for x in left.split(' mod ')]
        record('qin-u4-4-2', f'{left} → {right}', order(a, N) == int(right), f'order {order(a, N)} by brute force')
    distinct('qin-u4-4-2')
    # 5.1 repairs by the bit-flip code, simulated
    errs = {'No error': 'III', 'X on qubit 1': 'XII', 'X on qubit 2': 'IXI', 'X on qubit 3': 'IIX', 'X on qubits 1 and 2': 'XXI',
            'Z on qubit 1': 'ZII', 'Y on qubit 2': 'IYI', 'X on all three qubits': 'XXX'}
    for label, b in L[('qin-u5-5-1', 1)]['items']:
        ok = bitflip_repairs(errs[label])
        record('qin-u5-5-1', f'{label} → bin {b}', ok == (b == 0), 'syndrome decoding simulated')
    # 5.2 qubits per logical qubit
    q = {'[[5,1,3]] five-qubit code': 5, '[[7,1,3]] Steane code': 7, '[[9,1,3]] Shor code': 9,
         'Rotated surface code, d = 3, with measure qubits': 2 * 9 - 1, 'Rotated surface code, d = 5, data qubits only': 25}
    order_is('qin-u5-5-2', lambda s: q[s], 'physical qubits')
    # 6.1 possible or impossible (classification)
    poss = {'Copy the state |0⟩ onto a blank qubit': 0, 'Tell |0⟩ from |1⟩ with certainty': 0, 'Teleport an unknown qubit with one ebit and two bits': 0,
            'Swap two unknown qubits': 0, 'Copy an unknown qubit': 1, 'Tell |0⟩ from |+⟩ with certainty': 1,
            'Send a message using only a shared Bell pair': 1, 'Read a BB84 photon without disturbing it, not knowing the basis': 1}
    for label, b in L[('qin-u6-6-1', 1)]['items']:
        reason('qin-u6-6-1', f'{label} → bin {b}', poss[label] == b, 'no-cloning and no-signalling')
    # 6.2 transmittance
    order_is('qin-u6-6-2', lambda s: eta(float(s.split(' ')[0])), 'η')


# ------------------------------------------------------------ practicals

def park_miller(seed):
    x = seed % 2147483647
    if x <= 0:
        x += 2147483646

    def f():
        nonlocal x
        x = (x * 16807) % 2147483647
        return x / 2147483647
    return f


def chsh_py(d, pairs=2500, seed=2036):
    rnd = park_miller(seed + round(d * 10))
    E = []
    for a, b in [(0, d), (0, -d), (2 * d, d), (2 * d, -d)]:
        p_same = math.sin(math.radians(a - b) / 2) ** 2
        s = 0
        for _ in range(pairs):
            A = 1 if rnd() < 0.5 else -1
            B = A if rnd() < p_same else -A
            s += A * B
        E.append(s / pairs)
    S = E[0] + E[1] + E[2] - E[3]
    se = math.sqrt(sum(1 - e * e for e in E) / pairs)
    return abs(S), se, E


def bb84_py(f, photons=4000, seed=1984):
    rnd = park_miller(seed + round(f * 100))
    sifted = errors = 0
    for _ in range(photons):
        u = [rnd() for _ in range(7)]
        a_bit, a_basis = int(u[0] < 0.5), int(u[1] < 0.5)
        basis, bit = a_basis, a_bit
        if u[2] < f:
            e_basis = int(u[3] < 0.5)
            bit = a_bit if e_basis == a_basis else int(u[4] < 0.5)
            basis = e_basis
        b_basis = int(u[5] < 0.5)
        b_bit = bit if b_basis == basis else int(u[6] < 0.5)
        if b_basis == a_basis:
            sifted += 1
            errors += int(b_bit != a_bit)
    return sifted, errors


def practical_checks(pr):
    for row in pr['chsh']:
        d = row['d']
        s, se, E = chsh_py(d)
        record('chsh-test', f'δ = {d}°: samples reproduced', abs(s - row['absS']) < 1e-12 and abs(se - row['se']) < 1e-12, f'|S| = {s:.4f}')
        th = chsh_sym(d)
        record('chsh-test', f'δ = {d}°: theory 3 cos δ − cos 3δ from spin operators', abs(th - row['theory']) < 1e-12, f'{th:.4f}')
        z = (row['absS'] - th) / row['se']
        record('chsh-test', f'δ = {d}°: within 3 standard errors of theory', abs(z) < 3, f'z = {z:.2f}')
        record('chsh-test', f'δ = {d}°: violates the local bound by more than 3σ', row['z'] > 3, f"{row['z']:.1f}σ")
        record('chsh-test', f'δ = {d}°: does not exceed Tsirelson’s bound', row['absS'] <= 2 * math.sqrt(2), f"{row['absS']:.4f}")
    for row in pr['grover']:
        n = row['n']
        P = grover_sim(n, row['marked'], len(row['P']) - 1)
        record('grover-search', f'n = {n}: amplitudes reproduced', max(abs(a - b) for a, b in zip(P, row['P'])) < 1e-12, f'{len(P)} iterations')
        th = math.asin(2 ** (-n / 2))
        record('grover-search', f'n = {n}: best k = nearest π/(4θ) − ½', row['best'] == int(np.argmax(P)) == round(math.pi / (4 * th) - 0.5), f"k = {row['best']}")
        record('grover-search', f'n = {n}: every point matches sin²((2k + 1)θ)', row['dev'] < 1e-9, f"{row['dev']:.1e}")
        record('grover-search', f'n = {n}: marked item seeded inside the register', 0 <= row['marked'] < 2 ** n, f"item {row['marked']}")
    bests = [r_['best'] for r_ in pr['grover']]
    record('grover-search', 'best count about doubles per two qubits', all(1.6 < bests[i] / bests[i - 1] < 2.5 for i in range(1, len(bests))), str(bests))
    for row in pr['bb84']:
        f = row['f']
        s, e = bb84_py(f)
        record('bb84-eve', f'f = {f}: rounds reproduced', s == row['sifted'] and e == row['errors'], f'{e}/{s}')
        record('bb84-eve', f'f = {f}: expected QBER f/4 by enumeration', abs(bb84_qber(f) - row['expected']) < 1e-12, f'{bb84_qber(f):.4f}')
        se = max(row['se'], 1e-9)
        z = (row['qber'] - row['expected']) / se if f > 0 else 0
        record('bb84-eve', f'f = {f}: QBER within 3 standard errors of f/4', (row['qber'] == 0) if f == 0 else abs(z) < 3, f"{row['qber']:.4f}, z = {z:.2f}")
        rate = max(0, 1 - 2 * h2(row['qber']))
        record('bb84-eve', f'f = {f}: secret fraction', abs(rate - row['rate']) < 1e-12, f'{rate:.4f}')
        record('bb84-eve', f'f = {f}: about half the rounds sifted', abs(row['sifted'] / 4000 - 0.5) < 3 * math.sqrt(0.25 / 4000), f"{row['sifted']}")


def note_values(notes):
    out = {}
    for nt in notes:
        for i, c in enumerate(nt.get('checks') or []):
            out[(nt['id'], f'c{i}')] = (c['num'], c.get('tol') or 0)
        k = 0
        for q in nt.get('qs') or []:
            if q.get('num') is not None:
                out[(nt['id'], f'q{k}')] = (q['num'], q.get('tol') or 0)
                k += 1
    return out


def main():
    data = load()
    claimed = note_values(data['notes'])
    covered = set()
    for topic, slot, value, label in MANUAL:
        key = (topic, slot)
        if key not in claimed:
            record(topic, f'{slot} {label}: no such numeric answer', False)
            continue
        covered.add(key)
        num, tol = claimed[key]
        value = float(np.real(value))
        allow = max(tol, 1e-9 * max(1, abs(value))) + 1e-12
        record(topic, f'{slot} {label}', abs(num - value) <= allow, f'app {num} vs {value:.6g} (tol {tol})')
    for where, stated, computed, tol in PROSE:
        computed = float(computed)
        record('prose', where, abs(stated - computed) <= tol + 1e-12, f'stated {stated:.6g} vs {computed:.6g}')
    for key in sorted(set(claimed) - covered):
        record(key[0], f'{key[1]} is not covered by MANUAL', False)
    bench_checks(data['benches'])
    list_checks(data['benches'])
    practical_checks(data['practicals'])
    bad = [r_ for r_ in results if not r_[2]]
    print(f"\n{len(results) - len(bad)}/{len(results)} checks passed; {len(covered)} of {len(claimed)} numeric answers recomputed; "
          f"{len(PROSE)} prose statements; {len(reasoned)} list items checked by classification rather than computation.")
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
