// src/customChain.ts
import { type Chain, fallback, http } from "viem";

// Bật cờ này thành `true` khi deploy lên server thật có SSL và tên miền chuẩn
export const IS_PRODUCTION = true;

// 5 RPC HTTP theo đúng thứ tự ưu tiên (1 > 2 > 3 > 4 > 5)
export const RPC_URL_LIST = [
  "http://116.118.92.254:8750",
  "http://49.213.71.191:8750",
  "http://61.28.233.146:8750",
  "http://61.28.238.209:8750",
  "http://61.28.238.209:8751",
] as const;

// 5 WebSocket theo đúng thứ tự ưu tiên (1 > 2 > 3 > 4 > 5)
export const WS_URL_LIST = [
  "ws://116.118.92.254:8750/ws",
  "ws://49.213.71.191:8750/ws",
  "ws://61.28.233.146:8750/ws",
  "ws://61.28.238.209:8750/ws",
  "ws://61.28.238.209:8751/ws",
] as const;

export const WSS_RPC = WS_URL_LIST[0];
export const GO_BACKEND_RPC_URL = RPC_URL_LIST[0];

/**
 * Transport thông minh cho Viem với Failover theo thứ tự ưu tiên (Strict Priority Fallback):
 * - rank: false đảm bảo luôn ưu tiên gọi node đầu tiên (nhanh nhất).
 * - Nếu node 1 chết -> tự động chuyển sang node 2, 3, 4, 5.
 * - Khi node 1 sống lại -> tự động ưu tiên quay lại dùng node 1, không bị kẹt ở node backup chậm.
 */
export const smartFallbackTransport = fallback(
  RPC_URL_LIST.map((url) => http(url, { timeout: 3500, retryCount: 2 })),
  { rank: false }
);

// export const GO_BACKEND_RPC_URL = "https://rpc-proxy-sequoia.iqnb.com:8446";
// export const WSS_RPC = "wss://rpc-proxy-sequoia.iqnb.com:8446";

// Cấu hình các server tải file
export const DOWNLOAD_SERVER_1 = "https://lan1.iqnb.com:8083";
export const DOWNLOAD_SERVER_2 = "https://lan1.iqnb.com:8084";
// export const DOWNLOAD_SERVER_1 = "https://file-keeper-2.iqnb.com:8081";
// export const DOWNLOAD_SERVER_2 = "https://file-keeper-1.iqnb.com:8082";

// WebTransport Self-signed Certificate Hash (dùng cho môi trường Local / Non-Production)
export const WT_SERVER_CERTIFICATE_HASH = new Uint8Array([
  0x1d, 0xf2, 0x55, 0x75, 0xdc, 0x53, 0x74, 0xda, 0x35, 0x51, 0xe9, 0x03,
  0xb2, 0x1c, 0xc3, 0x52, 0x7c, 0xec, 0x23, 0x68, 0x66, 0xe6, 0x95, 0x8f,
  0x7a, 0xd8, 0x8c, 0x78, 0x93, 0xd6, 0xeb, 0xbd
]);

// Replace with your actual Chain ID 991 details
export const chain991 = {
  id: 991,
  name: "My Chain 991", // Give your network a descriptive name
  nativeCurrency: {
    name: "My Native Token",
    symbol: "MNT",
    decimals: 18,
  },
  rpcUrls: {
    default: { http: [...RPC_URL_LIST], webSocket: [...WS_URL_LIST] },
    public: { http: [...RPC_URL_LIST], webSocket: [...WS_URL_LIST] },
  },
  // Optional: Add block explorer if you have one
  // blockExplorers: {
  //   default: { name: 'MyExplorer', url: 'http://localhost:4000' },
  // },
} as const satisfies Chain;
