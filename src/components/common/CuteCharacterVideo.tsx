import { useEffect, useRef, useState, type CSSProperties } from 'react';
import lottie, { type AnimationItem } from 'lottie-web';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface CuteCharacterVideoProps {
  src?: string;
  fallbackImage?: string;
  alt?: string;
  className?: string;
  style?: CSSProperties;
  playing?: boolean;
}

const DEFAULT_VIDEO = '/assets/characters/niki-cute-anim.webm';

const lottieDataCache = new Map<string, Promise<Record<string, unknown>>>();

function loadLottieJson(src: string): Promise<Record<string, unknown>> {
  const cached = lottieDataCache.get(src);
  if (cached) return cached;

  const promise = fetch(src)
    .then((res) => {
      if (!res.ok) throw new Error(`Failed to load Lottie: ${res.status}`);
      return res.json() as Promise<Record<string, unknown>>;
    })
    .catch((err) => {
      lottieDataCache.delete(src);
      throw err;
    });

  lottieDataCache.set(src, promise);
  return promise;
}

const VERT_SRC = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision mediump float;
  uniform sampler2D u_tex;
  uniform vec2 u_texel;
  varying vec2 v_uv;

  float bgMask(vec3 c) {
    float maxC = max(c.r, max(c.g, c.b));
    float minC = min(c.r, min(c.g, c.b));
    float chroma = maxC - minC;
    float whiteScore = smoothstep(0.86, 0.96, minC);
    float neutralScore = 1.0 - smoothstep(0.03, 0.11, chroma);
    return whiteScore * neutralScore;
  }

  void main() {
    vec4 color = texture2D(u_tex, v_uv);
    float centerBg = bgMask(color.rgb);

    // Sample 4 neighbors to softly feather anti-aliased edges
    float n1 = bgMask(texture2D(u_tex, v_uv + vec2(u_texel.x, 0.0)).rgb);
    float n2 = bgMask(texture2D(u_tex, v_uv - vec2(u_texel.x, 0.0)).rgb);
    float n3 = bgMask(texture2D(u_tex, v_uv + vec2(0.0, u_texel.y)).rgb);
    float n4 = bgMask(texture2D(u_tex, v_uv - vec2(0.0, u_texel.y)).rgb);
    float neighborBg = (n1 + n2 + n3 + n4) * 0.25;

    float alpha = 1.0 - clamp(centerBg * 0.88 + neighborBg * 0.18, 0.0, 1.0);
    // Clean up faint white fringe on semi-transparent edge pixels
    vec3 rgb = mix(color.rgb, color.rgb * 0.92, (1.0 - alpha) * 0.5);
    gl_FragColor = vec4(rgb * alpha, alpha);
  }
`;

type VideoWithRVFC = HTMLVideoElement & {
  requestVideoFrameCallback?: (cb: () => void) => number;
  cancelVideoFrameCallback?: (id: number) => void;
};

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * GPU-accelerated transparent video renderer using a WebGL fragment shader
 * with requestVideoFrameCallback for zero-jank, 60fps playback.
 */
export function CuteCharacterVideo({
  src = DEFAULT_VIDEO,
  fallbackImage,
  alt = 'Animated character',
  className = '',
  style,
  playing = true,
}: CuteCharacterVideoProps) {
  const reducedMotion = useReducedMotion();
  const videoRef = useRef<VideoWithRVFC | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lottieContainerRef = useRef<HTMLDivElement | null>(null);
  const lottieAnimRef = useRef<AnimationItem | null>(null);
  const playingRef = useRef(playing);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const hasFrame = loadedSrc === src;
  const lowerSrc = src.toLowerCase();
  const isNativeAlpha = lowerSrc.endsWith('.webm');
  const isLottie = lowerSrc.endsWith('.json');

  useEffect(() => {
    if (reducedMotion || !isLottie) return;
    const container = lottieContainerRef.current;
    if (!container) return;

    let cancelled = false;
    let anim: AnimationItem | null = null;

    const onReady = () => {
      if (cancelled) return;
      setLoadedSrc(src);
      if (playingRef.current) {
        anim?.play();
      }
    };

    loadLottieJson(src)
      .then((data) => {
        if (cancelled) return;
        anim = lottie.loadAnimation({
          container,
          renderer: 'canvas',
          loop: true,
          autoplay: false,
          animationData: data,
          rendererSettings: {
            preserveAspectRatio: 'xMidYMax slice',
            clearCanvas: true,
            progressiveLoad: true,
            dpr: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1,
          },
        });
        lottieAnimRef.current = anim;
        anim.addEventListener('DOMLoaded', onReady);
        if (anim.isLoaded) {
          onReady();
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      if (anim) {
        anim.removeEventListener('DOMLoaded', onReady);
        anim.destroy();
      }
      lottieAnimRef.current = null;
    };
  }, [isLottie, reducedMotion, src]);

  useEffect(() => {
    playingRef.current = playing;
    if (!isLottie || !lottieAnimRef.current) return;
    if (playing) {
      lottieAnimRef.current.play();
    } else {
      lottieAnimRef.current.pause();
    }
  }, [isLottie, playing]);

  useEffect(() => {
    if (reducedMotion || !isNativeAlpha) return;
    const video = videoRef.current;
    if (!video) return;

    if (playing) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isNativeAlpha, playing, reducedMotion, src]);

  useEffect(() => {
    if (reducedMotion || isNativeAlpha || isLottie) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });

    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const uTexel = gl.getUniformLocation(program, 'u_texel');

    let cancelled = false;
    let rafId = 0;
    let rvfcId = 0;

    const drawFrame = () => {
      if (cancelled) return;
      if (video.readyState >= 2 && video.videoWidth > 0 && video.videoHeight > 0) {
        if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          gl.viewport(0, 0, canvas.width, canvas.height);
          gl.uniform2f(uTexel, 1.5 / canvas.width, 1.5 / canvas.height);
        }

        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        setLoadedSrc(src);
      }
    };

    const scheduleNext = () => {
      if (cancelled || video.paused || video.ended) return;
      if (video.requestVideoFrameCallback) {
        rvfcId = video.requestVideoFrameCallback(() => {
          drawFrame();
          scheduleNext();
        });
      } else {
        rafId = requestAnimationFrame(() => {
          drawFrame();
          scheduleNext();
        });
      }
    };

    const onLoadedData = () => {
      drawFrame();
      scheduleNext();
    };

    const onPlay = () => {
      drawFrame();
      scheduleNext();
    };

    video.addEventListener('loadeddata', onLoadedData);
    video.addEventListener('play', onPlay);

    if (playing) {
      video.play().catch(() => {});
      if (video.readyState >= 2) {
        drawFrame();
        scheduleNext();
      }
    } else {
      video.pause();
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (rvfcId && video.cancelVideoFrameCallback) {
        video.cancelVideoFrameCallback(rvfcId);
      }
      video.removeEventListener('loadeddata', onLoadedData);
      video.removeEventListener('play', onPlay);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [isLottie, isNativeAlpha, playing, reducedMotion, src]);

  if (reducedMotion && fallbackImage) {
    return (
      <img
        src={fallbackImage}
        alt={alt}
        draggable={false}
        className={className}
        style={style}
      />
    );
  }

  if (isLottie) {
    return (
      <div className={`relative flex items-end justify-center w-full overflow-hidden ${className}`} style={style}>
        {fallbackImage && !hasFrame && (
          <img
            src={fallbackImage}
            alt={alt}
            draggable={false}
            className="h-full w-auto object-contain pointer-events-none select-none"
          />
        )}
        <div
          ref={lottieContainerRef}
          aria-label={alt}
          role="img"
          className={`h-full w-full pointer-events-none select-none transition-opacity duration-200 [&>canvas]:h-full [&>canvas]:w-full [&>svg]:h-full [&>svg]:w-full ${
            hasFrame ? 'opacity-100' : 'opacity-0 absolute inset-0 m-auto'
          }`}
        />
      </div>
    );
  }

  if (isNativeAlpha) {
    return (
      <div className={`relative flex items-end justify-center ${className}`} style={style}>
        {fallbackImage && !hasFrame && (
          <img
            src={fallbackImage}
            alt={alt}
            draggable={false}
            className="h-full w-auto object-contain pointer-events-none select-none"
          />
        )}
        <video
          ref={videoRef}
          src={src}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          aria-label={alt}
          onLoadedData={() => setLoadedSrc(src)}
          className={`h-full w-auto max-w-none object-contain pointer-events-none select-none transition-opacity duration-200 ${
            hasFrame ? 'opacity-100' : 'opacity-0 absolute inset-0 m-auto'
          }`}
        />
      </div>
    );
  }

  return (
    <div className={`relative flex items-end justify-center ${className}`} style={style}>
      {fallbackImage && !hasFrame && (
        <img
          src={fallbackImage}
          alt={alt}
          draggable={false}
          className="h-full w-auto object-contain pointer-events-none select-none"
        />
      )}
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
        className="hidden"
        aria-hidden="true"
      />
      <canvas
        ref={canvasRef}
        aria-label={alt}
        role="img"
        className={`h-full w-auto max-w-none object-contain pointer-events-none select-none transition-opacity duration-200 will-change-transform ${
          hasFrame ? 'opacity-100' : 'opacity-0 absolute inset-0 m-auto'
        }`}
      />
    </div>
  );
}
