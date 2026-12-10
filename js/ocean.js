const AW=window.AsciiWave,A=AW.audio,S=AW.state,D=AW.dom;
let time=0,ctx=null,width=0,height=0,scale=1;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function resize(){const canvas=D.oceanCanvas,rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;const dpr=Math.min(1,window.devicePixelRatio||1);scale=dpr*.68;const w=Math.max(1,Math.round(rect.width*scale)),h=Math.max(1,Math.round(rect.height*scale));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;width=rect.width;height=rect.height;ctx=canvas.getContext("2d",{alpha:false,desynchronized:true});ctx.setTransform(scale,0,0,scale,0,0);}}
function energy(){const data=A.frequency,n=data.length;if(!n)return{bass:0,mid:0,high:0,level:0};let bass=0,mid=0,high=0;for(let i=0;i<n;i++){const v=data[i]/255;if(i<n*.08)bass+=v;else if(i<n*.35)mid+=v;else high+=v;}bass/=Math.max(1,n*.08);mid/=Math.max(1,n*.27);high/=Math.max(1,n*.65);return{bass,mid,high,level:(bass+mid+high)/3};}
function glow(x,y,r,color){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(.38,color.replace(/,[^,]+\)$/,",.42)"));g.addColorStop(1,"rgba(0,0,0,0)");ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}
function blob(x,y,rx,ry,rotation,color){ctx.save();ctx.translate(x,y);ctx.rotate(rotation);const g=ctx.createRadialGradient(-rx*.15,-ry*.18,0,0,0,Math.max(rx,ry));g.addColorStop(0,color);g.addColorStop(.5,color.replace(/,[^,]+\)$/,",.36)"));g.addColorStop(1,"rgba(0,0,0,0)");ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,Math.PI*2);ctx.fill();ctx.restore();}
AW.renderOcean=dt=>{if(!ctx)resize();if(!ctx||!width||!height)return;time+=Math.min(.05,dt)*(1+S.sensitivity*.12);const e=energy(),beat=clamp(e.bass*S.sensitivity,0,1);ctx.clearRect(0,0,width,height);
const bg=ctx.createLinearGradient(0,0,width,height);bg.addColorStop(0,"#071b2a");bg.addColorStop(.48,"#10142b");bg.addColorStop(1,"#090d1d");ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
const drift=Math.sin(time*.18),pulse=1+beat*.12;
blob(width*(.16+drift*.035),height*.43,width*.27*pulse,height*.74,.18,"rgba(56,183,207,.48)");
blob(width*(.47+Math.sin(time*.13)*.045),height*(.77+Math.sin(time*.21)*.025),width*.23*(1+e.mid*.1),height*.48,-.38,"rgba(245,157,62,.68)");
blob(width*(.83+Math.cos(time*.16)*.025),height*.39,width*.27,height*.67,.24,"rgba(255,178,28,.68)");
blob(width*.54,height*.13,width*.33,height*.35,-.1,"rgba(46,100,169,.27)");
glow(width*(.25+drift*.025),height*.4,width*.28,"rgba(54,207,229,"+(.10+e.high*.09)+")");
glow(width*.77,height*.68,width*.26,"rgba(255,165,55,"+(.08+e.bass*.12)+")");
// A few broad, low-frequency ribbons create depth without a costly mesh.
for(let i=0;i<3;i++){const y=height*(.62+i*.105)+Math.sin(time*.32+i*1.7)*height*(.012+beat*.025);ctx.beginPath();ctx.moveTo(-20,y);ctx.bezierCurveTo(width*.24,y-height*(.12+i*.018),width*.63,y+height*(.1+i*.012),width+20,y-height*(.025+i*.008));ctx.lineTo(width+20,height+20);ctx.lineTo(-20,height+20);ctx.closePath();const g=ctx.createLinearGradient(0,y-height*.1,0,height);g.addColorStop(0,"rgba(32,150,178,"+(.035+e.mid*.025)+")");g.addColorStop(1,"rgba(4,15,30,.16)");ctx.fillStyle=g;ctx.fill();}
const sheen=ctx.createLinearGradient(0,height*.55,width,height);sheen.addColorStop(0,"rgba(93,226,222,.025)");sheen.addColorStop(.5,"rgba(255,189,100,"+(.018+e.high*.025)+")");sheen.addColorStop(1,"rgba(91,172,222,.025)");ctx.fillStyle=sheen;ctx.fillRect(0,height*.55,width,height*.45);
};
AW.resizeOcean=resize;