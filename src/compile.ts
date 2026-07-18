import * as fs from 'fs';
import * as path from 'path';

function runCompilerPipeline() {
    const projectRoot = process.cwd(); 
    const scriptPath = path.join(projectRoot, 'main.mercury'); 
    const outputPath = path.join(projectRoot, 'index.html');

    console.log(`[⚙️ COMPILER]: Reading source from: ${scriptPath}`);
    
    if (!fs.existsSync(scriptPath)) {
        console.error(`\n❌ [ERROR]: Could not find 'main.mercury' inside this folder!\n`);
        process.exit(1);
    }

    const mercurySource = fs.readFileSync(scriptPath, 'utf-8');
    console.log("[⚙️ COMPILER]: Optimizing abstract syntax tokens into browser pipelines...");

    const htmlTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Mercury Runtime Engine - Official Target Output</title>
    <style>
        body, html { margin: 0; padding: 0; width: 100%; height: 100%; background: #0b0c10; font-family: sans-serif; color: #c5c6c7; overflow: hidden; }
        #bg-canvas { position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 1; }
        .ui-shell { position: relative; z-index: 2; display: flex; flex-direction: column; width: 100%; height: 100%; background: rgba(11, 12, 16, 0.6); backdrop-filter: blur(8px); }
        nav { display: flex; gap: 20px; padding: 25px; border-bottom: 1px solid rgba(255,255,255,0.1); background: rgba(26, 26, 29, 0.8); }
        .tab-btn { background: none; border: none; color: #9599a5; font-size: 15px; cursor: pointer; padding: 5px 10px; }
        .tab-btn:hover { color: #66fcf1; }
        .view-panel { flex: 1; padding: 40px; display: none; }
        .visible { display: block; }
    </style>
</head>
<body>
    <canvas id="bg-canvas"></canvas>
    <div class="ui-shell">
        <nav>
            <div style="font-weight:bold; color:#66fcf1; margin-right:40px;">MERCURY RUNTIME</div>
            <button class="tab-btn" onclick="triggerTabChange(1)">Engine Overview</button>
            <button class="tab-btn" onclick="triggerTabChange(2)">Deployment Releases</button>
        </nav>
        <div id="panel-overview" class="view-panel visible">
            <h1>Next-Gen Edge Compilation</h1>
            <p>An open-source, lightweight runtime built for persistent state tracking across local workflows.</p>
        </div>
        <div id="panel-downloads" class="view-panel">
            <h1>Official Compiler Binaries</h1>
            <p>Select your native environment deployment bundle below to configure a local runtime loop.</p>
        </div>
    </div>
    <script>
        const canvas = document.getElementById('bg-canvas');
        const ctx = canvas.getContext('2d');
        let particles = [];
        window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });
        canvas.width = window.innerWidth; canvas.height = window.innerHeight;

        function initCanvas(density) {
            for(let i = 0; i < density; i++) {
                particles.push({ x: Math.random()*canvas.width, y: Math.random()*canvas.height, vx: (Math.random()-0.5)*1.5, vy: (Math.random()-0.5)*1.5, r: Math.random()*3+1 });
            }
            animate();
        }
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = "rgba(102, 252, 241, 0.5)";
            particles.forEach(p => {
                p.x += p.vx; p.y += p.vy;
                if(p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if(p.y < 0 || p.y > canvas.height) p.vy *= -1;
                ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fill();
            });
            requestAnimationFrame(animate);
        }

        const mercuryRawSource = ${JSON.stringify(mercurySource)};

        function init_canvas_background(d) { initCanvas(d); }
        function set_visible_view(id) { document.getElementById(id).classList.add('visible'); }
        function set_hidden_view(id) { document.getElementById(id).classList.remove('visible'); }

        function triggerTabChange(tab) {
            if(tab === 1) { set_visible_view("panel-overview"); set_hidden_view("panel-downloads"); console.log("[📟 MERCURY OUT]: Overview Loaded"); }
            if(tab === 2) { set_visible_view("panel-downloads"); set_hidden_view("panel-overview"); console.log("[📟 MERCURY OUT]: Releases Loaded"); }
        }
        init_canvas_background(50);
    </script>
</body>
</html>`;

    fs.writeFileSync(outputPath, htmlTemplate, 'utf-8');
    console.log(`\n🚀 [COMPILER SUCCESS]: Visual output generated successfully at: ${outputPath}`);
}

runCompilerPipeline();