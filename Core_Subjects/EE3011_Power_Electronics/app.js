// EE3011: Power Electronics Master Interactive Portal JavaScript

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize KaTeX Math Rendering
    renderMath();

    // 2. Initialize Navigation and View Toggles
    initNavigation();
    initViewModeToggle();
    initAccordions();

    // 3. Initialize Interactive Canvas Simulators for all 30 lectures
    for (let i = 1; i <= 30; i++) {
        initSim1(i);
        initSim2(i);
        initSim3(i);
        initSim4(i);
    }
});

function renderMath() {
    try {
        if (window.renderMathInElement) {
            window.renderMathInElement(document.body, {
                delimiters: [
                    { left: "$$", right: "$$", display: true },
                    { left: "$", right: "$", display: false },
                    { left: "\(", right: "\)", display: false },
                    { left: "\[", right: "\]", display: true }
                ]
            });
        }
    } catch (e) {
        console.error("KaTeX render error:", e);
    }
}

// Sidebar Lecture Navigation
function initNavigation() {
    const lectureItems = document.querySelectorAll(".lecture-item");
    const lecturePages = document.querySelectorAll(".lecture-page");
    const titleEl = document.getElementById("current-lecture-title");
    const subtitleEl = document.getElementById("current-lecture-subtitle");

    lectureItems.forEach(item => {
        item.addEventListener("click", () => {
            const lecNum = item.getAttribute("data-lecture");
            
            // Active sidebar item update
            lectureItems.forEach(i => i.classList.remove("active"));
            item.classList.add("active");

            // Page visibility update
            lecturePages.forEach(p => p.classList.remove("active"));
            const targetPage = document.getElementById(`l${lecNum}-page`);
            if (targetPage) {
                targetPage.classList.add("active");
            }

            // Header titles update
            const lTitle = item.querySelector(".lecture-title").textContent;
            const lMeta = item.querySelector(".lecture-meta").textContent;
            if (titleEl) titleEl.textContent = `Lecture ${lecNum}: ${lTitle}`;
            if (subtitleEl) subtitleEl.textContent = `Power Electronics &bull; ${lMeta}`;

            // Re-render math if needed & trigger canvas redraws
            renderMath();
            window.dispatchEvent(new Event('resize'));
        });
    });
}

// Student View vs Faculty Guide View Toggle
function initViewModeToggle() {
    const btnStudent = document.getElementById("btn-student-view");
    const btnFaculty = document.getElementById("btn-faculty-view");

    if (btnStudent && btnFaculty) {
        btnStudent.addEventListener("click", () => {
            btnStudent.classList.add("active");
            btnFaculty.classList.remove("active");

            document.querySelectorAll(".student-view-content").forEach(el => el.style.display = "block");
            document.querySelectorAll(".faculty-view-content").forEach(el => el.style.display = "none");
            renderMath();
        });

        btnFaculty.addEventListener("click", () => {
            btnFaculty.classList.add("active");
            btnStudent.classList.remove("active");

            document.querySelectorAll(".student-view-content").forEach(el => el.style.display = "none");
            document.querySelectorAll(".faculty-view-content").forEach(el => el.style.display = "block");
            renderMath();
        });
    }
}

// Accordion Expand/Collapse
function initAccordions() {
    document.querySelectorAll(".accordion-header").forEach(header => {
        header.addEventListener("click", () => {
            const parent = header.parentElement;
            parent.classList.toggle("open");
        });
    });
}

// SIMULATOR 1: Waveform Analyzer
function initSim1(lecId) {
    const vmSlider = document.getElementById(`sim1-vm-l${lecId}`);
    const freqSlider = document.getElementById(`sim1-freq-l${lecId}`);
    const alphaSlider = document.getElementById(`sim1-alpha-l${lecId}`);
    const canvas = document.getElementById(`canvas-sim1-l${lecId}`);

    if (!canvas || !vmSlider) return;

    const ctx = canvas.getContext("2d");

    function draw() {
        const Vm = parseFloat(vmSlider.value);
        const freq = parseFloat(freqSlider.value);
        const alphaDeg = parseFloat(alphaSlider.value);
        const alphaRad = (alphaDeg * Math.PI) / 180;

        document.getElementById(`val-sim1-vm-l${lecId}`).textContent = `${Vm} V`;
        document.getElementById(`val-sim1-freq-l${lecId}`).textContent = `${freq} Hz`;
        document.getElementById(`val-sim1-alpha-l${lecId}`).textContent = `${alphaDeg}°`;

        const width = canvas.width = canvas.parentElement.clientWidth;
        const height = canvas.height = canvas.parentElement.clientHeight || 220;

        ctx.clearRect(0, 0, width, height);

        // Center line
        const midY = height / 2;
        ctx.strokeStyle = "rgba(255,255,255,0.1)";
        ctx.beginPath();
        ctx.moveTo(0, midY);
        ctx.lineTo(width, midY);
        ctx.stroke();

        // Draw input AC voltage waveform (dashed blue)
        ctx.strokeStyle = "rgba(59, 130, 246, 0.5)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        for (let x = 0; x < width; x++) {
            const t = (x / width) * 2 * (2 * Math.PI);
            const y = midY - (Vm / 400) * (height / 2.5) * Math.sin(t);
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Draw rectified output voltage (solid teal)
        ctx.strokeStyle = "#0dd5c5";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let x = 0; x < width; x++) {
            const t = (x / width) * 4 * Math.PI;
            const cyclePhase = t % (2 * Math.PI);
            let val = 0;

            if (cyclePhase >= alphaRad && cyclePhase <= Math.PI) {
                val = Vm * Math.sin(cyclePhase);
            } else if (cyclePhase >= (Math.PI + alphaRad) && cyclePhase <= 2 * Math.PI) {
                val = -Vm * Math.sin(cyclePhase);
            }

            const y = midY - (val / 400) * (height / 2.5);
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Calculate outputs
        const Vdc = (2 * Vm / Math.PI) * Math.cos(alphaRad);
        const Vrms = (Vm / Math.sqrt(2)) * Math.sqrt(1 - (alphaRad / Math.PI) + (Math.sin(2 * alphaRad) / (2 * Math.PI)));
        const FF = Vdc !== 0 ? (Vrms / Math.abs(Vdc)).toFixed(2) : "N/A";

        document.getElementById(`out-sim1-vdc-l${lecId}`).textContent = `${Vdc.toFixed(1)} V`;
        document.getElementById(`out-sim1-vrms-l${lecId}`).textContent = `${Vrms.toFixed(1)} V`;
        document.getElementById(`out-sim1-ff-l${lecId}`).textContent = `${FF}`;
    }

    vmSlider.addEventListener("input", draw);
    freqSlider.addEventListener("input", draw);
    alphaSlider.addEventListener("input", draw);
    draw();
}

// SIMULATOR 2: Firing Angle Alpha Simulator
function initSim2(lecId) {
    const topoSelect = document.getElementById(`sim2-topo-l${lecId}`);
    const alphaSlider = document.getElementById(`sim2-alpha-l${lecId}`);
    const canvas = document.getElementById(`canvas-sim2-l${lecId}`);

    if (!canvas || !topoSelect) return;

    const ctx = canvas.getContext("2d");

    function draw() {
        const topo = topoSelect.value;
        const alphaDeg = parseFloat(alphaSlider.value);
        const alphaRad = (alphaDeg * Math.PI) / 180;
        const Vm = 230;

        document.getElementById(`val-sim2-alpha-l${lecId}`).textContent = `${alphaDeg}°`;

        const width = canvas.width = canvas.parentElement.clientWidth;
        const height = canvas.height = canvas.parentElement.clientHeight || 220;
        const midY = height / 2;

        ctx.clearRect(0, 0, width, height);

        // Grid axis
        ctx.strokeStyle = "rgba(255,255,255,0.1)";
        ctx.beginPath();
        ctx.moveTo(0, midY); ctx.lineTo(width, midY);
        ctx.stroke();

        // Waveform plot
        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 2.5;
        ctx.beginPath();

        for (let x = 0; x < width; x++) {
            const t = (x / width) * 4 * Math.PI;
            const phase = t % Math.PI;
            let v = 0;

            if (topo === "1ph-full") {
                if (phase >= alphaRad) v = Vm * Math.sin(phase);
            } else if (topo === "1ph-semi") {
                if (phase >= alphaRad) v = Vm * Math.sin(phase);
            } else { // 3ph
                v = Vm * 0.866 * Math.cos(phase - alphaRad);
            }

            const y = midY - (v / 300) * (height / 2.5);
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Output math
        let Vdc = 0;
        if (topo === "1ph-full") Vdc = (2 * Vm / Math.PI) * Math.cos(alphaRad);
        else if (topo === "1ph-semi") Vdc = (Vm / Math.PI) * (1 + Math.cos(alphaRad));
        else Vdc = (3 * Math.sqrt(3) * Vm / Math.PI) * Math.cos(alphaRad);

        const mode = Vdc >= 0 ? "Rectification Mode" : "Inversion Mode (Regenerative)";

        document.getElementById(`out-sim2-vdc-l${lecId}`).textContent = `${Vdc.toFixed(1)} V`;
        document.getElementById(`out-sim2-mode-l${lecId}`).textContent = mode;
    }

    topoSelect.addEventListener("change", draw);
    alphaSlider.addEventListener("input", draw);
    draw();
}

// SIMULATOR 3: VSI Step Waveform Visualizer
function initSim3(lecId) {
    const modeSelect = document.getElementById(`sim3-mode-l${lecId}`);
    const vdcSlider = document.getElementById(`sim3-vdc-l${lecId}`);
    const canvas = document.getElementById(`canvas-sim3-l${lecId}`);

    if (!canvas || !modeSelect) return;

    const ctx = canvas.getContext("2d");

    function draw() {
        const mode = modeSelect.value;
        const Vdc = parseFloat(vdcSlider.value);
        document.getElementById(`val-sim3-vdc-l${lecId}`).textContent = `${Vdc} V`;

        const width = canvas.width = canvas.parentElement.clientWidth;
        const height = canvas.height = canvas.parentElement.clientHeight || 220;
        const midY = height / 2;

        ctx.clearRect(0, 0, width, height);

        // Center line
        ctx.strokeStyle = "rgba(255,255,255,0.1)";
        ctx.beginPath();
        ctx.moveTo(0, midY); ctx.lineTo(width, midY);
        ctx.stroke();

        // Step waveform
        ctx.strokeStyle = "#6366f1";
        ctx.lineWidth = 2.5;
        ctx.beginPath();

        const steps = mode === "180" ? [1/3, 2/3, 1/3, -1/3, -2/3, -1/3] : [1/2, 1/2, 0, -1/2, -1/2, 0];
        const stepW = width / 6;

        for (let i = 0; i < 6; i++) {
            const x1 = i * stepW;
            const x2 = (i + 1) * stepW;
            const y = midY - (steps[i] * Vdc / 600) * (height / 2.2);

            ctx.moveTo(x1, y);
            ctx.lineTo(x2, y);
            if (i < 5) {
                const nextY = midY - (steps[i+1] * Vdc / 600) * (height / 2.2);
                ctx.lineTo(x2, nextY);
            }
        }
        ctx.stroke();

        const Vph_rms = mode === "180" ? (Math.sqrt(2)/3 * Vdc) : (Vdc / Math.sqrt(6));
        const VL_rms = mode === "180" ? (Math.sqrt(2/3) * Vdc) : (Vdc / Math.sqrt(2));
        const thd = mode === "180" ? "31.08%" : "31.08%";

        document.getElementById(`out-sim3-vph-l${lecId}`).textContent = `${Vph_rms.toFixed(1)} V`;
        document.getElementById(`out-sim3-vl-l${lecId}`).textContent = `${VL_rms.toFixed(1)} V`;
        document.getElementById(`out-sim3-thd-l${lecId}`).textContent = thd;
    }

    modeSelect.addEventListener("change", draw);
    vdcSlider.addEventListener("input", draw);
    draw();
}

// SIMULATOR 4: Buck/Boost Duty Cycle Simulator
function initSim4(lecId) {
    const typeSelect = document.getElementById(`sim4-type-l${lecId}`);
    const vinSlider = document.getElementById(`sim4-vin-l${lecId}`);
    const dSlider = document.getElementById(`sim4-d-l${lecId}`);
    const canvas = document.getElementById(`canvas-sim4-l${lecId}`);

    if (!canvas || !typeSelect) return;

    const ctx = canvas.getContext("2d");

    function draw() {
        const type = typeSelect.value;
        const Vin = parseFloat(vinSlider.value);
        const D = parseFloat(dSlider.value) / 100;

        document.getElementById(`val-sim4-vin-l${lecId}`).textContent = `${Vin} V`;
        document.getElementById(`val-sim4-d-l${lecId}`).textContent = `${D.toFixed(2)}`;

        const width = canvas.width = canvas.parentElement.clientWidth;
        const height = canvas.height = canvas.parentElement.clientHeight || 220;
        const midY = height / 2;

        ctx.clearRect(0, 0, width, height);

        // Calculate Vo
        let Vo = 0;
        if (type === "buck") Vo = D * Vin;
        else if (type === "boost") Vo = Vin / (1 - D);
        else Vo = (D / (1 - D)) * Vin;

        // Triangular inductor current waveform
        ctx.strokeStyle = "#10b981";
        ctx.lineWidth = 2.5;
        ctx.beginPath();

        const periods = 3;
        const pW = width / periods;

        for (let p = 0; p < periods; p++) {
            const xStart = p * pW;
            const xOn = xStart + D * pW;
            const xEnd = (p + 1) * pW;

            const yMin = midY + 40;
            const yMax = midY - 40;

            if (p === 0) ctx.moveTo(xStart, yMin);
            ctx.lineTo(xOn, yMax);
            ctx.lineTo(xEnd, yMin);
        }
        ctx.stroke();

        const dIL = (Vin * D / (20000 * 500e-6)).toFixed(2);

        document.getElementById(`out-sim4-vo-l${lecId}`).textContent = `${Vo.toFixed(1)} V`;
        document.getElementById(`out-sim4-dil-l${lecId}`).textContent = `${dIL} A`;
        document.getElementById(`out-sim4-mode-l${lecId}`).textContent = "CCM (Continuous)";
    }

    typeSelect.addEventListener("change", draw);
    vinSlider.addEventListener("input", draw);
    dSlider.addEventListener("input", draw);
    draw();
}
