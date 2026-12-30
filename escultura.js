// Logo da Zentrix como escultura de aço em 3D (WebGL2, sem bibliotecas).
// data-escultura="rolagem": as peças se encaixam conforme a leitura da seção.
// data-escultura="carga": as peças se encaixam quando a página abre.
// Posição e tamanho vêm do CSS (--cx, --cy, --s). Sem WebGL2, fica o logo em SVG.
(function () {
  "use strict";
  const tela = document.querySelector("canvas[data-escultura]");
  if (!tela) return;
  const g = tela.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true });
  if (!g) return;

  const FRAGMENTO = `#version 300 es
precision highp float;uniform vec2 R;uniform vec2 C;uniform float S;uniform vec2 A;uniform float E;uniform vec2 L;out vec4 o;
const vec2 T[4]=vec2[4](vec2(-.818,.992),vec2(1.242,.992),vec2(.985,.682),vec2(-1.076,.682));
const vec2 K[6]=vec2[6](vec2(-.045,.477),vec2(.250,.477),vec2(-.697,-.674),vec2(1.227,-.674),vec2(.970,-.985),vec2(-1.242,-.985));
const vec2 B[4]=vec2[4](vec2(.515,.507),vec2(.879,.507),vec2(.045,-.492),vec2(-.318,-.492));
#define P(N,V) float d=dot(p-V[0],p-V[0]);float s=1.;for(int i=0,j=N-1;i<N;j=i,i++){vec2 e=V[j]-V[i],w=p-V[i];vec2 b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.);d=min(d,dot(b,b));bvec3 q=bvec3(p.y>=V[i].y,p.y<V[j].y,e.x*w.y>e.y*w.x);if(all(q)||all(not(q)))s=-s;}return s*sqrt(d);
float pT(vec2 p){P(4,T)}float pK(vec2 p){P(6,K)}float pB(vec2 p){P(4,B)}
const float r=.022;
float ex(float d,float z,float h){vec2 w=vec2(d+r,abs(z)-h+r);return min(max(w.x,w.y),0.)+length(max(w,0.))-r;}
float map(vec3 p){vec2 k=vec2(.64,.77);float e=E;
return min(ex(pT(p.xy-vec2(e*1.5,0.)),p.z+e*.5,.30),min(ex(pK(p.xy+k*e*1.1),p.z,.30),ex(pB(p.xy-k*e*1.6),p.z-e*.9,.30)));}
vec3 nor(vec3 p){vec2 e=vec2(.0012,0);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
mat3 rot(vec2 a){float x=cos(a.x),y=sin(a.x),z=cos(a.y),w=sin(a.y);return mat3(x,0,-y,0,1,0,y,0,x)*mat3(1,0,0,0,z,w,0,-w,z);}
float g1(float x,float w){return exp(-x*x/(w*w));}
vec3 env(vec3 d){vec3 c=mix(vec3(.012,.017,.022),vec3(.13,.17,.20),smoothstep(-.7,1.,d.y));
c+=vec3(.90,1.,1.08)*smoothstep(.50,.95,d.y+.2*d.x)*.95;
c+=vec3(.80,.92,1.)*g1(d.x+.62+L.x*.25,.20)*smoothstep(-.75,.35,d.y)*1.0;
c+=vec3(.46,.56,.64)*g1(d.x-.72+L.x*.2,.30)*.8;c+=vec3(1.,.47,.18)*g1(d.x-.98+L.x*.25,.13)*smoothstep(.7,-.35,d.y)*1.5;
c+=vec3(.70,.80,.88)*g1(d.x+d.y*.75-.12+L.x*.35,.15)*.62;c+=vec3(.55,.64,.70)*g1(d.x+d.y*.75-.62+L.x*.35,.05)*.5;return c;}
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
bool bx(vec3 a,vec3 d,out float n,out float f){vec3 b=vec3(1.3+E*2.,1.05+E*1.6,.36+E),i=1./d,x=(-b-a)*i,y=(b-a)*i,u=min(x,y),v=max(x,y);n=max(max(u.x,u.y),u.z);f=min(min(v.x,v.y),v.z);return f>max(n,0.);}
void main(){vec2 q=(gl_FragCoord.xy-C)/S;mat3 m=rot(A);vec3 a=m*vec3(0,0,6.2),d=m*normalize(vec3(q,-4.4));float n,f;o=vec4(0);
if(!bx(a,d,n,f))return;float t=max(n,0.),px=1.5/S,cl=1e3,tc=t;bool hit=false;for(int i=0;i<130;i++){float s=map(a+d*t);if(s<cl){cl=s;tc=t;}if(s<.0007){hit=true;break;}t+=s*.92;if(t>f)break;}
float al=hit?1.:1.-smoothstep(0.,px,cl);if(al<.01)return;if(!hit)t=tc;vec3 p=a+d*t;vec3 N=nor(p);if(dot(N,d)>-.12)N=normalize(N-d*(dot(N,d)+.12));vec3 W=transpose(m)*N;
float br=no(vec2(dot(p.xy,vec2(.77,-.64))*150.,dot(p.xy,vec2(.64,.77))*3.+p.z*4.))-.5;
vec3 Nw=normalize(W+vec3(br*.05,br*.03,0));vec3 V=normalize(transpose(m)*d+vec3(p.x*.30+p.y*.10,-p.y*.34,0.));vec3 rf=reflect(V,Nw);
vec3 col=vec3(0);for(int i=0;i<5;i++){float k=float(i)-2.;col+=env(normalize(rf+vec3(k*.055,k*.035,0)));}col/=5.;
float fr=pow(1.-max(dot(-V,Nw),0.),4.);float ao=1.;for(int i=1;i<4;i++){float s=float(i)*.07;ao-=(s-map(p+N*s))*1.6;}ao=clamp(ao,.12,1.);
vec3 ro=reflect(d,N);float sh=1.,k=.03;for(int i=0;i<22;i++){float s=map(p+ro*k);sh=min(sh,8.*s/k+.25);if(s<.002){sh=.16;break;}k+=max(s,.02);if(k>2.4)break;}
vec3 al0=vec3(.80,.845,.875);col=col*mix(al0,vec3(1),fr)*ao*clamp(sh,.16,1.)+vec3(.014,.02,.025);
col*=1.+br*.16;col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);col=pow(clamp(col,0.,1.),vec3(1./2.05));o=vec4(col*al,al);}`;
  const VERTICE = "#version 300 es\nvoid main(){gl_Position=vec4(vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.,0,1);}";

  const programa = g.createProgram();
  [[g.VERTEX_SHADER, VERTICE], [g.FRAGMENT_SHADER, FRAGMENTO]].forEach(([tipo, fonte]) => {
    const s = g.createShader(tipo);
    g.shaderSource(s, fonte);
    g.compileShader(s);
    g.attachShader(programa, s);
  });
  g.linkProgram(programa);
  if (!g.getProgramParameter(programa, g.LINK_STATUS)) return;
  g.useProgram(programa);
  const u = {};
  ["R", "C", "S", "A", "E", "L"].forEach((n) => (u[n] = g.getUniformLocation(programa, n)));

  const palco = tela.parentElement;
  const secao = tela.closest("section");
  const passos = secao ? Array.from(secao.querySelectorAll("li")) : [];
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const porRolagem = tela.dataset.escultura === "rolagem";
  const ABERTO = porRolagem ? 0.62 : 0.85;
  const NITIDO = 2; // resolução do quadro parado
  let movel = Math.min(1.5, Math.max(1, devicePixelRatio)); // resolução em movimento
  let visivel = !porRolagem;
  let rodando = false;
  let inicio = 0;
  let ultimo = 0;
  let lentos = 0;
  let abertura = calmo ? 0 : ABERTO;
  let luz = [0, 0];
  let alvoLuz = [0, 0];

  function desenhar(q) {
    const w = tela.clientWidth;
    const h = tela.clientHeight;
    const css = getComputedStyle(tela);
    const v = (n) => parseFloat(css.getPropertyValue(n));
    if (tela.width !== Math.round(w * q) || tela.height !== Math.round(h * q)) {
      tela.width = Math.round(w * q);
      tela.height = Math.round(h * q);
      g.viewport(0, 0, tela.width, tela.height);
    }
    const lado = Math.min(w * v("--s"), h * 0.36) * q;
    g.uniform2f(u.R, tela.width, tela.height);
    g.uniform2f(u.C, tela.width * v("--cx"), tela.height * (1 - v("--cy")));
    g.uniform1f(u.S, lado * 1.008);
    g.uniform2f(u.A, -0.56 + luz[0] * 0.16 + abertura * 0.35, 0.27 + luz[1] * 0.1);
    g.uniform1f(u.E, abertura);
    g.uniform2f(u.L, luz[0], luz[1]);
    g.drawArrays(g.TRIANGLES, 0, 3);
  }

  function alvoAbertura(t) {
    if (calmo) return 0;
    if (!porRolagem) return ABERTO * Math.pow(1 - Math.min(1, (t - inicio) / 1700), 4);
    const primeiro = passos[0].getBoundingClientRect().top;
    const fim = passos[passos.length - 1].getBoundingClientRect().top;
    const linha = innerHeight * 0.62; // o encaixe termina quando o último passo chega aqui
    const k = Math.min(1, Math.max(0, (linha - primeiro) / (fim - primeiro)));
    return ABERTO * (1 - k);
  }

  function quadro(t) {
    if (!inicio) inicio = t;
    if (ultimo && t - ultimo > 45 && ++lentos > 5 && movel > 0.5) {
      movel *= 0.7;
      lentos = 0;
    }
    ultimo = t;
    const alvo = alvoAbertura(t);
    abertura += (alvo - abertura) * (porRolagem ? 0.14 : 1);
    luz = luz.map((x, i) => x + (alvoLuz[i] - x) * 0.07);
    const falta = Math.abs(alvo - abertura) + Math.abs(alvoLuz[0] - luz[0]) + Math.abs(alvoLuz[1] - luz[1]);
    const carregando = !porRolagem && !calmo && t - inicio < 1700;
    if (visivel && (falta > 0.002 || carregando)) {
      desenhar(movel);
      requestAnimationFrame(quadro);
    } else {
      // Placas lentas ficam na resolução baixa também no quadro final.
      if (visivel) desenhar(movel < 0.8 ? 1 : NITIDO);
      rodando = false;
      ultimo = 0;
    }
  }

  function acordar() {
    if (rodando || !visivel) return;
    rodando = true;
    requestAnimationFrame(quadro);
  }

  function marcarPassos() {
    passos.forEach((p) => p.classList.toggle("on", p.getBoundingClientRect().top < innerHeight * 0.65));
  }

  document.documentElement.classList.add("com3d");
  tela.addEventListener("webglcontextlost", () => document.documentElement.classList.remove("com3d"));
  addEventListener("resize", acordar);
  if (porRolagem) {
    new IntersectionObserver((e) => {
      visivel = e[e.length - 1].isIntersecting;
      marcarPassos();
      acordar();
    }, { rootMargin: "200px" }).observe(palco);
    addEventListener("scroll", () => {
      if (!visivel) return;
      marcarPassos();
      acordar();
    }, { passive: true });
    marcarPassos();
  }
  if (!calmo && matchMedia("(hover: hover)").matches) {
    (secao || document.body).addEventListener("pointermove", (e) => {
      alvoLuz = [(e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2];
      acordar();
    });
  }
  acordar();
})();
