import { useState, useEffect } from "react";

// ── Iris dataset (150 rows, 4 features, 3 classes) ──────────────────────────
const RAW_DATA = [
  [5.1,3.5,1.4,0.2,0],[4.9,3.0,1.4,0.2,0],[4.7,3.2,1.3,0.2,0],[4.6,3.1,1.5,0.2,0],[5.0,3.6,1.4,0.2,0],
  [5.4,3.9,1.7,0.4,0],[4.6,3.4,1.4,0.3,0],[5.0,3.4,1.5,0.2,0],[4.4,2.9,1.4,0.2,0],[4.9,3.1,1.5,0.1,0],
  [5.4,3.7,1.5,0.2,0],[4.8,3.4,1.6,0.2,0],[4.8,3.0,1.4,0.1,0],[4.3,3.0,1.1,0.1,0],[5.8,4.0,1.2,0.2,0],
  [5.7,4.4,1.5,0.4,0],[5.4,3.9,1.3,0.4,0],[5.1,3.5,1.4,0.3,0],[5.7,3.8,1.7,0.3,0],[5.1,3.8,1.5,0.3,0],
  [5.4,3.4,1.7,0.2,0],[5.1,3.7,1.5,0.4,0],[4.6,3.6,1.0,0.2,0],[5.1,3.3,1.7,0.5,0],[4.8,3.4,1.9,0.2,0],
  [5.0,3.0,1.6,0.2,0],[5.0,3.4,1.6,0.4,0],[5.2,3.5,1.5,0.2,0],[5.2,3.4,1.4,0.2,0],[4.7,3.2,1.6,0.2,0],
  [4.8,3.1,1.6,0.2,0],[5.4,3.4,1.5,0.4,0],[5.2,4.1,1.5,0.1,0],[5.5,4.2,1.4,0.2,0],[4.9,3.1,1.5,0.2,0],
  [5.0,3.2,1.2,0.2,0],[5.5,3.5,1.3,0.2,0],[4.9,3.6,1.4,0.1,0],[4.4,3.0,1.3,0.2,0],[5.1,3.4,1.5,0.2,0],
  [5.0,3.5,1.3,0.3,0],[4.5,2.3,1.3,0.3,0],[4.4,3.2,1.3,0.2,0],[5.0,3.5,1.6,0.6,0],[5.1,3.8,1.9,0.4,0],
  [4.8,3.0,1.4,0.3,0],[5.1,3.8,1.6,0.2,0],[4.6,3.2,1.4,0.2,0],[5.3,3.7,1.5,0.2,0],[5.0,3.3,1.4,0.2,0],
  [7.0,3.2,4.7,1.4,1],[6.4,3.2,4.5,1.5,1],[6.9,3.1,4.9,1.5,1],[5.5,2.3,4.0,1.3,1],[6.5,2.8,4.6,1.5,1],
  [5.7,2.8,4.5,1.3,1],[6.3,3.3,4.7,1.6,1],[4.9,2.4,3.3,1.0,1],[6.6,2.9,4.6,1.3,1],[5.2,2.7,3.9,1.4,1],
  [5.0,2.0,3.5,1.0,1],[5.9,3.0,4.2,1.5,1],[6.0,2.2,4.0,1.0,1],[6.1,2.9,4.7,1.4,1],[5.6,2.9,3.6,1.3,1],
  [6.7,3.1,4.4,1.4,1],[5.6,3.0,4.5,1.5,1],[5.8,2.7,4.1,1.0,1],[6.2,2.2,4.5,1.5,1],[5.6,2.5,3.9,1.1,1],
  [5.9,3.2,4.8,1.8,1],[6.1,2.8,4.0,1.3,1],[6.3,2.5,4.9,1.5,1],[6.1,2.8,4.7,1.2,1],[6.4,2.9,4.3,1.3,1],
  [6.6,3.0,4.4,1.4,1],[6.8,2.8,4.8,1.4,1],[6.7,3.0,5.0,1.7,1],[6.0,2.9,4.5,1.5,1],[5.7,2.6,3.5,1.0,1],
  [5.5,2.4,3.8,1.1,1],[5.5,2.4,3.7,1.0,1],[5.8,2.7,3.9,1.2,1],[6.0,2.7,5.1,1.6,1],[5.4,3.0,4.5,1.5,1],
  [6.0,3.4,4.5,1.6,1],[6.7,3.1,4.7,1.5,1],[6.3,2.3,4.4,1.3,1],[5.6,3.0,4.1,1.3,1],[5.5,2.5,4.0,1.3,1],
  [5.5,2.6,4.4,1.2,1],[6.1,3.0,4.6,1.4,1],[5.8,2.6,4.0,1.2,1],[5.0,2.3,3.3,1.0,1],[5.6,2.7,4.2,1.3,1],
  [5.7,3.0,4.2,1.2,1],[5.7,2.9,4.2,1.3,1],[6.2,2.9,4.3,1.3,1],[5.1,2.5,3.0,1.1,1],[5.7,2.8,4.1,1.3,1],
  [6.3,3.3,6.0,2.5,2],[5.8,2.7,5.1,1.9,2],[7.1,3.0,5.9,2.1,2],[6.3,2.9,5.6,1.8,2],[6.5,3.0,5.8,2.2,2],
  [7.6,3.0,6.6,2.1,2],[4.9,2.5,4.5,1.7,2],[7.3,2.9,6.3,1.8,2],[6.7,2.5,5.8,1.8,2],[7.2,3.6,6.1,2.5,2],
  [6.5,3.2,5.1,2.0,2],[6.4,2.7,5.3,1.9,2],[6.8,3.0,5.5,2.1,2],[5.7,2.5,5.0,2.0,2],[5.8,2.8,5.1,2.4,2],
  [6.4,3.2,5.3,2.3,2],[6.5,3.0,5.5,1.8,2],[7.7,3.8,6.7,2.2,2],[7.7,2.6,6.9,2.3,2],[6.0,2.2,5.0,1.5,2],
  [6.9,3.2,5.7,2.3,2],[5.6,2.8,4.9,2.0,2],[7.7,2.8,6.7,2.0,2],[6.3,2.7,4.9,1.8,2],[6.7,3.3,5.7,2.1,2],
  [7.2,3.2,6.0,1.8,2],[6.2,2.8,4.8,1.8,2],[6.1,3.0,4.9,1.8,2],[6.4,2.8,5.6,2.1,2],[7.2,3.0,5.8,1.6,2],
  [7.4,2.8,6.1,1.9,2],[7.9,3.8,6.4,2.0,2],[6.4,2.8,5.6,2.2,2],[6.3,2.8,5.1,1.5,2],[6.1,2.6,5.6,1.4,2],
  [7.7,3.0,6.1,2.3,2],[6.3,3.4,5.6,2.4,2],[6.4,3.1,5.5,1.8,2],[6.0,3.0,4.8,1.8,2],[6.9,3.1,5.4,2.1,2],
  [6.7,3.1,5.6,2.4,2],[6.9,3.1,5.1,2.3,2],[5.8,2.7,5.1,1.9,2],[6.8,3.2,5.9,2.3,2],[6.7,3.3,5.7,2.5,2],
  [6.7,3.0,5.2,2.3,2],[6.3,2.5,5.0,1.9,2],[6.5,3.0,5.2,2.0,2],[6.2,3.4,5.4,2.3,2],[5.9,3.0,5.1,1.8,2],
];

const FEATURE_NAMES = ["Sepal Length","Sepal Width","Petal Length","Petal Width"];
const CLASS_NAMES = ["Setosa","Versicolor","Virginica"];
const CLASS_COLORS = ["#4ade80","#f59e0b","#60a5fa"];

function shuffle(arr, seed = 42) {
  const a = [...arr];
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function normalize(data) {
  const n = FEATURE_NAMES.length;
  const mins = Array(n).fill(Infinity);
  const maxs = Array(n).fill(-Infinity);
  data.forEach(r => r.slice(0,n).forEach((v,i) => { mins[i]=Math.min(mins[i],v); maxs[i]=Math.max(maxs[i],v); }));
  return { norm: data.map(r => [...r.slice(0,n).map((v,i) => (v-mins[i])/(maxs[i]-mins[i]||1)), r[n]]), mins, maxs };
}

function normalizeSingle(row, mins, maxs) {
  return row.map((v,i) => (v-mins[i])/(maxs[i]-mins[i]||1));
}

function euclidean(a, b) {
  return Math.sqrt(a.reduce((s,v,i) => s+(v-b[i])**2, 0));
}
function knnPredict(trainX, trainY, x, k=3) {
  const dists = trainX.map((row,i) => ({ d: euclidean(row,x), label: trainY[i] }));
  dists.sort((a,b) => a.d-b.d);
  const counts = [0,0,0];
  dists.slice(0,k).forEach(({label}) => counts[label]++);
  return counts.indexOf(Math.max(...counts));
}

function bestSplit(X, y) {
  let best = { gini: 1, feat: 0, thr: 0 };
  for (let f = 0; f < FEATURE_NAMES.length; f++) {
    const vals = [...new Set(X.map(r=>r[f]))].sort((a,b)=>a-b);
    for (let t = 0; t < vals.length-1; t++) {
      const thr = (vals[t]+vals[t+1])/2;
      const left = y.filter((_,i) => X[i][f]<=thr);
      const right = y.filter((_,i) => X[i][f]>thr);
      const gini = (left.length*giniImpurity(left) + right.length*giniImpurity(right)) / y.length;
      if (gini < best.gini) best = {gini, feat:f, thr};
    }
  }
  return best;
}
function giniImpurity(labels) {
  const counts = [0,0,0]; labels.forEach(l=>counts[l]++);
  return 1 - counts.reduce((s,c)=>s+(c/labels.length)**2,0);
}
function majority(labels) {
  const counts = [0,0,0]; labels.forEach(l=>counts[l]++);
  return counts.indexOf(Math.max(...counts));
}
function buildStump(X,y) {
  const {feat,thr} = bestSplit(X,y);
  const leftY = y.filter((_,i)=>X[i][feat]<=thr);
  const rightY = y.filter((_,i)=>X[i][feat]>thr);
  return { feat, thr, leftClass: majority(leftY), rightClass: majority(rightY) };
}
function stumpPredict(stump,x) {
  return x[stump.feat]<=stump.thr ? stump.leftClass : stump.rightClass;
}

function buildNB(X,y) {
  const classes = [0,1,2];
  return classes.map(c => {
    const rows = X.filter((_,i)=>y[i]===c);
    const prior = rows.length/y.length;
    const means = FEATURE_NAMES.map((_,f)=>rows.reduce((s,r)=>s+r[f],0)/rows.length);
    const vars = FEATURE_NAMES.map((_,f)=>rows.reduce((s,r)=>s+(r[f]-means[f])**2,0)/rows.length+1e-9);
    return {prior,means,vars};
  });
}
function gaussianLogProb(x,mean,variance) {
  return -0.5*Math.log(2*Math.PI*variance) - (x-mean)**2/(2*variance);
}
function nbPredict(model,x) {
  const scores = model.map(({prior,means,vars})=>{
    let logP = Math.log(prior);
    x.forEach((v,i)=>logP+=gaussianLogProb(v,means[i],vars[i]));
    return logP;
  });
  return scores.indexOf(Math.max(...scores));
}

function accuracy(preds,actuals) {
  return preds.filter((p,i)=>p===actuals[i]).length/preds.length;
}
function confusionMatrix(preds,actuals) {
  const m = [[0,0,0],[0,0,0],[0,0,0]];
  preds.forEach((p,i)=>m[actuals[i]][p]++);
  return m;
}

export default function App() {
  const [splitRatio, setSplitRatio] = useState(0.8);
  const [algorithm, setAlgorithm] = useState("knn");
  const [k, setK] = useState(3);
  const [results, setResults] = useState(null);
  const [step, setStep] = useState(0);
  const [custom, setCustom] = useState([5.1,3.5,4.2,1.3]);
  const [prediction, setPrediction] = useState(null);
  const [animating, setAnimating] = useState(false);

  function runPipeline() {
    setAnimating(true);
    setStep(0);
    setPrediction(null);
    const steps = [0,1,2,3];
    steps.forEach((s,idx) => setTimeout(()=>setStep(s+1), idx*500));

    setTimeout(()=>{
      const shuffled = shuffle(RAW_DATA);
      const split = Math.floor(shuffled.length * splitRatio);
      const trainRaw = shuffled.slice(0,split);
      const testRaw = shuffled.slice(split);

      const { norm: trainNorm, mins, maxs } = normalize(trainRaw);
      const { norm: testNorm } = normalize(testRaw);

      const trainX = trainNorm.map(r=>r.slice(0,4));
      const trainY = trainNorm.map(r=>r[4]);
      const testX = testNorm.map(r=>r.slice(0,4));
      const testY = testNorm.map(r=>r[4]);

      let preds, model;
      if (algorithm === "knn") {
        preds = testX.map(x=>knnPredict(trainX,trainY,x,k));
      } else if (algorithm === "dt") {
        model = buildStump(trainX,trainY);
        preds = testX.map(x=>stumpPredict(model,x));
      } else {
        model = buildNB(trainX,trainY);
        preds = testX.map(x=>nbPredict(model,x));
      }

      const acc = accuracy(preds,testY);
      const cm = confusionMatrix(preds,testY);

      setResults({ acc, cm, trainSize: trainRaw.length, testSize: testRaw.length, preds, testY, mins, maxs, model });
      setAnimating(false);
    }, 2200);
  }

  function predict() {
    if (!results) return;
    const { mins, maxs, model } = results;
    const norm = normalizeSingle(custom, mins, maxs);
    let pred;
    if (algorithm === "knn") {
      const shuffled = shuffle(RAW_DATA);
      const split = Math.floor(shuffled.length * splitRatio);
      const trainRaw = shuffled.slice(0,split);
      const { norm: trainNorm } = normalize(trainRaw);
      const trainX = trainNorm.map(r=>r.slice(0,4));
      const trainY = trainNorm.map(r=>r[4]);
      pred = knnPredict(trainX,trainY,norm,k);
    } else if (algorithm === "dt") {
      pred = stumpPredict(model,norm);
    } else {
      pred = nbPredict(model,norm);
    }
    setPrediction(pred);
  }

  const featureDefaults = [[4.3,7.9],[2.0,4.4],[1.0,6.9],[0.1,2.5]];

  return (
    <div style={{
      minHeight:"100vh",background:"#0a0a0f",color:"#e8e8f0",
      fontFamily:"'Courier New',monospace",padding:"24px",
      backgroundImage:"radial-gradient(ellipse at 20% 20%, #0f172a 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, #0c1a0c 0%, transparent 60%)"
    }}>
      <style>{`
        .card{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:20px;}
        .btn{background:#22d3ee;color:#0a0a0f;border:none;padding:10px 24px;border-radius:8px;font-family:'Courier New',monospace;font-size:14px;font-weight:700;cursor:pointer;transition:all .2s;letter-spacing:.05em;}
        .btn:hover{background:#67e8f9;transform:translateY(-1px);}
        .btn-sm{padding:6px 14px;font-size:12px;}
        .tag{display:inline-block;padding:3px 10px;border-radius:20px;font-size:11px;font-weight:700;letter-spacing:.08em;}
        .step-dot{width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,0.15);transition:all .4s;}
        .step-dot.done{background:#4ade80;box-shadow:0 0 10px #4ade80;}
        .step-dot.active{background:#f59e0b;box-shadow:0 0 10px #f59e0b;animation:pulse 1s infinite;}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
        input[type=range]{accent-color:#22d3ee;}
        .alg-btn{background:transparent;border:1px solid rgba(255,255,255,0.15);color:#e8e8f0;padding:8px 16px;border-radius:8px;font-family:'Courier New',monospace;font-size:12px;cursor:pointer;transition:all .2s;}
        .alg-btn.active{background:#22d3ee;color:#0a0a0f;border-color:#22d3ee;font-weight:700;}
        .alg-btn:hover:not(.active){border-color:#22d3ee;color:#22d3ee;}
        .cm-cell{width:44px;height:44px;display:flex;align-items:center;justify-content:center;border-radius:6px;font-size:13px;font-weight:700;}
      `}</style>

      <div style={{textAlign:"center",marginBottom:"32px"}}>
        <div style={{fontSize:"11px",letterSpacing:".3em",color:"#22d3ee",marginBottom:"8px",textTransform:"uppercase"}}>
          Machine Learning · Supervised Classification
        </div>
        <h1 style={{margin:0,fontSize:"clamp(24px,4vw,42px)",fontWeight:900,letterSpacing:"-.02em",
          background:"linear-gradient(135deg,#e8e8f0,#22d3ee)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
          Iris Classifier
        </h1>
        <p style={{color:"rgba(255,255,255,0.4)",marginTop:"8px",fontSize:"13px"}}>
          150 samples · 4 features · 3 species
        </p>
      </div>

      <div style={{maxWidth:"900px",margin:"0 auto",display:"flex",flexDirection:"column",gap:"20px"}}>

        <div className="card" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"24px"}}>
          <div>
            <div style={{fontSize:"11px",color:"#22d3ee",letterSpacing:".15em",marginBottom:"12px"}}>ALGORITHM</div>
            <div style={{display:"flex",gap:"8px",flexWrap:"wrap"}}>
              {[["knn","k-NN"],["dt","Dec. Tree"],["nb","Naive Bayes"]].map(([val,label])=>(
                <button key={val} className={`alg-btn${algorithm===val?" active":""}`} onClick={()=>setAlgorithm(val)}>{label}</button>
              ))}
            </div>
            {algorithm==="knn" && (
              <div style={{marginTop:"14px"}}>
                <div style={{fontSize:"11px",color:"rgba(255,255,255,0.4)",marginBottom:"6px"}}>k = {k} neighbors</div>
                <input type="range" min={1} max={9} step={2} value={k} onChange={e=>setK(+e.target.value)} style={{width:"100%"}}/>
              </div>
            )}
          </div>
          <div>
            <div style={{fontSize:"11px",color:"#22d3ee",letterSpacing:".15em",marginBottom:"12px"}}>TRAIN / TEST SPLIT</div>
            <div style={{fontSize:"24px",fontWeight:700,marginBottom:"8px"}}>
              {Math.round(splitRatio*100)}
              <span style={{fontSize:"14px",color:"rgba(255,255,255,0.4)"}}>% / {100-Math.round(splitRatio*100)}%</span>
            </div>
            <input type="range" min={0.5} max={0.9} step={0.05} value={splitRatio}
              onChange={e=>setSplitRatio(+e.target.value)} style={{width:"100%"}}/>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:"11px",color:"rgba(255,255,255,0.3)",marginTop:"4px"}}>
              <span>Train: {Math.round(150*splitRatio)}</span>
              <span>Test: {150-Math.round(150*splitRatio)}</span>
            </div>
          </div>
        </div>

        <div className="card" style={{textAlign:"center"}}>
          <button className="btn" onClick={runPipeline} disabled={animating}>
            {animating ? "⟳ TRAINING..." : "▶  TRAIN MODEL"}
          </button>
          <div style={{display:"flex",justifyContent:"center",alignItems:"center",gap:"12px",marginTop:"20px"}}>
            {["Load Data","Normalize","Split","Train & Evaluate"].map((label,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:"6px"}}>
                <div className={`step-dot${step>i?" done":step===i+1?" active":""}`}/>
                <span style={{fontSize:"11px",color:step>i?"#4ade80":step===i+1?"#f59e0b":"rgba(255,255,255,0.3)",transition:"color .4s",letterSpacing:".06em"}}>
                  {label}
                </span>
                {i<3 && <span style={{color:"rgba(255,255,255,0.15)",fontSize:"10px"}}>──</span>}
              </div>
            ))}
          </div>
        </div>

        {results && (
          <>
            <div className="card">
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"16px"}}>
                <div>
                  <div style={{fontSize:"11px",color:"#22d3ee",letterSpacing:".15em"}}>TEST ACCURACY</div>
                  <div style={{fontSize:"48px",fontWeight:900,lineHeight:1,
                    color: results.acc >= 0.9 ? "#4ade80" : results.acc >= 0.7 ? "#f59e0b" : "#f87171"}}>
                    {(results.acc*100).toFixed(1)}<span style={{fontSize:"20px",fontWeight:400}}>%</span>
                  </div>
                </div>
                <div style={{textAlign:"right",fontSize:"12px",color:"rgba(255,255,255,0.4)"}}>
                  <div>✓ {results.preds.filter((p,i)=>p===results.testY[i]).length} correct</div>
                  <div>✗ {results.preds.filter((p,i)=>p!==results.testY[i]).length} wrong</div>
                  <div style={{marginTop:"4px"}}>{results.testSize} test samples</div>
                </div>
              </div>
              <div style={{height:"8px",background:"rgba(255,255,255,0.08)",borderRadius:"4px",overflow:"hidden"}}>
                <div style={{height:"100%",width:`${results.acc*100}%`,
                  background:"linear-gradient(90deg,#22d3ee,#4ade80)",borderRadius:"4px",
                  transition:"width .8s cubic-bezier(.4,0,.2,1)"}}/>
              </div>
            </div>

            <div className="card">
              <div style={{fontSize:"11px",color:"#22d3ee",letterSpacing:".15em",marginBottom:"16px"}}>CONFUSION MATRIX</div>
              <div style={{display:"flex",gap:"24px",alignItems:"flex-start",flexWrap:"wrap"}}>
                <div>
                  <div style={{display:"flex",marginBottom:"4px",paddingLeft:"80px"}}>
                    {CLASS_NAMES.map((n,i)=>(
                      <div key={i} style={{width:"48px",textAlign:"center",fontSize:"10px",color:CLASS_COLORS[i],letterSpacing:".05em"}}>
                        {n.slice(0,5)}
                      </div>
                    ))}
                  </div>
                  {results.cm.map((row,i)=>(
                    <div key={i} style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                      <div style={{width:"76px",fontSize:"10px",color:CLASS_COLORS[i],letterSpacing:".05em",textAlign:"right",paddingRight:"8px"}}>
                        {CLASS_NAMES[i].slice(0,5)}
                      </div>
                      {row.map((v,j)=>{
                        const max = Math.max(...results.cm.flat());
                        const alpha = v===0?0.05:0.1+(v/max)*0.7;
                        const isCorrect = i===j;
                        return (
                          <div key={j} className="cm-cell" style={{
                            background: isCorrect ? `rgba(74,222,128,${alpha})` : v>0 ? `rgba(248,113,113,${alpha})` : "rgba(255,255,255,0.03)",
                            border: isCorrect ? "1px solid rgba(74,222,128,0.3)" : "1px solid rgba(255,255,255,0.06)",
                            marginRight:"4px",
                            color: isCorrect ? "#4ade80" : v>0 ? "#f87171" : "rgba(255,255,255,0.2)"
                          }}>
                            {v}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                  <div style={{fontSize:"11px",color:"rgba(255,255,255,0.3)",marginTop:"8px",paddingLeft:"80px"}}>Predicted →</div>
                </div>
                <div style={{flex:1,minWidth:"180px"}}>
                  <div style={{fontSize:"11px",color:"rgba(255,255,255,0.4)",marginBottom:"10px",letterSpacing:".06em"}}>PER-CLASS ACCURACY</div>
                  {CLASS_NAMES.map((name,i)=>{
                    const total = results.cm[i].reduce((a,b)=>a+b,0);
                    const correct = results.cm[i][i];
                    const pct = total > 0 ? correct/total : 0;
                    return (
                      <div key={i} style={{marginBottom:"10px"}}>
                        <div style={{display:"flex",justifyContent:"space-between",fontSize:"12px",marginBottom:"4px"}}>
                          <span style={{color:CLASS_COLORS[i]}}>{name}</span>
                          <span style={{color:"rgba(255,255,255,0.5)"}}>{correct}/{total}</span>
                        </div>
                        <div style={{height:"5px",background:"rgba(255,255,255,0.08)",borderRadius:"3px",overflow:"hidden"}}>
                          <div style={{height:"100%",width:`${pct*100}%`,background:CLASS_COLORS[i],borderRadius:"3px",transition:"width .6s"}}/>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="card">
              <div style={{fontSize:"11px",color:"#22d3ee",letterSpacing:".15em",marginBottom:"16px"}}>PREDICT A CUSTOM SAMPLE</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:"14px",marginBottom:"16px"}}>
                {FEATURE_NAMES.map((name,i)=>(
                  <div key={i}>
                    <div style={{display:"flex",justifyContent:"space-between",fontSize:"11px",color:"rgba(255,255,255,0.4)",marginBottom:"4px"}}>
                      <span>{name}</span>
                      <span style={{color:"#e8e8f0",fontWeight:700}}>{custom[i].toFixed(1)} cm</span>
                    </div>
                    <input type="range" min={featureDefaults[i][0]} max={featureDefaults[i][1]} step={0.1}
                      value={custom[i]} onChange={e=>{
                        const c=[...custom]; c[i]=+e.target.value; setCustom(c); setPrediction(null);
                      }} style={{width:"100%"}}/>
                  </div>
                ))}
              </div>
              <div style={{display:"flex",alignItems:"center",gap:"16px",flexWrap:"wrap"}}>
                <button className="btn btn-sm" onClick={predict}>CLASSIFY</button>
                {prediction !== null && (
                  <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
                    <div style={{width:"12px",height:"12px",borderRadius:"50%",background:CLASS_COLORS[prediction],
                      boxShadow:`0 0 12px ${CLASS_COLORS[prediction]}`}}/>
                    <span style={{fontSize:"16px",fontWeight:700,color:CLASS_COLORS[prediction]}}>
                      {CLASS_NAMES[prediction]}
                    </span>
                    <span className="tag" style={{background:`${CLASS_COLORS[prediction]}20`,color:CLASS_COLORS[prediction],border:`1px solid ${CLASS_COLORS[prediction]}40`}}>
                      PREDICTED
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"14px"}}>
              {[
                {title:"Dataset",body:"Fisher's Iris: 150 labeled samples, 4 numeric features per flower, perfectly balanced across 3 species."},
                {title:"Normalization",body:"Features scaled to [0,1] using min-max scaling so no single feature dominates distance calculations."},
                {title:"Evaluation",body:"Accuracy measures overall correctness. The confusion matrix reveals class-level strengths and failure modes."},
              ].map(({title,body})=>(
                <div key={title} className="card" style={{padding:"14px"}}>
                  <div style={{fontSize:"11px",color:"#22d3ee",letterSpacing:".12em",marginBottom:"8px"}}>{title.toUpperCase()}</div>
                  <p style={{margin:0,fontSize:"12px",color:"rgba(255,255,255,0.5)",lineHeight:1.6}}>{body}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {!results && (
          <div style={{textAlign:"center",padding:"40px",color:"rgba(255,255,255,0.2)",fontSize:"13px"}}>
            Configure your algorithm above and press <span style={{color:"#22d3ee"}}>▶ TRAIN MODEL</span> to begin.
          </div>
        )}
      </div>
    </div>
  );
}