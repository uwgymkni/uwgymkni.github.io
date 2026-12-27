ZV=open(U+'zwilling.js').read()
ZVD='''/* Zahl falsch: sagen, was vermutlich passiert ist (deute, siehe quellen/deute.js) */
function zvDeut(old){ var F=(old.rows||[]).filter(function(o){ return o.f&&typeof o.f.r==="number"; }); if(!F.length||F.length!==old.rows.length) return "";
  var V=F.map(function(o){ return zvZahl(o.inp.value); }), R=F.map(function(o){ return o.f.r; }); return F.length>1?deute(V,R):deute(V[0],R[0]); }
function zvZahl(s){ s=String(s).trim().replace(/\\s/g,"").replace(/[−–]/g,"-").replace(",","."); var m=/^(-?[\\d.]+)\\/([\\d.]+)$/.exec(s); return m?+m[1]/+m[2]:/^-?[\\d.]+$/.test(s)?+s:NaN; }
'''
def lin(q):
    q.e("function taskCard(sp,cx){\n",DEUTE+ZVD+ZV+"function taskCard(sp,cx){\n")
    q.e("  var phase=0;\n  function evaluate(){\n    if(R.twoStep&&phase===0)","  var phase=0, zvB=null;\n  function evaluate(force){\n    if(R.twoStep&&phase===0)")
    q.e("""    if(rd!==true){ fb.hidden=false; fb.className="fb"; fb.innerHTML=rd; return; }
    conclude(R.check());
  }""","""    if(rd!==true&&!force){ fb.hidden=false; fb.className="fb"; fb.innerHTML=rd; return; }
    /* Zweiter Versuch (seit 27.12.2026): erst ein Hinweis, die Lösung kommt danach */
    var zv=!EX&&!force&&!tries&&zvOK(sp)?zvSnap(R):null, dt=zv&&R.rows?zvDeut(R):"";
    if(zvB&&R.rows) R.rows.forEach(function(o){ if(o.el) o.el.classList.remove("ok","no"); });
    var res; try{ res=R.check(); }catch(err){ if(!force) throw err; res={ok:false,frac:0,msg:""}; }
    if(zv&&!res.ok){ tries=1; var R0=R; R=zvBack(sp,zv); var zm=zvMsg(sp,R0,R); R0.el.replaceWith(R.el); card.api.R=R;
      if(!dt&&!tipN&&tips.length) tipB.click();
      fb.hidden=false; fb.className="fb zv"; fb.innerHTML="<b class='v'>Noch nicht.</b> "+(dt?dt+" ":"")+(dt&&zm.indexOf("Eingaben")<0?"":zm)+" "+(tipN&&!dt?"Der Tipp hilft dir weiter. ":"")+"Du hast noch einen Versuch.";
      evB.textContent="Noch einmal auswerten"; zvB=btn("Lösung zeigen",function(){ evaluate(true); },"ghost"); evB.before(zvB); tidy(card); return; }
    if(zvB) zvB.remove();
    conclude(res);
  }""")
    q.e("function kindLog(kind,ok){","var ZV2=false;   /* erst im zweiten Anlauf richtig: zählt für die Wiederholung noch nicht als gekonnt */\nfunction kindLog(kind,ok){ if(ZV2) ok=false;")
    q.e("var gain=cx.onDone?cx.onDone(res.ok,{tips:tipN,res:res}):0;","ZV2=tries>1&&!EX; var gain=cx.onDone?cx.onDone(res.ok,{tips:tipN||(tries>1?1:0),res:res}):0; ZV2=false;")
    q.e("""        if(cx.onSol) cx.onSol();
        try{ pl.scrollIntoView({block:"nearest",behavior:"smooth"}); }catch(x){}
      },res.ok?"":"prim");""","""        if(cx.onSol) cx.onSol();
        if(!res.ok&&twB){ twB.className=twB.className.replace(/\\bprim\\b/g,"")+" prim"; twB.lastChild.textContent="Jetzt du: gleiche Art, andere Zahlen"; }
        try{ pl.scrollIntoView({block:"nearest",behavior:"smooth"}); }catch(x){}
      },res.ok?"":"prim");""")
    q.e("""if(moreB){ moreB.hidden=true; post.append(btn(IC.more+"<span>"+(cx.moreLabel||"Noch so eine")+"</span>",cx.onMore,"")); }""","""if(moreB){ moreB.hidden=true; twB=btn(IC.more+"<span>"+(cx.moreLabel||"Noch so eine")+"</span>",cx.onMore,""); post.append(twB); }""")
    q.e("function conclude(res,quiet){\n","function conclude(res,quiet){\n    var twB=null;\n")
    q.t=q.t.replace(".fb.no{",".fb.zv{border-color:var(--lvM,#C98A00);background:color-mix(in srgb,var(--lvM,#C98A00) 9%,var(--panel))}\n.fb.no{",1); q.n+=1
mod('lin',lin)
