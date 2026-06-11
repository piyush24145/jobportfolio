import { useEffect, useRef } from 'react';

export default function CardNetworkBackground({ type, isHovered, spotlightPos }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = canvas.width = canvas.offsetWidth || 300;
    let height = canvas.height = canvas.offsetHeight || 400;

    // Handle resizing
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        width = canvas.width = entry.contentRect.width;
        height = canvas.height = entry.contentRect.height;
        initAnimation();
      }
    });

    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    // Colors based on theme
    const colors = {
      neural: {
        node: 'rgba(168, 85, 247, 0.7)', // Purple
        nodeGlow: 'rgba(192, 132, 252, 0.9)',
        line: 'rgba(168, 85, 247, 0.15)',
        lineGlow: 'rgba(168, 85, 247, 0.4)',
        pulse: 'rgba(255, 255, 255, 0.9)',
        pulseGlow: 'rgba(192, 132, 252, 0.8)'
      },
      data: {
        node: 'rgba(59, 130, 246, 0.6)', // Blue
        nodeGlow: 'rgba(96, 165, 250, 0.9)',
        line: 'rgba(59, 130, 246, 0.15)',
        lineGlow: 'rgba(59, 130, 246, 0.4)',
        pulse: 'rgba(96, 165, 250, 0.95)',
        pulseGlow: 'rgba(59, 130, 246, 0.8)'
      },
      mesh: {
        node: 'rgba(16, 185, 129, 0.6)', // Emerald
        nodeGlow: 'rgba(52, 211, 153, 0.9)',
        line: 'rgba(16, 185, 129, 0.15)',
        lineGlow: 'rgba(16, 185, 129, 0.4)',
        pulse: 'rgba(255, 255, 255, 0.9)',
        pulseGlow: 'rgba(52, 211, 153, 0.8)'
      }
    };

    const activeTheme = colors[type] || colors.neural;

    // Animation variables
    let nodes = [];
    let connections = [];
    let pulses = [];
    let gridLines = [];

    // Initialize the network structure based on type
    const initAnimation = () => {
      nodes = [];
      connections = [];
      pulses = [];
      gridLines = [];

      if (type === 'neural') {
        // Feed-forward layered neural network
        // Layers: Input, Hidden 1, Hidden 2, Output
        const layers = [3, 4, 4, 2];
        const layerXSpacing = width / (layers.length + 1);

        const layerNodes = [];

        layers.forEach((count, lIdx) => {
          const x = layerXSpacing * (lIdx + 1);
          const ySpacing = height / (count + 1);
          const currentLayerNodes = [];

          for (let i = 0; i < count; i++) {
            const y = ySpacing * (i + 1);
            const node = {
              x,
              y,
              baseX: x,
              baseY: y,
              radius: Math.random() * 2.5 + 3,
              pulseOffset: Math.random() * Math.PI * 2,
              driftSpeed: Math.random() * 0.002 + 0.001,
              driftRangeX: Math.random() * 5 + 3,
              driftRangeY: Math.random() * 8 + 4
            };
            nodes.push(node);
            currentLayerNodes.push(node);
          }
          layerNodes.push(currentLayerNodes);
        });

        // Connect layers
        for (let l = 0; l < layerNodes.length - 1; l++) {
          const fromLayer = layerNodes[l];
          const toLayer = layerNodes[l + 1];

          fromLayer.forEach((fromNode) => {
            toLayer.forEach((toNode) => {
              if (Math.random() < 0.75) {
                connections.push({ from: fromNode, to: toNode });
              }
            });
          });
        }

        // Spawn initial pulses
        const spawnPulse = () => {
          if (connections.length === 0) return;
          const conn = connections[Math.floor(Math.random() * connections.length)];
          pulses.push({
            conn,
            progress: 0,
            speed: Math.random() * 0.008 + 0.004
          });
        };

        for (let i = 0; i < 6; i++) {
          spawnPulse();
        }

        // Keep generating pulses
        canvas.pulseInterval = setInterval(spawnPulse, 600);

      } else if (type === 'data') {
        // Structured Grid Flow
        const cols = 5;
        const rows = 6;
        const colSpacing = width / cols;
        const rowSpacing = height / rows;

        // Generate grid intersection nodes
        for (let c = 1; c < cols; c++) {
          for (let r = 1; r < rows; r++) {
            nodes.push({
              x: c * colSpacing,
              y: r * rowSpacing,
              baseX: c * colSpacing,
              baseY: r * rowSpacing,
              radius: 2
            });
          }
        }

        // Generate grid lines
        for (let c = 1; c < cols; c++) {
          gridLines.push({
            fromX: c * colSpacing,
            fromY: 0,
            toX: c * colSpacing,
            toY: height,
            dir: 'v'
          });
        }
        for (let r = 1; r < rows; r++) {
          gridLines.push({
            fromX: 0,
            fromY: r * rowSpacing,
            toX: width,
            toY: r * rowSpacing,
            dir: 'h'
          });
        }

        // Spawn packets
        const spawnPacket = () => {
          const dir = Math.random() > 0.5 ? 'h' : 'v';
          let x, y, speedX = 0, speedY = 0;
          const speed = Math.random() * 0.8 + 0.6;

          if (dir === 'h') {
            const r = Math.floor(Math.random() * (rows - 1)) + 1;
            y = r * rowSpacing;
            if (Math.random() > 0.5) {
              x = 0;
              speedX = speed;
            } else {
              x = width;
              speedX = -speed;
            }
          } else {
            const c = Math.floor(Math.random() * (cols - 1)) + 1;
            x = c * colSpacing;
            if (Math.random() > 0.5) {
              y = 0;
              speedY = speed;
            } else {
              y = height;
              speedY = -speed;
            }
          }

          pulses.push({
            x,
            y,
            speedX,
            speedY,
            size: Math.random() * 2 + 2,
            length: Math.random() * 15 + 10
          });
        };

        for (let i = 0; i < 8; i++) {
          spawnPacket();
        }

        canvas.pulseInterval = setInterval(() => {
          if (pulses.length < (isHovered ? 20 : 10)) {
            spawnPacket();
          }
        }, 300);

      } else {
        // Constellation Mesh / Search Network
        const particleCount = 18;
        for (let i = 0; i < particleCount; i++) {
          nodes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            baseX: Math.random() * width,
            baseY: Math.random() * height,
            speedX: (Math.random() - 0.5) * 0.3,
            speedY: (Math.random() - 0.5) * 0.3,
            radius: Math.random() * 2 + 2,
            glowIntensity: Math.random() * 0.5 + 0.5
          });
        }
      }
    };

    initAnimation();

    // Main animation loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Render Neural Network
      if (type === 'neural') {
        const time = Date.now();

        // Update nodes drift
        nodes.forEach((node) => {
          const driftX = Math.sin(time * node.driftSpeed + node.pulseOffset) * node.driftRangeX;
          const driftY = Math.cos(time * node.driftSpeed + node.pulseOffset) * node.driftRangeY;
          node.x = node.baseX + driftX;
          node.y = node.baseY + driftY;
        });

        // Draw connections
        connections.forEach((conn) => {
          ctx.beginPath();
          ctx.moveTo(conn.from.x, conn.from.y);
          ctx.lineTo(conn.to.x, conn.to.y);
          
          if (isHovered) {
            ctx.strokeStyle = activeTheme.lineGlow;
            ctx.lineWidth = 1.0;
          } else {
            ctx.strokeStyle = activeTheme.line;
            ctx.lineWidth = 0.6;
          }
          ctx.stroke();
        });

        // Draw pulses along connections
        pulses.forEach((pulse) => {
          const speedMultiplier = isHovered ? 2.2 : 1.0;
          pulse.progress += pulse.speed * speedMultiplier;

          if (pulse.progress >= 1) {
            pulse.progress = 0;
            const newConn = connections[Math.floor(Math.random() * connections.length)];
            pulse.conn = newConn;
          }

          const { from, to } = pulse.conn;
          const x = from.x + (to.x - from.x) * pulse.progress;
          const y = from.y + (to.y - from.y) * pulse.progress;

          ctx.beginPath();
          ctx.arc(x, y, isHovered ? 3.5 : 2, 0, Math.PI * 2);
          ctx.fillStyle = activeTheme.pulse;
          if (isHovered) {
            ctx.shadowBlur = 8;
            ctx.shadowColor = activeTheme.pulseGlow;
          }
          ctx.fill();
          ctx.shadowBlur = 0;
        });

        // Draw nodes
        nodes.forEach((node) => {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
          ctx.fillStyle = isHovered ? activeTheme.nodeGlow : activeTheme.node;
          if (isHovered) {
            ctx.shadowBlur = 6;
            ctx.shadowColor = activeTheme.nodeGlow;
          }
          ctx.fill();
          ctx.shadowBlur = 0;
        });
      } 
      
      // Render Grid Data Flow
      else if (type === 'data') {
        // Draw grid lines
        gridLines.forEach((line) => {
          ctx.beginPath();
          ctx.moveTo(line.fromX, line.fromY);
          ctx.lineTo(line.toX, line.toY);
          ctx.strokeStyle = isHovered ? activeTheme.lineGlow : activeTheme.line;
          ctx.lineWidth = line.dir === 'v' ? 0.5 : 0.4;
          ctx.stroke();
        });

        // Draw packets
        pulses.forEach((packet) => {
          const multiplier = isHovered ? 2.5 : 1.0;
          packet.x += packet.speedX * multiplier;
          packet.y += packet.speedY * multiplier;

          let offscreen = false;
          if (packet.speedX > 0 && packet.x > width) offscreen = true;
          if (packet.speedX < 0 && packet.x < 0) offscreen = true;
          if (packet.speedY > 0 && packet.y > height) offscreen = true;
          if (packet.speedY < 0 && packet.y < 0) offscreen = true;

          if (offscreen) {
            const dir = Math.random() > 0.5 ? 'h' : 'v';
            const speed = Math.random() * 0.8 + 0.6;
            packet.progress = 0;
            if (dir === 'h') {
              const r = Math.floor(Math.random() * (rows - 1)) + 1;
              packet.y = r * rowSpacing;
              packet.speedY = 0;
              if (Math.random() > 0.5) {
                packet.x = 0;
                packet.speedX = speed;
              } else {
                packet.x = width;
                packet.speedX = -speed;
              }
            } else {
              const c = Math.floor(Math.random() * (cols - 1)) + 1;
              packet.x = c * colSpacing;
              packet.speedX = 0;
              if (Math.random() > 0.5) {
                packet.y = 0;
                packet.speedY = speed;
              } else {
                packet.y = height;
                packet.speedY = -speed;
              }
            }
          }

          ctx.beginPath();
          if (packet.speedX !== 0) {
            const sign = Math.sign(packet.speedX);
            const grad = ctx.createLinearGradient(packet.x - (packet.length * sign), packet.y, packet.x, packet.y);
            grad.addColorStop(0, 'transparent');
            grad.addColorStop(1, activeTheme.pulse);
            ctx.strokeStyle = grad;
            ctx.lineWidth = packet.size;
            ctx.moveTo(packet.x - (packet.length * sign), packet.y);
            ctx.lineTo(packet.x, packet.y);
          } else {
            const sign = Math.sign(packet.speedY);
            const grad = ctx.createLinearGradient(packet.x, packet.y - (packet.length * sign), packet.x, packet.y);
            grad.addColorStop(0, 'transparent');
            grad.addColorStop(1, activeTheme.pulse);
            ctx.strokeStyle = grad;
            ctx.lineWidth = packet.size;
            ctx.moveTo(packet.x, packet.y - (packet.length * sign));
            ctx.lineTo(packet.x, packet.y);
          }
          
          if (isHovered) {
            ctx.shadowBlur = 8;
            ctx.shadowColor = activeTheme.pulseGlow;
          }
          ctx.stroke();
          ctx.shadowBlur = 0;
        });

        // Draw grid nodes
        nodes.forEach((node) => {
          ctx.beginPath();
          ctx.arc(node.x, node.y, isHovered ? 2.5 : 1.5, 0, Math.PI * 2);
          ctx.fillStyle = isHovered ? activeTheme.nodeGlow : activeTheme.node;
          ctx.fill();
        });
      } 
      
      // Render Constellation Mesh
      else {
        nodes.forEach((p) => {
          p.x += p.speedX;
          p.y += p.speedY;

          if (p.x < 0 || p.x > width) p.speedX *= -1;
          if (p.y < 0 || p.y > height) p.speedY *= -1;

          if (isHovered && spotlightPos) {
            const dx = spotlightPos.x - p.x;
            const dy = spotlightPos.y - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 140) {
              const force = (140 - dist) / 140;
              p.x += (dx / dist) * force * 0.45;
              p.y += (dy / dist) * force * 0.45;
            }
          }
        });

        // Draw connections
        const maxDist = 95;
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[i].x - nodes[j].x;
            const dy = nodes[i].y - nodes[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < maxDist) {
              const alpha = (1 - dist / maxDist) * (isHovered ? 0.35 : 0.12);
              ctx.strokeStyle = `rgba(16, 185, 129, ${alpha})`;
              ctx.lineWidth = isHovered ? 0.9 : 0.55;
              ctx.beginPath();
              ctx.moveTo(nodes[i].x, nodes[i].y);
              ctx.lineTo(nodes[j].x, nodes[j].y);
              ctx.stroke();
            }
          }
        }

        // Connect to mouse pointer
        if (isHovered && spotlightPos) {
          nodes.forEach((p) => {
            const dx = spotlightPos.x - p.x;
            const dy = spotlightPos.y - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 120) {
              const alpha = (1 - dist / 120) * 0.45;
              ctx.strokeStyle = `rgba(52, 211, 153, ${alpha})`;
              ctx.lineWidth = 0.8;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(spotlightPos.x, spotlightPos.y);
              ctx.stroke();
            }
          });
        }

        // Draw nodes
        nodes.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = isHovered ? activeTheme.nodeGlow : activeTheme.node;
          if (isHovered) {
            ctx.shadowBlur = 6;
            ctx.shadowColor = activeTheme.nodeGlow;
          }
          ctx.fill();
          ctx.shadowBlur = 0;
        });
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      if (canvas.pulseInterval) {
        clearInterval(canvas.pulseInterval);
      }
    };
  }, [type, isHovered, spotlightPos]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-500 -z-10 ${
        isHovered ? 'opacity-70' : 'opacity-25'
      }`}
    />
  );
}
