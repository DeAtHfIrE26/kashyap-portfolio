"use client";

import { useEffect, useRef } from "react";
import { isMobile } from "@/lib/utils";

const vertexShader = `
  attribute vec2 aPosition;
  void main() {
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const fragmentShader = `
precision highp float;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
float fbm(vec2 p) {
  float v=0.0, a=0.5;
  for(int i=0;i<6;i++){ v+=a*noise(p); p=p*2.1+vec2(1.7,9.2); a*=0.5; }
  return v;
}
void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec2 mouse = uMouse / uResolution;
  float t = uTime * 0.12;
  uv.x += sin(uv.y*2.5+t)*0.06 + (mouse.x-0.5)*0.015;
  uv.y += cos(uv.x*2.0+t*0.8)*0.05 + (mouse.y-0.5)*0.015;
  float n = fbm(uv*2.0 + t*0.3);
  vec3 c1=vec3(0.43,0.37,1.0); vec3 c2=vec3(0.0,0.81,1.0);
  vec3 c3=vec3(0.25,0.08,0.55); vec3 c4=vec3(0.02,0.02,0.06);
  vec3 col=mix(c4,c3,smoothstep(-0.2,0.3,n));
  col=mix(col,c1,smoothstep(0.1,0.55,n));
  col=mix(col,c2,smoothstep(0.45,0.75,n-0.1));
  float vig=smoothstep(0.85,0.15,length(uv-0.5));
  col*=mix(0.5,1.0,vig)*0.32;
  gl_FragColor=vec4(col,1.0);
}
`;

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) {
    return null;
  }
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function StripeGradient() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || isMobile()) {
      return;
    }
    const canvas = canvasRef.current;
    const gl = canvas.getContext("webgl2");
    if (!gl) {
      return;
    }

    const vShader = compileShader(gl, gl.VERTEX_SHADER, vertexShader);
    const fShader = compileShader(gl, gl.FRAGMENT_SHADER, fragmentShader);
    if (!vShader || !fShader) {
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      return;
    }
    gl.attachShader(program, vShader);
    gl.attachShader(program, fShader);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const posLoc = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const timeLoc = gl.getUniformLocation(program, "uTime");
    const resLoc = gl.getUniformLocation(program, "uResolution");
    const mouseLoc = gl.getUniformLocation(program, "uMouse");
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const onMove = (event: MouseEvent): void => {
      mouse.x = event.clientX;
      mouse.y = window.innerHeight - event.clientY;
    };
    window.addEventListener("mousemove", onMove);

    let raf = 0;
    const render = (time: number): void => {
      const dpr = window.devicePixelRatio || 1;
      const width = Math.floor(canvas.clientWidth * dpr);
      const height = Math.floor(canvas.clientHeight * dpr);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.uniform1f(timeLoc, time * 0.001);
      gl.uniform2f(resLoc, width, height);
      gl.uniform2f(mouseLoc, mouse.x * dpr, mouse.y * dpr);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      raf = window.requestAnimationFrame(render);
    };
    raf = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      gl.deleteProgram(program);
      gl.deleteShader(vShader);
      gl.deleteShader(fShader);
      if (buffer) {
        gl.deleteBuffer(buffer);
      }
    };
  }, []);

  if (typeof window !== "undefined" && isMobile()) {
    return (
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(110,95,255,0.35),transparent_50%),radial-gradient(circle_at_80%_40%,rgba(0,207,255,0.25),transparent_52%),linear-gradient(135deg,var(--c-base),var(--c-void))]" />
    );
  }

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden [transform:skewY(-8deg)]">
      <canvas ref={canvasRef} className="h-[calc(100dvh+100px)] w-full" />
    </div>
  );
}
