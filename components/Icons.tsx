type P = { size?: number };
const base = (size: number) => ({ width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true });

export const ArrowRight = ({ size = 18 }: P) => (<svg {...base(size)}><path d="M4 12h16M14 6l6 6-6 6" /></svg>);
export const ArrowUpRight = ({ size = 18 }: P) => (<svg {...base(size)}><path d="M7 17 17 7M8 7h9v9" /></svg>);
export const ArrowLeft = ({ size = 18 }: P) => (<svg {...base(size)}><path d="M20 12H4M10 6l-6 6 6 6" /></svg>);
export const Chevron = ({ size = 16 }: P) => (<svg {...base(size)}><path d="m6 9 6 6 6-6" /></svg>);
export const Close = ({ size = 20 }: P) => (<svg {...base(size)}><path d="M6 6l12 12M18 6 6 18" /></svg>);
export const Phone = ({ size = 18 }: P) => (<svg {...base(size)}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>);
export const Mail = ({ size = 18 }: P) => (<svg {...base(size)}><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m3 7 9 6 9-6" /></svg>);
export const Pin = ({ size = 18 }: P) => (<svg {...base(size)}><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21Z" /><circle cx="12" cy="9.500" r="2.5" /></svg>);
export const Check = ({ size = 18 }: P) => (<svg {...base(size)}><path d="m5 12.5 4.500 4.500L19 7.500" /></svg>);
export const Search = ({ size = 18 }: P) => (<svg {...base(size)}><circle cx="11" cy="11" r="6.500" /><path d="m20 20-4-4" /></svg>);

export const Instagram = ({ size = 18 }: P) => (<svg {...base(size)}><rect x="3.500" y="3.500" width="17" height="17" rx="4.500" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r=".6" fill="currentColor" /></svg>);
export const Facebook = ({ size = 18 }: P) => (<svg {...base(size)}><path d="M14 8.500V7a1.500 1.500 0 0 1 1.500-1.500H17V2.500h-2.500A4 4 0 0 0 10.500 6.500v2H8v3h2.500v10h3.500v-10h2.500l.5-3H14Z" /></svg>);
export const LinkedIn = ({ size = 18 }: P) => (<svg {...base(size)}><rect x="3.500" y="3.500" width="17" height="17" rx="2" /><path d="M8 10.500V16.500M8 7.600v.1M12 16.500v-6M12 13a2.250 2.250 0 0 1 4.500 0v3.500" /></svg>);
export const WhatsApp = ({ size = 22 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12.040 2a9.900 9.900 0 0 0-8.480 15.020L2 22l5.130-1.500A9.900 9.900 0 1 0 12.040 2Zm0 1.800a8.100 8.100 0 1 1-4.300 14.960l-.300-.190-3.020.880.900-2.940-.200-.310A8.100 8.100 0 0 1 12.040 3.800Zm-3.300 3.900c-.180 0-.470.070-.720.340-.250.270-.950.930-.950 2.260 0 1.330.970 2.620 1.110 2.800.140.180 1.880 3 4.640 4.090 2.290.900 2.760.720 3.260.680.500-.050 1.600-.650 1.830-1.290.230-.630.230-1.170.160-1.290-.070-.110-.250-.180-.520-.320-.270-.140-1.600-.790-1.850-.880-.250-.090-.430-.140-.610.140-.180.270-.700.880-.860 1.060-.160.180-.320.200-.590.070-.270-.140-1.150-.420-2.180-1.350-.810-.720-1.350-1.610-1.510-1.880-.160-.270-.020-.420.120-.550.120-.120.270-.320.410-.480.140-.160.180-.270.270-.450.090-.180.050-.340-.020-.480-.070-.140-.600-1.490-.840-2.030-.220-.530-.440-.460-.610-.460l-.540-.010Z" />
  </svg>
);
