"use client";

import { useEffect, useRef } from "react";

/**
 * Rumput yang mengikuti kursor.
 *
 * Klip angin diputar sekali secara tersembunyi, lalu ~40 frame disimpan sebagai
 * tekstur. Shader membuang latar biru rata (d = blue - max(r,g)) dan memilih
 * frame berdasarkan posisi horizontal kursor, di-blend antara dua frame terdekat
 * supaya gerak tetap mulus.
 *
 * Tanpa WebGL: pita gradien hijau biasa. Dengan reduced motion: hanya still.
 */

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision mediump float;
varying vec2 vUv;
uniform sampler2D uA;
uniform sampler2D uB;
uniform float uMix;
uniform float uHasB;

void main() {
  vec4 a = texture2D(uA, vUv);
  vec4 b = texture2D(uB, vUv);
  vec3 c = mix(a.rgb, b.rgb, uMix * uHasB);
  float alpha = mix(a.a, b.a, uMix * uHasB);

  // Buang latar biru: biru yang menonjol di atas merah/hijau = latar.
  float d = c.b - max(c.r, c.g);
  float mask = 1.0 - smoothstep(0.05, 0.26, d);
  // Cegah fringe biru: batasi biru tepat di atas max(r,g).
  c.b = min(c.b, max(c.r, c.g) + 0.02);

  gl_FragColor = vec4(c * mask, alpha * mask);
}`;

const FRAME_COUNT = 40;
const FRAME_INTERVAL = 0.12;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? "shader error");
  }
  return shader;
}

export function GrassCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = canvas.getContext("webgl", {
      premultipliedAlpha: true,
      alpha: true,
    });
    if (!gl) {
      canvas.dataset.fallback = "gradient";
      return;
    }

    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);

    const uA = gl.getUniformLocation(program, "uA");
    const uB = gl.getUniformLocation(program, "uB");
    const uMix = gl.getUniformLocation(program, "uMix");
    const uHasB = gl.getUniformLocation(program, "uHasB");

    // Resolusi tekstur frame: 1440x617 mengikuti rasio 21:9.
    const TW = 1440;
    const TH = 617;

    function makeTexture(): WebGLTexture {
      const tex = gl!.createTexture()!;
      gl!.bindTexture(gl!.TEXTURE_2D, tex);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.LINEAR);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
      return tex;
    }

    const texA = makeTexture();
    const texB = makeTexture();
    gl.uniform1i(uA, 0);
    gl.uniform1i(uB, 1);

    // Posisi kursor ternormalisasi (0..1) dan smoothing.
    let target = 0.5;
    let current = 0.5;
    let stillReady = false;
    const frames: HTMLCanvasElement[] = [];
    let raf = 0;
    let disposed = false;

    function uploadFrame(
      tex: WebGLTexture,
      unit: number,
      source: TexImageSource,
    ) {
      gl!.activeTexture(gl!.TEXTURE0 + unit);
      gl!.bindTexture(gl!.TEXTURE_2D, tex);
      gl!.texImage2D(
        gl!.TEXTURE_2D,
        0,
        gl!.RGBA,
        gl!.RGBA,
        gl!.UNSIGNED_BYTE,
        source,
      );
    }

    function captureStill() {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        if (disposed) return;
        const c = document.createElement("canvas");
        c.width = TW;
        c.height = TH;
        const ctx = c.getContext("2d")!;
        ctx.drawImage(img, 0, 0, TW, TH);
        uploadFrame(texA, 0, c);
        uploadFrame(texB, 1, c);
        stillReady = true;
      };
      img.src = "/flowmead/hills-still.webp";
    }

    function captureVideo() {
      const video = document.createElement("video");
      video.src = "/flowmead/hills.mp4";
      video.muted = true;
      video.playsInline = true;
      video.preload = "auto";
      video.style.display = "none";
      document.body.appendChild(video);

      video.addEventListener("loadeddata", () => {
        void video.play().catch(() => {});
        const interval = window.setInterval(() => {
          if (disposed || frames.length >= FRAME_COUNT) {
            window.clearInterval(interval);
            return;
          }
          const c = document.createElement("canvas");
          c.width = TW;
          c.height = TH;
          c.getContext("2d")!.drawImage(video, 0, 0, TW, TH);
          frames.push(c);
        }, FRAME_INTERVAL * 1000);
      });

      video.addEventListener("error", () => {
        video.remove();
      });

      return () => video.remove();
    }

    function draw(time: number) {
      if (disposed) return;
      raf = requestAnimationFrame(draw);
      if (!stillReady) return;

      // Idle sway dua-sinus saat kursor diam.
      const sway = reduce
        ? 0
        : (Math.sin(time / 2600) * 0.055 + Math.sin(time / 1300) * 0.035);
      const goal = Math.min(1, Math.max(0, target + sway));

      // Easing 8% per frame.
      current += (goal - current) * 0.08;

      const n = frames.length;
      let a = 0;
      let b = 0;
      let mix = 0;
      let hasB = 0;

      if (n > 0) {
        const pos = current * (n - 1);
        a = Math.floor(pos);
        b = Math.min(n - 1, a + 1);
        mix = pos - a;
        hasB = n > 1 ? 1 : 0;
      }

      gl!.viewport(0, 0, canvas!.width, canvas!.height);
      gl!.clearColor(0, 0, 0, 0);
      gl!.clear(gl!.COLOR_BUFFER_BIT);

      if (n > 0) {
        uploadFrame(texA, 0, frames[a]);
        if (hasB) uploadFrame(texB, 1, frames[b]);
      }

      gl!.uniform1f(uMix, mix);
      gl!.uniform1f(uHasB, hasB);
      gl!.drawArrays(gl!.TRIANGLES, 0, 4);
    }

    function onPointerMove(event: PointerEvent) {
      target = event.clientX / window.innerWidth;
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(rect.width * dpr);
      canvas!.height = Math.round(rect.height * dpr);
    }

    captureStill();
    const stopVideo = reduce ? () => {} : captureVideo();
    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", resize);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);
      stopVideo();
      gl.deleteTexture(texA);
      gl.deleteTexture(texB);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        // Fallback gradien bila WebGL tidak tersedia (lihat data-fallback).
        background:
          "linear-gradient(to top, #2f7a3a 0%, #3f8f45 45%, transparent 100%)",
      }}
    />
  );
}
