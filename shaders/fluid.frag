precision mediump float;
varying vec2 vUv;
uniform float time;
void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float d = length(p) + sin(time) * 0.1;
    gl_FragColor = vec4(0.1, 0.5, 0.8, 1.0 - smoothstep(0.4, 0.5, d));
}
