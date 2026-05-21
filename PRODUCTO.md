# CrediNode Protocol — Documento de Producto

> Oracle de crédito descentralizado con Zero-Knowledge Proofs para instituciones financieras

---

## ¿Qué problema resuelve?

Los bancos y fintechs en Latinoamérica enfrentan un problema estructural: **millones de personas son "invisibles" crediticiamente** porque no tienen historial en buró de crédito, pero sí tienen actividad económica digital y activos on-chain.

CrediNode genera un **score crediticio verificable y privado** combinando:
- Actividad blockchain (on-chain)
- Flujos económicos digitales (off-chain)
- Colateral en activos cripto (staking)

El resultado es una **API JSON lista para consumir por el core bancario**, protegida por ZK-Proofs que garantizan que los datos del usuario no se exponen.

---

## ¿Cómo funciona? (Demo)

```
Usuario conecta wallet (Sepolia/Mainnet)
        ↓
CrediNode Oracle analiza:
  • On-Chain:  balance ETH, antigüedad de wallet, interacciones DeFi
  • Off-Chain: ingresos e-commerce, flujos mensuales
  • Colateral: ETH en staking
        ↓
Algoritmo: CrediScore = w₁·R_on + w₂·F_off + w₃·C_col − Δ_risk
        ↓
ZK-Proof generada (2.6s) — el score se prueba sin revelar datos
        ↓
API JSON entregada al banco ← ESTO ES LO QUE EL BANCO INTEGRA
```

### Output que recibe el banco

```json
{
  "protocol": "CrediNode Zk-Oracle v1.0",
  "status": "Verified",
  "did": "did:ethr:0x71C765...",
  "zk_proof": {
    "valid": true,
    "proof_hash": "0x3f8a2c..."
  },
  "risk_assessment": {
    "grade": "A-",
    "recommendation": "Aprobado",
    "confidence": 0.91,
    "threshold": 700
  },
  "metrics": {
    "total_crediscore": 742,
    "max_possible": 850
  }
}
```

---

## Propuesta de valor B2B

| Problema actual del banco | Solución CrediNode |
|---|---|
| 40%+ de solicitantes sin historial | Score on-chain cubre poblaciones sin buró |
| Riesgo de exposición de datos privados | ZK-Proofs: el dato no sale del dispositivo |
| Integración costosa con múltiples burós | Una API JSON estandarizada |
| Incapacidad de evaluar activos crypto | Colateral on-chain nativo en el modelo |
| Parámetros de riesgo fijos | El banco configura w₁, w₂, w₃ y Δ a su medida |

---

## Modelo de negocio

### Opción A — SaaS por consulta
- **$0.50–$2.00 USD por score generado**
- El banco llama a la API, CrediNode cobra por uso
- Sin costos fijos para el banco

### Opción B — Licencia B2B anual
- **$15,000–$50,000 USD/año** según volumen
- Deployment en infraestructura del banco
- Soporte y customización de parámetros

### Opción C — Modelo híbrido DeFi
- Fee on-chain: 0.001 ETH por proof generada
- Treasury DAO gestiona el revenue del protocolo

---

## Grades del sistema

| Score | Grade | Recomendación | Confianza |
|---|---|---|---|
| ≥ 750 | **A** | Aprobado | 97% |
| ≥ 700 | **A-** | Aprobado | 91% |
| ≥ 650 | **B+** | Condicional | 82% |
| ≥ 600 | **B** | Condicional | 74% |
| ≥ 550 | **B-** | Revisión manual | 63% |
| ≥ 400 | **C** | Revisión manual | 45% |
| < 400 | **D** | Rechazado | 28% |

---

## Estado actual del MVP (Mayo 2026)

### Lo que ya funciona
- [x] Conexión de wallet real (MetaMask / WalletConnect)
- [x] Lectura de balance ETH en tiempo real desde Sepolia / Mainnet
- [x] Algoritmo de scoring con 4 componentes (on-chain, off-chain, colateral, riesgo)
- [x] Sliders interactivos — el banco puede ajustar pesos w₁/w₂/w₃ en vivo
- [x] Gauge SVG animado con grade crediticio
- [x] Simulación ZK-Proof con hash de 64 chars
- [x] Output JSON completo — copia con un click
- [x] Demo Mode — cualquiera puede verlo SIN MetaMask
- [x] Responsive (mobile + desktop)
- [x] Desplegado en Vercel (URL pública compartible)

### Lo que es simulado (v1 prototipo)
- Las ZK-Proofs son simuladas (hash aleatorio, no circuito real)
- Los datos off-chain (ingresos) son input manual, no conectados a APIs reales
- El wallet age y DeFi interactions son sliders, no datos on-chain reales

---

## Roadmap de mejoras

### Fase 2 — Datos reales (Q3 2026, ~2-3 meses)
- [ ] **Conectar The Graph / Alchemy** para leer wallet age y DeFi txs reales on-chain
- [ ] **Integración Plaid / Belvo** para ingresos bancarios verificados off-chain
- [ ] **WalletConnect v3** con projectId real (soporta 300+ wallets)
- [ ] Historial de scores del usuario (localStorage → IPFS)

### Fase 3 — ZK real (Q4 2026, ~3-4 meses)
- [ ] **Circuitos Circom / Noir** para ZK-Proofs criptográficas reales
- [ ] **Verificación on-chain** del proof en smart contract Solidity
- [ ] **DID:ethr** identity real vía Veramo o EthrDID
- [ ] SDK NPM para que el banco integre en 1 línea

### Fase 4 — Infraestructura bancaria (2027)
- [ ] **API REST backend** (Node.js + Express) para llamadas server-to-server
- [ ] **Dashboard de analytics** para el banco (volumen, distribución de grades)
- [ ] **Multi-chain** (Polygon, Arbitrum, Base)
- [ ] **Compliance KYC/AML** con Onfido o Jumio
- [ ] **Smart contracts auditados** por firma certificada
- [ ] **SLA y uptime garantizado** (99.9%, CloudFlare + AWS)

---

## ¿WalletConnect me da una versión "real"?

**Sí, parcialmente.** Al obtener un Project ID de https://cloud.walletconnect.com (gratis):

| Feature | Sin WalletConnect ID | Con WalletConnect ID |
|---|---|---|
| MetaMask (browser) | ✅ Funciona | ✅ Funciona |
| Coinbase Wallet | ❌ No conecta | ✅ Conecta por QR |
| Trust Wallet | ❌ No conecta | ✅ Conecta por QR |
| Rainbow / Argent / Zerion | ❌ No conecta | ✅ Conecta por QR |
| Wallets móviles en general | ❌ No conecta | ✅ Conecta por QR |
| Balance ETH real | ✅ Sí | ✅ Sí |
| ZK-Proofs criptográficas reales | ❌ Simuladas | ❌ Simuladas (hasta Fase 3) |

**Conclusión:** El WalletConnect ID hace la demo más robusta y profesional para cualquier usuario, pero las ZK-Proofs reales requieren trabajo de Fase 3 (Circom/Noir).

---

## ¿Cómo hacer el deploy en Vercel? (Checklist)

1. **Crear repo GitHub:**
   ```bash
   git init
   git add .
   git commit -m "feat: CrediNote MVP v1.0"
   git remote add origin https://github.com/tu-usuario/credinote.git
   git push -u origin main
   ```

2. **Obtener WalletConnect Project ID (opcional pero recomendado):**
   - Ir a https://cloud.walletconnect.com
   - Crear proyecto → copiar el Project ID

3. **Conectar a Vercel:**
   - vercel.com → New Project → importar tu repo GitHub
   - Framework: Vite (auto-detectado)
   - Environment Variables → agregar:
     ```
     VITE_WALLETCONNECT_PROJECT_ID = tu_project_id
     ```
   - Deploy → URL pública lista en ~2 minutos

4. **Compartir el link** y usar el botón "Ver demo interactiva sin wallet" para demos donde el cliente no tiene MetaMask.

---

## Stack tecnológico

```
Frontend:  React 18 + TypeScript 5 (strict) + Vite 6
Styling:   Tailwind CSS v3 (paleta dark banking custom)
Web3:      Wagmi v2 + RainbowKit v2 + viem v2
Queries:   TanStack Query v5
Fuentes:   DM Sans + DM Mono (Google Fonts)
Redes:     Sepolia testnet + Ethereum Mainnet
Deploy:    Vercel (SPA con rewrites)
```

---

*CrediNode Protocol — MVP v1.0 · Mayo 2026*
