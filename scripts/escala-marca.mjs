// Genera la escala de marca (brand 25–950) alrededor de #E85002 en OKLCH y calcula
// contrastes WCAG 2.x. Uso: node scripts/escala-marca.mjs. Solo imprime; no escribe archivos.
// Los valores resultantes se copiaron a mano en src/styles/theme.css.
const lin=c=>{c/=255;return c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4}
const gam=x=>{x=Math.max(0,Math.min(1,x));return 255*(x<=0.0031308?12.92*x:1.055*x**(1/2.4)-0.055)}
function toOk(h){const [r,g,b]=[1,3,5].map(i=>lin(parseInt(h.slice(i,i+2),16)));
const l=Math.cbrt(0.4122214708*r+0.5363325363*g+0.0514459929*b),m=Math.cbrt(0.2119034982*r+0.6806995451*g+0.1073969566*b),s=Math.cbrt(0.0883024619*r+0.2817188376*g+0.6299787005*b);
const L=0.2104542553*l+0.793617785*m-0.0040720468*s,a=1.9779984951*l-2.428592205*m+0.4505937099*s,bb=0.0259040371*l+0.7827717662*m-0.808675766*s;
return {L,C:Math.hypot(a,bb),H:Math.atan2(bb,a)}}
function lin2(L,C,H){const a=C*Math.cos(H),b=C*Math.sin(H);const l=(L+0.3963377774*a+0.2158037573*b)**3,m=(L-0.1055613458*a-0.0638541728*b)**3,s=(L-0.0894841775*a-1.291485548*b)**3;
return [4.0767416621*l-3.3077115913*m+0.2309699292*s,-1.2684380046*l+2.6097574011*m-0.3413193965*s,-0.0041960863*l-0.7034186147*m+1.707614701*s]}
function toHex(L,C,H){let c=C;for(let i=0;i<200;i++){const v=lin2(L,c,H);if(v.every(x=>x>=-1e-4&&x<=1+1e-4))break;c*=0.99}
return '#'+lin2(L,c,H).map(x=>Math.round(gam(x)).toString(16).padStart(2,'0')).join('').toUpperCase()}
const lum=h=>{const [r,g,b]=[1,3,5].map(i=>lin(parseInt(h.slice(i,i+2),16)));return 0.2126*r+0.7152*g+0.0722*b}
export const cr=(a,b)=>{const x=lum(a),y=lum(b);return ((Math.max(x,y)+0.05)/(Math.min(x,y)+0.05))}
const o6=toOk('#E85002'),o7=toOk('#C44300');
console.log(o6,o7);
const H=o6.H;
// L por tono (ancla 600 y 700 exactos)
const Ls={25:0.985,50:0.968,100:0.935,200:0.88,300:0.81,400:0.735,500:0.665,600:o6.L,700:o7.L,800:0.445,900:0.36,950:0.235};
// C relativo al de 600
const Cf={25:0.03,50:0.08,100:0.16,200:0.30,300:0.50,400:0.72,500:0.92,600:1,700:o7.C/o6.C,800:0.82,900:0.66,950:0.45};
const out={};
for(const k in Ls){out[k]=k==600?'#E85002':k==700?'#C44300':toHex(Ls[k],o6.C*Cf[k],H)}
console.log(JSON.stringify(out,null,1));
const bg='#0A0A0A'; // fondo oscuro real del sitio (neutral-950)
for(const k in out)console.log(k,out[k],'blanco',cr(out[k],'#FFFFFF').toFixed(2),'oscuro',cr(out[k],bg).toFixed(2));
console.log('600 vs 0A0A0A',cr('#E85002','#0A0A0A'));
for (const t of ['#0A0A0A','#000000','#FFFFFF'])console.log('600 con',t,cr('#E85002',t).toFixed(2));
console.log('ncolors',cr('#E85002','#FFFFFF').toFixed(2));
